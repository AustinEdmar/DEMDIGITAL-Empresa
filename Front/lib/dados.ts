export type Produto = {
  id: string; frase: string; resto: string; nome: string; desc: string; ideal: string;
  inclui: string[]; kpi: [string, string, string, string]; codigo: string; setor: string; plataforma: string; stack: string;
  fiscal?: boolean;   // produto de facturação (mostra o selo AGT)
  captura?: string;   // ex.: "/capturas/pos.png" (ficheiro em /public). Sem isto, usa o ecrã ilustrativo
};
export type Plano = { nome: string; tipo: string; destaque?: boolean; preco?: string; itens: string[] };


export type Depoimento = { texto: string; autor: string; cargo: string; empresa?: string; foto?: string; produto?: string };
export type Parceiro = { nome: string; logo?: string; url?: string }; // logo: "/parceiros/nome.svg" (ficheiro em /public)
export type Numero = { v: string; l: string };
/* ====== CONFIRME ANTES DE PUBLICAR ====== */
export const EMPRESA = { nome: "DEM DIGITAL – Comércio e Serviços, (SU), LDA", nif: "", morada: "Luanda, Angola" };
export const CONTACTO = { email: "comercial@demdigital.ao", whatsapp: "244959131273", linkedin: "" }; // placeholders: troque pelos reais

// Só passe a true quando o certificado da AGT existir.
export const AGT_CERTIFICADO: boolean = false;
export const AGT_CURTO = AGT_CERTIFICADO ? "Facturação certificada" : "Preparado para a AGT";
export const DESCRICAO_SITE = `A DEM DIGITAL desenvolve e vende software para empresas e instituições angolanas: gestão de filas, POS e facturação (${AGT_CERTIFICADO ? "certificado pela AGT" : "preparado para a AGT"}) e gestão de visitantes.`;

// Só reais. Vazios = a secção não aparece.
//export const CLIENTES: string[] = [];

// Só reais e com autorização. Vazios = a secção não aparece.
//export const PARCEIROS: Parceiro[] = [];
//export const DEPOIMENTOS: Depoimento[] = [];
//export const NUMEROS: Numero[] = []; // ex.: { v: "12", l: "lojas com o POS" }

export const PARCEIROS: Parceiro[] = [
  {
    nome: "Unitel",
    logo: "/images/unitel.png",
    url: "https://www.unitel.ao",
  },
  {
    nome: "BAI",
    logo: "/images/unitel2.png",
    url: "https://www.bancobai.ao",
  },
  {
    nome: "Empresa X",
    logo: "/images/unitel2.png",
  },
];
export const DEPOIMENTOS: Depoimento[] = [
  {
    texto: "O que procuras, aqui encontras.",
    autor: "Geraldo Ngunza",
    cargo: "Gerente",
    empresa: "Farmacia Ngunza",
    foto: "/images/unite.png",
    produto: "POS e facturação",
  },
  {
    texto: "Uma solução que melhorou significativamente o nosso atendimento.",
    autor: "Nelson",
    cargo: "Dono",
    empresa: "Nelson Modas",
    foto: "/images/unite.png",
    produto: "Gestão de filas",
  },
];
export const NUMEROS: Numero[] = [{ v: "12", l: "lojas com o POS" }];
export const P: Produto[] = [
  { id: "filas", frase: "Criamos ambientes digitais", resto: " que organizam pessoas e tempo, do kiosk ao painel do gestor.", nome: "Gestão de filas", desc: "Organize o atendimento, do quiosque ao painel do gestor.", ideal: "Bancos, operadoras, clínicas e serviços públicos", inclui: ["Senhas no quiosque", "Chamada em monitor e voz", "Vários balcões e serviços", "Relatórios de tempo de espera"], kpi: ["Em espera", "14", "Atendidos", "96"], codigo: "A058", setor: "Telecomunicações", plataforma: "Kiosk · Web · Monitor", stack: "Kotlin · Laravel · Reverb" },
  {
    id: "pos",
    frase: AGT_CERTIFICADO ? "Pontos de venda que cumprem" : "Pontos de venda preparados",
    resto: AGT_CERTIFICADO ? " todos os requisitos fiscais angolanos, sem abrandar a caixa." : " para os requisitos fiscais angolanos, sem abrandar a caixa.",
    nome: "POS e facturação", desc: "Venda, facture e controle o stock num só sistema.", ideal: "Lojas, restaurantes e armazéns",
    inclui: [AGT_CERTIFICADO ? "Facturação conforme a AGT" : "Facturação preparada para a AGT", "Gestão de stock", "Multi-loja e perfis de utilizador", "Fecho de caixa e relatórios"],
    kpi: ["Vendas", "48", "Stock em falta", "7"], codigo: "12.500 Kz", setor: "Comércio", plataforma: "Web · Terminal", stack: "Laravel · MySQL", fiscal: true,
  },
  { id: "monitor", frase: "Um  que monitor de falhas do seus sistemas  (Internet, Energia, Servidores).", resto: " seja notificado quando houve por email, sms ou whatsapp.", nome: "Monitoramento de sistemas", desc: "Monitoramento de sistemas de informática.", ideal: "Empresas e instituições", inclui: ["Monitoramento de internet", "Monitoramento de energia", "Monitoramento de servidores", "Notificações por email, sms ou whatsapp"], kpi: ["Internet", "99.9", "Energia", "99.9"], codigo: "LB-204", setor: "Mobilidade", plataforma: "Android · iOS", stack: "Kotlin Multiplatform" },
  { id: "visitantes", frase: "Registo, controlo de acessos", resto: " e relatórios em tempo real para empresas e instituições.", nome: "Gestão de visitantes", desc: "Registe entradas e saiba quem está no edifício.", ideal: "Empresas e instituições", inclui: ["Check-in e check-out", "Cartões de visitante", "Histórico pesquisável", "Alertas ao anfitrião"], kpi: ["No edifício", "9", "Visitas hoje", "37"], codigo: "V-118", setor: "Corporativo", plataforma: "Web", stack: "Next.js · Laravel" },
];

