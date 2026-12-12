// Draw the slow-changing parts once. Normalized coordinates keep the pass between
// the hills open behind the boat, even on portrait screens.
type Pen = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
const tau = Math.PI * 2;
export const randomStream = (seed: number) => () => {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return seed / 4294967296;
};
const unit = (a: number) => Math.min(1, Math.max(0, a));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function field(seed: number) {
  const next = randomStream(seed);
  const values = Float32Array.from({ length: 16384 }, () => next() - 0.5);
  return (x: number, y = 0) => {
    const a = Math.floor(x),
      b = Math.floor(y),
      h = a + 157 * b;
    let u = x - a,
      v = y - b;
    u = u * u * (3 - 2 * u);
    v = v * v * (3 - 2 * v);
    return mix(
      mix(values[h & 16383], values[(h + 1) & 16383], u),
      mix(values[(h + 157) & 16383], values[(h + 158) & 16383], u),
      v,
    );
  };
}

export function framing(w: number, h: number) {
  const tight = unit((1.34 - w / h) / 0.58);
  return {
    tight,
    horizon: Math.floor(h * mix(0.744, 0.795, tight)),
    sunX: w * mix(0.731, 0.765, tight),
    sunY: h * mix(0.409, 0.553, tight),
    radius: Math.min(h * 0.179, w * 0.165),
    boatX: w * mix(0.683, 0.633, tight),
    boatSize: Math.min(h * 0.178, w * 0.199),
  };
}

function pine(
  c: Pen,
  x: number,
  y: number,
  height: number,
  rand: () => number,
) {
  const width = height * (0.096 + rand() * 0.16);
  c.beginPath();
  c.moveTo(x - width * 0.06, y);
  c.lineTo(x + width * 0.06, y);
  c.lineTo(x + width * 0.04, y - height * 0.13);
  for (let side = 1; side >= -1; side -= 2) {
    for (let i = 0; i < 15; i++) {
      const t = side > 0 ? 1 - i / 15 : i / 15;
      const span = side * width * t ** 0.78 * (0.52 + rand() * 0.53);
      const base = y - height + height * t * 0.9;
      c.lineTo(x + span, base + height * 0.04 * rand());
      c.lineTo(x + span * 0.68, base - height * 0.045);
      c.lineTo(x + span * 0.8, base - height * 0.043);
      c.lineTo(x + span * 0.27, base - height * 0.09);
    }
  }
  c.lineTo(x - width * 0.04, y - height * 0.1);
  c.fill();
}

