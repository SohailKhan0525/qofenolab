import { useId } from "react";

// Compact, server-rendered companion to the lake. Also used as the lab cover.
export default function Landscape({ night = false }: { night?: boolean }) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      width="100%"
      height="100%"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id + "air"} x1="0" x2="0" y2="1">
          <stop stopColor={night ? "#13243b" : "#eff0e8"} />
          <stop offset=".72" stopColor={night ? "#ac7a72" : "#ffebca"} />
        </linearGradient>
        <linearGradient id={id + "lake"} x1="0" x2="0" y2="1">
          <stop stopColor={night ? "#455366" : "#edd9be"} />
          <stop offset="1" stopColor="#182f37" />
        </linearGradient>
      </defs>
      <path d="M0 0H1440V900H0Z" fill={"url(#" + id + "air)"} />
      <circle cx="1050" cy="365" r="164" fill={night ? "#fce7c5" : "#fa703b"} />
      <path
        d="M0 670L530 615 668 548 721 561 824 480 869 499 946 457 1107 537 1280 422 1440 353V680H0Z"
        fill={night ? "#65576a" : "#d7b79d"}
      />
      <path
        d="M0 600L330 667 604 610 720 580 810 610 937 559 1099 602 1230 502 1312 528 1440 423V690H0Z"
        fill={night ? "#33394c" : "#94a09a"}
      />
      <path
        d="M0 611Q99 605 278 661L700 690H1440V480L1282 537 1210 593 1095 637 886 680 0 690Z"
        fill="#40545a"
      />
      <path d="M0 681H1440V900H0Z" fill={"url(#" + id + "lake)"} />
      <path
        d="M0 640L159 676 310 694H0ZM1440 551L1301 630 1219 667 1121 689H1440Z"
        fill="#1e3539"
      />
      <path d="M985 580L940 714 985 702Z" fill="#c94826" />
      <path d="M989 600L1032 709 989 701Z" fill="#fff1ce" />
      <path d="M930 719L1044 717 1025 728 943 730Z" fill="#1b272e" />
    </svg>
  );
}
