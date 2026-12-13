// scripts/generate-tutorial.mjs :
// Membuat screenshot untuk modal "Cara menggunakan" dari build statis (out/) dan mengukur area highlight.
// Pakai: npm run build && npm i --no-save puppeteer-core sharp
//        CHROME_PATH="/path/ke/chrome" node scripts/generate-tutorial.mjs
// Keluaran: public/tutorial/<id>.webp dan data/tutorialShots.json
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";
import sharp from "sharp";

const root = path.resolve("out");
const outDir = path.resolve("public/tutorial");
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".txt": "text/plain", ".png": "image/png", ".webp": "image/webp", ".ico": "image/x-icon" };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const f = path.join(root, p);
  const hit = [f, `${f}.html`, path.join(f, "index.html")].find((c) => c.startsWith(root) && fs.existsSync(c) && fs.statSync(c).isFile());
  if (!hit) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": types[path.extname(hit)] ?? "application/octet-stream" });
  fs.createReadStream(hit).pipe(res);
});
await new Promise((r) => server.listen(0, r));
const base = `http://localhost:${server.address().port}`;

fs.mkdirSync(outDir, { recursive: true });
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH, args: ["--no-sandbox"] });

const DESKTOP = { width: 1100, height: 760, deviceScaleFactor: 1.5 };
const MOBILE = { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
const RATIO = 1.6; // 16:10, sama dengan bingkai di modal

/** Rect elemen dalam koordinat halaman. */
const rectOf = (page, fn) => page.evaluate((src) => {
  const el = new Function(`return (${src})()`)();
  if (!el) return null;
  const list = Array.isArray(el) ? el : [el];
  const rs = list.map((e) => e.getBoundingClientRect());
  const x = Math.min(...rs.map((r) => r.left)) + scrollX;
  const y = Math.min(...rs.map((r) => r.top)) + scrollY;
  return { x, y, w: Math.max(...rs.map((r) => r.right)) + scrollX - x, h: Math.max(...rs.map((r) => r.bottom)) + scrollY - y };
}, fn.toString());

const byText = (sel, text) => `() => [...document.querySelectorAll('${sel}')].find((e) => e.textContent.trim().startsWith('${text}'))`;

const SHOTS = [
  { id: "beranda", url: "/", viewport: DESKTOP, clipW: 1052, clipX: 24,
    target: `() => [...document.querySelectorAll('tbody tr')].find((r) => r.textContent.startsWith('K05'))`,
    anchor: `() => document.querySelector('#kelompok-title')`, anchorOffset: -16 },
  { id: "ringkasan", url: "/kelompok/K05", viewport: DESKTOP, clipW: 928, clipX: 86,
    target: `() => [document.querySelector('nav[aria-label="Pindah kelompok"]'), document.querySelector('dl.grid')]`,
    anchor: `() => document.querySelector('h1')`, anchorOffset: -70, pad: 8 },
  { id: "alokasi", url: "/kelompok/K05", viewport: DESKTOP, clipW: 928, clipX: 86,
    target: `() => (${byText("#alokasi-title ~ div h3", "Full clone")})().parentElement.parentElement`,
    anchor: `() => document.querySelector('#alokasi-title')`, anchorOffset: -40, pad: 8 },
  { id: "checklist", url: "/kelompok/K05", viewport: DESKTOP, clipW: 928, clipX: 86,
    setup: async (page) => { await page.click("#step-login"); await new Promise((r) => setTimeout(r, 200)); },
    target: `() => document.querySelector('[aria-labelledby="phase-persiapan"]')`,
    anchor: `() => document.querySelector('#checklist-title')`, anchorOffset: -40, pad: 8 },
  { id: "ssh", url: "/kelompok/K05", viewport: DESKTOP, clipW: 928, clipX: 86,
    target: `() => document.querySelector('#ssh-title').closest('[data-slot=collapsible]')`,
    anchor: `() => document.querySelector('#cloudinit-title')`, anchorOffset: 200, pad: 6 },
  { id: "kendala", url: "/kelompok/K05", viewport: DESKTOP, clipW: 928, clipX: 86,
    target: `() => document.querySelector('#trouble-title').closest('[data-slot=collapsible]')`,
    anchor: `() => document.querySelector('#trouble-title')`, anchorOffset: -40, pad: 6 },
  { id: "lipat", url: "/kelompok/K05", viewport: DESKTOP, clipW: 928, clipX: 86,
    setup: async (page) => {
      for (const id of ["cloudinit-title", "ssh-title", "net-title"]) await page.click(`#${id} button`);
      await new Promise((r) => setTimeout(r, 500));
    },
    target: `() => ['cloudinit-title', 'ssh-title', 'net-title'].map((i) => document.getElementById(i).closest('[data-slot=collapsible]'))`,
    anchor: `() => document.querySelector('#cloudinit-title')`, anchorOffset: -60, pad: 6 },
  { id: "mobile", url: "/kelompok/K05", viewport: MOBILE, mobile: true,
    target: `() => document.querySelector('[role=tablist]')`, pad: 0 },
];

const manifest = {};
for (const s of SHOTS) {
  const page = await browser.newPage();
  await page.setViewport(s.viewport);
  await page.goto(base + s.url, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => { const f = document.querySelector('footer'); if (f) f.style.visibility = 'hidden'; });
  if (s.setup) await s.setup(page);
  const pad = s.pad ?? 0;
  const t = await rectOf(page, s.target);
  if (!t) throw new Error(`target tidak ditemukan: ${s.id}`);
  let clip;
  if (s.mobile) {
    clip = { x: 0, y: 0, width: s.viewport.width, height: s.viewport.height };
  } else {
    const a = await rectOf(page, s.anchor);
    const height = Math.round(s.clipW / RATIO);
    let y = Math.max(0, Math.round(a.y + s.anchorOffset));
    // pastikan target masuk bingkai
    if (t.y + t.h + pad > y + height) y = Math.round(t.y + t.h + pad + 16 - height);
    clip = { x: s.clipX, y: Math.max(0, y), width: s.clipW, height };
  }
  const buf = await page.screenshot({ clip, captureBeyondViewport: !s.mobile, type: "png" });
  const scale = s.viewport.deviceScaleFactor;
  const out = await sharp(buf).webp({ quality: 82 }).toBuffer();
  fs.writeFileSync(path.join(outDir, `${s.id}.webp`), out);
  const meta = await sharp(out).metadata();
  // highlight (persen), dipotong ke bingkai
  const x0 = Math.max(clip.x, t.x - pad), y0 = Math.max(clip.y, t.y - pad);
  const x1 = Math.min(clip.x + clip.width, t.x + t.w + pad), y1 = Math.min(clip.y + clip.height, t.y + t.h + pad);
  const r = (n) => Math.round(n * 100) / 100;
  manifest[s.id] = {
    width: meta.width, height: meta.height,
    highlight: { x: r(((x0 - clip.x) / clip.width) * 100), y: r(((y0 - clip.y) / clip.height) * 100), w: r(((x1 - x0) / clip.width) * 100), h: r(((y1 - y0) / clip.height) * 100) },
  };
  console.log(s.id, meta.width + "x" + meta.height, `${Math.round(out.length / 1024)}KB`, JSON.stringify(manifest[s.id].highlight), "scale", scale);
  await page.close();
}
fs.writeFileSync(path.resolve("data/tutorialShots.json"), JSON.stringify(manifest, null, 2) + "\n");
await browser.close();
server.close();
