import { useId } from "react";

/** Logo „P“, aus dem gelieferten Bild nachgezeichnet. Kommt das Original als SVG, nur diese Pfade ersetzen. */
export const UPPER = "M287 419.5 384 308H664A160.5 160.5 0 0 1 690 626.4A107 107 0 0 0 661 419.5Z";
export const LOWER =
  "M661 419.5A105.5 105.5 0 0 1 661 630.5H568C450 630.5 352 724 269 808C269 640 372 518 500 518H654A49.3 49.3 0 0 0 661 419.5Z";

export function MarkGradients({ id }: { id: string }) {
  return (
    <>
      <linearGradient id={`${id}-u`} gradientUnits="userSpaceOnUse" x1="310" y1="330" x2="800" y2="520">
        <stop offset="0" stopColor="#003bbd" />
        <stop offset=".2" stopColor="#0153dd" />
        <stop offset=".48" stopColor="#3b9bff" />
        <stop offset=".74" stopColor="#8fd0ff" />
        <stop offset="1" stopColor="#ade0ff" />
      </linearGradient>
      <linearGradient id={`${id}-l`} gradientUnits="userSpaceOnUse" x1="735" y1="440" x2="280" y2="800">
        <stop offset="0" stopColor="#002d9f" />
        <stop offset=".3" stopColor="#0148cc" />
        <stop offset=".52" stopColor="#0a6bfa" />
        <stop offset=".76" stopColor="#4aa8ff" />
        <stop offset="1" stopColor="#ade0ff" />
      </linearGradient>
    </>
  );
}

export function Mark({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="262 300 570 516" className={className} aria-hidden="true" focusable="false">
      <defs>
        <MarkGradients id={id} />
      </defs>
      <path d={UPPER} fill={`url(#${id}-u)`} />
      <path d={LOWER} fill={`url(#${id}-l)`} />
    </svg>
  );
}
