<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\ContactoResource;
use App\Models\Contacto;
use App\Models\Contactos;
use App\Models\Depoimento;
use App\Models\Depoimentos;
use App\Models\Faq;
use App\Models\Parceiro;
use App\Models\Parceiros;
use App\Models\Produto;
use App\Models\Produtos;
use Illuminate\Http\JsonResponse;

class PainelController extends Controller
{
    public function resumo(): JsonResponse
    {
        return response()->json([
            'contactos' => [
                'total' => Contactos::count(),
                'novos' => Contactos::where('estado', 'novo')->count(),
                'ultimos_30_dias' => Contactos::where('created_at', '>=', now()->subDays(30))->count(),
                'por_estado' => Contactos::query()->selectRaw('estado, count(*) as total')->groupBy('estado')->pluck('total', 'estado'),
            ],
            'conteudo' => [
                'produtos' => Produtos::count(),
                'faqs' => Faq::count(),
                'parceiros' => Parceiros::count(),
                'depoimentos' => Depoimentos::count(),
            ],
            'recentes' => ContactoResource::collection(Contactos::with('produto:id,slug,nome')->latest()->limit(5)->get()),
        ]);
    }
}