type Ridge = [number[], string, string, string, string, number, number];
// Each pair of inks goes from ridge crest to fog at the waterline.
const ranges: Ridge[] = [
  [
    [
      0.71, 0.7, 0.695, 0.69, 0.661, 0.587, 0.54, 0.447, 0.506, 0.456, 0.517,
      0.398, 0.315,
    ],
    "#cbb3a3",
    "#ffe5c1",
    "#6a6071",
    "#c59782",
    0.084,
    0,
  ],
  [
    [
      0.71, 0.693, 0.71, 0.702, 0.67, 0.61, 0.527, 0.554, 0.574, 0.623, 0.529,
      0.445, 0.388,
    ],
    "#b49c8c",
    "#ffe5c9",
    "#534d64",
    "#b3887b",
    0.052,
    0,
  ],
  [
    [
      0.69, 0.726, 0.734, 0.732, 0.68, 0.63, 0.586, 0.615, 0.654, 0.59, 0.552,
      0.499, 0.416,
    ],
    "#838685",
    "#f5d9b9",
    "#48455b",
    "#9f7773",
    0.047,
    0.003,
  ],
  [
    [
      0.67, 0.694, 0.735, 0.732, 0.702, 0.665, 0.641, 0.676, 0.668, 0.633,
      0.572, 0.499, 0.47,
    ],
    "#627373",
    "#e7d1b5",
    "#30394d",
    "#806470",
    0.025,
    0.008,
  ],
  [
    [
      0.677, 0.712, 0.72, 0.742, 0.722, 0.699, 0.692, 0.712, 0.709, 0.669,
      0.599, 0.59, 0.521,
    ],
    "#405859",
    "#b2afa0",
    "#212e42",
    "#62566a",
    0.019,
    0.015,
  ],
  [
    [
      0.69, 0.722, 0.74, 0.751, 0.749, 0.739, 0.753, 0.766, 0.76, 0.72, 0.66,
      0.624, 0.57,
    ],
    "#284349",
    "#738482",
    "#122438",
    "#39445a",
    0.014,
    0.031,
  ],
  [
    [
      0.693, 0.732, 0.744, 0.78, 0.82, 0.82, 0.82, 0.82, 0.82, 0.768, 0.716,
      0.689, 0.634,
    ],
    "#132d33",
    "#334b4d",
    "#0b1927",
    "#1e2937",
    0.008,
    0.064,
  ],
];
export function drawLand(c: Pen, w: number, h: number, night: boolean) {
  const { horizon: line, sunX, sunY, radius, tight } = framing(w, h);
  const rand = randomStream(47),
    noise = field(1507);
  const sky = c.createLinearGradient(0, 0, 0, line);
  sky.addColorStop(0, night ? "#102039" : "#e1e9e8");
  sky.addColorStop(0.5, night ? "#334361" : "#f9f1e3");
  sky.addColorStop(1, night ? "#de9270" : "#ffdfad");
  c.fillStyle = sky;
  c.fillRect(0, 0, w, h);
  const light = c.createRadialGradient(sunX, sunY, 0, sunX, sunY, radius * 2.6);
  light.addColorStop(0, night ? "#c7c9e052" : "#ffc07b");
  light.addColorStop(0.45, night ? "#dfbab326" : "#ffca905c");
  light.addColorStop(1, night ? "#dfbab300" : "#ffca9000");
  c.fillStyle = light;
  c.fillRect(0, 0, w, line);
  if (night) {
    for (let i = 0; i < 600; i++) {
      c.globalAlpha = rand() ** 3 * 0.92;
      c.fillStyle = "#fff9e2";
      c.beginPath();
      c.arc(rand() * w, rand() * line, rand() * w * 0.00095 + 0.22, 0, tau);
      c.fill();
    }
    c.globalAlpha = 1;
  }
  const disc = c.createLinearGradient(0, sunY - radius, 0, sunY + radius);
  disc.addColorStop(0, night ? "#fff8dc" : "#ff5426");
  disc.addColorStop(0.57, night ? "#f8e2c1" : "#ff7a38");
  disc.addColorStop(1, night ? "#e8c7b0" : "#ffb361");
  c.fillStyle = disc;
  c.beginPath();
  c.arc(sunX, sunY, radius, 0, tau);
  c.fill();
  // Wind-stretched translucent cloud wisps passing in front of the disk.
  const haze = c.getImageData(0, 0, w, line);
  const px = haze.data;
  for (let y = 0; y < line; y++) {
    const v = y / line;
    if (v < 0.22) continue;
    for (let x = 0; x < w; x++) {
      const u = x / w,
        j = 4 * (x + y * w);
      const t =
        noise(u * 4, v * 24) +
        0.52 * noise(u * 10, v * 55) +
        0.24 * noise(u * 32, v * 104) +
        0.15 * noise(u * 68, v * 243);
      const a =
        unit((t - 0.15) * 1.65) *
        unit((v - 0.22) * 2) *
        (0.5 + v * 0.3) *
        (night ? 0.24 : 0.79);
      px[j] += ((night ? 236 : 255) - px[j]) * a;
      px[j + 1] += ((night ? 191 : 243) - px[j + 1]) * a;
      px[j + 2] += ((night ? 171 : 221) - px[j + 2]) * a;
    }
  }
  c.putImageData(haze, 0, 0);
  const level = (v: number) => line + (v - 0.744) * h * (1 - 0.425 * tight);
  const shore = new Int32Array(w).fill(line);
  ranges.forEach(([peaks, day, dayMist, dusk, duskMist, rough, trees], k) => {
    const base = line;
    const height = new Float32Array(w);
    const n = peaks.length - 1;
    const tint = c.createLinearGradient(0, level(Math.min(...peaks)), 0, base);
    tint.addColorStop(0, night ? dusk : day);
    tint.addColorStop(0.95, night ? duskMist : dayMist);
    c.fillStyle = tint;
    c.beginPath();
    c.moveTo(0, base);
    for (let x = 0; x < w; x++) {
      const u = x / w,
        f = u * n,
        i = Math.floor(f),
        t = f - i;
      let v = mix(
        peaks[i],
        peaks[i + 1],
        mix(t, t * t * (3 - 2 * t), k < 3 ? 0.15 : 0.68),
      );
      let ragged = 0;
      for (let oct = 0; oct < 8; oct++)
        ragged += noise(27 * u * 2 ** oct, 13 * k + oct) * 0.58 ** oct;
      v += rough * ragged * (0.15 + 0.85 * unit((u - 0.32) * 6));
      const y = level(v);
      height[x] = y;
      c.lineTo(x, Math.min(base, y));
    }
    c.lineTo(w, base);
    c.fill();
    if (k < 4) {
      // Strata catching raking light on the sunward faces.
      c.save();
      c.clip();
      for (let x = 0; x < w; x += 2) {
        const dx = Math.floor(h * 0.014);
        const slope =
          (height[Math.min(w - 1, x + dx)] - height[Math.max(0, x - dx)]) / dx;
        const shade = slope * (x < sunX ? -1 : 1);
        c.strokeStyle = shade < 0 ? "#fff3cf" : "#2a3641";
        c.globalAlpha = Math.min(0.052, Math.abs(shade) * 0.025) * rand();
        const span = rand() * 0.064 * h;
        c.beginPath();
        c.moveTo(x, height[x] - 4);
        c.lineTo(
          x + span * (x < sunX ? 0.62 : -0.62) * (rand() * 0.85 + 0.78),
          height[x] + span,
        );
        c.lineWidth = 2 + rand() * 4;
        c.stroke();
      }
      c.restore();
    }
    if (trees) {
      const size = trees * Math.min(h, w * 1.37);
      for (
        let x = 0;
        x < w;
        x += Math.max(1, Math.floor(rand() * size * 0.095))
      ) {
        const y = height[x];
        if (y >= base - 1) continue;
        pine(
          c,
          x,
          Math.min(base, y + size * 0.11),
          size *
            (0.24 + rand() ** 2 * 0.89) *
            Math.min(1, ((base - y) / size) * 1.7),
          rand,
        );
      }
    }
  });
  // A soft layer of valley fog preserves the contrast of the type.
  const fog = c.createLinearGradient(0, 0, w * 0.57, 0);
  fog.addColorStop(0, night ? "#0c1a30d1" : "#faf5e9ed");
  fog.addColorStop(0.58, night ? "#101d35be" : "#fbf5eae0");
  fog.addColorStop(1, night ? "#101d3500" : "#fbf5ea00");
  c.fillStyle = fog;
  c.save();
  c.beginPath();
  c.rect(0, 0, w, line);
  c.clip();
  // Taper the veil above the near shore to retain depth and reflections.
  for (let y = 0; y < line; y += 2) {
    c.globalAlpha = unit((line - y - h * 0.033) / (h * 0.14));
    c.fillRect(0, y, w, 2);
  }
  c.restore();
  // Shore projecting into the lake. Each point meets its own reflection.
  for (let x = 0; x < w; x++) {
    const u = x / w;
    const head = Math.max(unit((0.177 - u) * 5.6), unit((u - 0.81) * 5.24));
    const n = Math.floor(
      h * 0.021 * head ** 0.58 * (0.95 + noise(u * 37) * 0.16),
    );
    shore[x] = line + n;
    if (n) {
      c.fillStyle = night ? "#192834" : "#2e484a";
      c.fillRect(x, line - 1, 1, n + 1);
    }
  }
  const grain = c.getImageData(0, 0, w, h);
  for (let i = 0; i < 4 * w * (line + Math.floor(0.018 * h)); i += 4) {
    const fuzz = (rand() - 0.5) * (night ? 7 : 10);
    for (let j = i; j < i + 3; j++) grain.data[j] += fuzz;
  }
  c.putImageData(grain, 0, 0);
  return { grain, shore };
}
