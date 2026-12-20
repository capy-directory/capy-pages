"""Offline release gate. Never writes the site and needs no network or Git history."""
import hashlib
import json
import math
import re
import subprocess
from xml.etree import ElementTree as ET

from rebuild_site_data import build, VERSION, DATE
from site_data import (APP, CSS, CURATED, DIR, FILTERS, ROOT, SNAPSHOT, TL,
                       Directory, compact, ranks, read, segments, unpack)


def require(condition, message):
    if not condition:
        raise ValueError(message)


def check_frozen(rows, parts):
    original = hashlib.sha256(compact(rows[:2768]).encode()).hexdigest()
    require(original == "d0a9084645abb0f4606dd10b4f59ce6080fae4f5514b689216c80f08252efde6",
            "Original timeline changed")
    token = (ROOT / "8f487a985c3b88e717b6223348fe7397.txt").read_bytes()
    require(token == b"6841f59a2f22e8321fb7dd06f30dd1e526c5c874" and
            hashlib.sha1(token).hexdigest() == "382afda02c66ac4428a80cb13755cedd48f3e45e",
            "WeChat verification changed")
    require('var ce="https://investor-backend.capy-ai.workers.dev"' in "".join(parts), "OAuth endpoint changed")
    articles = b"".join(b"\0".join(re.findall(rb"<article\b.*?</article>", p.read_bytes(), re.S))
                        for p in sorted((ROOT / "blog").glob("*/**/*.html")))
    require(hashlib.sha256(articles).hexdigest() == "2f4e7b92b0354a9660c3d9f4a841b302a2c6f94331473ba99f6a7602cb632a44",
            "Historical blog articles changed")
    require(read("CNAME").strip() == "capy.top", "Incorrect CNAME")
    for path in ROOT.rglob("*"):
        if ".git" in path.parts or "__pycache__" in path.parts or not path.is_file():
            continue
        require(path.name != "pending-review.json", "Pending review must stay outside the site")
        if path.suffix in (".js", ".html", ".xml", ".css", ".txt", ".json", ".webmanifest", ".md"):
            data = path.read_bytes().lower()
            require(b"www." + b"capy.top" not in data and b"ai." + b"capy-ai.workers.dev" not in data,
                    f"Noncanonical domain in {path}")


def check_graph(parts, home, runtime):
    layouts = json.loads(parts[8].split("=", 1)[1].strip().removesuffix(";"))
    secondary = {k: v for k, v in layouts.items() if not k.startswith("all|")}
    require(hashlib.sha256(compact(secondary).encode()).hexdigest() ==
            "eb9949ed4923dc3f809accb39ceaf8e6ec0745736ef8ac3c2759d858dd37149d", "Changed secondary layouts")
    require([k for k in layouts if k.startswith("all|")] == [runtime["key"]], "Stale top 40")
    layout = layouts[runtime["key"]]
    require(len(layout["p"]) == 40 and len(layout["f"]) == len(runtime["layout"]["f"]), "Wrong graph size")
    nodes = []
    for kind, name, radius in runtime["circles"]:
        x, y = layout[kind][name]
        require((x, y) != (0, 0) and radius <= x <= 2160-radius and radius <= y <= 1152-radius,
                f"Missing/outside canvas: {name}")
        for a, b, other in nodes:
            require(math.hypot(x-a, y-b) >= radius+other, f"Overlapping node: {name}")
        nodes.append((x, y, radius))
    svg = ET.fromstring(home.split("<!--PRERENDER:bubble-->")[1].split("<!--/PRERENDER:bubble-->")[0])
    x, y, w, h = map(float, svg.attrib["viewBox"].split())
    require(svg.get("id") == "bubble-prerender" and len(svg.findall("{*}line")) == runtime["links"], "Wrong edges")
    circles = [tuple(float(c.get(k)) for k in ("cx", "cy", "r")) for c in svg.findall("{*}circle")]
    require(circles == nodes and len(svg.findall("{*}text")) == len(nodes), "SVG nodes differ from layout")
    require(all(x+r <= a <= x+w-r and y+r <= b <= y+h-r for a, b, r in nodes), "Clipped SVG")
    print(f"Validated {len(nodes)} nodes at 1.8x, zero missing nodes or overlaps")


