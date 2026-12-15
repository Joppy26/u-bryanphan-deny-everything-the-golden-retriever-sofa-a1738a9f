// Deny Everything: The Golden Retriever Sofa Cushion Contest
// Deterministic, dependency-free: draws a 1024x1024 editorial cartoon
// into a pixel buffer and encodes it as a PNG with a tiny pure-TS encoder.
import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const W = 1024;
const H = 1024;
const px = new Uint8Array(W * H * 3);

type RGB = [number, number, number];
const INK: RGB = [58, 38, 28];
const WALL: RGB = [250, 231, 196];
const WALL_D: RGB = [244, 214, 168];
const FLOOR: RGB = [196, 138, 92];
const FLOOR_D: RGB = [176, 118, 74];
const SOFA: RGB = [38, 128, 130];
const SOFA_D: RGB = [27, 99, 103];
const SOFA_L: RGB = [64, 158, 158];
const FABRIC: RGB = [46, 143, 143];
const FLUFF: RGB = [255, 253, 247];
const FLUFF_S: RGB = [232, 226, 214];
const GOLD: RGB = [232, 168, 76];
const GOLD_D: RGB = [198, 128, 48];
const GOLD_L: RGB = [248, 205, 130];
const CREAM: RGB = [255, 240, 214];
const NOSE: RGB = [46, 32, 28];
const PINK: RGB = [238, 150, 150];

function set(x: number, y: number, c: RGB): void {
  x = Math.round(x); y = Math.round(y);
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const i = (y * W + x) * 3;
  px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2];
}
function rect(x0: number, y0: number, x1: number, y1: number, c: RGB): void {
  for (let y = Math.max(0, y0); y < Math.min(H, y1); y++)
    for (let x = Math.max(0, x0); x < Math.min(W, x1); x++) set(x, y, c);
}
function ellipse(cx: number, cy: number, rx: number, ry: number, c: RGB): void {
  for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
    for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1) set(x, y, c);
    }
}
function ellipseOut(cx: number, cy: number, rx: number, ry: number, c: RGB, t = 7): void {
  ellipse(cx, cy, rx + t, ry + t, INK);
  ellipse(cx, cy, rx, ry, c);
}
function rrect(x0: number, y0: number, x1: number, y1: number, r: number, c: RGB): void {
  rect(x0 + r, y0, x1 - r, y1, c);
  rect(x0, y0 + r, x1, y1 - r, c);
  ellipse(x0 + r, y0 + r, r, r, c); ellipse(x1 - r, y0 + r, r, r, c);
  ellipse(x0 + r, y1 - r, r, r, c); ellipse(x1 - r, y1 - r, r, r, c);
}
function rrectOut(x0: number, y0: number, x1: number, y1: number, r: number, c: RGB, t = 7): void {
  rrect(x0 - t, y0 - t, x1 + t, y1 + t, r + t, INK);
  rrect(x0, y0, x1, y1, r, c);
}
function line(x0: number, y0: number, x1: number, y1: number, c: RGB, t = 6): void {
  const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (let i = 0; i <= steps; i++)
    ellipse(x0 + ((x1 - x0) * i) / steps, y0 + ((y1 - y0) * i) / steps, t / 2, t / 2, c);
}
function poly(pts: [number, number][], c: RGB): void {
  const ys = pts.map((p) => p[1]);
  for (let y = Math.min(...ys); y <= Math.max(...ys); y++) {
    const xs: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
      if ((ay <= y && by > y) || (by <= y && ay > y))
        xs.push(ax + ((y - ay) / (by - ay)) * (bx - ax));
    }
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2)
      for (let x = Math.ceil(xs[i]); x <= xs[i + 1]; x++) set(x, y, c);
  }
}
function polyOut(pts: [number, number][], c: RGB, t = 7): void {
  poly(pts, c);
  for (let i = 0; i < pts.length; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
    line(ax, ay, bx, by, INK, t);
  }
}
// Deterministic PRNG so every run is byte-identical.
let seed = 1738;
function rnd(): number {
  seed = (seed * 1103515245 + 12345) & 0x7fffffff;
  return seed / 0x7fffffff;
}
function fluffBlob(cx: number, cy: number, r: number): void {
  ellipse(cx, cy + r * 0.18, r, r * 0.72, FLUFF_S);
  ellipse(cx - r * 0.45, cy, r * 0.62, r * 0.55, FLUFF);
  ellipse(cx + r * 0.45, cy, r * 0.62, r * 0.55, FLUFF);
  ellipse(cx, cy - r * 0.32, r * 0.66, r * 0.58, FLUFF);
}

