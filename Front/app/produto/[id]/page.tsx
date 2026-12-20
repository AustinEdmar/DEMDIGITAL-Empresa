import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Btn from "@/components/Btn";
import { Mock, Phone } from "@/components/Mock";
import { getSite } from "@/lib/site";
import type { Metadata } from "next";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  const { produtos } = await getSite();
  return produtos.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const { produtos } = await getSite();
  const p = produtos.find((x) => x.id === id);
  return p ? { title: `${p.nome} — DEM DIGITAL`, description: p.desc } : { title: "Produto — DEM DIGITAL" };
}

export default async function Produto({ params }: Props) {
  const { id } = await params;
  const site = await getSite();
  const p = site.produtos.find((x) => x.id === id);
  if (!p) notFound();
  const outros = site.produtos.filter((x) => x.id !== p.id);

  return (
    <main className="pg2">
      <div className="wrap">
        <div className="crumbs"><Link href="/#trabalho">Produtos</Link><span>/</span><b>{p.nome}</b></div>

        <section className="p-hero">
          <div>
            <h1>{p.nome}</h1>
            <p className="lead">{p.desc}</p>
            <div className="ideal"><span>Ideal para</span>{p.ideal}</div>
            {p.fiscal && <p className="agt">{site.agt_curto}</p>}
            <div className="cta-line">
              <Btn href={`/contacto?produto=${p.id}`} cls="mag">Pedir demonstração</Btn>
              <Btn href="/#planos" cls="line">Ver licenças</Btn>
            </div>
          </div>
          <div className="stage2">
            {p.captura
              ? <Image src={p.captura} alt={`Ecrã do ${p.nome}`} fill sizes="(max-width:900px) 100vw, 50vw" className="cap" />
              : <><Mock p={p} /><Phone p={p} /></>}
          </div>
        </section>
        {!p.captura && <p className="note">Ecrãs ilustrativos.</p>}

        <h2 className="sec-t">O que inclui</h2>
        <div className="inc">
          {p.inclui.map((t, i) => (
            <article className="inc-c" key={t}><i>{String(i + 1).padStart(2, "0")}</i><h3>{t}</h3></article>
          ))}
        </div>

        {outros.length > 0 && (
          <>
            <h2 className="sec-t">Outros softwares</h2>
            <div className="inc">
              {outros.map((o) => (
                <Link className="inc-c" href={`/produto/${o.id}`} key={o.id}><i>{o.nome[0]}</i><h3>{o.nome}</h3><p>{o.desc}</p></Link>
              ))}
            </div>
          </>
        )}

        <div className="band">
          <h2>Quer ver o {p.nome} a funcionar?</h2>
          <Btn href={`/contacto?produto=${p.id}`} cls="white mag">Pedir demonstração</Btn>
        </div>
      </div>
    </main>
  );
}