<?php

namespace App\Enums;

enum EstadoContacto: string
{
    case Novo = 'novo';
    case EmContacto = 'em_contacto';
    case DemoAgendada = 'demo_agendada';
    case Ganho = 'ganho';
    case Perdido = 'perdido';
}