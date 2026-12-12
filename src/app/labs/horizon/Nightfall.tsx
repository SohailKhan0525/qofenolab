import { randomStream } from "./terrain";

// A smaller evening echo of the opening landscape, built at render time.
function ridge(points: number[], seed: number, pines = false) {
  const rand = randomStream(seed);
  const step = 4;
  let d = "M0 390";
  for (let x = 0; x <= 1440; x += step) {
    const f = (x / 1440) * (points.length - 1),
      i = Math.floor(f);
    const y = Math.round(
      points[i] +
        ((points[i + 1] ?? points[i]) - points[i]) * (f - i) +
        5 * Math.sin(x * 0.112 + seed) +
        8 * Math.sin(x * 0.028 + seed) +
        (rand() - 0.5) * 9,
    );
    if (pines) {
      const ht = Math.round(
        5 + rand() ** 2 * (13 + 36 * Math.abs(x / 720 - 1)),
      );
      d += "L" + x + " " + y + "l2 -" + ht + " 2 " + (ht + 3);
    } else d += " " + x + " " + y;
  }
  return d + " V390Z";
}

export default function Nightfall() {
  const random = randomStream(629);
  return (
    <div
      className="hz-moonrise"
      aria-hidden="true"
      data-illustration="moonrise"
    >
      <svg
        className="hz-stars"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d={Array.from(
            { length: 370 },
            () =>
              "M" +
              Math.floor(random() * 1200) +
              " " +
              Math.floor(random() * 470) +
              "h.1",
          ).join("")}
          stroke="#ffefd3"
          strokeWidth="1.25"
          strokeLinecap="round"
          opacity=".56"
        />
      </svg>
      <div className="hz-orb" />
      <svg
        className="hz-ranges"
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="hz-far"
          d={ridge(
            [
              94, 132, 160, 121, 174, 201, 183, 213, 170, 198, 144, 98, 144, 84,
              121, 78, 32,
            ],
            5,
          )}
          fill="#475464"
        />
        <path
          d={ridge(
            [
              72, 119, 135, 178, 141, 223, 229, 214, 250, 202, 155, 189, 157,
              198, 139, 155, 105,
            ],
            25,
          )}
          fill="#283e4b"
        />
        <path
          className="hz-near"
          d={ridge(
            [
              156, 192, 210, 242, 270, 261, 278, 271, 298, 275, 261, 243, 250,
              223, 194, 182, 151,
            ],
            12,
            true,
          )}
          fill="#112431"
        />
      </svg>
    </div>
  );
}
