import { useId } from "react";

/**
 * Logo „P“, rechnerisch an das gelieferte Bild angepasst (Kurven unter 1 px Abweichung bei 1080 px).
 * Dieselben Pfade liegen als fertige Dateien in public/brand/. Kommt Phillips Original als SVG, hier und dort tauschen.
 */
const UPPER = "M286.5 419.5 384 308H664.5A158 158 0 0 1 822.5 466A158 163 0 0 1 690 626.9A107 107 0 0 0 661 419.5Z";
const LOWER =
  "M661 419.5A105.5 105.5 0 0 1 661 630.5H568C475.300 630.5 374.500 690 268.500 808C264.800 666.200 363.700 518.5 500 518.5H641C674 518.5 703.500 494 703.500 464C703.500 440 684 419.5 661 419.5Z";
const upperStops = ["#024bd4", "#0146cb", "#0152d9", "#0c67e9", "#2182f7", "#389cfc", "#53b1fc", "#6cc0fc", "#8ad0fc", "#a4dbfd", "#a6dcfd"];
const lowerStops = ["#0134a1", "#0245c4", "#0254dc", "#0253df", "#0254e0", "#065fed", "#1378f9", "#2f99fd", "#58b7fc", "#86cffd", "#aaddfd"];

function MarkGradients({ id }: { id: string }) {
  return (
    <>
      <linearGradient id={`${id}-u`} gradientUnits="userSpaceOnUse" x1="300" y1="364" x2="822" y2="500">
        {upperStops.map((c, i) => (
          <stop key={i} offset={i / 10} stopColor={c} />
        ))}
      </linearGradient>
      <linearGradient id={`${id}-l`} gradientUnits="userSpaceOnUse" x1="735" y1="440" x2="280" y2="800">
        {lowerStops.map((c, i) => (
          <stop key={i} offset={i / 10} stopColor={c} />
        ))}
      </linearGradient>
      {/* Wölbung des unteren Bandes: oben Schatten, unten Licht */}
      <radialGradient id={`${id}-s`} gradientUnits="userSpaceOnUse" cx="640" cy="490" r="125">
        <stop offset="0" stopColor="#00278c" stopOpacity=".75" />
        <stop offset="1" stopColor="#00278c" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-h`} gradientUnits="userSpaceOnUse" cx="680" cy="650" r="150">
        <stop offset="0" stopColor="#0a78ff" stopOpacity=".95" />
        <stop offset="1" stopColor="#0a78ff" stopOpacity="0" />
      </radialGradient>
    </>
  );
}

function MarkPaths({ id }: { id: string }) {
  return (
    <>
      <path d={UPPER} fill={`url(#${id}-u)`} />
      <path d={LOWER} fill={`url(#${id}-l)`} />
      <path d={LOWER} fill={`url(#${id}-h)`} />
      <path d={LOWER} fill={`url(#${id}-s)`} />
    </>
  );
}

export function Mark() {
  const id = useId();
  return (
    <svg viewBox="262 300 570 516" aria-hidden="true" focusable="false">
      <defs>
        <MarkGradients id={id} />
      </defs>
      <MarkPaths id={id} />
    </svg>
  );
}

/** Großes Band im Startbereich. Rollt sich einmal aus und steht dann still. */
export function HeroMark() {
  const id = useId();
  return (
    <svg viewBox="262 300 570 516" className="st-band" aria-hidden="true" focusable="false">
      <defs>
        <MarkGradients id={id} />
        <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x="200" y="280" width="680" height="620">
          <path className="st-draw" pathLength={1} d="M250 364H664A105 105 0 0 1 664 574H534C415 574 310 682 240 850" fill="none" stroke="#fff" strokeWidth="230" />
        </mask>
      </defs>
      <g mask={`url(#${id}-m)`}>
        <MarkPaths id={id} />
      </g>
    </svg>
  );
}
