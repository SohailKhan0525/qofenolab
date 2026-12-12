import { useId } from "react";

// Compact, server-rendered companion to the lake. Also used as the lab cover.
export default function Landscape({
  night = false,
  globe = false,
}: {
  night?: boolean;
  globe?: boolean;
}) {
  const id = useId();
  if (globe) return <Globe id={id} night={night} />;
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

// A lightweight first frame and an independent fallback when WebGL is unavailable.
function Globe({ id, night }: { id: string; night: boolean }) {
  const paint = (key: string) => "url(#" + id + key + ")";
  const pine = Array.from({ length: 51 }, (_, i) => {
    const x = i * 3,
      h = 233 + x * 0.86 - ((i * 19) % 37);
    return "M" + x + " 364V" + Math.floor(h) + "l7 64v96Z";
  }).join("");
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" aria-hidden="true">
      <defs>
        <linearGradient id={id + "air"} x2="0" y2="1">
          <stop stopColor={night ? "#101b36" : "#9bb4be"} />
          <stop offset=".48" stopColor={night ? "#414b69" : "#fff0d2"} />
          <stop offset="1" stopColor={night ? "#f49968" : "#ffbc7f"} />
        </linearGradient>
        <linearGradient id={id + "sun"} x2="0" y2="1">
          <stop stopColor={night ? "#fffde8" : "#ff8a20"} />
          <stop offset="1" stopColor={night ? "#f4d0b0" : "#ffeb82"} />
        </linearGradient>
        <linearGradient id={id + "water"}>
          <stop stopColor="#132c32" />
          <stop offset=".33" stopColor={night ? "#29394e" : "#8d9b93"} />
          <stop offset=".66" stopColor={night ? "#9f8f84" : "#e0bd8a"} />
          <stop offset=".95" stopColor="#132d34" />
        </linearGradient>
        <linearGradient id={id + "depth"} x2="0" y2="1">
          <stop stopColor="#e2ffee" />
          <stop offset=".18" stopColor="#357774" />
          <stop offset=".61" stopColor="#12373a" />
          <stop offset="1" stopColor="#42686c" />
        </linearGradient>
        <linearGradient id={id + "sail"}>
          <stop stopColor="#fa4313" />
          <stop offset=".44" stopColor="#ff6021" />
          <stop offset="1" stopColor="#bb2911" />
        </linearGradient>
        <linearGradient id={id + "jib"}>
          <stop stopColor="#ffefce" />
          <stop offset="1" stopColor="#e9af7e" />
        </linearGradient>
        <radialGradient id={id + "rim"}>
          <stop offset=".81" stopColor="#ffffff" stopOpacity="0" />
          <stop offset=".92" stopColor="#d2eeff" stopOpacity=".26" />
          <stop offset=".94" stopColor="#ffffff" stopOpacity=".6" />
          <stop offset=".956" stopColor="#384659" stopOpacity=".45" />
          <stop
            offset=".99"
            stopColor={night ? "#c5e1ff" : "#fff4de"}
            stopOpacity=".8"
          />
          <stop offset="1" stopColor="#989791" />
        </radialGradient>
        <radialGradient id={id + "light"}>
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <pattern
          id={id + "waves"}
          width="84"
          height="23"
          patternUnits="userSpaceOnUse"
        >
          <path
            stroke="#fff6ce"
            strokeWidth="1.1"
            d="M3 3h27m10 4h10m-35 6h15m4 7h27m9-11h10"
          />
          <path
            stroke="#142c34"
            strokeWidth="1.3"
            d="M9 6h17m27 5h14m-59 7h11m22-16h23"
          />
        </pattern>
        <g id={id + "boat"}>
          <path
            d="M153 335 310 90l125 306M304 362 260 375M188 340l-25 32m25-32 17 34"
            stroke="#543725"
            strokeWidth="1"
            fill="none"
          />
          <path d="M309 97Q291 78 265 84Q299 73 312 84Z" fill="#d43f16" />
          <path d="M307 96Q211 193 156 329L301 354Z" fill={paint("sail")} />
          <path
            d="M316 108Q369 232 421 390Q352 395 312 362Z"
            fill={paint("jib")}
          />
          <path
            d="M278 127q11 3 28 2M252 162q27 7 54 7M226 200q35 10 79 9M206 233q52 14 99 13M186 271q56 14 117 12M169 305q67 16 133 13M315 180q13 9 33 8M315 226q24 9 51 8M314 271q33 11 71 10M313 319q40 12 87 12"
            fill="none"
            stroke="#722309"
            strokeOpacity=".35"
          />
          <path
            d="M312 82 306 382M152 333 305 358"
            stroke="#714224"
            strokeWidth="4"
          />
          <path
            d="M312 82 306 382M152 333 305 358"
            stroke="#e7b575"
            strokeWidth="1"
          />
          <g fill="#fff1bc">
            {Array.from({ length: 16 }, (_, i) => (
              <rect
                key={i}
                x="264"
                y="157"
                width="3"
                height="15"
                transform={"rotate(" + i * 22.5 + " 265 179)"}
              />
            ))}
          </g>
          <path
            d="M153 372Q242 390 425 394L383 417Q237 421 185 394Z"
            fill="#10232b"
          />
          <path d="M153 372 193 362 425 394Q239 395 153 372" fill="#bf733f" />
          <path d="M210 380V365L299 375 319 370V388Z" fill="#632d1a" />
          <path d="M209 365 236 359 319 370 299 375Z" fill="#e7ad6e" />
          <path
            d="M154 374Q245 398 423 396"
            stroke="#f5d7a2"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M228 373l67 6"
            stroke="#192935"
            strokeDasharray="12 2"
            strokeWidth="7"
          />
        </g>
      </defs>
      <path fill={paint("air")} d="M0 0H600V365H0Z" />
      <circle cx="424" cy="193" r="83" fill={paint("sun")} />
      <path
        d="M0 125 59 170 74 166 112 215 136 190 155 219 174 204 221 251 278 186 340 243 391 214 424 258 457 222 486 249 518 199 600 171V364H0Z"
        fill={night ? "#775f68" : "#d6bcab"}
      />
      <path
        d="M0 174 76 225 108 219 176 292 241 315 358 293 442 316 503 262 600 193V365H0Z"
        fill={night ? "#454356" : "#a59f91"}
      />
      <g fill={night ? "#101b29" : "#21383c"}>
        <path d={pine} />
        <path d={pine} transform="translate(600 7) scale(-1 1)" />
      </g>
      <path d="M0 360H600V500H0Z" fill={paint("water")} />
      <use
        href={"#" + id + "boat"}
        transform="translate(0 658) scale(1 -.58)"
        opacity=".65"
      />
      <path d="M0 360H600V500H0Z" fill={paint("waves")} opacity=".53" />
      <use href={"#" + id + "boat"} />
      <path d="M0 438Q300 514 600 438V600H0Z" fill={paint("depth")} />
      <circle cx="300" cy="300" r="300" fill={paint("rim")} />
      <g fill={paint("light")}>
        <ellipse
          cx="142"
          cy="106"
          rx="87"
          ry="15"
          transform="rotate(-41 142 106)"
        />
        <ellipse
          cx="471"
          cy="159"
          rx="29"
          ry="12"
          transform="rotate(52 471 159)"
        />
        <ellipse
          cx="407"
          cy="533"
          rx="79"
          ry="12"
          transform="rotate(-24 407 533)"
        />
      </g>
    </svg>
  );
}
