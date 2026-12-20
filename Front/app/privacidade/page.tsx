import { getSite } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Política de Privacidade — DEM DIGITAL" };

export default async function Privacidade() {
    const { empresa, contacto } = await getSite();
    return (
        <main className="pg2">
            <div className="wrap">
                <h1>Política de Privacidade</h1>
                <article className="legal">
                    <p>Última atualização: dezembro de 2026.</p>

                    <h2>1. Quem somos</h2>
                    <p>{empresa.nome}{empresa.nif ? `, NIF ${empresa.nif}` : ""}, com sede em {empresa.morada}. Contacto: <a href={`mailto:${contacto.email}`}>{contacto.email}</a>.</p>

                    <h2>2. Que dados recolhemos</h2>
                    <p>Os que preencher no formulário de contacto: nome, empresa, telefone, email (opcional), software de interesse e mensagem. Guardamos também o endereço IP e o tipo de navegador, por segurança.</p>

                    <h2>3. Como tratamos o seu pedido</h2>
                    <p>Ao enviar o formulário, guardamos os dados indicados para lhe responder e acompanhar o seu pedido, e enviamos um aviso por email à nossa equipa.</p>

                    <h2>4. Para que usamos os dados</h2>
                    <ul>
                        <li>Responder ao seu pedido.</li>
                        <li>Agendar a demonstração e enviar a proposta.</li>
                        <li>Proteger o formulário contra abusos.</li>
                    </ul>

                    <h2>5. Partilha e conservação</h2>
                    <p>Não partilhamos os seus dados com terceiros, exceto quando a lei o exigir. Guardamos o contacto pelo tempo necessário para tratar o pedido e cumprir obrigações legais.</p>

                    <h2>6. Cookies e serviços de terceiros</h2>
                    <p>Este site não usa cookies de publicidade nem de análise. Os tipos de letra são carregados a partir do Google Fonts, pelo que o seu navegador comunica com servidores da Google ao abrir o site.</p>

                    <h2>7. Os seus direitos</h2>
                    <p>Nos termos da legislação angolana de proteção de dados pessoais, pode pedir o acesso, a retificação ou a eliminação dos seus dados, e opor-se ao seu tratamento, escrevendo para <a href={`mailto:${contacto.email}`}>{contacto.email}</a>.</p>

                    <h2>8. Alterações</h2>
                    <p>Esta política pode ser atualizada. A data da última revisão está no topo desta página.</p>
                </article>
            </div>
        </main>
    );
}