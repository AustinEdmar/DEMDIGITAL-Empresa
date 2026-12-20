import { getSite } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Termos de Utilização — DEM DIGITAL" };

export default async function Termos() {
    const { empresa, contacto } = await getSite();
    return (
        <main className="pg2">
            <div className="wrap">
                <h1>Termos de Utilização</h1>
                <article className="legal">
                    <p>Última atualização: dezembro de 2026.</p>

                    <h2>1. Âmbito</h2>
                    <p>Este site apresenta os softwares e serviços de {empresa.nome}. Ao usá-lo, aceita estes termos.</p>

                    <h2>2. Informação do site</h2>
                    <p>Os ecrãs e valores mostrados são ilustrativos. As funcionalidades, os preços e as condições de cada software são os definidos na proposta escrita que lhe enviarmos.</p>

                    <h2>3. Licenças e contratos</h2>
                    <p>A utilização dos nossos softwares rege-se pela proposta e pelo contrato acordados com cada cliente, e não por estes termos.</p>

                    <h2>4. Propriedade intelectual</h2>
                    <p>Os conteúdos, marcas e o desenho deste site pertencem à {empresa.nome} ou são usados com licença. Não os pode reproduzir sem autorização.</p>

                    <h2>5. Responsabilidade</h2>
                    <p>Procuramos manter a informação correta e atualizada, mas não garantimos que o site esteja livre de erros ou interrupções. Não somos responsáveis pelo conteúdo de sites externos para onde aponte.</p>

                    <h2>6. Lei aplicável</h2>
                    <p>Estes termos regem-se pela lei angolana.</p>

                    <h2>7. Contacto</h2>
                    <p>Questões sobre estes termos: <a href={`mailto:${contacto.email}`}>{contacto.email}</a>.</p>
                </article>
            </div>
        </main>
    );
}