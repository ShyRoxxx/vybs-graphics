import { useId } from "react";

/**
 * Logo „P“, rechnerisch an das gelieferte Bild angepasst (Kurven unter 1 px Abweichung bei 1080 px).
 * Dieselben Pfade liegen als fertige Dateien in public/brand/. Kommt Phillips Original als SVG, hier und dort tauschen.
 */
export const UPPER = "M286.5 419.5 384 308H664.5A158 158 0 0 1 822.5 466A158 163 0 0 1 690 626.9A107 107 0 0 0 661 419.5Z";
export const LOWER =
  "M661 419.5A105.5 105.5 0 0 1 661 630.5H568C475.300 630.5 374.500 690 268.500 808C264.800 666.200 363.700 518.5 500 518.5H641C674 518.5 703.500 494 703.500 464C703.500 440 684 419.5 661 419.5Z";
/** Mittellinien der beiden Bandhälften: für Zeichnen, Lichtlauf und Karten. */
export const UPPER_LINE = "M280 364H664A105 105 0 0 1 664 580";
export const LOWER_LINE = "M655 400A87 87 0 0 1 655 574H534C415 574 310 682 250 840";

const upperStops = ["#024bd4", "#0146cb", "#0152d9", "#0c67e9", "#2182f7", "#389cfc", "#53b1fc", "#6cc0fc", "#8ad0fc", "#a4dbfd", "#a6dcfd"];
const lowerStops = ["#0134a1", "#0245c4", "#0254dc", "#0253df", "#0254e0", "#065fed", "#1378f9", "#2f99fd", "#58b7fc", "#86cffd", "#aaddfd"];

export function MarkGradients({ id }: { id: string }) {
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

export function LowerFill({ id, clip }: { id: string; clip?: string }) {
  return (
    <>
      <path d={LOWER} fill={`url(#${id}-l)`} clipPath={clip} />
      <path d={LOWER} fill={`url(#${id}-h)`} clipPath={clip} />
      <path d={LOWER} fill={`url(#${id}-s)`} clipPath={clip} />
    </>
  );
}

/**
 * Die beiden Bandhälften. `draw`: das Band rollt sich beim Einblenden aus. `sweep`: ein Lichtstreifen läuft
 * das Band entlang (Dauerschleife im Kopfbild, sonst beim Darüberfahren). Beides reines CSS, siehe start.css.
 */
export function MarkBody({ id, draw, sweep }: { id: string; draw?: boolean; sweep?: boolean }) {
  return (
    <>
      <defs>
        <MarkGradients id={id} />
        {draw && (
          <>
            <mask id={`${id}-mu`} maskUnits="userSpaceOnUse" x="236" y="290" width="640" height="536">
              <path className="st-draw st-draw-1" pathLength={1} d={UPPER_LINE} fill="none" stroke="#fff" strokeWidth="190" />
            </mask>
            <mask id={`${id}-ml`} maskUnits="userSpaceOnUse" x="200" y="290" width="676" height="600">
              <path className="st-draw st-draw-2" pathLength={1} d={LOWER_LINE} fill="none" stroke="#fff" strokeWidth="200" />
            </mask>
          </>
        )}
        {sweep && (
          <>
            <clipPath id={`${id}-cu`}>
              <path d={UPPER} />
            </clipPath>
            <clipPath id={`${id}-cl`}>
              <path d={LOWER} />
            </clipPath>
          </>
        )}
      </defs>
      <g mask={draw ? `url(#${id}-mu)` : undefined}>
        <path d={UPPER} fill={`url(#${id}-u)`} />
        {sweep && (
          <g clipPath={`url(#${id}-cu)`}>
            <path className="st-sweep st-sweep-1" pathLength={1} d={UPPER_LINE} fill="none" stroke="#fff" strokeWidth="190" />
          </g>
        )}
      </g>
      <g mask={draw ? `url(#${id}-ml)` : undefined}>
        <LowerFill id={id} />
        {sweep && (
          <g clipPath={`url(#${id}-cl)`}>
            <path className="st-sweep st-sweep-2" pathLength={1} d={LOWER_LINE} fill="none" stroke="#fff" strokeWidth="200" />
          </g>
        )}
      </g>
    </>
  );
}

export function Mark({ className = "", draw, sweep }: { className?: string; draw?: boolean; sweep?: boolean }) {
  const id = useId();
  return (
    <svg viewBox="262 300 570 516" className={className} aria-hidden="true" focusable="false">
      <MarkBody id={id} draw={draw} sweep={sweep} />
    </svg>
  );
}

/* Das P in vier Teilen, in der Reihenfolge des Bandes. Schnittkanten haben den Winkel vom Anfang des Bandes. */
export const PIECES = [
  { id: "LOCAL", half: "u", clip: "200,280 633.700,280 485,450 200,450" },
  { id: "FLOW", half: "u", clip: "633.700,280 900,280 900,720 600,720 600,450 485,450" },
  { id: "CRM", half: "l", clip: "604.700,500 604.700,400 900,400 900,660 464.800,660" },
  { id: "INSIGHTS", half: "l", clip: "200,500 604.700,500 464.800,660 464.800,900 200,900" },
] as const;

/** Logo blass, ein Teil in Farbe: Kennzeichen der einzelnen Bausteine. */
export function PieceMark({ piece, className = "" }: { piece: string; className?: string }) {
  const id = useId();
  const p = PIECES.find((x) => x.id === piece) ?? PIECES[0];
  return (
    <svg viewBox="262 300 570 516" className={`st-piece ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <MarkGradients id={id} />
        <clipPath id={`${id}-c`}>
          <polygon points={p.clip} />
        </clipPath>
      </defs>
      <path className="st-piece-rest" d={UPPER} />
      <path className="st-piece-rest" d={LOWER} />
      <g className="st-piece-on">
        {p.half === "u" ? <path d={UPPER} fill={`url(#${id}-u)`} clipPath={`url(#${id}-c)`} /> : <LowerFill id={id} clip={`url(#${id}-c)`} />}
      </g>
    </svg>
  );
}
