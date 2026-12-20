import { cache } from "react";
import {
    AGT_CERTIFICADO, AGT_CURTO, CONTACTO, DEPOIMENTOS, DESCRICAO_SITE, DORES, EMPRESA, FAQ,
    NUMEROS, P, PARCEIROS, PASSOS, PLANOS, SOBRE, TECNOLOGIAS,
} from "@/lib/dados";
import type { Depoimento, Membro, Numero, Parceiro, Plano, Produto } from "@/lib/dados";

const API = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

export type SiteData = {
    empresa: { nome: string; nif: string; morada: string };
    contacto: { email: string; whatsapp: string; linkedin: string };
    agt_certificado: boolean;
    agt_curto: string;
    descricao_site: string;
    produtos: Produto[];
    planos: Plano[];
    dores: { id: string; dor: string; sol: string }[];
    passos: [string, string, string][];
    faq: { q: string; a: string }[];
    parceiros: Parceiro[];
    depoimentos: Depoimento[];
    numeros: Numero[];
    sobre: { resumo: string; paragrafos: string[]; fundacao: string; missao: string; equipa: Membro[] };
    tecnologias: string[];
};

// o que a API devolve (JSON usa null onde o front usa "ausente")
type Raw = {
    empresa: { nome: string; nif: string | null; morada: string };
    contacto: { email: string; whatsapp: string; linkedin: string | null };
    agt_certificado: boolean;
    agt_curto: string;
    descricao_site: string;
    produtos: (Omit<Produto, "captura"> & { captura: string | null })[];
    planos: (Omit<Plano, "preco"> & { preco: string | null })[];
    dores: { id: string | null; dor: string; sol: string }[];
    passos: [string, string, string][];
    faq: { q: string; a: string }[];
    parceiros: { nome: string; logo: string | null; url: string | null }[];
    depoimentos: { texto: string; autor: string; cargo: string; empresa: string | null; foto: string | null; produto: string | null }[];
    numeros: Numero[];
    sobre: {
        resumo: string; paragrafos: string[] | null; fundacao: string | null; missao: string | null;
        equipa: { nome: string; cargo: string; foto: string | null }[];
    };
    tecnologias: string[];
};

function normalizar(r: Raw): SiteData {
    return {
        empresa: { nome: r.empresa.nome, nif: r.empresa.nif ?? "", morada: r.empresa.morada },
        contacto: { email: r.contacto.email, whatsapp: r.contacto.whatsapp, linkedin: r.contacto.linkedin ?? "" },
        agt_certificado: r.agt_certificado,
        agt_curto: r.agt_curto,
        descricao_site: r.descricao_site,
        produtos: r.produtos.map((p) => ({ ...p, captura: p.captura ?? undefined })),
        planos: r.planos.map((p) => ({ ...p, preco: p.preco ?? undefined })),
        dores: r.dores.flatMap((d) => (d.id ? [{ id: d.id, dor: d.dor, sol: d.sol }] : [])),
        passos: r.passos,
        faq: r.faq,
        parceiros: r.parceiros.map((p) => ({ nome: p.nome, logo: p.logo ?? undefined, url: p.url ?? undefined })),
        depoimentos: r.depoimentos.map((d) => ({
            texto: d.texto, autor: d.autor, cargo: d.cargo,
            empresa: d.empresa ?? undefined, foto: d.foto ?? undefined, produto: d.produto ?? undefined,
        })),
        numeros: r.numeros,
        sobre: {
            resumo: r.sobre.resumo,
            paragrafos: r.sobre.paragrafos ?? [],
            fundacao: r.sobre.fundacao ?? "",
            missao: r.sobre.missao ?? "",
            equipa: r.sobre.equipa.map((m) => ({ nome: m.nome, cargo: m.cargo, foto: m.foto ?? undefined })),
        },
        tecnologias: r.tecnologias,
    };
}

// cópia de segurança: o conteúdo de lib/dados.ts
const ESTATICO: SiteData = {
    empresa: EMPRESA,
    contacto: CONTACTO,
    agt_certificado: AGT_CERTIFICADO,
    agt_curto: AGT_CURTO,
    descricao_site: DESCRICAO_SITE,
    produtos: P,
    planos: PLANOS,
    dores: DORES,
    passos: PASSOS,
    faq: FAQ,
    parceiros: PARCEIROS,
    depoimentos: DEPOIMENTOS,
    numeros: NUMEROS,
    sobre: SOBRE,
    tecnologias: TECNOLOGIAS,
};

// só para o servidor (Server Components). Revalida a cada 60 s.
export const getSite = cache(async (): Promise<SiteData> => {
    try {
        const r = await fetch(`${API}/public/site`, {
            headers: { Accept: "application/json" },
            next: { revalidate: 60, tags: ["site"] },
            signal: AbortSignal.timeout(5000),
        });
        if (!r.ok) throw new Error(`API ${r.status}`);
        const raw = (await r.json()) as Raw;
        if (!raw.produtos?.length) throw new Error("API sem produtos");
        return normalizar(raw);
    } catch (e) {
        console.error("[getSite] a usar os dados estáticos de lib/dados.ts:", e);
        return ESTATICO;
    }
});