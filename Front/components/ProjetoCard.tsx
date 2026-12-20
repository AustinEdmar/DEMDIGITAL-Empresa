"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mock, Phone } from "./Mock";
import type { Produto } from "@/lib/dados";

export default function ProjetoCard({ p }: { p: Produto }) {
  const router = useRouter();
  return (
    <article className="proj" data-cur="Ver" onClick={() => { const h = `/produto/${p.id}`; if (window.__ir) window.__ir(h); else router.push(h); }}>
      <div className="ptop">
        <div className="pn"><i>{p.nome[0]}</i><div>{p.nome}<span>DEM DIGITAL</span></div></div>
        <Link className="btn sm" href={`/produto/${p.id}`} onClick={(e) => e.stopPropagation()}><span className="bt"><span>Ver detalhes</span><span>Ver detalhes</span></span><i className="ar">→</i></Link>
      </div>
      <div className="pcols">
        <div className="pc"><Mock p={p} /></div>
        <div className="pc"><Phone p={p} /></div>
      </div>
      <div className="pbot">
        <p className="pt"><b>{p.frase}</b>{p.resto}</p>
        <div className="pm">{[["Setor", p.setor], ["Plataforma", p.plataforma], ["Stack", p.stack]].map(([a, b]) => <div key={a}><span>{a}</span>{b}</div>)}</div>
      </div>
    </article>
  );
}
