<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Dor;
use App\Models\Dores;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Validation\Rule;

class DorController extends ConteudoController
{
    protected string $model = Dores::class;
    protected array $pesquisa = ['dor', 'sol'];
    protected array $relacoes = ['produto:id,slug,nome'];

    protected function regras(?Model $registo = null): array
    {
        return [
            'produto_id' => ['nullable', 'integer', Rule::exists('produtos', 'id')],
            'dor' => ['required', 'string', 'max:200'],
            'sol' => ['required', 'string', 'max:255'],
            'ordem' => ['nullable', 'integer', 'min:0', 'max:65535'],
            'ativo' => ['boolean'],
        ];
    }
}