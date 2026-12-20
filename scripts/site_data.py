"""Shared packed-data schema, directory resolution and ranking rules."""
from collections import Counter, defaultdict
from fractions import Fraction
import json
from pathlib import Path
import re
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
APP, DIR, TL = (f"_split/{name}.final222-r5.js" for name in ("app-main", "data-dir", "data-tl"))
CSS = "assets/ux-enhance.css"
CURATED = "data/curated-deals.json"
FIELDS = ("date", "firm", "proj", "track", "cat", "round", "amt", "url")
FILTERS = [{"type": "dirRegion", "region": "macau"}, {"type": "recentMonths", "months": 12},
           {"type": "cats", "cats": ["robot", "chip"]}]
SNAPSHOT = re.compile(r'(<script type="application/json" (?:id="books-snapshot"|class="books-snapshot-el")>)(.*?)(?=</script>)', re.S)


def read(path):
    return (ROOT / path).read_text(encoding="utf8")


def compact(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"), allow_nan=False)


def segments(app):
    return json.loads(app[app.index("})([") + 3:app.rindex(");")])


def unpack(js):
    return json.loads(json.loads(js.rsplit(".textContent=", 1)[1].strip().removesuffix(";")))


def pack(js, data):
    return js.rsplit(".textContent=", 1)[0] + ".textContent=" + compact(compact(data)) + ";\n"


def name_key(name):
    return name.strip().casefold()


class Directory:
    def __init__(self, directory, timeline):
        self.names, self.logos, self.preferred = {}, {}, {}
        self.records = {}
        for row in directory["rows"]:
            rec = dict(zip(directory["keys"], row))
            firm = rec["zh"]
            self.records[firm] = rec
            en = rec.get("en") or ""
            self.names[name_key(firm)] = firm
            for alias in [en, *en.split("/")]:
                if alias.strip():
                    self.names.setdefault(name_key(alias), firm)
            if rec.get("logo"):
                self.logos.setdefault(rec["logo"].split("/")[-1], firm)
        for row in timeline["rows"]:
            if not row[10]:
                firm = self.resolve(row[1], row[8])
                self.names.setdefault(name_key(row[1]), firm)
                self.preferred.setdefault(firm, row[1])

    def resolve(self, name, logo=None):
        short = re.sub(r"\s*[（(][^（）()]*[)）]\s*$", "", name)
        firm = self.names.get(name_key(name)) or self.names.get(name_key(short)) or self.logos.get(logo)
        if not firm:
            raise ValueError(f"Unknown directory firm {name!r}")
        return firm

    def key(self, row):
        firm = self.names.get(name_key(row[1]), name_key(row[1])) if row[10] else self.resolve(row[1], row[8])
        return row[0], firm, name_key(row[2]), name_key(row[5] or "")

    def row(self, item):
        if not all(isinstance(item.get(k), str) and item[k].strip() for k in FIELDS):
            raise ValueError("Missing transaction field")
        if not re.fullmatch(r"\d{4}-(0[1-9]|1[0-2])", item["date"]):
            raise ValueError("Expected YYYY-MM")
        url = urlsplit(item["url"])
        if url.scheme != "https" or not url.hostname or url.username or re.search(r'[\x00-\x20"<>]', item["url"]):
            raise ValueError("Invalid primary source URL")
        firm = self.resolve(item["firm"])
        rec = self.records[firm]
        row = [item[k].strip() for k in FIELDS]
        row[1] = self.preferred.get(firm, row[1])
        logo = rec.get("logo")
        return row + [logo.split("/")[-1] if logo else None, rec["region"], None,
                      item.get("nature") or ("acquisition" if "收购" in row[5] else "equity")]


def merge(timeline, directory, curated):
    rows = timeline["rows"]
    seen = {directory.key(row) for row in rows}
    for item in curated:
        row = directory.row(item)
        key = directory.key(row)
        if key not in seen:
            rows.append(row)
            directory.preferred.setdefault(key[1], row[1])
            seen.add(key)


def usd(amount):
    value = amount or ""
    match = re.fullmatch(r"([$€£])(\d+(?:\.\d+)?)([BMK]?)\+?", value)
    if match:
        currency, number, unit = match.groups()
        return float(number) * {"B": 1e9, "M": 1e6, "K": 1e3, "": 1}[unit] * {
            "$": 1, "€": 1.08, "£": 1.27}[currency]
    match = re.match(r"[数近超]?(\d+(?:\.\d+)?)(亿|千万|万)", value)
    return float(match[1]) * {"亿": 1e8, "千万": 1e7, "万": 1e4}[match[2]] / 7.15 if match else 0


def ranks(rows, directory):
    # A follow-on is a later funding month than this firm's first entry.
    latest, amounts = {}, {}
    investors, first, spellings = defaultdict(set), defaultdict(dict), defaultdict(Counter)
    for row in rows:
        date, name, project, _, _, stage, amount = row[:7]
        if "收购" in (stage or ""):
            continue
        firm = directory.key(row)[1]
        investors[project].add(firm)
        if date > latest.get(project, ""):
            latest[project], amounts[project] = date, 0
        if date == latest[project]:
            amounts[project] = max(amounts[project], usd(amount))
        if not row[10]:
            first[firm][project] = min(date, first[firm].get(project, date))
            spellings[firm][name] += 1

    hot = {p for p in latest if len(investors[p]) >= 5 or amounts[p] >= 1e9}
    main, macau = [], []
    for firm, projects in first.items():
        rec = directory.records[firm]
        names = [firm, rec.get("en") or None, spellings[firm].most_common(1)[0][0]]
        count = len(projects)
        follow = sum(latest[p] > entry for p, entry in projects.items())
        hit = len(hot.intersection(projects))
        if count >= 5:
            main.append((names, count, follow, hit))
        if rec["region"] == "macau":
            macau.append([*names, count, follow, f"{100*follow/count:.1f}", hit,
                          f"{100*hit/count:.1f}", int(count >= 3)])

    def board(column):
        def score(entry):
            return Fraction(entry[column], entry[1]), entry[1]
        result, rank, last = [], 0, None
        for entry in sorted(main, key=score, reverse=True):
            names, count, *_ = entry
            if score(entry) != last:
                rank += 1
                last = score(entry)
            result.append([rank, *names, count, entry[column], f"{100*entry[column]/count:.1f}"])
        return result

    return {"follow": board(2), "hit": board(3), "macau": sorted(macau, key=lambda r: -r[3])}
