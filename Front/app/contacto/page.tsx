import ContactForm from "@/components/ContactForm";
import Globe from "@/components/Globe";
import { getSite } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto — DEM DIGITAL",
  description: "Peça uma demonstração dos nossos softwares. Estamos em Luanda, Angola.",
};

type SP = Promise<Record<string, string | string[] | undefined>>;
const txt = (v: string | string[] | undefined) => (typeof v === "string" ? v : "");

export default async function Contacto({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { contacto, empresa, produtos } = await getSite();
  return (
    <main className="pg2">
      <div className="wrap">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h1>Fale connosco</h1>
            <p className="lead">Conte-nos o que precisa e mostramos o software que melhor serve o seu negócio.</p>
            <div className="ccards">
              <a className="ccard" href={`mailto:${contacto.email}`}><i>@</i><div><small>Email</small>{contacto.email}</div></a>
              <a className="ccard" href={`https://wa.me/${contacto.whatsapp}`} target="_blank" rel="noopener noreferrer"><i>WA</i><div><small>WhatsApp</small>Falar agora</div></a>
              <div className="ccard"><i>LD</i><div><small>Localização</small>{empresa.morada}</div></div>
            </div>
            <ol className="seguinte">
              <li><b>1</b>Recebemos o seu pedido e respondemos.</li>
              <li><b>2</b>Fazemos a demonstração com exemplos do seu sector.</li>
              <li><b>3</b>Enviamos a proposta por escrito.</li>
            </ol>
            <div className="relative aspect-square w-full max-w-[380px]"><Globe /></div>
          </div>
          <ContactForm
            produto={txt(sp.produto)}
            plano={txt(sp.plano)}
            produtos={produtos.map(({ id, nome }) => ({ id, nome }))}
            whatsapp={contacto.whatsapp}
          />
        </div>
      </div>
    </main>
  );
}