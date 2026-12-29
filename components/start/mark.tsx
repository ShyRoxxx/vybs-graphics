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

/** Schriftzug „PRESENCEO“ (Syne) als Pfad */
const WORD =
  "M973.8 504.2V463.5H1087.7Q1108.1 463.5 1120 452.5Q1131.9 441.5 1131.9 421.9Q1131.9 401.5 1120 390.8Q1108.1 380 1087.7 380H980V585H928.8V336.2H1083.1Q1103.8 336.2 1122.1 341.2Q1140.4 346.2 1154 356.5Q1167.7 366.9 1175.4 383.1Q1183.1 399.2 1183.1 421.9Q1183.1 444.2 1175.4 460Q1167.7 475.8 1154 485.6Q1140.4 495.4 1122.1 499.8Q1103.8 504.2 1083.1 504.2ZM1235.2 585V336.2H1404Q1432.8 336.2 1454.2 344Q1475.5 351.9 1487.5 368.7Q1499.4 385.4 1499.4 411.5Q1499.4 429.2 1493.2 441.5Q1487.1 453.8 1476.1 461.5Q1465.2 469.2 1450.9 473.3Q1436.7 477.3 1420.5 478.5L1415.2 475.4Q1442.1 475.8 1459.4 479.8Q1476.7 483.8 1485.3 494.4Q1494 505 1494 525.8V585H1442.8V529.2Q1442.8 515 1437.8 507.1Q1432.8 499.2 1420 496.2Q1407.1 493.1 1382.8 493.1H1286.3V585ZM1286.3 453.1H1404Q1425.5 453.1 1436.9 442.7Q1448.2 432.3 1448.2 414.6Q1448.2 397.7 1436.9 388.8Q1425.5 380 1404 380H1286.3ZM1608 481.2V542.3H1799.9V585H1556.8V336.2H1799.5V378.8H1608V440.8H1764.9V481.2ZM1840.1 501.2H1892Q1893.5 514.2 1904.1 524.8Q1914.7 535.4 1932 541.3Q1949.3 547.3 1970.8 547.3Q1990.5 547.3 2003.2 543.1Q2015.8 538.8 2022 531.2Q2028.2 523.5 2028.2 512.7Q2028.2 502.3 2020.5 496.7Q2012.8 491.2 1996.2 487.5Q1979.7 483.8 1952.8 480Q1931.6 476.9 1912.8 471.3Q1893.9 465.8 1879.5 456.9Q1865.1 448.1 1856.8 435.2Q1848.5 422.3 1848.5 404.6Q1848.5 382.7 1861 366.2Q1873.5 349.6 1898.2 340.4Q1922.8 331.2 1958.5 331.2Q2012.4 331.2 2041.4 354Q2070.5 376.9 2069.7 416.9H2019.7Q2018.2 394.2 2000.7 384.2Q1983.2 374.2 1956.6 374.2Q1932 374.2 1916 381.5Q1900.1 388.8 1900.1 406.5Q1900.1 413.5 1903.9 418.7Q1907.8 423.8 1917 427.7Q1926.2 431.5 1942 435Q1957.8 438.5 1981.2 441.9Q2003.2 445 2021 450.2Q2038.9 455.4 2051.8 463.7Q2064.7 471.9 2071.6 484.6Q2078.5 497.3 2078.5 515.8Q2078.5 538.5 2066.8 555.2Q2055.1 571.9 2030.7 581.2Q2006.2 590.4 1967.4 590.4Q1939.7 590.4 1918.5 584.4Q1897.4 578.5 1882 568.5Q1866.6 558.5 1857 546.5Q1847.4 534.6 1843.3 522.7Q1839.3 510.8 1840.1 501.2ZM2178.7 481.2V542.3H2370.6V585H2127.5V336.2H2370.2V378.8H2178.7V440.8H2335.6V481.2ZM2679.6 534.2 2663.5 540.8V336.2H2714.6V585H2663.5L2462.3 388.5L2478.5 381.9V585H2427.3V336.2H2478.5ZM3068.2 495.4Q3064.8 525.4 3047.1 546.5Q3029.4 567.7 2999 578.8Q2968.6 590 2926.7 590Q2891.7 590 2862.7 581.9Q2833.6 573.8 2812.7 557.7Q2791.7 541.5 2780.2 517.5Q2768.6 493.5 2768.6 461.2Q2768.6 428.8 2780.2 404.6Q2791.7 380.4 2812.7 364Q2833.6 347.7 2862.7 339.4Q2891.7 331.2 2926.7 331.2Q2968.6 331.2 2999.2 342.7Q3029.8 354.2 3047.5 375.6Q3065.2 396.9 3068.2 427.3H3017.5Q3012.5 411.2 3000.7 399.4Q2989 387.7 2970.5 381.5Q2952.1 375.4 2926.7 375.4Q2895.2 375.4 2871.3 385.2Q2847.5 395 2834.4 414Q2821.3 433.1 2821.3 461.2Q2821.3 488.8 2834.4 507.7Q2847.5 526.5 2871.3 536.3Q2895.2 546.2 2926.7 546.2Q2952.1 546.2 2970.3 540Q2988.6 533.8 3000.3 522.3Q3012.1 510.8 3017.5 495.4ZM3173.4 481.2V542.3H3365.3V585H3122.2V336.2H3364.9V378.8H3173.4V440.8H3330.3V481.2ZM3570.1 590Q3520.5 590 3485.3 574.4Q3450.1 558.8 3431.4 530Q3412.8 501.2 3412.8 460.8Q3412.8 420 3431.4 391.2Q3450.1 362.3 3485.3 346.7Q3520.5 331.2 3570.1 331.2Q3620.1 331.2 3655.1 346.7Q3690.1 362.3 3708.7 391.2Q3727.4 420 3727.4 460.8Q3727.4 501.2 3708.7 530Q3690.1 558.8 3655.1 574.4Q3620.1 590 3570.1 590ZM3570.1 545.8Q3600.8 545.8 3624.1 536.5Q3647.4 527.3 3660.7 508.5Q3673.9 489.6 3673.9 460.8Q3673.9 431.9 3660.7 413.1Q3647.4 394.2 3624.1 384.8Q3600.8 375.4 3570.1 375.4Q3539.7 375.4 3515.8 384.8Q3492 394.2 3478.5 413.1Q3465.1 431.9 3465.1 460.8Q3465.1 489.6 3478.5 508.5Q3492 527.3 3515.8 536.5Q3539.7 545.8 3570.1 545.8Z";

