import Link from "next/link";
import { Mark } from "@/components/start/mark";
import { ThemeToggle } from "@/components/theme-toggle";
import { brand, startNav } from "@/lib/start";

export function StartHeader() {
  return (
    <header className="st-header">
      <div className="st-wrap st-header-in">
        <Link href="/" className="st-brand" aria-label={`${brand.name}, zur Startseite`}>
          <Mark />
          <span>{brand.name}</span>
        </Link>
        <nav aria-label="Hauptnavigation" className="st-nav">
          {startNav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="st-header-end">
          <ThemeToggle className="st-toggle" />
          <a href="#anfrage" className="st-btn st-btn-s">
            <span>Früh dabei sein</span>
          </a>
        </div>
      </div>
    </header>
  );
}
