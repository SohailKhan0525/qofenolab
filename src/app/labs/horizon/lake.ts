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
  const dark = night ? [6, 18, 36] : [1, 50, 56];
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
      const fog = (night ? 0.21 : 0.12) + 0.83 * t ** 0.75;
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
