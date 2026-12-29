"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { Logo } from "@/components/start/mark";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/lib/site";
import { modules } from "@/lib/start";

const nav = [...modules.map((m) => ({ href: `/bausteine/${m.slug}`, label: m.id as string, line: m.line })), { href: "/ueber", label: "Über", line: "Wer dahintersteckt" }];

export function StartHeader() {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => menu.current?.close();
  const show = () => {
    menu.current?.showModal();
    setOpen(true);
  };

  return (
    <>
    <header className="st-header">
      <div className="st-wrap st-header-in">
        <Link href="/" className="st-brand" aria-label={`${site.name}, zur Startseite`}>
          <Logo />
        </Link>
        <nav aria-label="Hauptnavigation" className="st-nav">
          {nav.map((n) => (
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
          <button type="button" className="st-menu-btn" aria-label="Menü öffnen" aria-expanded={open} aria-controls="menue" onClick={show}>
            <ListIcon size={26} weight="bold" aria-hidden />
          </button>
        </div>
      </div>
    </header>
    {/* liegt neben der Kopfzeile, damit keine ihrer Eigenschaften die Fläche einsperrt */}
      <dialog ref={menu} id="menue" className="st-menu" aria-label="Menü" onClose={() => setOpen(false)}>
        <div className="st-header-in">
          <Link href="/" className="st-brand" aria-label={`${site.name}, zur Startseite`} onClick={close}>
            <Logo />
          </Link>
          <button type="button" className="st-menu-btn" aria-label="Menü schließen" onClick={close}>
            <XIcon size={26} weight="bold" aria-hidden />
          </button>
        </div>
        <nav aria-label="Menü">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={close} aria-current={path === n.href ? "page" : undefined}>
              {n.label}
              <small>{n.line}</small>
            </Link>
          ))}
        </nav>
        <Link href="/kontakt" className="st-btn" onClick={close}>
          <span>Früh dabei sein</span>
        </Link>
        <p className="st-direct">
          <a href={site.phoneHref}>{site.phone}</a>
        </p>
      </dialog>
    </>
  );
}
