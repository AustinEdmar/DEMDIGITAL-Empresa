<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Depoimentos;
use App\Models\Dores;
use App\Models\Faqs;
use App\Models\Membros;
use App\Models\Numeros;
use App\Models\Parceiros;

use App\Models\Passos;
use App\Models\Plano;

use App\Models\Produtos;
use App\Support\Definicoes;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;

class SiteController extends Controller
{
    private const CACHE = 'Cache-Control';
    private const CACHE_VALOR = 'public, max-age=60, stale-while-revalidate=300';

    public function mostrar(): JsonResponse
    {
        $dados = Cache::remember('site.publico', 600, fn() => $this->montar());

        return response()->json($dados)->header(self::CACHE, self::CACHE_VALOR);
    }

    public function produtos(): JsonResponse
    {
        $lista = Produtos::ativos()->ordenados()->get()->map->paraFront()->values()->all();

        return response()->json($lista)->header(self::CACHE, self::CACHE_VALOR);
    }

    public function produto(string $slug): JsonResponse
    {
        $produto = Produtos::ativos()->where('slug', $slug)->firstOrFail();

        return response()->json($produto->paraFront())->header(self::CACHE, self::CACHE_VALOR);
    }

    private function montar(): array
    {
        $d = Definicoes::todas();
        $certificado = (bool) data_get($d, 'site.agt_certificado');
        $agtCurto = $certificado ? 'Facturação certificada' : 'Preparado para a AGT';

        return [
            'empresa' => $d['empresa'],
            'contacto' => $d['contacto'],
            'agt_certificado' => $certificado,
            'agt_curto' => $agtCurto,
            'descricao_site' => data_get($d, 'site.descricao')
                ?: 'A DEM DIGITAL desenvolve e vende software para empresas e instituições angolanas: gestão de filas, POS e facturação ('
                . ($certificado ? 'certificado pela AGT' : 'preparado para a AGT') . '), reservas de autocarros e gestão de visitantes.',

            'produtos' => Produtos::ativos()->ordenados()->get()->map->paraFront()->values()->all(),
            'planos' => Plano::ativos()->ordenados()->get()->map->paraFront()->values()->all(),
            'dores' => Dores::ativos()->ordenados()->with('produto:id,slug,ativo')->get()
                ->filter(fn(Dores $x) => $x->produto_id === null || $x->produto?->ativo)
                ->map->paraFront()->values()->all(),
            'passos' => Passos::ativos()->ordenados()->get()->values()
                ->map(fn(Passos $p, int $i) => [str_pad((string) ($i + 1), 2, '0', STR_PAD_LEFT), $p->titulo, $p->descricao])->all(),
            'faq' => Faqs::ativos()->ordenados()->get()->map->paraFront()->values()->all(),
            'parceiros' => Parceiros::ativos()->ordenados()->get()->map->paraFront()->values()->all(),
            'depoimentos' => Depoimentos::ativos()->ordenados()->with('produto:id,slug')->get()->map->paraFront()->values()->all(),
            'numeros' => Numeros::ativos()->ordenados()->get()->map->paraFront()->values()->all(),
            'sobre' => [
                'resumo' => data_get($d, 'sobre.resumo'),
                'paragrafos' => data_get($d, 'sobre.paragrafos', []),
                'fundacao' => data_get($d, 'sobre.fundacao'),
                'missao' => data_get($d, 'sobre.missao'),
                'equipa' => Membros::ativos()->ordenados()->get()->map->paraFront()->values()->all(),
            ],
            'tecnologias' => $d['tecnologias'] ?? [],
        ];
    }
}