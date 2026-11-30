export function Mark() {
  return <svg width="33" height="34" viewBox="0 0 36 36" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
    <path d="m4.2 10.3 18.7-6.6 8.6 6.3-18.7 6.6zM4.2 25.7l18.7-6.6 8.6 6.3L12.8 32z" />
    <path d="M8.7 13.9v10.2m17.9-11.4v9.3M9.1 16.1l17.1-5.9M8.9 19.4l17.5-6M8.9 22.8l17.7-6.1m-11.2 7.1 11.1-3.8" />
  </svg>;
}
export function Arrow({ direction = "right" }: { direction?: "right" | "up-right" | "down" }) {
  const path = direction === "up-right" ? "M4 16 15 5M6 5h9v9"
    : direction === "down" ? "M10 3v13m-5-5 5 5 5-5" : "M3 10h13m-5-5 5 5-5 5";
  return <svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>;
}
