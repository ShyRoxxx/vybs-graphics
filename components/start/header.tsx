"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { Mark, PieceMark } from "@/components/start/mark";
import { ThemeToggle } from "@/components/theme-toggle";
import { brand, modules, startNav } from "@/lib/start";

export function StartHeader() {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const [seen, setSeen] = useState(path);
  const [turn, setTurn] = useState(0);
  // Bei jedem Seitenwechsel zieht einmal ein Band durchs Bild und das Logo rollt sich neu aus.
  if (seen !== path) {
    setSeen(path);
    setTurn(turn + 1);
  }
  const close = () => menu.current?.close();

  return (
    <header className="st-header">
      {turn > 0 && <span key={turn} className="st-swoosh" aria-hidden="true" />}
      <div className="st-wrap st-header-in">
        <Link href="/" className="st-brand" aria-label={`${brand.name}, zur Startseite`}>
          <Mark key={turn} draw sweep />
          <span>{brand.name}</span>
        </Link>
        <nav aria-label="Hauptnavigation" className="st-nav">
          {startNav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="st-header-end">
          <ThemeToggle className="st-toggle" />
          <Link href="/kontakt" className="st-btn st-btn-s">
            <span>Früh dabei sein</span>
          </Link>
          <button type="button" className="st-menu-btn" aria-label="Menü öffnen" onClick={() => menu.current?.showModal()}>
            <ListIcon size={26} weight="bold" aria-hidden />
          </button>
        </div>
      </div>
      <dialog ref={menu} className="st-menu" aria-label="Menü">
        <div className="st-menu-top">
          <Link href="/" className="st-brand" onClick={close}>
            <Mark />
            <span>{brand.name}</span>
          </Link>
          <button type="button" className="st-menu-btn" aria-label="Menü schließen" onClick={close}>
            <XIcon size={26} weight="bold" aria-hidden />
          </button>
        </div>
        <nav aria-label="Menü">
          {startNav.map((n) => {
            const m = modules.find((x) => x.id === n.label);
            return (
              <Link key={n.href} href={n.href} onClick={close} aria-current={path === n.href ? "page" : undefined}>
                {m ? <PieceMark piece={m.id} /> : <Mark />}
                <span>
                  {n.label}
                  {m && <small>{m.what}</small>}
                </span>
              </Link>
            );
          })}
        </nav>
        <Link href="/kontakt" className="st-btn st-btn-light" onClick={close}>
          <span>Früh dabei sein</span>
        </Link>
      </dialog>
    </header>
  );
}