// The joke lands because the dog sits like royalty in the wreckage, calmly refusing to acknowledge the cushion exploded around it.
// ---- Room ----
rect(0, 0, W, 760, WALL);
rect(0, 760, W, H, FLOOR);
for (let i = 0; i < 7; i++) rect(0, 792 + i * 34, W, 796 + i * 34, FLOOR_D);
rect(0, 748, W, 762, WALL_D);
// Crooked picture frame: even the wall art has given up.
polyOut([[96, 92], [300, 70], [318, 252], [112, 276]], [255, 248, 232], 8);
poly([[128, 112], [282, 94], [296, 232], [142, 252]], [168, 205, 220]);
ellipse(212, 172, 44, 34, [120, 178, 120]);
ellipse(180, 196, 56, 26, [96, 158, 104]);
// Window light patch on the right.
poly([[760, 60], [962, 60], [962, 330], [760, 330]], [255, 244, 205]);
rrectOut(752, 52, 970, 338, 10, [255, 244, 205], 7);
line(861, 58, 861, 332, INK, 6); line(758, 195, 964, 195, INK, 6);
ellipse(905, 118, 34, 34, [252, 205, 92]);

// ---- Sofa ----
ellipse(512, 898, 428, 40, FLOOR_D);                 // soft floor shadow
rrectOut(118, 392, 906, 712, 56, SOFA_D);            // back
rrect(150, 420, 486, 660, 44, SOFA);                  // left back cushion
rrect(538, 420, 874, 660, 44, SOFA);                  // right back cushion
line(512, 430, 512, 650, SOFA_D, 8);
rrectOut(96, 560, 262, 828, 52, SOFA);                // left arm
rrectOut(762, 560, 928, 828, 52, SOFA);               // right arm
ellipse(179, 592, 62, 30, SOFA_L);
ellipse(845, 592, 62, 30, SOFA_L);
rrectOut(238, 668, 512, 812, 34, FABRIC);             // left seat cushion (intact)
line(262, 700, 488, 700, SOFA_D, 5);
rrectOut(512, 668, 786, 812, 34, FABRIC);             // right seat cushion (the victim)
rrect(150, 812, 874, 852, 16, SOFA_D);                // base
rect(196, 852, 228, 892, INK); rect(796, 852, 828, 892, INK); // feet

// ---- The exploded cushion: burst seam, torn flaps, stuffing volcano ----
// Big torn flaps peel outward past the dog on both sides so the burst
// reads instantly, even at thumbnail size.
polyOut([[470, 690], [300, 618], [262, 700], [330, 762], [452, 790], [500, 736]], SOFA_L, 7);
polyOut([[578, 690], [748, 618], [786, 700], [718, 762], [596, 790], [548, 736]], SOFA_L, 7);
polyOut([[330, 762], [452, 790], [440, 838], [320, 830]], SOFA, 6);
polyOut([[718, 762], [596, 790], [608, 838], [728, 830]], SOFA, 6);
// Pale inner lining showing where the fabric ripped open
poly([[452, 706], [352, 662], [330, 716], [428, 756]], CREAM);
poly([[596, 706], [696, 662], [718, 716], [620, 756]], CREAM);
// Jagged tear edges along the burst seam
line(470, 690, 420, 722, INK, 7); line(420, 722, 452, 756, INK, 7);
line(578, 690, 628, 722, INK, 7); line(628, 722, 596, 756, INK, 7);
// Dashed stitching that held, right up until it didn't
for (let i = 0; i < 6; i++) {
  line(316 + i * 26, 648 - i * 2, 332 + i * 26, 646 - i * 2, CREAM, 5);
  line(700 - i * 26, 646 - i * 2, 716 - i * 26, 648 - i * 2, CREAM, 5);
}
// Stuffing mound the dog is planted in, spilling over the sofa front
for (let i = 0; i < 52; i++) {
  const a = rnd() * Math.PI * 2, d = Math.pow(rnd(), 0.6);
  fluffBlob(524 + Math.cos(a) * d * 252, 738 + Math.sin(a) * d * 66, 26 + rnd() * 34);
}
fluffBlob(524, 700, 58); fluffBlob(640, 714, 52); fluffBlob(408, 714, 52);
fluffBlob(524, 812, 54); fluffBlob(428, 824, 42); fluffBlob(622, 824, 42);

// ---- Fluff everywhere: floor drifts and airborne escapees ----
for (let i = 0; i < 34; i++) {
  const x = 70 + rnd() * 884, y = 820 + rnd() * 168;
  fluffBlob(x, y, 14 + rnd() * 30);
}
for (let i = 0; i < 26; i++) {
  const x = 90 + rnd() * 844, y = 300 + rnd() * 430;
  fluffBlob(x, y, 10 + rnd() * 20);
}
fluffBlob(300, 612, 34); fluffBlob(742, 606, 30); fluffBlob(206, 700, 26);
fluffBlob(836, 716, 28); fluffBlob(376, 512, 22); fluffBlob(676, 470, 20);