/** Logo mit Schriftzug, Schrift in der Textfarbe */
export function Logo() {
  const id = useId();
  return (
    <svg viewBox="262 300 3496 516" className="st-logo" aria-hidden="true" focusable="false">
      <defs>
        <MarkGradients id={id} />
      </defs>
      <MarkPaths id={id} />
      <path d={WORD} fill="currentColor" />
    </svg>
  );
}

/** Startbild: das Logo als Band, oben die Anfrage, unten derselbe Kunde als Auftrag. Rollt sich einmal aus und steht dann still. */
export function HeroMark() {
  const id = useId();
  return (
    <svg viewBox="262 300 570 516" className="st-band" role="img" aria-label="Das PRESENCEO-Logo als Band: Aus der Anfrage „Badsanierung“ oben wird unten ein Auftrag über 8.400 €.">
      <defs>
        <MarkGradients id={id} />
        <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x="200" y="280" width="680" height="620">
          <path className="st-draw" pathLength={1} d="M250 364H664A105 105 0 0 1 664 574H534C415 574 310 682 240 850" fill="none" stroke="#fff" strokeWidth="230" />
        </mask>
      </defs>
      <g mask={`url(#${id}-m)`}>
        <MarkPaths id={id} />
      </g>
      <g className="st-card">
        <rect x="446" y="327" width="190" height="74" rx="11" />
        <text x="464" y="359" className="st-card-t">
          Badsanierung
        </text>
        <text x="464" y="383" className="st-card-s">
          Anfrage über Google
        </text>
      </g>
      <g className="st-card">
        <rect x="470" y="538" width="190" height="74" rx="11" />
        <text x="488" y="570" className="st-card-t">
          Badsanierung
        </text>
        <text x="488" y="594" className="st-card-s">
          Auftrag, 8.400 €
        </text>
        <circle cx="636" cy="575" r="11" />
        <path d="m631 575 3.600 3.700 6.800-7" />
      </g>
    </svg>
  );
}
