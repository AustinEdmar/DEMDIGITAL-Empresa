<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Depoimento;
use App\Models\Depoimentos;
use App\Rules\FicheiroCarregado;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Validation\Rule;

class DepoimentoController extends ConteudoController
{
    protected string $model = Depoimentos::class;
    protected array $pesquisa = ['autor', 'empresa', 'texto'];
    protected array $relacoes = ['produto:id,slug,nome'];

    protected function regras(?Model $registo = null): array
    {
        return [
            'texto' => ['required', 'string', 'max:1500'],
            'autor' => ['required', 'string', 'max:120'],
            'cargo' => ['required', 'string', 'max:120'],
            'empresa' => ['nullable', 'string', 'max:120'],
            'foto' => ['nullable', 'string', 'max:255', new FicheiroCarregado],
            'produto_id' => ['nullable', 'integer', Rule::exists('produtos', 'id')],
            'ordem' => ['nullable', 'integer', 'min:0', 'max:65535'],
            'ativo' => ['boolean'],
        ];
    }
}