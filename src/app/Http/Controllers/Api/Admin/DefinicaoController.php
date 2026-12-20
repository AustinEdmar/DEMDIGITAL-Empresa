<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Definicao;
use App\Support\Definicoes;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;

class DefinicaoController extends Controller
{
    public function mostrar(): JsonResponse
    {
        return response()->json(Definicoes::todas());
    }

    /** aceita um subconjunto: {"site":{"agt_certificado":true}} */
    public function atualizar(Request $request): JsonResponse
    {
        $regras = array_map(fn($r) => ['sometimes', ...$r], Definicoes::REGRAS);
        $dados = $request->validate($regras);

        foreach (Definicoes::chaves() as $chave) {
            if (Arr::has($dados, $chave)) {
                Definicao::updateOrCreate(['chave' => $chave], ['valor' => Arr::get($dados, $chave)]);
            }
        }

        return response()->json(Definicoes::todas());
    }
}