"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { enviarContacto } from "@/lib/api";

type Opcao = { id: string; nome: string };

export default function ContactForm({
  produto, plano, produtos, whatsapp,
}: { produto: string; plano: string; produtos: Opcao[]; whatsapp: string }) {
  const [sw, setSw] = useState(produtos.find((p) => p.id === produto)?.id ?? produtos[0]?.id ?? "");
  const [msg, setMsg] = useState(plano ? `Quero saber o preço da licença ${plano}.` : "");
  const [estado, setEstado] = useState<"parado" | "a-enviar" | "ok" | "erro">("parado");
  const [erro, setErro] = useState("");

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setEstado("a-enviar");
    const r = await enviarContacto({
      nome: String(f.get("nome") ?? ""),
      empresa: String(f.get("empresa") ?? "") || undefined,
      telefone: String(f.get("telefone") ?? ""),
      email: String(f.get("email") ?? "") || undefined,
      software: sw || undefined,
      plano: plano || undefined,
      mensagem: msg || undefined,
      aceita_privacidade: f.get("aceita") === "on",
      website: String(f.get("website") ?? ""),
    });
    if (r.ok) { setEstado("ok"); return; }
    setErro(r.erros ? Object.values(r.erros).flat().join(" ") : r.mensagem ?? "Não foi possível enviar. Tente novamente.");
    setEstado("erro");
  }

  if (estado === "ok") {
    return (
      <div className="fm">
        <h2 className="text-3xl">Pedido recebido</h2>
        <p>Entraremos em contacto em breve. Se for urgente, fale connosco pelo WhatsApp.</p>
        <a className="btn" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
          <span className="bt"><span>Abrir WhatsApp</span><span>Abrir WhatsApp</span></span><i className="ar">→</i>
        </a>
      </div>
    );
  }

  const rotulo = estado === "a-enviar" ? "A enviar…" : "Enviar pedido";
  return (
    <form className="fm" onSubmit={enviar}>
      <label>Nome<input name="nome" required autoComplete="name" /></label>
      <label>Empresa<input name="empresa" autoComplete="organization" /></label>
      <label>Telefone<input name="telefone" type="tel" required autoComplete="tel" /></label>
      <label>Email (opcional)<input name="email" type="email" autoComplete="email" /></label>
      <label>Software
        <select value={sw} onChange={(e) => setSw(e.target.value)}>
          {produtos.map((p) => <option key={p.id} value={p.id}>{p.nome}</option>)}
        </select>
      </label>
      <label>Mensagem<textarea rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
      {/* armadilha para robôs: escondido, não preencher */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", opacity: 0 }} />
      <label className="chk">
        <input type="checkbox" name="aceita" required />
        <span>Li e aceito a <Link href="/privacidade">Política de Privacidade</Link>.</span>
      </label>
      {estado === "erro" && <p className="aviso" role="alert">{erro}</p>}
      <button className="btn mag" type="submit" disabled={estado === "a-enviar"}>
        <span className="bt"><span>{rotulo}</span><span>{rotulo}</span></span><i className="ar">→</i>
      </button>
      <p className="aviso">Guardamos o seu pedido para lhe responder.</p>
    </form>
  );
}