type MarkProps = { className?: string; size?: number };

/** Original Meow Lab mark, drawn from a single continuous geometric silhouette. */
export function MeowMark({ className, size = 34 }: MarkProps) {
  return <svg className={className} width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
    <path d="M5.5 7.5 15 13a19 19 0 0 1 10 0l9.5-5.5v15.2c0 8-6.1 12.3-14.5 12.3S5.5 30.7 5.5 22.7V7.5Z" fill="currentColor" />
    <path d="m12.5 21 3 2.5M27.5 21l-3 2.5M17.5 28c1.5 1.4 3.5 1.4 5 0" stroke="var(--meow-mark-eye, #f7f8f2)" strokeWidth="2.2" strokeLinecap="round" />
  </svg>;
}