def check_counts(home, parts, timeline, directory):
    rows = timeline["rows"]
    n = len(rows)
    acq = sum("收购" in (row[5] or "") for row in rows)
    require(home.count(f"{n:,} 条实时出手动态") == 4 and f"{n:,} 条带来源出手记录" in home
            and f"{n:,} deal records (CSV)" in home, "Home count mismatch")
    for mode, value in (("inv", n-acq), ("acq", acq)):
        require(f'id="tl-mode-{mode}-n">{value}</span>' in home, f"Wrong {mode} count")
    lookup = Directory(directory, timeline)
    keys = {lookup.key(row) for row in rows}
    require(all(lookup.key(lookup.row(item)) in keys for item in json.loads(read(CURATED))), "Missing curated deals")
    rank = json.JSONDecoder().raw_decode(parts[14].split("var RANK_DATA=", 1)[1])[0]
    require(all(rank.values()) and rank == ranks([r for r in rows if "收购" not in (r[5] or "")], lookup),
            "Stale or acquisition-contaminated ranks")
    extra = unpack(read(DIR).split("\n", 1)[0])
    extra["zh"] = dict(re.findall(r'(rank(?:Method|Macau)Note):"([^"]+)"', parts[5]))
    region = sum(r["region"] == "macau" for r in lookup.records.values())
    for lang in ("zh", "en", "ja", "ko", "pt"):
        total = str(n) if lang == "zh" else f"{n:,}".replace(",", "." if lang == "pt" else ",")
        require(total in extra[lang]["rankMethodNote"], f"{lang} method count")
        require(re.findall(r"\d+", extra[lang]["rankMacauNote"]) == [str(region), str(len(rank["macau"]))],
                f"{lang} Macau count")
    dates = re.findall(DATE + r"(?=\.csv)", parts[5] + read(DIR))
    require(len(dates) == 10 and len(set(dates)) == 1, "CSV date mismatch")
    day = dates[0]
    agent = json.loads(read(".well-known/agent.json"))
    require(f"{n} deal records" in agent["description"] and agent["updated"] == day, "Agent metadata")
    require(read("llms.txt").count(f"{n} records (as of {day})") == 2, "LLM metadata")
    require(f"{n} deal records ({day})" in read("SKILL.md"), "Skill metadata")
    require(f"{n:,} 条实时出手动态" in read("blog/index.html") and f"{n:,} 条</a>" in read("token/index.html"),
            "Blog/token counts")
    for path in ("blog/index.html", "token/index.html"):
        require(f'<meta itemprop="dateModified" content="{day}"' in read(path), f"{path} date")
    books = [json.loads(m[2]) for m in SNAPSHOT.finditer(home)]
    require([b["filter"] for b in books[1:]] == FILTERS, "Snapshot filters changed")
    require([len(b["deals"]) for b in books] == [40, 8, 8, 8] and
            {k: len(v) for k, v in books[0]["boards"].items()} == dict(projects=10, firms=10, sectors=10),
            "Incomplete snapshots")
    for book in books:
        require(book["generatedAt"].startswith(day+"T"), "Snapshot date")
        for deal in book["deals"]:
            require(rows[deal["i"]][:6] == [deal[k] for k in "dfptcr"] and "收购" not in (deal["r"] or ""),
                    "Invalid snapshot deal reference")


def main():
    require((ROOT / "index.html").read_bytes() == (ROOT / "space/index.html").read_bytes(), "Home mirror differs")
    home = read("index.html")
    parts, timeline, directory = segments(read(APP)), unpack(read(TL)), unpack(read(DIR))
    require(len(parts) == 21, "Expected 21 app segments")
    for source in parts:
        require(source.strip(), "Empty runtime segment")
        subprocess.run(["node", "--check", "-"], input=source.encode(), check=True)
    for path in (APP, DIR, TL, "sw.js"):
        subprocess.run(["node", "--check", path], cwd=ROOT, check=True)
    print("Syntax OK: 21 segments, app wrapper, both data files and worker")
    check_frozen(timeline["rows"], parts)
    check_counts(home, parts, timeline, directory)
    css = read(CSS)
    require(not re.search(r"(?m)^:focus-visible\s*\{|box-shadow:[^;}]*#fff", css)
            and all(s in css for s in (".hero-search input", "#hero-ask-input", ".dsc-searchbox input",
                                       ".assistant-form input", ".dsc-searchbox:focus-within", "box-shadow: none")),
            "Search focus styles")
    require(".search:focus{outline:0;border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}"
            in read("_split/main.final222-r5.css"), "Lost directory accent focus")
    require("data-pre=" not in re.search(r'<div id="hot-cards"[^>]*>', home)[0], "Blocked hot-card hydration")
    versions = [v for _, v in VERSION.findall(home)]
    require(len(versions) == 4 and len(set(versions)) == 1 and int(versions[0]) >= 225, "Asset versions")
    caches = re.findall(r'const CACHE_[A-Z]+ = "capy-\w+-v(\d+)"', read("sw.js"))
    require(len(caches) == 2 and len(set(caches)) == 1 and int(caches[0]) >= 10, "Cache versions")
    expected, runtime = build()
    check_graph(parts, home, runtime)
    for path, value in expected.items():
        require((ROOT / path).read_bytes() == value.encode(), f"Stale generated file: {path}")
    print("PASS: site invariants and byte-for-byte regeneration")


if __name__ == "__main__":
    main()
