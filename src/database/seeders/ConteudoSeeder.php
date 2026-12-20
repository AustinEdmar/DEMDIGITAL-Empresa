<?php

namespace Database\Seeders;

use App\Models\Dor;
use App\Models\Dores;
use App\Models\Faq;
use App\Models\Faqs;
use App\Models\Passo;
use App\Models\Passos;
use App\Models\Plano;
use App\Models\Produto;
use App\Models\Produtos;
use Illuminate\Database\Seeder;

class ConteudoSeeder extends Seeder
{
    public function run(): void
    {
        $produtos = [
            [
                'slug' => 'filas',
                'nome' => 'Gestão de filas',
                'frase' => 'Criamos ambientes digitais',
                'resto' => 'que organizam pessoas e tempo, do kiosk ao painel do gestor.',
                'descricao' => 'Organize o atendimento, do quiosque ao painel do gestor.',
                'ideal' => 'Bancos, operadoras, clínicas e serviços públicos',
                'inclui' => ['Senhas no quiosque', 'Chamada em monitor e voz', 'Vários balcões e serviços', 'Relatórios de tempo de espera'],
                'kpi' => ['Em espera', '14', 'Atendidos', '96'],
                'codigo' => 'A058',
                'setor' => 'Telecomunicações',
                'plataforma' => 'Kiosk · Web · Monitor',
                'stack' => 'Kotlin · Laravel · Reverb',
                'fiscal' => false
            ],
            [
                'slug' => 'pos',
                'nome' => 'POS e facturação',
                'frase' => 'Pontos de venda preparados',
                'resto' => 'para os requisitos fiscais angolanos, sem abrandar a caixa.',
                'descricao' => 'Venda, facture e controle o stock num só sistema.',
                'ideal' => 'Lojas, restaurantes e armazéns',
                'inclui' => ['Facturação preparada para a AGT', 'Gestão de stock', 'Multi-loja e perfis de utilizador', 'Fecho de caixa e relatórios'],
                'kpi' => ['Vendas', '48', 'Stock em falta', '7'],
                'codigo' => '12.500 Kz',
                'setor' => 'Comércio',
                'plataforma' => 'Web · Terminal',
                'stack' => 'Laravel · MySQL',
                'fiscal' => true
            ],

            [
                'slug' => 'monitor',
                'nome' => 'Monitorização de sistemas',
                'frase' => 'Tenha os seus sistemas sempre sob controlo',
                'resto' => 'com monitorização automática e alertas em tempo real.',
                'descricao' => 'Monitorize websites, APIs e servidores, detecte falhas e receba alertas quando os seus serviços ficarem indisponíveis.',
                'ideal' => 'Empresas, programadores, agências digitais e equipas de TI',
                'inclui' => [
                    'Monitorização de websites e APIs',
                    'Verificação automática de disponibilidade',
                    'Alertas por email e notificações',
                    'Histórico de incidentes e relatórios'
                ],
                'kpi' => ['Serviços activos', '32', 'Disponibilidade', '99.9%'],
                'codigo' => 'MON-204',
                'setor' => 'Tecnologia',
                'plataforma' => 'Web · Mobile',
                'stack' => 'Laravel · React · Reverb',
                'fiscal' => false
            ],

            [
                'slug' => 'visitantes',
                'nome' => 'Gestão de visitantes',
                'frase' => 'Registo, controlo de acessos',
                'resto' => 'e relatórios em tempo real para empresas e instituições.',
                'descricao' => 'Registe entradas e saiba quem está no edifício.',
                'ideal' => 'Empresas e instituições',
                'inclui' => ['Check-in e check-out', 'Cartões de visitante', 'Histórico pesquisável', 'Alertas ao anfitrião'],
                'kpi' => ['No edifício', '9', 'Visitas hoje', '37'],
                'codigo' => 'V-118',
                'setor' => 'Corporativo',
                'plataforma' => 'Web',
                'stack' => 'Next.js · Laravel',
                'fiscal' => false
            ],
        ];
        foreach ($produtos as $i => $p) {
            Produtos::updateOrCreate(['slug' => $p['slug']], $p + ['ordem' => $i + 1, 'ativo' => true]);
        }

        if (Plano::count() === 0) {
            $planos = [
                ['nome' => 'Essencial', 'tipo' => 'Uma loja', 'destaque' => false, 'itens' => ['1 a 3 utilizadores', 'Formação remota', 'Suporte por email']],
                ['nome' => 'Recomendado', 'tipo' => 'Várias lojas', 'destaque' => true, 'itens' => ['Até 15 utilizadores', 'Formação presencial', 'Suporte por WhatsApp']],
                ['nome' => 'Institucional', 'tipo' => 'À medida', 'destaque' => false, 'itens' => ['Utilizadores ilimitados', 'Integração com os seus sistemas', 'Suporte prioritário']],
            ];
            foreach ($planos as $i => $p) {
                Plano::create($p + ['ordem' => $i + 1, 'ativo' => true]);
            }
        }

        if (Dores::count() === 0) {
            $dores = [
                ['filas', 'Clientes à espera sem saber quanto tempo falta', 'Senhas, chamada em monitor e relatórios de tempo de espera.'],
                ['pos', 'Vendas, facturas e stock em sítios diferentes', 'Venda, facture e controle o stock num só sistema.'],
                ['monitor', 'Falhas nos sistemas descobertas tarde demais', 'Monitorização automática, alertas em tempo real e histórico de disponibilidade.'],
                ['visitantes', 'Ninguém sabe ao certo quem está no edifício', 'Check-in, cartões de visitante e histórico pesquisável.'],
            ];
            foreach ($dores as $i => [$slug, $dor, $sol]) {
                Dores::create(['produto_id' => Produtos::where('slug', $slug)->value('id'), 'dor' => $dor, 'sol' => $sol, 'ordem' => $i + 1, 'ativo' => true]);
            }
        }

        if (Passos::count() === 0) {
            $passos = [
                ['Demonstração', 'Mostramos o software com exemplos do seu sector.'],
                ['Proposta', 'Licença, instalação e suporte, por escrito.'],
                ['Instalação', 'Configuramos com os seus dados e utilizadores.'],
                ['Formação', 'Formamos a equipa e damos suporte.'],
            ];
            foreach ($passos as $i => [$t, $d]) {
                Passos::create(['titulo' => $t, 'descricao' => $d, 'ordem' => $i + 1, 'ativo' => true]);
            }
        }

        if (Faqs::count() === 0) {
            $tipos = Produtos::orderBy('ordem')->get()->map(fn($p) => "{$p->nome}: {$p->ideal}.")->implode(' ');
            $faqs = [
                ['Quem é a DEM DIGITAL?', 'DEM DIGITAL – Comércio e Serviços, (SU), LDA, com sede em Luanda. Desenvolvemos e vendemos software para empresas e instituições angolanas'],
                ['Como funciona, do pedido ao primeiro dia de uso?', 'Começa com uma demonstração com exemplos do seu sector. Depois enviamos a proposta por escrito (licença, instalação e suporte), configuramos o software com os seus dados e utilizadores e formamos a sua equipa.'],
                ['Posso ver o software antes de decidir?', 'Sim. Peça uma demonstração e mostramos o software a funcionar, com exemplos do seu sector.'],
                ['Quanto custa?', 'O preço depende do software e da dimensão da empresa (uma loja, várias lojas ou uma instituição). Depois da demonstração recebe uma proposta por escrito.'],
                ['Que apoio recebo depois da instalação?', 'Formamos a equipa e damos suporte. O canal depende da licença: email no plano Essencial, WhatsApp no Recomendado e suporte prioritário no Institucional.'],
                ['O POS cumpre os requisitos da AGT?', 'O POS está a ser preparado para a certificação da AGT. Fale connosco para saber o estado atual antes de decidir.'],
                ['Para que tipo de empresa serve?', $tipos],
            ];
            foreach ($faqs as $i => [$q, $a]) {
                Faqs::create(['pergunta' => $q, 'resposta' => $a, 'ordem' => $i + 1, 'ativo' => true]);
            }
        }
    }
}