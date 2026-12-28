"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { BellRingingIcon } from "@phosphor-icons/react/dist/ssr/BellRinging";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { StarIcon } from "@phosphor-icons/react/dist/ssr/Star";
import { steps } from "@/lib/start";

/* Kleine Beispiel-Ansichten. Betriebe und Zahlen sind erfunden und stehen nur für die Idee. */

function FoundVisual() {
  return (
    <div className="st-sheet st-map">
      <svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid slice">
        <path d="M-10 120 130 70 210 96 410 20M90-10 130 70 104 190M210 96 250 190M210 96 300-10M-10 40 104 24M250 150 410 110" />
      </svg>
      <span className="st-pin">
        <MapPinIcon size={34} weight="fill" />
      </span>
      <div className="st-map-card">
        <b>Dein Betrieb</b>
        <span className="st-stars">
          {[0, 1, 2, 3, 4].map((i) => (
            <StarIcon key={i} size={15} weight="fill" />
          ))}
        </span>
        <span>1,2 km entfernt, jetzt geöffnet</span>
      </div>
    </div>
  );
}

function CaptureVisual() {
  return (
    <div className="st-capture">
      <div className="st-sheet st-form">
        <b>Anfrage auf deiner Website</b>
        <span>Name</span>
        <i>Jana Beispiel</i>
        <span>Worum geht es?</span>
        <i>Bad im Altbau sanieren</i>
      </div>
      <div className="st-sheet st-entry">
        <small>Neuer Lead</small>
        <b>Jana Beispiel</b>
        <span>Badsanierung, über die Website</span>
      </div>
    </div>
  );
}

function OfferVisual() {
  const row = ["Neu", "Kontakt", "Angebot", "Auftrag"];
  return (
    <div className="st-sheet st-lead-card">
      <div className="st-lead-top">
        <span className="st-avatar">JB</span>
        <span>
          <b>Badsanierung</b>
          Jana Beispiel
        </span>
      </div>
      <div className="st-stagebar">
        {row.map((r, i) => (
          <span key={r} data-on={i <= 2}>
            {r}
          </span>
        ))}
      </div>
      <dl>
        <dt>Zuständig</dt>
        <dd>Tom aus dem Büro</dd>
        <dt>Angebot</dt>
        <dd>8.400 €</dd>
      </dl>
    </div>
  );
}

function RemindVisual() {
  return (
    <div className="st-remind">
      <div className="st-sheet st-remind-back" />
      <div className="st-sheet st-remind-back" />
      <div className="st-sheet st-remind-card">
        <span className="st-bell">
          <BellRingingIcon size={24} weight="fill" />
        </span>
        <span>
          <b>Angebot seit 5 Tagen offen</b>
          Badsanierung, Jana Beispiel
        </span>
        <em>
          Jetzt nachfassen <ArrowRightIcon size={15} weight="bold" />
        </em>
      </div>
    </div>
  );
}

function InsightVisual() {
  const rows = [
    { from: "Empfehlung", all: 58, won: 40 },
    { from: "Google", all: 92, won: 36 },
    { from: "Website", all: 70, won: 24 },
    { from: "Instagram", all: 44, won: 7 },
  ];
  return (
    <div className="st-sheet st-insight">
      <p>
        <span data-k="all">Anfragen</span>
        <span data-k="won">Aufträge</span>
      </p>
      {rows.map((r) => (
        <div key={r.from}>
          <span>{r.from}</span>
          <i style={{ width: `${r.all}%` }}>
            <u style={{ width: `${(r.won / r.all) * 100}%` }} />
          </i>
        </div>
      ))}
    </div>
  );
}

const visuals: ReactNode[] = [<FoundVisual key="1" />, <CaptureVisual key="2" />, <OfferVisual key="3" />, <RemindVisual key="4" />, <InsightVisual key="5" />];

