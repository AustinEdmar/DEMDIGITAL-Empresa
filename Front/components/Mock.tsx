import type { Produto } from "@/lib/dados";

const BARS = [35, 55, 45, 75, 60, 90, 70, 82];

export function Mock({ p }: { p: Produto }) {
  return (
    <div className="mk">
      <header><i /><i /><i /><span>{p.nome}</span></header>
      <div>
        <aside><b /><s /><s /><s /></aside>
        <section className="mm">
          <div className="k"><p>{p.kpi[0]}<b>{p.kpi[1]}</b></p><p>{p.kpi[2]}<b>{p.kpi[3]}</b></p></div>
          <div className="g">{BARS.map((v, i) => <i key={i} style={{ height: v + "%" }} />)}</div>
          {p.inclui.slice(0, 3).map((t) => <em key={t}>{t}<u /></em>)}
        </section>
      </div>
    </div>
  );
}

export function Phone({ p }: { p: Produto }) {
  return (
    <div className="ph">
      <div className="sc">
        <small>{p.nome}</small>
        <b className="big">{p.codigo}</b>
        {p.inclui.slice(0, 3).map((t) => <div className="gl" key={t}>{t}</div>)}
        <div className="cta2">Continuar</div>
      </div>
    </div>
  );
}