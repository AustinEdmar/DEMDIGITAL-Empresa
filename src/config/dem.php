<?php

return [
    'frontend_url' => env('FRONTEND_URL', 'http://localhost:3000'),
    //  'email_contactos' => env('DEM_EMAIL_CONTACTOS'),
    'email_contactos_suporte' => env('DEM_EMAIL_CONTACTOS_SUPORTE'),

    'admin' => [
        'nome' => env('ADMIN_NAME', 'Administrador'),
        'email' => env('ADMIN_EMAIL'),
        'password' => env('ADMIN_PASSWORD'),
    ],

    'defaults' => [
        'empresa' => [
            'nome' => 'DEM DIGITAL – Comércio e Serviços, (SU), LDA',
            'nif' => null,
            'morada' => 'Luanda, Angola',
        ],
        'contacto' => [
            'email' => 'geral@demdigital.ao',   // provisório
            'whatsapp' => '244900000000',       // provisório
            'linkedin' => null,
        ],
        'site' => [
            'agt_certificado' => false,         // só true quando o certificado existir
            'descricao' => null,
        ],
        'sobre' => [
            'resumo' => 'A DEM DIGITAL desenvolve e vende software para empresas e instituições angolanas: gestão de filas, POS e facturação, reservas de autocarros e gestão de visitantes.',
            'paragrafos' => [
                'Somos uma empresa angolana com sede em Luanda. Desenhamos e programamos os nossos próprios softwares e vendemo-los a empresas e instituições.',
                'Cada cliente recebe o software instalado, com os seus dados e utilizadores, a equipa formada e suporte depois do arranque.',
            ],
            'fundacao' => null,
            'missao' => null,
        ],
        'tecnologias' => ['Kotlin Multiplatform', 'Android', 'iOS · SwiftUI', 'Laravel', 'Next.js', 'Vue', 'MySQL'],
    ],
];