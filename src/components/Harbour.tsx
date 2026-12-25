const navy = "#1b2350";
const red = "#e8604c";

function House({ x, y, w = 46, color = "#ffffff" }: { x: number; y: number; w?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M-6 0L${w / 2} -26L${w + 6} 0Z`} fill={navy} />
      <rect width={w} height="34" fill={color} />
      <rect x={w / 2 - 6} y="10" width="12" height="13" fill={navy} />
    </g>
  );
}

/** The picture at the top of the home page. Redraw it for your own world. */
export function Harbour() {
  // Scalloped wave edge, 80 pixels per wave.
  const waves = (y: number, shift: number) =>
    `M${-80 + shift} ${y}${"q20 -16 40 0t40 0".repeat(23)}V460H-80Z`;

  return (
    <svg
      viewBox="0 0 1600 420"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className="block h-64 w-full sm:h-80 lg:h-96"
    >
      <circle cx="1130" cy="170" r="104" fill="#fff3c9" />
      <path d="M0 300C120 216 250 220 360 262S560 214 690 258S900 300 960 300Z" fill="#e5ab16" />
      <path d="M1000 300C1090 236 1200 240 1290 214S1490 180 1600 206V300Z" fill="#e5ab16" />

      <g className="drift" fill="none" stroke={navy} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M640 96q14 -16 26 0q12 -16 26 0" />
        <path d="M724 60q10 -12 19 0q9 -12 19 0" />
        <path d="M930 118q10 -12 19 0q9 -12 19 0" />
      </g>

      {/* Island with houses, left */}
      <path d="M-20 320C60 250 190 244 290 268S420 304 470 322Z" fill="#c98f0c" />
      <House x={120} y={226} color={red} />
      <House x={186} y={222} w={38} />
      <House x={250} y={238} w={52} color={red} />

      {/* Lighthouse on a rock, right */}
      <path d="M1290 322C1330 268 1400 256 1460 262S1570 292 1610 322Z" fill="#c98f0c" />
      <path d="M1412 262L1420 120H1452L1460 262Z" fill="#ffffff" />
      <path d="M1418 158H1454L1456 190H1416Z M1414 222H1458L1460 252H1412Z" fill={red} />
      <rect x="1410" y="110" width="52" height="10" rx="3" fill={navy} />
      <rect x="1420" y="84" width="32" height="26" fill="#fff3c9" stroke={navy} strokeWidth="5" />
      <path d="M1414 84L1436 62L1458 84Z" fill={navy} />
      <House x={1490} y={244} w={42} />

      <path d={waves(318, 0)} fill="#3a4687" />

      <g className="sail">
        <g className="bob">
          <path d="M604 300H1010L974 366H640Z" fill="#ffffff" />
          <path d="M618 326H996L974 366H640Z" fill={red} />
          <rect x="654" y="250" width="286" height="50" rx="8" fill="#ffffff" />
          <rect x="700" y="208" width="190" height="42" rx="8" fill="#ffffff" />
          <path d="M756 208V158H806L800 208Z" fill={red} />
          <rect x="752" y="150" width="58" height="14" rx="4" fill={navy} />
          <rect x="858" y="170" width="6" height="40" fill={navy} />
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x={672 + i * 32} y="266" width="20" height="18" rx="4" fill={navy} />
          ))}
          <rect x="716" y="220" width="158" height="16" rx="4" fill={navy} />
        </g>
      </g>

      <path d={waves(352, -34)} fill={navy} />
    </svg>
  );
}
