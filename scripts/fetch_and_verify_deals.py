"""Import structured deals only. Feed discoveries never enter the import queue.

--extra-json accepts a JSON array (or the path to one), using the curated fields.
For a new issuer, a trusted operator can attest its primary_site (HTTPS origin).
Offline runs never use the network. --fixtures supplies URL -> {status, text}
responses for isolated tests. Never use fixtures in the publishing workflow.
"""
import argparse
from calendar import month_name, month_abbr
from functools import lru_cache
from html.parser import HTMLParser
import ipaddress
import json
from pathlib import Path
import re
import socket
import sys
from urllib.parse import urlsplit
from urllib.request import build_opener, HTTPRedirectHandler, Request
from xml.etree import ElementTree as ET

from site_data import CURATED, DIR, FIELDS, ROOT, TL, Directory, read, unpack

FUNDING = re.compile(r"\b(?:raises?|raised|raising|secured|closed|funding|financing|series [a-z]|seed round)\b|融资", re.I)
VALUATION = re.compile(r"valu(?:ation|ed|ing|es?)|worth|pre.money|post.money|估值|市值", re.I)
LIMIT = 4_000_000


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


class VisibleText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.hidden = 0
        self.text = []

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style", "noscript", "template"):
            self.hidden += 1

    def handle_endtag(self, tag):
        if tag in ("script", "style", "noscript", "template"):
            self.hidden = max(0, self.hidden - 1)

    def handle_data(self, data):
        if not self.hidden:
            self.text.append(data)


def reader(fixtures):
    @lru_cache(maxsize=16)
    def fetch(url):
        parts = urlsplit(url)
        if parts.scheme != "https" or parts.port not in (None, 443) or parts.username is not None or not parts.hostname:
            raise ValueError("Expected a public HTTPS URL")
        if fixtures is not None:
            result = fixtures.get(url, {})
            if result.get("status") != 200:
                raise ValueError("No offline HTTP 200 response")
            return result["text"]
        if any(not ipaddress.ip_address(r[4][0]).is_global for r in socket.getaddrinfo(parts.hostname, 443)):
            raise ValueError("Non-public source")
        request = Request(url, headers={"User-Agent": "CapyData/3 (+https://capy.top/)"})
        with build_opener(NoRedirect).open(request, timeout=12) as response:
            data = response.read(LIMIT+1)
            if response.status != 200 or len(data) > LIMIT:
                raise ValueError("Expected a bounded HTTP 200 response")
            return data.decode(response.headers.get_content_charset() or "utf-8", "replace")
    return fetch


def discovery(xml, source):
    if "<!DOCTYPE" in xml.upper():
        raise ValueError("Unsupported feed declaration")
    root = ET.fromstring(xml)
    for item in root.iter():
        if item.tag.split("}")[-1] not in ("item", "entry"):
            continue
        title = item.findtext("{*}title") or ""
        link = item.find("{*}link")
        if link is not None and FUNDING.search(title):
            yield {"source": source, "title": title, "url": link.get("href") or link.text or ""}


def matches(text, phrase):
    return re.search(r"(?<![a-z0-9])" + re.escape(phrase) + r"(?![a-z0-9])", text, re.I)


def funded(text, amt):
    # Require a financing expression tied to this number, never a bare valuation.
    match = re.fullmatch(r"([$€£])(\d+(?:\.\d+)?)([BMK]?)\+?", amt)
    if match:
        currency, value, unit = match.groups()
        if float(value) <= 0:
            return False
        word = {"B": "billion", "M": "million", "K": "thousand", "": ""}[unit]
        suffix = rf"\s*(?:{unit}|{word})(?!\w|\.\d)" if unit else r"(?![\w.,]\d|\w|\s*(?:billion|million|thousand|[BMK])\b)"
        pattern = re.escape(currency) + r"\s*" + re.escape(value) + suffix
    elif re.fullmatch(r"[近超]?\d+(?:\.\d+)?(?:亿|千万|万)元?", amt):
        if float(re.search(r"\d+(?:\.\d+)?", amt)[0]) <= 0:
            return False
        pattern = r"(?<![\d.])" + re.escape(amt) + r"(?!美元|欧元)"
    else:
        return False
    for m in re.finditer(pattern, text, re.I):
        before, after = text[max(0, m.start()-75):m.start()], text[m.end():m.end()+50]
        qualifier = re.split(r"\b(?:at|in|led|from|round)\b|[.,。]", after, maxsplit=1, flags=re.I)[0]
        if VALUATION.search(before[-35:]) or VALUATION.search(qualifier):
            continue
        if re.search(r"\b(?:not|never|targeting|seeking|plans? to|aims? to|could|may)\b|拟融资", before, re.I):
            continue
        if (re.search(r"\b(?:raises?|raised|secured|closed|funding of|financing of)\s+(?:(?:a|an|over|more than|about|approximately)\s+)?$|融资[达约]?$", before, re.I)
                or re.match(r"^\+?\s*(?:series [a-z]\b|seed round|funding|financing|融资)", after, re.I)):
            return True
    return False


