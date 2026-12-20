const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

export type NovoContacto = {
    nome: string; empresa?: string; telefone: string; email?: string;
    software?: string; plano?: string; mensagem?: string; aceita_privacidade: boolean; website?: string;
};

export async function enviarContacto(d: NovoContacto): Promise<{ ok: boolean; erros?: Record<string, string[]>; mensagem?: string }> {
    try {
        const r = await fetch(`${BASE}/public/contactos`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(d),
        });
        const j = (await r.json().catch(() => ({}))) as { message?: string; errors?: Record<string, string[]> };
        return r.ok ? { ok: true, mensagem: j.message } : { ok: false, erros: j.errors, mensagem: j.message };
    } catch {
        return { ok: false, mensagem: "Não foi possível ligar ao servidor. Tente novamente ou use o WhatsApp." };
    }
}