import { Sunburst } from "./Marks";

export function Notebook() {
  return (
    <figure
      className="hz-object hz-notebook"
      aria-hidden="true"
      data-illustration="notebook"
    >
      <div className="hz-paper-stack">
        <div className="hz-note">
          <span className="hz-clip" />
          <div>
            <Sunburst /> Meeting notes <span>01</span>
          </div>
          <div className="hz-notes-body">
            <span>Checkout review</span>
            <span>
              We <b>agreed to test</b> the new
            </span>
            <span>
              checkout on <b>Friday.</b>
            </span>
            <span>
              Maya <b>suggested</b> launching
            </span>
            <span>Monday if the test goes well.</span>
          </div>
          <svg viewBox="0 0 100 36" aria-hidden="true">
            <path
              d="M83 3C61 0 0 2 2 18S89 39 97 17Q99 9 73 7"
              stroke="#b33318"
              strokeWidth="2"
              fill="none"
              pathLength="1"
            />
          </svg>
        </div>
      </div>
    </figure>
  );
}
export function Letter() {
  return (
    <figure
      className="hz-object hz-letter"
      aria-hidden="true"
      data-illustration="letter"
    >
      <div className="hz-envelope">
        <div className="hz-fold" />
        <div className="hz-sheet">
          <Sunburst />
          <strong>Hi Maya,</strong>
          Could you check the figures
          <br />
          in the draft before Friday?
          <div className="hz-writing-line" />
        </div>
        <div className="hz-flaps" />
        <div className="hz-seal">
          <Sunburst />
        </div>
      </div>
    </figure>
  );
}
export function Compass() {
  return (
    <figure
      className="hz-object hz-compass"
      aria-hidden="true"
      data-illustration="compass"
    >
      <div className="hz-watch">
        <div className="hz-loop" />
        <div className="hz-face">
          <svg viewBox="0 0 300 300" aria-hidden="true">
            {Array.from({ length: 120 }, (_, i) => (
              <path
                key={i}
                d={"M150 9v" + (i % 10 === 0 ? 16 : i % 5 === 0 ? 11 : 6)}
                stroke={i % 30 === 0 ? "#d84c24" : "#615e4f"}
                strokeWidth={i % 5 === 0 ? 2 : 0.75}
                transform={"rotate(" + i * 3 + " 150 150)"}
              />
            ))}
            <g
              fontFamily="Georgia,serif"
              fill="#27312a"
              textAnchor="middle"
              fontSize="19"
            >
              <text x="150" y="46" fill="#b02e19">
                N
              </text>
              <text x="150" y="267">
                S
              </text>
              <text x="39" y="157">
                W
              </text>
              <text x="261" y="157">
                E
              </text>
            </g>
            <circle
              cx="150"
              cy="150"
              r="80"
              stroke="#726b59"
              strokeWidth=".7"
              fill="none"
            />
            {Array.from({ length: 8 }, (_, i) => (
              <g key={i} transform={"rotate(" + i * 45 + " 150 150)"}>
                <path
                  d={"M150 " + (i % 2 ? 80 : 56) + "L162 132L150 150Z"}
                  fill="#595949"
                />
                <path
                  d={"M150 " + (i % 2 ? 80 : 56) + "L138 132L150 150Z"}
                  fill="#c8bda3"
                />
              </g>
            ))}
          </svg>
          <div className="hz-needle">
            <span />
            <span />
          </div>
          <div className="hz-pivot" />
        </div>
      </div>
    </figure>
  );
}