// ---- The golden retriever: proud, planted, innocent ----
// Tail sweeping out to the right: a feathery plume, not a plank.
// Overlapping ellipses along a curve give it a soft rounded tip.
for (let i = 0; i <= 10; i++) {
  const t = i / 10;
  const tx = 636 + t * 196, ty = 776 - Math.sin(t * Math.PI) * 46 + t * 22;
  ellipse(tx, ty, 52 - t * 18, 40 - t * 12, GOLD_D);
}
for (let i = 0; i <= 10; i++) {
  const t = i / 10;
  const tx = 644 + t * 188, ty = 770 - Math.sin(t * Math.PI) * 44 + t * 22;
  ellipse(tx, ty, 44 - t * 16, 32 - t * 10, GOLD);
}
line(676, 758, 806, 762, GOLD_L, 9);
line(680, 786, 788, 792, GOLD_L, 8);
// Haunches
ellipseOut(408, 748, 92, 74, GOLD);
ellipseOut(640, 748, 92, 74, GOLD);
// Body, chest up like a statue unveiling
ellipseOut(524, 636, 148, 168, GOLD);
ellipse(524, 668, 96, 126, GOLD_L);
ellipse(524, 700, 66, 92, CREAM);
// Front legs straight down, paws side by side: a defendant at attention
rrectOut(446, 692, 500, 838, 24, GOLD);
rrectOut(548, 692, 602, 838, 24, GOLD);
ellipseOut(462, 846, 46, 26, GOLD_L);
ellipseOut(586, 846, 46, 26, GOLD_L);
line(450, 836, 450, 856, INK, 5); line(476, 836, 476, 856, INK, 5);
line(574, 836, 574, 856, INK, 5); line(600, 836, 600, 856, INK, 5);
// Hind paws poking out
ellipseOut(360, 838, 56, 28, GOLD_L);
ellipseOut(690, 838, 56, 28, GOLD_L);
// Floppy ears first, then the head over them
ellipseOut(402, 408, 58, 128, GOLD_D);
ellipseOut(646, 408, 58, 128, GOLD_D);
ellipse(410, 470, 34, 78, GOLD);
ellipse(638, 470, 34, 78, GOLD);
ellipseOut(524, 392, 142, 128, GOLD);
ellipse(524, 330, 104, 62, GOLD_L);
// Muzzle
ellipseOut(524, 466, 82, 58, CREAM);
ellipseOut(524, 436, 34, 24, NOSE);
ellipse(512, 428, 10, 6, [120, 104, 96]);
line(524, 458, 524, 480, INK, 6);
// The faintest, most unbothered smile
for (let i = 0; i <= 24; i++) {
  const t = i / 24, a = Math.PI * (0.15 + 0.7 * t);
  ellipse(524 + Math.cos(a) * 44, 472 + Math.sin(a) * 22, 4, 4, INK);
}
// Half-lidded eyes, pupils slid sideways: total serenity, zero remorse,
// and definitely not looking at the cushion.
ellipse(454, 382, 17, 20, NOSE);
ellipse(578, 382, 17, 20, NOSE);
ellipse(459, 374, 5, 6, FLUFF);
ellipse(583, 374, 5, 6, FLUFF);
rrect(434, 352, 492, 374, 10, GOLD);   // heavy lids
rrect(558, 352, 616, 374, 10, GOLD);
line(436, 372, 490, 368, INK, 7);      // lid lines, perfectly level
line(560, 368, 614, 372, INK, 7);
// Raised innocent brows
line(438, 330, 488, 320, INK, 8);
line(562, 320, 612, 330, INK, 8);
// Cheek blush of a dog who has never done anything wrong, ever
ellipse(424, 452, 26, 15, PINK);
ellipse(624, 452, 26, 15, PINK);
// Evidence, worn as accessories: fluff on head, ear, and nose
fluffBlob(560, 272, 30);
fluffBlob(398, 330, 20);
fluffBlob(552, 424, 16);
fluffBlob(470, 566, 24);
fluffBlob(612, 610, 20);
// A single strand of stuffing hanging from the chin, unnoticed
line(500, 512, 492, 566, FLUFF, 9);
fluffBlob(490, 578, 18);

// ---- Foreground fluff drifts framing the scene ----
fluffBlob(120, 956, 52); fluffBlob(238, 982, 44); fluffBlob(896, 952, 56);
fluffBlob(782, 984, 42); fluffBlob(512, 990, 48);

// ---- Tiny pure-TS PNG encoder ----
const CRC_TABLE = new Int32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c;
}
function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++)
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crc]);
}
function encodePng(): Buffer {
  const raw = Buffer.alloc(H * (1 + W * 3));
  for (let y = 0; y < H; y++) {
    raw[y * (1 + W * 3)] = 0; // filter: none
    Buffer.from(px.buffer, y * W * 3, W * 3).copy(raw, y * (1 + W * 3) + 1);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(W, 0);
  ihdr.writeUInt32BE(H, 4);
  ihdr[8] = 8;  // bit depth
  ihdr[9] = 2;  // color type: truecolor RGB
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const outDir = process.env.OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.png");
mkdirSync(dirname(outPath), { recursive: true });
const png = encodePng();
writeFileSync(outPath, png);
console.log(`wrote ${outPath} (${png.length} bytes, ${W}x${H})`);
