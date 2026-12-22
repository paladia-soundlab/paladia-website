/*
 * Checks js/content.js for mistakes before they reach the site.
 * GitHub runs this after every push. To run it yourself: node tools/check-content.js
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const problems = [];

function finish() {
  if (problems.length) {
    console.error("js/content.js needs fixing:\n" + problems.map((p) => "  - " + p).join("\n"));
    process.exit(1);
  }
  console.log("js/content.js looks good.");
}

// Width and height of a JPEG, read from the file itself
function jpegSize(file) {
  const b = fs.readFileSync(file);
  if (b.readUInt16BE(0) !== 0xffd8) return null;
  for (let i = 2; i + 9 < b.length && b[i] === 0xff; i += 2 + b.readUInt16BE(i + 2)) {
    const marker = b[i + 1];
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5) };
    }
  }
  return null;
}

function checkPhoto(photo, label) {
  if (!photo.src) return problems.push(`${label}: src is missing`);
  if (!photo.alt) problems.push(`${photo.src}: alt text is missing`);
  const file = path.join(root, photo.src);
  if (!fs.existsSync(file)) return problems.push(`${photo.src}: there is no such file`);
  const size = jpegSize(file);
  if (size && (photo.w !== size.w || photo.h !== size.h)) {
    problems.push(`${photo.src}: should say w: ${size.w}, h: ${size.h}`);
  }
}

function checkLink(url, label) {
  if (url && !/^https:\/\/\S+$/.test(url)) problems.push(`${label}: "${url}" should be a full https:// link`);
}

// 1. Can the file be read at all?
const sandbox = { window: {} };
try {
  vm.runInNewContext(read("js/content.js"), sandbox, { filename: "js/content.js" });
} catch (err) {
  const line = /content\.js:(\d+)/.exec(err.stack || "");
  problems.push(`${err.message}${line ? ` near line ${line[1]}` : ""}. Look for a missing comma or quote mark just before that.`);
  finish();
}
const C = sandbox.window.PALADIA || {};

// 2. Shows
(C.shows || []).forEach((s, i) => {
  const label = `Show ${i + 1} (${s.venue || "no venue"})`;
  const d = new Date(`${s.date}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s.date || "") || isNaN(d) || d.toISOString().slice(0, 10) !== s.date) {
    problems.push(`${label}: "${s.date}" is not a real date written YYYY-MM-DD`);
  }
  if (!s.venue) problems.push(`${label}: venue is missing`);
  if (!s.city) problems.push(`${label}: city is missing`);
  checkLink(s.ticketUrl, `${label} ticketUrl`);
  checkLink(s.infoUrl, `${label} infoUrl`);
});

// 3. Photos
if (C.bandPhoto) checkPhoto(C.bandPhoto, "bandPhoto");
(C.gallery || []).forEach((p, i) => {
  checkPhoto(p, `Gallery photo ${i + 1}`);
  const thumb = (p.src || "").replace("images/gallery/", "images/gallery/thumbs/");
  if (p.src && !fs.existsSync(path.join(root, thumb))) problems.push(`${thumb}: the small copy is missing`);
});

// 4. Links
(C.clips || []).forEach((c) => checkLink(c.url, `Clip "${c.title}"`));
((C.ep || {}).tracks || []).forEach((t) => checkLink(t.url, `Track "${t.title}"`));
const epk = (C.links || {}).epk;
if (epk && !fs.existsSync(path.join(root, epk))) problems.push(`${epk}: there is no such file`);

// 5. Things that must never be on the site
["js/content.js", "index.html"].forEach((file) => {
  const text = read(file);
  if (/(^|[^\d-])\(?\d{3}\)?[-. ]\d{3}[-. ]\d{4}(?!\d)/m.test(text)) problems.push(`${file}: there seems to be a phone number`);
  if (/soundcloud\.com\/\S*\/s-|secret_token=/i.test(text)) problems.push(`${file}: there is a private SoundCloud link`);
  if (/Paladia_EPK_2026/i.test(text)) problems.push(`${file}: it links to the bookers-only EPK`);
});

finish();
