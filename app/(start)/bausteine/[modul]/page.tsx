import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CrmDemo } from "@/components/start/demo-crm";
import { FlowDemo } from "@/components/start/demo-flow";
import { InsightsDemo } from "@/components/start/demo-insights";
import { LocalDemo } from "@/components/start/demo-local";
import { End } from "@/components/start/end";
import { PieceMark } from "@/components/start/mark";
import { modulePages, modules, type ModuleId } from "@/lib/start";

type Props = { params: Promise<{ modul: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => modulePages.map((m) => ({ modul: m.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { modul } = await params;
  const m = modulePages.find((x) => x.slug === modul);
  return m ? { title: `PRESENCEO ${m.id}: ${m.title.replace(/\.$/, "")}`, description: m.intro, alternates: { canonical: `/bausteine/${m.slug}` } } : {};
}

const demos: Record<ModuleId, ReactNode> = { CRM: <CrmDemo />, FLOW: <FlowDemo />, INSIGHTS: <InsightsDemo />, LOCAL: <LocalDemo /> };

export default async function ModulePage({ params }: Props) {
  const { modul } = await params;
  const m = modulePages.find((x) => x.slug === modul);
  if (!m) notFound();

  return (
    <>
      <section className="st-wrap st-mhero">
        <div>
          <h1>{m.title}</h1>
          <p>{m.intro}</p>
          <p className="st-status">{m.status}</p>
        </div>
        <PieceMark piece={m.id} className="st-mhero-mark" />
      </section>

      <section className="st-demo" aria-labelledby="demo-t">
        <div className="st-wrap">
          <div className="st-demo-head">
            <h2 id="demo-t">{m.demoTitle}</h2>
            <p>{m.demoText}</p>
          </div>
          {demos[m.id]}
        </div>
      </section>

      <section className="st-section st-wrap" aria-labelledby="kann-t">
        <h2 id="kann-t">Das soll {m.id === "CRM" ? "das CRM" : m.id} können</h2>
        <dl className="st-feats">
          {m.features.map((f) => (
            <div key={f.title}>
              <dt>{f.title}</dt>
              <dd>{f.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="st-section st-wrap" aria-labelledby="mehr-t">
        <h2 id="mehr-t">Spielt zusammen mit</h2>
        <div className="st-others">
          {modules
            .filter((x) => x.id !== m.id)
            .map((x) => (
              <Link key={x.id} href={`/bausteine/${x.id.toLowerCase()}`}>
                <PieceMark piece={x.id} />
                <span>
                  <b>{x.id}</b>
                  {x.what}
                </span>
              </Link>
            ))}
        </div>
      </section>

      <End title={m.id === "CRM" ? "Was müsste dein CRM können?" : `Was müsste ${m.id} für dich können?`} text="PRESENCEO ist noch in Planung. Wer sich jetzt meldet, redet mit." />
    </>
  );
}