def verified(row, body):
    parser = VisibleText()
    parser.feed(body)
    text = " ".join(" ".join(parser.text).split())
    date, firm, project, _, _, stage, amt = row[:7]
    year, month = map(int, date.split("-"))
    date_pattern = rf"\b{year}[-/年]0?{month}(?:月|\b)|(?:{month_name[month]}|{month_abbr[month]})\.?(?: \d{{1,2}},?)? {year}\b"
    # Bound the evidence so unrelated stories elsewhere in a feed cannot qualify.
    for occurrence in re.finditer(r"(?<![a-z0-9])" + re.escape(project) + r"(?![a-z0-9])", text, re.I):
        excerpt = text[max(0, occurrence.start()-350):occurrence.end()+1200]
        if (re.search(date_pattern, excerpt, re.I) and matches(excerpt, firm) and (stage == "未披露" or matches(excerpt, stage))
                and funded(excerpt, amt)):
            return True
    return False


def import_rows(items, trusted, fetch, directory, meta, seen):
    for item in items:
        if not isinstance(item, dict):
            continue
        approved = item.get("status") == "approved" or item.get("approved") is True
        denied = item.get("status", "approved") != "approved" or item.get("approved", True) is not True
        if not trusted and (not approved or denied):
            continue
        try:
            row = directory.row(item)
            key = directory.key(row)
            if key in seen:
                continue
            record = meta.get(row[2], {})
            origins = [record.get("site"), record.get("source")]
            if trusted:
                origins.append(item.get("primary_site"))
            hosts = {urlsplit(url).hostname for url in origins if isinstance(url, str) and url.startswith("https://")}
            investor_domain = directory.records[key[1]].get("logoDomain")
            if investor_domain:
                hosts.add(investor_domain.lower())
            if urlsplit(row[7]).hostname not in hosts or not verified(row, fetch(row[7])):
                raise ValueError("Missing primary-source evidence")
            seen.add(key)
            yield dict(zip(FIELDS, row))
        except (ValueError, OSError, TypeError, LookupError) as error:
            print(f"Rejected structured entry: {error}", file=sys.stderr)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--offline", action="store_true")
    parser.add_argument("--fixtures", type=Path)
    parser.add_argument("--extra-json")
    parser.add_argument("--pending-out", type=Path)
    args = parser.parse_args()
    if args.fixtures and not args.offline:
        parser.error("Fixtures require --offline")
    if args.pending_out and args.pending_out.resolve().is_relative_to(ROOT):
        parser.error("Review artifacts must be outside the published checkout")
    fetch = reader(json.loads(args.fixtures.read_text("utf8")) if args.fixtures else {} if args.offline else None)
    config = json.loads(read("data/deals-feed-sources.json"))
    pending = []
    for source in config["rss"]:
        try:
            pending.extend(discovery(fetch(source["url"]), source["name"]))
        except (OSError, ValueError, ET.ParseError, LookupError) as error:
            print(f"Skipped {source['name']}: {error}", file=sys.stderr)
    if args.pending_out:
        args.pending_out.parent.mkdir(parents=True, exist_ok=True)
        args.pending_out.write_text(json.dumps(pending, ensure_ascii=False, indent=2)+"\n", encoding="utf8")
    try:
        public = json.loads(fetch(config["submissions"]))
        if isinstance(public, dict):
            public = public.get("submissions", public.get("items", []))
        if not isinstance(public, list):
            public = []
    except (OSError, ValueError, LookupError) as error:
        print(f"Skipped submissions: {error}", file=sys.stderr)
        public = []
    extra = []
    if args.extra_json:
        raw = args.extra_json.strip()
        extra = json.loads(raw if raw.startswith(("[", "{")) else Path(raw).read_text("utf8"))
        if not isinstance(extra, list):
            parser.error("--extra-json must be an array")
    timeline = unpack(read(TL))
    directory = Directory(unpack(read(DIR)), timeline)
    meta = json.loads(read("data/project-meta.json"))
    curated = json.loads(read(CURATED))
    seen = {directory.key(row) for row in timeline["rows"]}
    seen.update(directory.key(directory.row(item)) for item in curated)
    added = []
    for items, trusted in [(extra, True), (public, False)]:
        added.extend(import_rows(items, trusted, fetch, directory, meta, seen))
    if added:
        (ROOT / CURATED).write_bytes((json.dumps(curated+added, ensure_ascii=False, indent=2)+"\n").encode())
    print(f"Verified additions: {len(added)}, RSS candidates quarantined: {len(pending)}")


if __name__ == "__main__":
    main()
