import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import Split from "@/components/Split";
import Globe from "@/components/Globe";
import HomeFX from "@/components/HomeFX";
import ProjetoCard from "@/components/ProjetoCard";
import Btn from "@/components/Btn";
import { Phone } from "@/components/Mock";
import ScrollPath from "@/components/ScrollPath";
import { getSite } from "@/lib/site";
import type { Depoimento } from "@/lib/dados";

const TECH = ["Sistemas POS", "Apps móveis", "Plataformas web", "Gestão de filas", "Pagamentos QR"];
const SEATS = ["", "x", "", "s", "", "", "x", "", "x", "", "", "", "", "s", "", "x"];
const QR = Array.from({ length: 121 }, (_, i) => {
  const x = i % 11, y = Math.floor(i / 11);
  const f = [[0, 0], [8, 0], [0, 8]].some(([a, b]) => x >= a && x < a + 3 && y >= b && y < b + 3);
  return f ? !(x % 8 === 1 && y % 8 === 1) : (x * 7 + y * 13 + x * y) % 3 === 0;
});
const ini = (n: string) => n.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

// Em desenvolvimento, mostra exemplos marcados para se ver o desenho. Em produção, só dados reais.
const DEV = process.env.NODE_ENV !== "production";
const EX_DEP: Depoimento[] = [
  /*   { texto: "Texto do testemunho do cliente (exemplo).", autor: "Nome Apelido", cargo: "Cargo", empresa: "Empresa" }, */
  /* { texto: "Texto do testemunho do cliente (exemplo).", autor: "Nome Apelido", cargo: "Cargo", empresa: "Empresa" }, */
];

