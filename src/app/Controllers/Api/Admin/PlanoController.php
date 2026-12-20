<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Plano;
use Illuminate\Database\Eloquent\Model;

class PlanoController extends ConteudoController
{
    protected string $model = Plano::class;
    protected array $pesquisa = ['nome', 'tipo'];

    protected function regras(?Model $registo = null): array
    {
        return [
            'nome' => ['required', 'string', 'max:80'],
            'tipo' => ['required', 'string', 'max:80'],
            'destaque' => ['boolean'],
            'preco' => ['nullable', 'string', 'max:80'],
            'itens' => ['required', 'array', 'min:1', 'max:12'],
            'itens.*' => ['required', 'string', 'max:160'],
            'ordem' => ['nullable', 'integer', 'min:0', 'max:65535'],
            'ativo' => ['boolean'],
        ];
    }
}