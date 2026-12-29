import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CrmDemo } from "@/components/start/demo-crm";
import { FlowDemo } from "@/components/start/demo-flow";
import { InsightsDemo } from "@/components/start/demo-insights";
import { LocalDemo } from "@/components/start/demo-local";
import { Breadcrumb } from "@/components/json-ld";
import { End } from "@/components/start/end";
import { Faq } from "@/components/start/faq";
import { modules, type ModuleId } from "@/lib/start";

type Props = { params: Promise<{ modul: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => modules.map((m) => ({ modul: m.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { modul } = await params;
  const m = modules.find((x) => x.slug === modul);
  return m ? { title: m.seo, description: m.meta, alternates: { canonical: `/bausteine/${m.slug}` } } : {};
}

const demos: Record<ModuleId, ReactNode> = { CRM: <CrmDemo />, FLOW: <FlowDemo />, INSIGHTS: <InsightsDemo />, LOCAL: <LocalDemo /> };

export default async function ModulePage({ params }: Props) {
  const { modul } = await params;
  const m = modules.find((x) => x.slug === modul);
  if (!m) notFound();

  return (
    <>
      <Breadcrumb name={m.id} path={`/bausteine/${m.slug}`} />
      <section className="st-wrap st-mhero">
        <h1>{m.title}</h1>
        <p className="st-lead">{m.intro}</p>
        <p className="st-actions">
          <a href="#anfrage" className="st-btn">
            <span>Früh dabei sein</span>
          </a>
          <span>In Planung, {m.id === "CRM" ? "kommt als Erstes" : "kommt nach dem CRM"}</span>
        </p>
      </section>

      <section className="st-demo" aria-labelledby="demo-t">
        <div className="st-wrap">
          <div className="st-head">
            <h2 id="demo-t">Zum Ausprobieren</h2>
            <p>{m.demoText}</p>
          </div>
          {demos[m.id]}
        </div>
      </section>

      <section className="st-wrap st-section" aria-labelledby="kann-t">
        <h2 id="kann-t">Geplante Funktionen</h2>
        <dl className="st-feats">
          {m.features.map((f) => (
            <div key={f.title}>
              <dt>{f.title}</dt>
              <dd>{f.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="st-wrap st-section">
        <Faq title={`Fragen zu ${m.id === "CRM" ? "diesem CRM" : m.id}`} items={m.questions} />
      </section>

      <End topic={m.id} title={m.askTitle} question={m.askQuestion} example={m.askExample}>
        <nav className="st-others" aria-labelledby="mehr-t">
          <h2 id="mehr-t">Passt dazu</h2>
          {modules
            .filter((x) => x.id !== m.id)
            .map((x) => (
              <Link key={x.id} href={`/bausteine/${x.slug}`}>
                <b>{x.id}</b>
                {x.line}
              </Link>
            ))}
        </nav>
      </End>
    </>
  );
}
