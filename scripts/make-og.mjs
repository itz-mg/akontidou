/**
 * Generates the 1200x630 Open Graph share image at build time.
 *
 * Why generated instead of committed: the GitHub connector used for this
 * repo cannot push binary files, so the image is composed during
 * `npm run build` from the committed logo PNG and the brand colours
 * (slate #405159, mint #8cceaa). Pure Node (zlib only), no dependencies:
 * a minimal PNG decoder for the logo (8-bit RGBA, non-interlaced) and a
 * minimal PNG encoder for the output.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { deflateSync, inflateSync } from 'node:zlib';

const WIDTH = 1200;
const HEIGHT = 630;
const SLATE = [0x40, 0x51, 0x59];
const MINT = [0x8c, 0xce, 0xaa];

/* ---------------- PNG decode (logo) ---------------- */

function decodePng(buffer) {
  if (buffer.readUInt32BE(0) !== 0x89504e47) throw new Error('logo is not a PNG');
  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  let interlace = 0;
  const idat = [];
  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString('ascii', offset + 4, offset + 8);
    const data = buffer.subarray(offset + 8, offset + 8 + length);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
      interlace = data[12];
    } else if (type === 'IDAT') {
      idat.push(data);
    } else if (type === 'IEND') {
      break;
    }
    offset += 12 + length;
  }
  if (bitDepth !== 8 || colorType !== 6 || interlace !== 0) {
    throw new Error(`unsupported logo PNG (depth=${bitDepth} type=${colorType} interlace=${interlace})`);
  }
  const raw = inflateSync(Buffer.concat(idat));
  const bpp = 4;
  const stride = width * bpp;
  const pixels = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y += 1) {
    const filter = raw[y * (stride + 1)];
    const rowIn = y * (stride + 1) + 1;
    const rowOut = y * stride;
    for (let x = 0; x < stride; x += 1) {
      const left = x >= bpp ? pixels[rowOut + x - bpp] : 0;
      const up = y > 0 ? pixels[rowOut - stride + x] : 0;
      const upLeft = y > 0 && x >= bpp ? pixels[rowOut - stride + x - bpp] : 0;
      let value = raw[rowIn + x];
      if (filter === 1) value = (value + left) & 0xff;
      else if (filter === 2) value = (value + up) & 0xff;
      else if (filter === 3) value = (value + ((left + up) >> 1)) & 0xff;
      else if (filter === 4) {
        const p = left + up - upLeft;
        const pa = Math.abs(p - left);
        const pb = Math.abs(p - up);
        const pc = Math.abs(p - upLeft);
        value = (value + (pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft)) & 0xff;
      } else if (filter !== 0) {
        throw new Error(`unsupported PNG filter ${filter}`);
      }
      pixels[rowOut + x] = value;
    }
  }
  return { width, height, pixels };
}

/* ---------------- PNG encode (output) ---------------- */

const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();

function crc32(buffer) {
  let c = 0xffffffff;
  for (let i = 0; i < buffer.length; i += 1) {
    c = CRC_TABLE[(c ^ buffer[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, 'ascii');
  data.copy(out, 8);
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length);
  return out;
}

function encodePng(width, height, rgb) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // colour type RGB
  const stride = width * 3;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y += 1) {
    raw[y * (stride + 1)] = 0; // filter: none
    rgb.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

/* ---------------- Compose ---------------- */

export function makeOgImage(logoPath, outPath) {
  const logo = decodePng(readFileSync(logoPath));
  const canvas = Buffer.alloc(WIDTH * HEIGHT * 3);

  const setPixel = (x, y, [r, g, b]) => {
    if (x < 0 || y < 0 || x >= WIDTH || y >= HEIGHT) return;
    const i = (y * WIDTH + x) * 3;
    canvas[i] = r;
    canvas[i + 1] = g;
    canvas[i + 2] = b;
  };
  const fillRect = (x0, y0, w, h, colour) => {
    for (let y = y0; y < y0 + h; y += 1) {
      for (let x = x0; x < x0 + w; x += 1) setPixel(x, y, colour);
    }
  };

  fillRect(0, 0, WIDTH, HEIGHT, SLATE);

  // Thin mint frame.
  const inset = 30;
  const line = 3;
  fillRect(inset, inset, WIDTH - inset * 2, line, MINT);
  fillRect(inset, HEIGHT - inset - line, WIDTH - inset * 2, line, MINT);
  fillRect(inset, inset, line, HEIGHT - inset * 2, MINT);
  fillRect(WIDTH - inset - line, inset, line, HEIGHT - inset * 2, MINT);

  // Logo, scaled to fit comfortably inside the frame, centred a touch high.
  const targetW = 880;
  const scale = targetW / logo.width;
  const targetH = Math.round(logo.height * scale);
  const originX = Math.round((WIDTH - targetW) / 2);
  const originY = Math.round((HEIGHT - targetH) / 2) - 24;
  for (let y = 0; y < targetH; y += 1) {
    const srcY = Math.min(logo.height - 1, Math.floor(y / scale));
    for (let x = 0; x < targetW; x += 1) {
      const srcX = Math.min(logo.width - 1, Math.floor(x / scale));
      const i = (srcY * logo.width + srcX) * 4;
      const alpha = logo.pixels[i + 3] / 255;
      if (alpha === 0) continue;
      const cx = originX + x;
      const cy = originY + y;
      const j = (cy * WIDTH + cx) * 3;
      canvas[j] = Math.round(logo.pixels[i] * alpha + canvas[j] * (1 - alpha));
      canvas[j + 1] = Math.round(logo.pixels[i + 1] * alpha + canvas[j + 1] * (1 - alpha));
      canvas[j + 2] = Math.round(logo.pixels[i + 2] * alpha + canvas[j + 2] * (1 - alpha));
    }
  }

  // Mint accent bar under the logo.
  fillRect(Math.round(WIDTH / 2) - 110, originY + targetH + 34, 220, 8, MINT);

  writeFileSync(outPath, encodePng(WIDTH, HEIGHT, canvas));
}