// Se tiver preços, acrescente  preco: "a partir de X Kz/mês"
export const PLANOS: Plano[] = [
  { nome: "Essencial", tipo: "Uma loja", itens: ["1 a 3 utilizadores", "Formação remota", "Suporte por email"] },
  { nome: "Recomendado", tipo: "Várias lojas", destaque: true, itens: ["Até 15 utilizadores", "Formação presencial", "Suporte por WhatsApp"] },
  { nome: "Institucional", tipo: "À medida", itens: ["Utilizadores ilimitados", "Integração com os seus sistemas", "Suporte prioritário"] },
];

export const DORES = [
  { id: "filas", dor: "Clientes à espera sem saber quanto tempo falta", sol: "Senhas, chamada em monitor e relatórios de tempo de espera." },
  { id: "pos", dor: "Vendas, facturas e stock em sítios diferentes", sol: "Venda, facture e controle o stock num só sistema." },
  { id: "monitor", dor: "Não sabe se os seus sistemas estão a funcionar corretamente?", sol: "Receba notificações por email, sms ou whatsapp quando os seus sistemas não estiverem a funcionar corretamente." },
  { id: "visitantes", dor: "Ninguém sabe ao certo quem está no edifício", sol: "Check-in, cartões de visitante e histórico pesquisável." },
];

export const PASSOS: [string, string, string][] = [
  ["01", "Demonstração", "Mostramos o software com exemplos do seu sector."],
  ["02", "Proposta", "Licença, instalação e suporte, por escrito."],
  ["03", "Instalação", "Configuramos com os seus dados e utilizadores."],
  ["04", "Formação", "Formamos a equipa e damos suporte."],
];

export const FAQ: { q: string; a: string }[] = [
  { q: "Quem é a DEM DIGITAL?", a: `${EMPRESA.nome}, com sede em Luanda. Desenvolvemos e vendemos software para empresas e instituições angolanas: gestão de filas, POS e facturação, reservas de autocarros e gestão de visitantes.` },
  { q: "Como funciona, do pedido ao primeiro dia de uso?", a: "Começa com uma demonstração com exemplos do seu sector. Depois enviamos a proposta por escrito (licença, instalação e suporte), configuramos o software com os seus dados e utilizadores e formamos a sua equipa." },
  { q: "Posso ver o software antes de decidir?", a: "Sim. Peça uma demonstração e mostramos o software a funcionar, com exemplos do seu sector." },
  { q: "Quanto custa?", a: "O preço depende do software e da dimensão da empresa (uma loja, várias lojas ou uma instituição). Depois da demonstração recebe uma proposta por escrito." },
  { q: "Que apoio recebo depois da instalação?", a: "Formamos a equipa e damos suporte. O canal depende da licença: email no plano Essencial, WhatsApp no Recomendado e suporte prioritário no Institucional." },
  { q: "O POS cumpre os requisitos da AGT?", a: AGT_CERTIFICADO ? "O POS foi desenvolvido para a facturação exigida pela AGT e tem a respetiva certificação." : "O POS está a ser preparado para a certificação da AGT. Fale connosco para saber o estado atual antes de decidir." },
  { q: "Para que tipo de empresa serve?", a: P.map((p) => `${p.nome}: ${p.ideal}.`).join(" ") },
];

export const getProduto = (id: string) => P.find((p) => p.id === id);


export type Membro = { nome: string; cargo: string; foto?: string };
export type Sobre = {
  resumo: string; paragrafos: string[];
  fundacao: string; missao: string; equipa: Membro[];
};

// Texto da página "Sobre nós". Edite à vontade. Campos vazios = não aparecem.
export const SOBRE: Sobre = {
  resumo: "A DEM DIGITAL somos uma empresa angolana no sector tecnologico.",
  paragrafos: [
    "Somos uma empresa angolana com sede em Luanda. Desenhamos e programamos os nossos próprios softwares e vendemo-los a empresas e instituições.",
    "Cada cliente recebe o software instalado, com os seus dados e utilizadores, a equipa formada e suporte depois do arranque.",
    "Pensamos os produtos para a realidade do país: facturação alinhada com a AGT, pagamentos locais e equipamento usado em Angola.",
  ],
  fundacao: "2021",   // ex.: "2021"
  missao: "Pôr a tecnologia ao serviço do dia a dia das empresas angolanas.",     // uma frase, ex.: "Pôr a tecnologia ao serviço do dia a dia das empresas angolanas."
  equipa: [],     // ex.: [{ nome: "Nome", cargo: "Cargo", foto: "/equipa/nome.jpg" }]
};

export const TECNOLOGIAS = ["Kotlin Multiplatform", "Android", "iOS"];