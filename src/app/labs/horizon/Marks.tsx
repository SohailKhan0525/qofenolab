export function Sunburst() {
  return (
    <svg
      className="hz-sunburst"
      viewBox="0 0 40 40"
      aria-hidden="true"
      width="36"
      height="36"
      fill="currentColor"
    >
      {Array.from({ length: 16 }, (_, i) => (
        <rect
          key={i}
          x="18.5"
          y="0"
          width="3"
          height="14.9"
          rx=".8"
          transform={"rotate(" + i * 22.5 + " 20 20)"}
        />
      ))}
    </svg>
  );
}
export function Brand() {
  return (
    <a href="#home" className="hz-brand" aria-label="Qofeno home">
      <Sunburst />
      Qofeno
    </a>
  );
}
const paths = {
  orbit:
    "M7 7c-3.1.9-5 2.7-5 4.8C2 15 6.4 17 12 17c5.8 0 10-2 10-5.2C22 9 18.5 7 12 7m3-3-3 3 3 3",
  pause: "M8 5v14M16 5v14",
  play: "M7 4l12 8-12 8Z",
  cube: "M12 2l9 5v10l-9 5-9-5V7l9-5Zm0 20V12L3 7m9 5 9-5",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  upRight: "M5 19 19 5M5 5h14v14",
  down: "M12 3v18M5 14l7 7 7-7",
  up: "M12 21V3m-7 7 7-7 7 7",
  plus: "M4 12h16M12 4v16",
  menu: "M2 8h20M2 16h20",
  close: "M5 5l14 14M5 19 19 5",
  check: "M4 12l5 5L20 6",
  copy: "M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2ZM4 16H3V5q0-2 2-2h11v1",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4",
  moon: "M20.7 14.4A9 9 0 0 1 9.6 3.3 9 9 0 1 0 20.7 14.4Z",
  book: "M12 6c-3-1.8-6-2.2-10-1.4V19c4-.8 7-.4 10 1 3-1.4 6-1.8 10-1V4.6C18 3.8 15 4.2 12 6Zm0 0v14",
  write: "M4 16 17 3l4 4L8 20l-5 1 1-5ZM14 6l4 4M13 21h8",
  reason:
    "M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0ZM16.4 7.6l-2.6 6.2-6.2 2.6 2.6-6.2 6.2-2.6Z",
  feed: "M4 4a16 16 0 0 1 16 16M4 11a9 9 0 0 1 9 9M6.5 19a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z",
  chevron: "M6 9l6 6 6-6",
  reply: "M20 5v5q0 4-4 4H4m5-5-5 5 5 5",
};
export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
