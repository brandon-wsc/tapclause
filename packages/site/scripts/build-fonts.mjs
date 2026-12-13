import { mkdirSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { FONT_CSS_RELATIVE_PATH, FONT_DIR_RELATIVE_PATH, FONT_MATRIX, MANIFEST_RELATIVE_PATH, glyphUniverse, siteRoot } from "./font-glyphs.mjs";

const outDir = join(siteRoot, FONT_DIR_RELATIVE_PATH);
const cssPath = join(siteRoot, FONT_CSS_RELATIVE_PATH);
const manifestPath = join(siteRoot, MANIFEST_RELATIVE_PATH);

const UA = "Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/120 Safari/537.36";

function slug(family) {
  return family.toLowerCase().replace(/ /g, "-");
}

async function fetchCss(family, weight, text) {
  const params = new URLSearchParams({
    family: `${family}:wght@${weight}`,
    text,
    display: "swap",
  });
  const res = await fetch(`https://fonts.googleapis.com/css2?${params}`, {
    headers: { "User-Agent": UA },
  });
  if (!res.ok) throw new Error(`css2 ${family} ${weight}: HTTP ${res.status}`);
  return res.text();
}

const CSS2_TEXT_PARAM_MAX_ENCODED_LENGTH = 4000;
const CJK_BLOCK_START = 0x2e80;

function chunkGlyphs(list) {
  const chunks = [];
  let current = [];
  let encodedLen = 0;
  for (const ch of list) {
    const len = encodeURIComponent(ch).length;
    if (current.length > 0 && encodedLen + len > CSS2_TEXT_PARAM_MAX_ENCODED_LENGTH) {
      chunks.push(current);
      current = [];
      encodedLen = 0;
    }
    current.push(ch);
    encodedLen += len;
  }
  if (current.length > 0) chunks.push(current);
  return chunks;
}

function unicodeRange(list) {
  const cps = list.map((ch) => ch.codePointAt(0)).sort((a, b) => a - b);
  const ranges = [];
  let start = cps[0];
  let end = cps[0];
  for (let i = 1; i < cps.length; i++) {
    if (cps[i] === end + 1) {
      end = cps[i];
    } else {
      ranges.push(start === end ? `U+${start.toString(16).toUpperCase()}` : `U+${start.toString(16).toUpperCase()}-${end.toString(16).toUpperCase()}`);
      start = end = cps[i];
    }
  }
  ranges.push(start === end ? `U+${start.toString(16).toUpperCase()}` : `U+${start.toString(16).toUpperCase()}-${end.toString(16).toUpperCase()}`);
  return ranges.join(", ");
}

const glyphs = glyphUniverse();
const text = glyphs.join("");
const latinGlyphs = glyphs.filter((ch) => ch.codePointAt(0) < CJK_BLOCK_START);

mkdirSync(outDir, { recursive: true });

const cssBlocks = [];
const manifestFonts = [];
let totalBytes = 0;

for (const { family, weights, subset } of FONT_MATRIX) {
  const chunks = chunkGlyphs(subset === "cjk" ? glyphs : latinGlyphs);
  for (const weight of weights) {
    let blockCount = 0;
    for (let idx = 0; idx < chunks.length; idx++) {
      const chunk = chunks[idx];
      const css = await fetchCss(family, weight, chunk.join(""));
      const blocks = css.match(/@font-face\s*\{[^}]*\}/g) ?? [];
      if (blocks.length === 0) throw new Error(`css2 ${family} ${weight}: no @font-face in response`);
      if (blocks.length > 1) throw new Error(`css2 ${family} ${weight}: returned ${blocks.length} @font-face blocks for one chunk — expected exactly one`);
      const url = blocks[0].match(/url\((https:[^)]+)\)/)?.[1];
      if (!url) throw new Error(`css2 ${family} ${weight}: no font url in block`);
      const suffix = chunks.length > 1 ? `-${idx + 1}` : "";
      const name = `${slug(family)}-${weight}${suffix}.woff2`;
      const res = await fetch(url, { headers: { "User-Agent": UA } });
      if (!res.ok) throw new Error(`download ${name}: HTTP ${res.status}`);
      const bytes = Buffer.from(await res.arrayBuffer());
      writeFileSync(join(outDir, name), bytes);
      totalBytes += bytes.length;
      manifestFonts.push({ family, weight, file: name, bytes: bytes.length });
      const rangeLine = chunks.length > 1 ? `\n  unicode-range: ${unicodeRange(chunk)};` : "";
      cssBlocks.push(`@font-face {
  font-family: "${family}";
  font-style: normal;
  font-weight: ${weight};
  font-display: swap;
  src: url("./fonts/${name}") format("woff2");${rangeLine}
}`);
      blockCount += 1;
    }
    console.log(`${family} ${weight}: ${blockCount} block(s)`);
  }
}

const expected = new Set(manifestFonts.map((f) => f.file));
for (const stale of readdirSync(outDir).filter((f) => f.endsWith(".woff2") && !expected.has(f))) {
  unlinkSync(join(outDir, stale));
  console.log(`pruned stale font: ${stale}`);
}

writeFileSync(cssPath, `${cssBlocks.join("\n")}\n`);
writeFileSync(
  manifestPath,
  JSON.stringify(
    {
      glyphs: text,
      fonts: manifestFonts,
    },
    null,
    2,
  ) + "\n",
);
console.log(`total: ${totalBytes} bytes across ${manifestFonts.length} files (${(totalBytes / 1024).toFixed(0)} KB)`);
