"use client";

import { useState } from "react";
import { ClockIcon } from "@phosphor-icons/react/dist/ssr/Clock";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { PhoneIcon } from "@phosphor-icons/react/dist/ssr/Phone";
import { StarIcon } from "@phosphor-icons/react/dist/ssr/Star";
import { useCount } from "@/components/start/hooks";

const parts = [
  { id: "zeiten", label: "Öffnungszeiten" },
  { id: "telefon", label: "Telefonnummer" },
  { id: "leistungen", label: "Leistungen" },
  { id: "fotos", label: "Eigene Fotos" },
  { id: "text", label: "Kurze Beschreibung" },
  { id: "antwort", label: "Antwort auf Bewertungen" },
] as const;

export function LocalDemo() {
  const [on, setOn] = useState<string[]>(["telefon"]);
  const has = (id: string) => on.includes(id);
  const full = on.length === parts.length;
  const percent = useCount(Math.round((on.length / parts.length) * 100));

  return (
    <div className="st-loc">
      <div>
        <p className="st-loc-sum">
          <strong>{percent} %</strong> {full ? "ausgefüllt. So findet dich jemand und weiß sofort Bescheid." : "ausgefüllt"}
        </p>
        <span className="st-loc-bar" aria-hidden="true">
          <i style={{ scale: `${on.length / parts.length} 1` }} />
        </span>
        <div className="st-loc-list" role="group" aria-label="Angaben im Profil">
          {parts.map((p) => (
            <button key={p.id} type="button" role="switch" aria-checked={has(p.id)} onClick={() => setOn((o) => (o.includes(p.id) ? o.filter((x) => x !== p.id) : [...o, p.id]))}>
              {p.label}
              <i aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
      <div className="st-loc-phone" aria-hidden="true">
        <div className="st-loc-map" data-full={full}>
          <svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid slice">
            <path d="M-10 120 130 70 210 96 410 20M90-10 130 70 104 190M210 96 250 190M210 96 300-10M-10 40 104 24M250 150 410 110" />
          </svg>
          <span>
            <MapPinIcon size={40} weight="fill" />
          </span>
        </div>
        <div className="st-loc-card">
          <b>Dein Betrieb</b>
          <span className="st-stars">
            {[0, 1, 2, 3, 4].map((i) => (
              <StarIcon key={i} size={16} weight="fill" />
            ))}
          </span>
          <div className="st-loc-row" data-on={has("text")}>
            <p>Sanitär und Heizung aus der Region, seit drei Generationen.</p>
          </div>
          <div className="st-loc-row" data-on={has("zeiten")}>
            <p>
              <ClockIcon size={18} weight="bold" /> Geöffnet, schließt um 17 Uhr
            </p>
          </div>
          <div className="st-loc-row" data-on={has("telefon")}>
            <p>
              <PhoneIcon size={18} weight="bold" /> Anrufen
            </p>
          </div>
          <div className="st-loc-row" data-on={has("leistungen")}>
            <p className="st-loc-tags">
              <span>Bad</span>
              <span>Heizung</span>
              <span>Notdienst</span>
            </p>
          </div>
          <div className="st-loc-row" data-on={has("fotos")}>
            <p className="st-loc-pics">
              <i />
              <i />
              <i />
            </p>
          </div>
          <div className="st-loc-row" data-on={has("antwort")}>
            <p className="st-loc-reply">
              „Schnell und sauber gearbeitet.“
              <span>Antwort: Danke dir, das freut uns!</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
