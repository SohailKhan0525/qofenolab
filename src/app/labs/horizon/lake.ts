import { drawLand, framing, randomStream } from "./terrain";

function surface(width: number, height: number) {
  const tile =
    typeof OffscreenCanvas === "undefined"
      ? document.createElement("canvas")
      : new OffscreenCanvas(width, height);
  tile.width = width;
  tile.height = height;
  const ctx = tile.getContext("2d", { willReadFrequently: true }) as
    CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null;
  if (!ctx) throw new Error("Canvas unavailable");
  return ctx;
}

// Perspective-compressed waves. Each height field contributes a differently
// scaled normal to the reflected sight line, with longer waves in the foreground.
export function lake(w: number, h: number, night: boolean) {
  const { horizon, sunX } = framing(w, h);
  const c = surface(w, h);
  const { grain, shore } = drawLand(c, w, h, night);
  const rand = randomStream(3293);
  const rgb = grain.data;
  const mirror = new Uint8ClampedArray(rgb.buffer.slice(0));
  const noise = Float32Array.from({ length: 65536 }, () => rand() - 0.5);
  const sample = (u: number, v: number) => {
    const x = u | 0,
      y = v | 0,
      tx = u - x,
      ty = v - y,
      n = x + y * 523;
    return (
      (noise[n & 65535] * (1 - tx) + noise[(n + 1) & 65535] * tx) * (1 - ty) +
      (noise[(n + 523) & 65535] * (1 - tx) + noise[(n + 524) & 65535] * tx) * ty
    );
  };
  const depth = h - horizon;
  const dark = night ? [6, 18, 36] : [9, 39, 46];
  const shine = night ? [255, 239, 206] : [255, 198, 107];
  for (let y = horizon; y < h; y++) {
    const t = (y - horizon) / depth;
    const distance = 1 / (0.09 + t);
    const pitch = depth * t;
    for (let x = 0; x < w; x++) {
      const bank = shore[x];
      if (y < bank) continue;
      const u = x / w;
      const v = distance * 40;
      const a = sample(u * 32 * distance, v);
      const b = sample(u * 92 * distance, v * 3.68);
      const r = sample(u * 241 * distance, v * 7.5);
      const normal = a * 0.52 + b * 0.73 + r * 0.4 + (rand() - 0.5) * 0.09;
      const sx = Math.max(
        0,
        Math.min(w - 1, Math.round(x + normal * pitch * 0.09)),
      );
      const sy = Math.min(
        shore[sx] - 1,
        Math.max(
          0,
          Math.round(
            2 * bank - y - 1 - (normal + 0.06) * Math.sqrt(t) * h * 0.285,
          ),
        ),
      );
      const src = (sx + sy * w) * 4;
      const dest = (x + y * w) * 4;
      const delta = (x - sunX) / w;
      const trail = Math.exp(-(delta * delta) / (0.00049 + t * 0.013));
      const flicker =
        trail *
        (normal > 0.22 + rand() * 0.16 ? 1.25 : 0.17 + Math.abs(normal) * 0.3);
      const sheen = Math.min(1, flicker * (night ? 0.7 : 1));
      const fog = (night ? 0.21 : 0.12) + 0.58 * t ** 0.84;
      const fleck = (rand() - 0.5) * 8 + normal * (night ? 8 : 20);
      for (let j = 0; j < 3; j++) {
        const base = mirror[src + j] * (1 - fog) + dark[j] * fog;
        rgb[dest + j] = base * (1 - sheen) + shine[j] * sheen + fleck;
      }
    }
  }
  c.putImageData(grain, 0, 0);
  return c.canvas;
}

// Local coordinates run from the waterline to a mast 170 units high.
function yacht(night: boolean) {
  const c = surface(360, 380);
  c.scale(2, 2);
  c.translate(90, 183);
  function shape(d: string, fill: string | CanvasGradient) {
    c.fillStyle = fill;
    c.fill(new Path2D(d));
  }
  function stroke(d: string, width: number, ink: string) {
    c.lineWidth = width;
    c.strokeStyle = ink;
    c.stroke(new Path2D(d));
  }
  const rope = night ? "#19212d" : "#3e312a";
  const cloth = c.createLinearGradient(-58, 0, 3, 0);
  cloth.addColorStop(0, "#7b2418");
  cloth.addColorStop(0.38, "#cc3c16");
  cloth.addColorStop(0.82, night ? "#e76a38" : "#ff6c28");
  cloth.addColorStop(1, "#ae3314");
  const jib = c.createLinearGradient(8, 0, 56, 0);
  jib.addColorStop(0, "#97502c");
  jib.addColorStop(0.5, "#efa34b");
  jib.addColorStop(1, "#fff4c7");
  stroke("M-65 -15L1 -169L65 -18 M-35 -13L1 -167L28 -10", 0.65, rope);
  stroke("M1 -170L1 -10M-50 -28L2 -26", 1.65, rope);
  shape("M0 -164C-18 -124 -42 -75 -54 -31Q-28 -25 -1 -28Z", cloth);
  shape("M4 -150Q39 -93 55 -28Q37 -27 6 -22Q15 -68 4 -150", jib);
  for (let i = 0; i < 7; i++) {
    const y = -142 + i * 17;
    stroke(
      "M0 " +
        y +
        "l" +
        -(y + 164) * 0.39 +
        " -3M8 " +
        y +
        "l" +
        (y + 150) * 0.394 +
        " -4",
      0.58,
      "#60271175",
    );
  }
  shape("M0 -169L-21 -164L0 -162Z", "#cf3219");
  shape(
    "M-68 -15Q-18 -10 66 -17L48 -3Q23 1 -51 -2Z",
    night ? "#080f18" : "#152125",
  );
  shape("M-22 -13L-16 -21L12 -20L21 -13Z", "#644226");
  shape("M-19 -17L-15 -20L11 -19L14 -17Z", "#ffe09f");
  stroke("M-68 -14Q-18 -9 67 -16M-53 -6L46 -7", 1, "#efbb71");
  stroke(
    "M-56 -13L-56 -21L-33 -20L-33 -12M41 -14L41 -23L62 -20L62 -17",
    0.9,
    rope,
  );
  for (let x = -14; x < 16; x += 7) stroke("M" + x + " -20v4", 1, rope);
  return c.canvas;
}