export default async function Home() {
  const site = await getSite();
  const { produtos: P, planos: PLANOS, dores: DORES, passos: PASSOS, faq: FAQ, depoimentos: DEPOIMENTOS, sobre: SOBRE } = site;
  const { empresa: EMPRESA, contacto: CONTACTO, agt_certificado: AGT_CERTIFICADO, agt_curto: AGT_CURTO } = site;
  const getProduto = (id: string) => P.find((p) => p.id === id);
  const exDep = DEPOIMENTOS.length === 0 && DEV;
  const depoimentos = DEPOIMENTOS.length ? DEPOIMENTOS : exDep ? EX_DEP : [];
  return (
    <>
      <ScrollPath />
      <HomeFX />

      {/* HERO */}
      <header className="hero" id="top">
        <Split as="h1" id="h1" parts={["Criamos software", "\n", "para o seu negócio"]} />
        <p className="hero-sub">{SOBRE.resumo} Veja o software a funcionar numa demonstração.</p>
        <div className="stage" id="stage">
          <div className="hc a">AGT<small>{AGT_CURTO}</small></div>
          <div className="hc b"><ul><li>Web</li><li>App</li><li>POS</li></ul></div>
          <div className="hc c">Kotlin Multiplatform<small>Android + iOS, um código</small></div>
          <div className="hc d">Laravel · Next.js<small>Tempo real com websockets</small></div>
          <div className="orb-wrap"><div className="orb" id="orb"><Globe /><span className="hl" /></div></div>
          <div className="cta-row">
            <Btn href="/contacto" cls="mag">Pedir demonstração</Btn>

          </div>
        </div>
      </header>

      <div className="tech">
        <div id="tech">
          {[...TECH, ...TECH].map((t, k) => <Fragment key={k}><span>{t}</span><b>✦</b></Fragment>)}
        </div>
      </div>

      {/* PARCEIROS + NÚMEROS (só dados reais; em dev mostra exemplo) */}
      {/*  {(parceiros.length > 0 || NUMEROS.length > 0) && (
        <section className="parc" id="parceiros">
          <div className="wrap">
            {parceiros.length > 0 && (
              <>
                <p className="parc-t">Já usam os nossos softwares</p>
                <div className="logos rv">
                  {parceiros.map((p) => {
                    const inner = p.logo
                      ? <Image src={p.logo} alt={p.nome} width={140} height={48} unoptimized />
                      : p.nome;
                    return p.url
                      ? <a className="logo-i" key={p.nome} href={p.url} target="_blank" rel="noopener noreferrer">{inner}</a>
                      : <span className="logo-i" key={p.nome}>{inner}</span>;
                  })}
                </div>
              </>
            )}
            {NUMEROS.length > 0 && (
              <div className="nums rv">
                {NUMEROS.map((n) => <div key={n.l}><b>{n.v}</b><span>{n.l}</span></div>)}
              </div>
            )}
            {exParc && <p className="ex-tag">EXEMPLO — só aparece em desenvolvimento. Preencha PARCEIROS em lib/dados.ts.</p>}
          </div>
        </section>
      )} */}

      {/* SOBRE NÓS */}
      <section className="sobre" id="sobre">
        <div className="wrap sobre-in">
          <div>
            <span className="tag lbl"><i />Sobre nós</span>
            <Split as="h2" className="sp" style={{ marginTop: 16 }} parts={["Uma empresa", "\n", { t: "angolana do ramo de software.", cls: "soft" }]} />
            <p className="sobre-p">{SOBRE.resumo}</p>
            {SOBRE.paragrafos[0] && <p className="sobre-p">{SOBRE.paragrafos[0]}</p>}
            <div className="cta-line">
              <Btn href="/sobre" cls="mag">Conhecer a empresa</Btn>
              <Btn href="/#trabalho" cls="line">Ver produtos</Btn>
            </div>
          </div>
          <div className="fact rv">
            <h3>O que desenvolvemos e vendemos</h3>
            <ul>
              {P.map((p) => (
                <li key={p.id}><Link href={`/produto/${p.id}`}><b>{p.nome}</b><span>{p.ideal}</span></Link></li>
              ))}
            </ul>
            <div className="fact-r"><span>Sede</span>{EMPRESA.morada}</div>
            {SOBRE.fundacao && <div className="fact-r"><span>Desde</span>{SOBRE.fundacao}</div>}
          </div>
        </div>
      </section>

      {/* EM FOCO (o painel abre até ao ecrã inteiro) */}
      <section className="expand" id="expand">
        <div className="ex-head"><span className="tag lbl"><i />Em foco</span><p>Softwares criados por nós, prontos a usar na sua empresa.</p></div>
        <div className="ex-row" id="exrow">
          <div className="exp side">{P[1] && <Phone p={P[1]} />}</div>
          <div className="exp mid">
            <div className="ph"><div className="sc"><small>A sua senha</small>
              <div className="anel"><svg viewBox="0 0 120 120"><circle className="b" cx="60" cy="60" r="54" /><circle className="f" cx="60" cy="60" r="54" strokeDasharray="339.3" strokeDashoffset="100" /></svg><div>A058</div></div>
              <div className="gl"><span>Balcão</span><span>03</span></div><div className="gl"><span>À frente</span><span>4</span></div></div></div>
            <Split as="div" className="ex-big" id="exbig" parts={["Do retalho às instituições."]} />
          </div>
          <div className="exp side">{P[2] && <Phone p={P[2]} />}</div>
        </div>
      </section>

      {/* PROBLEMA -> SOLUÇÃO */}
      <section className="prob" id="problemas">
        <div className="wrap">
          <div className="head"><span className="tag lbl"><i />O que resolvemos</span>
            <Split as="h2" className="sp" style={{ marginTop: 16 }} parts={["Menos improviso,", "\n", { t: "mais controlo.", cls: "soft" }]} /></div>
          <div className="dgrid">
            {DORES.map((d) => (
              <Link className="dor rv" href={`/produto/${d.id}`} key={d.id} data-cur="Ver">
                <small>O problema</small>
                <h3>{d.dor}</h3>
                <p>{d.sol}</p>
                <b>Ver {getProduto(d.id)?.nome} →</b>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUTOS */}
      <section className="projs" id="trabalho">
        <div className="wrap">
          <div className="head"><div><span className="tag lbl"><i />Produtos</span>
            <Split as="h2" className="sp" style={{ marginTop: 16 }} parts={["Os nossos softwares,", "\n", { t: "prontos a usar.", cls: "soft" }]} /></div></div>
          <div id="plist">{P.map((p) => <ProjetoCard key={p.id} p={p} />)}</div>
        </div>
      </section>

      {/* TESTEMUNHOS (só dados reais; em dev mostra exemplo) */}
      {depoimentos.length > 0 && (
        <section className="testem" id="testemunhos">
          <div className="wrap">
            <span className="tag lbl"><i />Testemunhos</span>
            <Split as="h2" className="sp" style={{ marginTop: 16 }} parts={["O que dizem", "\n", { t: "quem já usa.", cls: "soft" }]} />
            <div className="tgrid">
              {depoimentos.map((d, i) => (
                <figure className="tc rv" key={`${d.autor}-${i}`}>
                  <blockquote>{d.texto}</blockquote>
                  <figcaption>
                    <span className="av">{d.foto ? <Image src={d.foto} alt={d.autor} width={48} height={48} unoptimized /> : ini(d.autor)}</span>
                    <div><b>{d.autor}</b><span>{d.cargo}{d.empresa ? `, ${d.empresa}` : ""}</span></div>
                  </figcaption>
                </figure>
              ))}
            </div>
            {exDep && <p className="ex-tag">EXEMPLO — só aparece em desenvolvimento. Preencha DEPOIMENTOS em lib/dados.ts.</p>}
          </div>
        </section>
      )}

      {/* PORQUÊ */}
      <section className="why" id="porque">
        <div className="ghost" id="g1">Porquê nós</div>
        <div className="wrap">
          <div className="why-top"><p><b>Software feito para a realidade angolana.</b> Conformidade, prazos claros e código que aguenta o crescimento do seu negócio.</p></div>
          <div className="cards">
            <div className="card rv"><div className="art"><div className="gauge"><svg viewBox="0 0 120 120"><defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#86afff" /><stop offset="1" stopColor="#0a2fc4" /></linearGradient></defs><circle className="b" cx="60" cy="60" r="52" /><circle id="gf" cx="60" cy="60" r="52" stroke="url(#gg)" strokeDasharray="326.7" strokeDashoffset="326.7" /></svg><div>AGT</div></div></div>
              <h4>Conformidade de raiz</h4><p>Conhecemos as exigências da AGT e dos gateways locais. Não é um extra no fim do projeto.</p></div>
            <div className="card rv"><div className="art"><div className="orb"><span className="hl" /></div></div>
              <h4>Pronto a instalar</h4><p>Veja o sistema a funcionar antes de comprar.</p></div>
            <div className="card rv"><div className="art"><div className="ui"><div className="row"><i className="g" /><span className="tg" /></div><i /><i style={{ width: "85%" }} /><i className="g" style={{ width: "45%" }} /></div></div>
              <h4>Pensado para crescer</h4><p>Comece numa loja e acrescente utilizadores e filiais quando precisar.</p></div>
          </div>
        </div>
      </section>

      {/* SERVIÇOS (lista fixa que troca o ecrã) */}
      <section className="svc" id="servicos">
        <div className="svc-in">
          <div>
            <span className="tag lbl" style={{ marginBottom: 26 }}><i />Serviços</span>
            <ul id="sl"><li className="on">Sistemas POS</li><li>Apps móveis</li><li>Plataformas web</li><li>Pagamentos</li></ul>
            <p className="svc-note">Ecrãs ilustrativos.</p>
          </div>
          <div className="win">
            <div className="bar"><i /><i /><i /><span>demdigital.ao</span></div>
            <div className="vbody">
              <div className="vp"><span className="t">Venda #0482</span><div className="big">12.500 Kz</div>
                <div className="ln"><span>Artigos</span>3</div><div className="ln"><span>IVA</span>14%</div><div className="ln"><span>Pagamento</span>Multicaixa</div>
                <span className="okp">{AGT_CERTIFICADO ? "Validado AGT ✓" : "Pronto para a AGT ✓"}</span></div>
              <div className="vp"><div className="two">
                <div className="ph"><div className="sc"><small>Luanda → Benguela</small><div className="seatg" style={{ marginTop: 14 }}>{SEATS.map((c, k) => <i key={k} className={c} />)}</div><div className="cta2">Continuar</div></div></div>
                <div className="ph"><div className="sc"><small>A sua senha</small><b className="big">A058</b><div className="gl"><span>Balcão</span><span>03</span></div><div className="bars"><i style={{ height: "40%" }} /><i style={{ height: "80%" }} /><i style={{ height: "60%" }} /></div></div></div>
              </div></div>
              <div className="vp"><span className="t">Painel em tempo real</span>
                <div className="kp"><div><small>HOJE</small>128</div><div><small>EM ESPERA</small>14</div><div><small>ATENDIDOS</small>96</div></div>
                <div className="chart"><svg viewBox="0 0 300 100" width="100%" height="100%" preserveAspectRatio="none"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f6bff" stopOpacity=".5" /><stop offset="1" stopColor="#2f6bff" stopOpacity="0" /></linearGradient></defs><path d="M0 80 C40 70 50 30 90 40 S150 85 190 45 S260 10 300 25 L300 100 L0 100Z" fill="url(#lg)" /><path d="M0 80 C40 70 50 30 90 40 S150 85 190 45 S260 10 300 25" fill="none" stroke="#1f5cff" strokeWidth="3" /></svg></div></div>
              <div className="vp"><span className="t">Pagamento por QR</span><div className="qr">{QR.map((k, n) => <i key={n} className={k ? "k" : ""} />)}</div><span className="okp">Pagamento confirmado ✓</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA (scroll horizontal, céu com estrelas) */}
      <section className="proc" id="processo">
        <div className="ghost" id="g2">Começar</div>
        <div className="track" id="track">
          <div className="ps"><span className="tag lbl" style={{ color: "#fff" }}><i style={{ background: "#fff" }} />Como funciona</span>
            <Split as="h2" className="sp" style={{ marginTop: 16 }} parts={["Da demonstração ", { t: "ao primeiro dia de uso.", cls: "soft" }]} />
            <p>Escolha o software, nós instalamos e formamos a equipa.</p></div>
          {PASSOS.map(([n, h, d]) => (
            <div className="sc2" key={n}><b>{n}</b><div><h4>{h}</h4><p>{d}</p></div></div>
          ))}
          <div className="sc2">
            <b>→</b>
            <div>
              <h4>Pronto para começar?</h4>
              <p>Peça uma demonstração e mostramos o software com exemplos do seu sector.</p>
              <div style={{ marginTop: 18 }}><Btn href="/contacto" cls="white sm mag">Pedir demonstração</Btn></div>
            </div>
          </div>
        </div>
        <div className="pg"><i id="pgi" /></div>
      </section>

      {/* PLANOS */}
      <section className="plans" id="planos">
        <div className="ghost" id="g3">Planos</div>
        <div className="wrap">
          <div className="pl-head"><p>{PLANOS.some((pl) => pl.preco) ? "Licenças por dimensão de empresa." : "Licenças por dimensão de empresa. Preço sob consulta."}</p></div>
          <div className="pgrid">
            {PLANOS.map((pl) => (
              <div className={`plan rv ${pl.destaque ? "hl" : ""}`} key={pl.nome}>
                <h4>{pl.nome}</h4>
                <div className="pr">{pl.tipo}</div>
                <p className="preco">{pl.preco ?? "Preço sob consulta"}</p>
                <ul>{pl.itens.map((t) => <li key={t}>{t}</li>)}</ul>
                <Btn href={`/contacto?plano=${encodeURIComponent(pl.nome)}`} cls={`sm mag ${pl.destaque ? "white" : ""}`}>Pedir proposta</Btn>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq" id="faq">
        <div className="wrap faq-in">
          <div>
            <span className="tag lbl"><i />FAQ</span>
            <Split as="h2" className="sp" style={{ marginTop: 16 }} parts={["Perguntas", "\n", { t: "frequentes.", cls: "soft" }]} />
            <p className="faq-sub">Não encontra o que procura? <Link href="/contacto">Fale connosco</Link>.</p>
          </div>
          <div className="faq-list">
            {FAQ.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="foot" id="contacto">
        <div className="wrap"><span className="tag lbl"><i />Contacto</span>
          <Split as="h2" className="sp" parts={["Quer ver o software a funcionar?"]} /></div>
        <div className="ghost" id="g4">Vamos falar</div>
        <div className="orb" id="orb2"><Globe /><span className="hl" /></div>
        <div className="socials">
          <a className="round mag" href={`mailto:${CONTACTO.email}`} data-cur="Email" aria-label="Email">@</a>
          <a className="round mag" href={`https://wa.me/${CONTACTO.whatsapp}`} target="_blank" rel="noopener noreferrer" data-cur="WhatsApp" aria-label="WhatsApp">WA</a>
          {CONTACTO.linkedin && <a className="round mag" href={CONTACTO.linkedin} target="_blank" rel="noopener noreferrer" data-cur="LinkedIn" aria-label="LinkedIn">in</a>}
        </div>
        <a className="btn glass big-btn mag" href={`mailto:${CONTACTO.email}`}><span className="bt"><span>{CONTACTO.email}</span><span>{CONTACTO.email}</span></span><i className="ar">→</i></a>
        <div className="fbar">
          <span>© 2026 {EMPRESA.nome}</span>
          <span>{EMPRESA.morada} · <Link href="/sobre">Sobre nós</Link> · <Link href="/privacidade">Privacidade</Link> · <Link href="/termos">Termos</Link></span>
        </div>
      </footer>
    </>
  );
}