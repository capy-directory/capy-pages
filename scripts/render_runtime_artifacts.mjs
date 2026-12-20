// JSON in/out over stdin. Execute the shipped data decoders and renderers without a browser.
import {readFileSync} from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";

const {parts, directory, timeline, meta, filters, stamp} = JSON.parse(readFileSync(0, "utf8"));
const cards = {dataset: {}, addEventListener() {}};
const elements = {
  "hot-cards": cards,
  "dir-records-json": {textContent: JSON.stringify(directory)},
  "tl-deals-json": {textContent: JSON.stringify(timeline)},
};
const context = vm.createContext({
  document: {getElementById: id => elements[id] ?? null},
  window: {},
});
const run = code => vm.runInContext(code, context, {timeout: 5000});
function between(source, start, end) {
  const i = source.indexOf(start), j = source.indexOf(end, i + start.length);
  assert(i >= 0 && j > i, "Missing runtime boundaries: " + start + " ... " + end);
  return source.slice(i, j);
}

// Read the original JS literals once, then splice in JSON, never raw user input.
let segment = parts[7];
const sitesText = between(segment, "PROJ_SITES=", ",HOT_CHIP_CAP=").slice("PROJ_SITES=".length);
const hotText = between(segment, "const HOT_PROJECTS=", ",BUBBLE_COLORS=").slice("const HOT_PROJECTS=".length);
const sites = run("(" + sitesText + ")"), hot = run(hotText);
for (const [name, {site, ...info}] of Object.entries(meta)) {
  assert(/^https:\/\//.test(site) && /^https:\/\//.test(info.source));
  sites[name] = site;
  const investors = timeline.rows.filter(r => r[2] === name && r[0] === info.date).map(r => r[1]);
  let project = hot.find(p => p.name === name);
  if (!project) hot.push(project = {name});
  Object.assign(project, info, {investors, backers: investors});
}
segment = segment.replace(sitesText, () => JSON.stringify(sites)).replace(hotText, () => JSON.stringify(hot));
run(parts[5]);
run(parts[11]); // includes the lazy __tl.deals getter and localized round labels
const section = (start, end) => between(segment, start, end);
run([
  section("const records=", "let recL10nAttached"),
  section("function escapeHtml(", "const L10N_ORDER"),
  section("const DEAL_SRC_SVG=", "function renderPulse("),
  section("function fmtHotAmount(", "function renderBubbleTabs("),
].join("\n"));
const graph = run("renderHotCards(); buildBubbleGraph()");
const hotNames = run("bubbleProjectPool().slice().sort((a,b)=>b.score-a.score||b.firmCount-a.firmCount||b.maxAmtUSD-a.maxAmtUSD).slice(0,6).map(p=>p.name)");
assert.equal(graph.projects.length, 40);
assert.equal((cards.innerHTML.match(/<article /g) || []).length, 6);

const books = parts[17];
const snapshots = run("const W=10;" +
  between(books, "function q(e)", "function J(e,t)") +
  between(books, "function __ib()", "var A=__ib()") +
  `(() => {
    const {deals, firms} = __ib();
    const rows = deals.filter(d => !/收购/.test(d.r)).sort((a,b) => b.d.localeCompare(a.d));
    const generatedAt = ${JSON.stringify(stamp)};
    return [{generatedAt, deals: rows.slice(0,40), boards: Be(deals, firms)},
      ...${JSON.stringify(filters)}.map(filter => {
        const selected = De(rows, firms, filter);
        return {generatedAt, filter, deals: (selected.length ? selected : rows).slice(0,8), fallback: !selected.length};
      })];
  })()`);

// Place the largest projects throughout the shared world, then start each investor
// near its backers' centroid. Resolve circle constraints with a uniform spatial grid.
const W = 2160, H = 1152;
const nodes = [...graph.projects, ...graph.firms];
function pack() {
  let seed = 42;
  const random = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 2**32;
  for (const node of nodes) {
    node.r = Math.round(node.r * 18) / 10;
    node.x = random() * W;
    node.y = random() * H;
    if (node.projects) {
      for (const axis of ["x", "y"]) {
        const mean = node.projects.reduce((s, p) => s + p[axis], 0) / node.projects.length;
        node[axis] = .25 * node[axis] + .75 * mean;
      }
    }
  }
  const clamp = n => {
    n.x = Math.max(n.r, Math.min(W - n.r, n.x));
    n.y = Math.max(n.r, Math.min(H - n.r, n.y));
  };
  // Each cell is wider than the maximum scaled diameter + padding.
  const stride = 12, cells = Array.from({length: 84}, () => []);
  for (let pass = 0; pass < 12000; pass++) {
    for (const cell of cells) cell.length = 0;
    let worst = 0;
    const gap = pass < 1500 ? 2 : pass < 4000 ? 0.8 : 0.3;
    for (const a of nodes) {
      clamp(a);
      const cell = (1 + Math.floor(a.y / 252)) * stride + 1 + Math.floor(a.x / 252);
      for (let k = cell - stride; k <= cell + stride; k += stride) {
        for (let j = k - 1; j <= k + 1; j++) {
          for (const b of cells[j]) {
            const dx = a.x - b.x, dy = a.y - b.y, min = a.r + b.r + gap;
            const d2 = dx * dx + dy * dy;
            if (d2 >= min * min) continue;
            const d = Math.sqrt(d2);
            worst = Math.max(worst, min - d);
            const scale = .6 * (min - d) / d;
            a.x += scale * dx; a.y += scale * dy;
            b.x -= scale * dx; b.y -= scale * dy;
          }
        }
      }
      cells[cell].push(a);
    }
    if (worst < gap / 4) break;
  }
  for (const n of nodes) {
    clamp(n);
    n.x = +n.x.toFixed(2);
    n.y = +n.y.toFixed(2);
  }
  nodes.forEach((a, i) => {
    assert(a.x >= a.r && a.y >= a.r && a.x <= W-a.r && a.y <= H-a.r);
    for (const b of nodes.slice(i+1))
      assert(Math.hypot(a.x-b.x, a.y-b.y) >= a.r+b.r, "Collision " + a.id + "/" + b.id);
  });
}
pack();
const key = "all|" + graph.projects.map(p => p.name).join("~");
const layout = {p: Object.create(null), f: Object.create(null)};
const circles = nodes.map(n => {
  const type = n.kind === "project" ? "p" : "f", name = n.name || n.rec.zh || n.rec.en;
  assert(name && !layout[type][name], "Non-unique layout key: " + name);
  layout[type][name] = [n.x, n.y];
  return [type, name, n.r];
});

function svg() {
  const escape = run("escapeHtml");
  const bounds = axis => [Math.min(...nodes.map(n=>n[axis]-n.r))-18, Math.max(...nodes.map(n=>n[axis]+n.r))+18];
  const [left,right] = bounds("x"), [top,bottom] = bounds("y");
  const width = Math.max(right-left, (bottom-top)*W/H), height = width*H/W;
  const view = [(left+right-width)/2, (top+bottom-height)/2, width, height].map(x=>x.toFixed(2)).join(" ");
  const out = [`<svg id="bubble-prerender" xmlns="http://www.w3.org/2000/svg" viewBox="${view}" preserveAspectRatio="xMidYMid meet" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none" aria-hidden="true">`];
  for (const {p,f,tier} of graph.links)
    out.push(`<line x1="${p.x}" y1="${p.y}" x2="${f.x}" y2="${f.y}" stroke="currentColor" stroke-opacity="${[.09,.16,.26][tier]}" stroke-width="1.4"/>`);
  for (const n of nodes) {
    const color = n.color || (n.inList ? "#80948f" : "#91949b");
    const label = n.name || n.label, size = n.name ? Math.round(n.r*.21) : 11;
    const cap = Math.floor(n.r*1.64/size);
    let text = "", units = 0;
    for (const c of label) {
      units += c.charCodeAt(0) > 255 ? 1 : .6;
      if (units > cap) { text = text.slice(0,-1) + "…"; break; }
      text += c;
    }
    out.push(`<circle cx="${n.x}" cy="${n.y}" r="${n.r}" stroke="${color}" stroke-width="1.4" fill="${color}" fill-opacity="${n.name ? .28 : .14}"><title>${escape(label)}</title></circle>`,
      `<text x="${n.x}" y="${n.y}" text-anchor="middle" dominant-baseline="central" font-size="${size}" font-weight="${n.name ? 700 : 500}" fill="currentColor">${escape(text)}</text>`);
  }
  return out.join("") + "</svg>";
}
process.stdout.write(JSON.stringify({segment, key, layout, circles, links: graph.links.length,
  svg: svg(), hot: cards.innerHTML, hotNames, snapshots}, (_, value) => value === undefined ? null : value));
