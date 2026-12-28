import { useId } from "react";
import { LOWER, LowerFill, MarkGradients, UPPER } from "@/components/start/mark";

/** Das Logo als Konstruktion: erst Kreise und Linien, dann der Umriss, dann die Farbe. Reines CSS. */
export function Blueprint() {
  const id = useId();
  return (
    <svg viewBox="200 240 690 640" className="st-blue" aria-hidden="true" focusable="false">
      <defs>
        <MarkGradients id={id} />
      </defs>
      <g className="st-blue-help">
        <circle cx="664.5" cy="466" r="158" pathLength="1" />
        <circle cx="659.5" cy="525" r="105.5" pathLength="1" />
        <circle cx="654" cy="469" r="49.3" pathLength="1" />
        <path pathLength="1" d="M210 308H880" />
        <path pathLength="1" d="M210 419.5H880" />
        <path pathLength="1" d="M210 518.500H880" />
        <path pathLength="1" d="M210 630.5H880" />
        <path pathLength="1" d="M443 240 240 473" />
        <path pathLength="1" d="M664.5 250V680" />
      </g>
      <g className="st-blue-fill">
        <path d={UPPER} fill={`url(#${id}-u)`} />
        <LowerFill id={id} />
      </g>
      <g className="st-blue-line">
        <path d={UPPER} pathLength="1" />
        <path d={LOWER} pathLength="1" />
      </g>
    </svg>
  );
}
