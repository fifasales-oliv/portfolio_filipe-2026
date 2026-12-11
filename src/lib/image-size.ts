// Reads the real pixel size of an image in /public at build time, so <img> tags can carry
// width/height and the browser reserves the right space before the file loads (no layout shift).
// Usage: width={imageSize(src).width} height={imageSize(src).height} (a spread would make
// Astro add a second class attribute). Handles PNG, JPEG, WebP, GIF and SVG.
import { readFileSync } from "node:fs";
import { join } from "node:path";

type Size = { width?: number; height?: number };

const cache = new Map<string, Size>();

export function imageSize(src: string): Size {
  const cached = cache.get(src);
  if (cached) return cached;

  let size: Size = {};
  try {
    const file = readFileSync(join(process.cwd(), "public", decodeURI(src.split(/[?#]/)[0])));
    size = read(file) ?? {};
  } catch {
    // Missing or unreadable file: leave the tag without dimensions rather than break the build
  }
  cache.set(src, size);
  return size;
}

function read(b: Buffer): Size | null {
  // PNG: IHDR right after the signature
  if (b.readUInt32BE(0) === 0x89504e47) {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  // GIF
  if (b.toString("ascii", 0, 3) === "GIF") {
    return { width: b.readUInt16LE(6), height: b.readUInt16LE(8) };
  }
  // WebP: lossy (VP8), lossless (VP8L) or extended (VP8X)
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const chunk = b.toString("ascii", 12, 16);
    if (chunk === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const bits = b.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    if (chunk === "VP8X") return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
    return null;
  }
  // JPEG: walk the segments to the first start-of-frame marker
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 0xff) return null;
      const marker = b[i + 1];
      const length = b.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
      }
      i += 2 + length;
    }
    return null;
  }
  // SVG: width/height in px (or unitless), else the viewBox
  const text = b.toString("utf8", 0, Math.min(b.length, 4096));
  const tag = text.match(/<svg\b[^>]*>/i)?.[0];
  if (tag) {
    const attr = (name: string) => tag.match(new RegExp(`\\s${name}="([\\d.]+)(px)?"`))?.[1];
    const w = attr("width");
    const h = attr("height");
    if (w && h) return { width: Math.round(+w), height: Math.round(+h) };
    const box = tag.match(/viewBox="[\d.\s,-]*?([\d.]+)[\s,]+([\d.]+)"/);
    if (box) return { width: Math.round(+box[1]), height: Math.round(+box[2]) };
  }
  return null;
}