export function createLake(
  target: HTMLCanvasElement,
  terrain: ImageBitmap | OffscreenCanvas | HTMLCanvasElement,
  night: boolean,
) {
  const { width: w, height: h } = terrain;
  const pen = target.getContext("2d", { alpha: false });
  if (!w || !h || !pen) return;
  const boat = yacht(night);
  const { horizon, sunX, boatX, boatSize: size } = framing(w, h);
  const rand = randomStream(484);
  const crests = Array.from({ length: 490 }, () => ({
    u: rand() - 0.5,
    v: rand(),
    length: rand(),
    speed: rand() * 5 + 3,
    phase: rand() * 7,
  }));

  target.width = w;
  target.height = h;
  pen.drawImage(terrain, 0, 0);
  return (time: number, travel = 0) => {
    const phase = time * 4.6 + travel * 3.5;
    const x = boatX + size * ((time - 1) * 0.32 + travel * 0.97);
    const y =
      horizon + (h - horizon) * 0.272 + Math.sin(phase * 1.7) * size * 0.007;
    const top = Math.max(0, Math.floor(y - size * 1.13));
    pen.drawImage(terrain, 0, top, w, h - top, 0, top, w, h - top);
    // Widen the bands towards the viewer. The far shore stays fixed.
    for (let i = 0; i < 88; i++) {
      const v = i / 88;
      const y0 = horizon + Math.floor((h - horizon) * v ** 1.45);
      const y1 = horizon + Math.ceil((h - horizon) * ((i + 1) / 88) ** 1.45);
      const dx =
        (Math.sin(i * 1.6 + phase * 1.4) + Math.sin(i * 0.37 - phase * 1.15)) *
        v *
        w *
        0.0024;
      pen.drawImage(terrain, 0, y0, w, y1 - y0, dx, y0, w, y1 - y0);
    }
    pen.fillStyle = night ? "#fff4cb" : "#fff5c7";
    for (const { u, v, length, speed, phase: p } of crests) {
      const t = phase * speed + p;
      pen.globalAlpha =
        Math.max(0, Math.sin(t)) * 0.84 * (1 - 1.95 * Math.abs(u));
      pen.fillRect(
        sunX + u * (0.055 + v * 0.22) * w + Math.cos(t) * v * 4,
        horizon + v * (h - horizon),
        (0.001 + 0.012 * v * length) * w,
        0.55 + 1.4 * v,
      );
    }
    // Reflect the same sail, in thin broken strips, starting at its own waterline.
    pen.save();
    pen.translate(x, y);
    const s = size / 170;
    for (let j = 0; j < size && y + j < h; j += 1) {
      const p = j / size;
      const offset =
        (Math.sin(j * 0.38 + phase * 1.8) +
          Math.cos(j * 0.63 - phase * 1.3) +
          Math.sin(j * 12.17 + phase)) *
        (p + 0.035);
      const sourceY = 366 - Math.max(0, p * 340 + offset * 42);
      pen.globalAlpha = (1 - p) * (0.61 + 0.18 * Math.sin(j * 7 + phase));
      pen.drawImage(
        boat,
        0,
        Math.max(0, sourceY),
        360,
        2,
        -90 * s + offset * size * 0.17,
        j,
        180 * s,
        1.1,
      );
    }
    pen.globalAlpha = 0.72;
    pen.fillStyle = night ? "#0e1822" : "#263535";
    pen.beginPath();
    pen.ellipse(0, 0, 0.41 * size, 0.013 * size, 0, 0, Math.PI * 2);
    pen.fill();
    pen.globalAlpha = 1;
    pen.rotate(0.016 * Math.sin(phase * 1.55));
    pen.drawImage(boat, -90 * s, -183 * s, 180 * s, 190 * s);
    pen.restore();
    pen.globalAlpha = 1;
  };
}