/** Fünf Schritte; das Band läuft hinter den Bildern von Schritt zu Schritt und zeichnet sich beim Scrollen weiter. */
export function Steps() {
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const grad = useRef<SVGLinearGradientElement>(null);
  const token = useRef<SVGGElement>(null);
  const label = useRef<SVGTextElement>(null);

  useEffect(() => {
    const el = root.current;
    const line = path.current;
    if (!el || !line) return;
    const reduce = document.documentElement.classList.contains("reduce-motion");
    const arts = Array.from(el.querySelectorAll<HTMLElement>(".st-step-art"));
    let frame = 0;
    let total = 0;
    let centers: number[] = [];

    const draw = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const p = reduce ? 1 : Math.max(0, Math.min(1, (window.innerHeight * 0.75 - r.top) / r.height));
      line.style.strokeDashoffset = String(1 - p);
      // An der Spitze reist die Anfrage mit und bekommt hinter jedem Bild ihren neuen Namen.
      if (token.current && label.current && total) {
        const at = line.getPointAtLength(total * p);
        token.current.setAttribute("transform", `translate(${at.x.toFixed(1)} ${at.y.toFixed(1)})`);
        token.current.setAttribute("opacity", p > 0.01 && p < 0.995 ? "1" : "0");
        const step = centers.filter((c) => c < at.y).length - 1;
        label.current.textContent = steps[Math.max(0, step)].token;
      }
    };
    const measure = () => {
      const box = el.getBoundingClientRect();
      const mid = arts.map((a) => {
        const r = a.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, top: r.top - box.top, bottom: r.bottom - box.top };
      });
      const rad = Math.min(110, box.width * 0.09);
      let d = `M${mid[0].x} ${mid[0].top + 40}`;
      for (let i = 0; i < mid.length - 1; i++) {
        const y = (mid[i].bottom + mid[i + 1].top) / 2;
        const dir = Math.sign(mid[i + 1].x - mid[i].x) || 1;
        d += `V${y - rad}Q${mid[i].x} ${y} ${mid[i].x + dir * rad} ${y}H${mid[i + 1].x - dir * rad}Q${mid[i + 1].x} ${y} ${mid[i + 1].x} ${y + rad}`;
      }
      d += `V${mid[mid.length - 1].top + 60}`;
      svg.current?.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
      line.setAttribute("d", d);
      grad.current?.setAttribute("y2", String(box.height));
      total = line.getTotalLength();
      centers = mid.map((m) => (m.top + m.bottom) / 2);
      draw();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }),
      { threshold: 0.35 },
    );
    arts.forEach((a) => io.observe(a));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={root} className="st-steps">
      <svg ref={svg} className="st-snake" aria-hidden="true" preserveAspectRatio="none">
        <defs>
          <linearGradient ref={grad} id="st-snake-g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="3000">
            <stop offset="0" stopColor="#ade0ff" />
            <stop offset=".16" stopColor="#3b9bff" />
            <stop offset=".3" stopColor="#0153dd" />
            <stop offset=".46" stopColor="#8fd0ff" />
            <stop offset=".64" stopColor="#0a6bfa" />
            <stop offset=".8" stopColor="#ade0ff" />
            <stop offset="1" stopColor="#0148cc" />
          </linearGradient>
        </defs>
        <path ref={path} pathLength={1} fill="none" stroke="url(#st-snake-g)" />
        <g ref={token} className="st-token" opacity="0">
          <rect x="-68" y="-24" width="136" height="48" rx="24" />
          <text ref={label} y="6" textAnchor="middle">
            {steps[0].token}
          </text>
        </g>
      </svg>
      <ol>
        {steps.map((s, i) => (
          <li key={s.id} className="st-step">
            <div className="st-step-text">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <p className="st-module">
                <Link href={`/bausteine/${s.module.toLowerCase()}`}>Baustein {s.module}</Link>
              </p>
            </div>
            <div className="st-step-art" aria-hidden="true">
              {visuals[i]}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
