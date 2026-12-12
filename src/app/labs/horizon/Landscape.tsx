export default function Landscape() {
  const ink = "#20231d",
    paper = "#faf7ef";
  return (
    <svg
      viewBox="0 0 1440 760"
      width="100%"
      role="img"
      aria-label="A vermilion sun rises above rolling hills and a winding trail."
    >
      <defs>
        <filter id="grainH">
          <feTurbulence
            baseFrequency=".54"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
      </defs>
      <circle className="rise" fill="#ff582d" cx="1090" cy="338" r="217" />
      <g fill={ink} className="flock">
        {[
          [785, 267, 1],
          [843, 219, 0.65],
          [814, 309, 0.57],
          [925, 251, 0.85],
          [1250, 155, 0.6],
          [1295, 194, 0.9],
          [1190, 207, 0.5],
        ].map(([x, y, s]) => (
          <path
            key={x}
            transform={
              "translate(" + x + " " + y + ") scale(" + s + ") rotate(-14)"
            }
            d="M-18 -6Q-7 -7 0 1Q7 -8 20 -6Q6 -3 0 7Q-6 -2 -18 -6"
          />
        ))}
      </g>
      {[
        [0, 790, 610, 620, 970, 287, 1210, 421, 1440, 308, 50, 1],
        [0, 792, 800, 728, 836, 317, 1190, 456, 1440, 380, 60, 1.6],
        [0, 810, 700, 780, 1000, 546, 1160, 488, 1440, 302, 75, 2.5],
        [0, 687, 375, 805, 680, 412, 984, 536, 1440, 657, 75, 2],
        [0, 656, 455, 890, 650, 524, 997, 648, 1440, 462, 65, 3.5],
        [0, 822, 710, 810, 1050, 683, 1250, 590, 1440, 512, 54, 4],
      ].map(([x, y, a, b, c, d, e, f, g, h, n, w], j) => {
        function line(i: number) {
          const t = i / n;
          return (
            "M" +
            x +
            " " +
            (y + i * 4) +
            " C" +
            (a + t * 380) +
            " " +
            (b + t * 260) +
            " " +
            (c - t * 180) +
            " " +
            (d + t * 350) +
            " " +
            e +
            " " +
            (f + t * 280) +
            " Q" +
            (e + 110 + t * 90) +
            " " +
            (f + 45 - j * 16 + t * 320) +
            " " +
            g +
            " " +
            (h + t * 360)
          );
        }
        return (
          <g key={j}>
            <path d={line(0) + " V1200 H0Z"} fill={paper} />
            {Array.from({ length: n }, (_, i) => (
              <path
                key={i}
                d={line(i)}
                fill="none"
                stroke={ink}
                strokeWidth={w * (1 + (i / n) * 0.65)}
              />
            ))}
          </g>
        );
      })}
      <path
        fill={paper}
        d="M980 537C850 550 1310 559 1010 620S880 684 1080 760H860C640 671 850 644 998 609S875 553 980 537"
      />
      <g fill={ink}>
        {[
          [1150, 490, 93],
          [1178, 480, 65],
          [1133, 498, 51],
          [1340, 388, 103],
          [1370, 370, 145],
          [880, 516, 42],
          [862, 516, 60],
        ].map(([x, y, h]) => (
          <g key={x}>
            <rect x={x - 1} y={y - h / 2} width="3" height={h * 0.62} />
            <path
              d={
                "M" +
                x +
                " " +
                (y - h) +
                " q" +
                -h * 0.21 +
                " " +
                h +
                " 0 " +
                h * 0.92 +
                " q" +
                h * 0.19 +
                " 0 0 " +
                -h * 0.92
              }
            />
          </g>
        ))}
      </g>
      <rect
        width="100%"
        height="100%"
        filter="url(#grainH)"
        opacity=".13"
        style={{ mixBlendMode: "multiply" }}
      />
    </svg>
  );
}
