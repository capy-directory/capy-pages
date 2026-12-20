"""Build all public artifacts in memory before writing any changed files."""
import argparse
from datetime import date, datetime, timedelta, timezone
from hashlib import sha256
import json
import re
import subprocess

from site_data import (APP, CSS, CURATED, DIR, FILTERS, ROOT, SNAPSHOT, TL,
                       Directory, compact, merge, pack, ranks, read, segments, unpack)

ASSETS = (DIR, TL, APP, CSS)
VERSION = re.compile(r'(/(?:' + "|".join(map(re.escape, ASSETS)) + r'))(?:\?v=final(\d+))?(?=")')
DATE = r"\d{4}-\d{2}-\d{2}"


def replace(text, pattern, replacement, expected=1):
    result, n = re.subn(pattern, replacement, text, flags=re.S)
    if n != expected:
        raise ValueError(f"Expected {expected} matches, got {n} for {pattern!r}")
    return result


def update_note(note, name, lang, counts):
    total, region, active = counts
    if name == "rankMacauNote":
        numbers = iter([region, active])
        return replace(note, r"\d+", lambda m: str(next(numbers)), 2)
    number = str(total) if lang == "zh" else f"{total:,}".replace(",", "." if lang == "pt" else ",")
    return re.sub(r"\d[\d.,]*", number, note, count=1)


def translations(parts, js, counts, day):
    first, rest = js.split("\n", 1)
    extra = unpack(first)
    for lang in ("en", "ja", "ko", "pt"):
        for name in ("rankMacauNote", "rankMethodNote"):
            extra[lang][name] = update_note(extra[lang][name], name, lang, counts)
        for name in ("csvFileAll", "csvFileCurrent"):
            extra[lang][name] = replace(extra[lang][name], DATE + r"(?=\.csv)", day)
    for name in ("rankMacauNote", "rankMethodNote"):
        parts[5] = replace(parts[5], rf'({name}:")([^"]+)"',
                           lambda m: m[1] + update_note(m[2], name, "zh", counts) + '"')
    parts[5] = replace(parts[5], DATE + r"(?=\.csv)", day, 2)
    return pack(first, extra) + rest


def render(parts, directory, timeline, home, day):
    saved = [json.loads(m[2]) for m in SNAPSHOT.finditer(home)]
    filters = [s["filter"] for s in saved[1:]]
    if filters != FILTERS or "filter" in saved[0]:
        raise ValueError("Unexpected snapshot filters")
    request = dict(parts=parts, directory=directory, timeline=timeline, filters=filters,
                   meta=json.loads(read("data/project-meta.json")), stamp=day+"T00:00:00+08:00")
    result = subprocess.run(["node", "scripts/render_runtime_artifacts.mjs"], cwd=ROOT,
                            input=compact(request).encode(), stdout=subprocess.PIPE, check=True, timeout=60)
    return json.loads(result.stdout)


def update_home(home, runtime, total, acq, day):
    for key, value in (("inv", total-acq), ("acq", acq)):
        home = replace(home, rf'(id="tl-mode-{key}-n">)\d+', lambda m: m[1]+str(value))
    home = replace(home, r'("dateModified":\s*")' + DATE, lambda m: m[1]+day, 3)
    home = replace(home, r'<div id="hot-cards"[^>]*>',
                   lambda m: re.sub(r' data-(?:pre|phash)="[^"]+"', "", m[0]))
    for name, field in (("hot", "hot"), ("bubble", "svg")):
        home = replace(home, f"(<!--PRERENDER:{name}-->).*?(<!--/PRERENDER:{name}-->)",
                       lambda m: m[1] + runtime[field] + m[2])
    snapshots = iter(runtime["snapshots"])
    return replace(home, SNAPSHOT.pattern, lambda m: m[1] + compact(next(snapshots)).replace("<", r"\u003c"), 4)


def pages(home, total, day):
    result = {}
    for path, source, n in (("index.html", home, 6), ("blog/index.html", read("blog/index.html"), 1),
                            ("token/index.html", read("token/index.html"), 1)):
        result[path] = replace(source, r"[\d,]+(?= 条实时出手动态| 条带来源出手记录| deal records \(CSV\)| 条</a>)",
                               f"{total:,}", n)
        if path != "index.html":
            result[path] = replace(result[path], r'(<meta itemprop="name" [^>]+>)(?:\s*<meta itemprop="dateModified" [^>]+>)?',
                                   lambda m: m[1] + f'\n  <meta itemprop="dateModified" content="{day}" />')
    result["SKILL.md"] = replace(read("SKILL.md"), r"\d+ deal records \("+DATE+r"\)", f"{total} deal records ({day})")
    agent = json.loads(read(".well-known/agent.json"))
    agent["description"] = replace(agent["description"], r"\d+ deal records", f"{total} deal records")
    agent["updated"] = day
    result[".well-known/agent.json"] = json.dumps(agent, ensure_ascii=False, indent=2) + "\n"
    result["llms.txt"] = replace(read("llms.txt"), r"a live deal timeline(?: of \d+ records \(as of "+DATE+r"\))?",
                                 f"a live deal timeline of {total} records (as of {day})", 2)
    return result


def version(files):
    # Ignore version strings themselves when hashing to avoid a feedback loop.
    html, sw = files["index.html"], read("sw.js")
    matches = VERSION.findall(html)
    if sorted(path[1:] for path, _ in matches) != sorted(ASSETS):
        raise ValueError("Missing or repeated versioned asset")
    content = files | {CSS: read(CSS), "index.html": VERSION.sub(r"\1", html)}
    digest = sha256(compact(sorted(content.items())).encode()).hexdigest()
    marker = "// Site SHA-256: " + digest
    if marker not in sw:
        current = max(int(v or 0) for _, v in matches)
        files["index.html"] = VERSION.sub(lambda m: m[1] + f"?v=final{current+1}", html)
        sw = replace(sw, r'(const CACHE_(?:STATIC|SHELL) = "capy-(?:static|shell)-v)(\d+)',
                     lambda m: m[1] + str(int(m[2])+1), 2)
        sw = marker + "\n" + re.sub(r"^// Site SHA-256: [a-f0-9]+\n", "", sw)
    files["sw.js"] = sw
    files["space/index.html"] = files["index.html"]


def build(day=None):
    app, js, tl, home = map(read, (APP, DIR, TL, "index.html"))
    parts, directory, timeline = segments(app), unpack(js), unpack(tl)
    lookup = Directory(directory, timeline)
    rows = timeline["rows"]
    old = len(rows)
    merge(timeline, lookup, json.loads(read(CURATED)))
    if not day:
        day = (datetime.now(timezone(timedelta(hours=8))).date().isoformat() if len(rows) != old
               else re.search(DATE + r"(?=\.csv)", parts[5])[0])
    boards = ranks(rows, lookup)
    counts = (len(rows), sum(r["region"] == "macau" for r in lookup.records.values()), len(boards["macau"]))
    js = translations(parts, js, counts, day)
    runtime = render(parts, directory, timeline, home, day)
    parts[7] = runtime["segment"]
    layouts = json.loads(parts[8].split("=", 1)[1].strip().removesuffix(";"))
    layouts = {runtime["key"]: runtime["layout"], **{k: v for k, v in layouts.items() if not k.startswith("all|")}}
    parts[8] = "\nwindow.__bakedBubbleLayouts=" + compact(layouts) + ";\n"
    prefix, tail = parts[14].split("var RANK_DATA=", 1)
    end = json.JSONDecoder().raw_decode(tail)[1]
    parts[14] = prefix + "var RANK_DATA=" + compact(boards) + tail[end:]
    app = app[:app.index("})([")+3] + compact(parts) + app[app.rindex(");"):]
    acq = sum("收购" in (row[5] or "") for row in rows)
    files = pages(update_home(home, runtime, len(rows), acq, day), len(rows), day)
    files.update({DIR: js, TL: pack(tl, timeline), APP: app})
    version(files)
    print(f"{len(rows)} deals (+{len(rows)-old}), {len(rows)-acq} investments, {acq} acquisitions")
    print("Ranks:", {k: len(v) for k, v in boards.items()})
    print("Hot:", ", ".join(runtime["hotNames"]))
    print(f"Graph: 40 projects, {len(runtime['layout']['f'])} firms, {runtime['links']} links")
    return files, runtime


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--date", type=lambda value: date.fromisoformat(value).isoformat())
    files, _ = build(parser.parse_args().date)
    changed = []
    for path, text in files.items():
        if (ROOT / path).read_bytes() != text.encode():
            (ROOT / path).write_bytes(text.encode())
            changed.append(path)
    print("Updated:", ", ".join(changed) or "none")
