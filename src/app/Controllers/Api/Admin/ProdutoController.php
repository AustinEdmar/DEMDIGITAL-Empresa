<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Produto;
use App\Models\Produtos;
use App\Rules\FicheiroCarregado;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Validation\Rule;

class ProdutoController extends ConteudoController
{
    protected string $model = Produtos::class;
    protected array $pesquisa = ['nome', 'slug', 'setor', 'ideal'];

    protected function regras(?Model $registo = null): array
    {
        return [
            'slug' => ['required', 'string', 'max:60', 'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/', Rule::unique('produtos', 'slug')->ignore($registo?->getKey())],
            'nome' => ['required', 'string', 'max:120'],
            'frase' => ['required', 'string', 'max:160'],
            'resto' => ['nullable', 'string', 'max:255'],
            'descricao' => ['required', 'string', 'max:255'],
            'ideal' => ['required', 'string', 'max:255'],
            'inclui' => ['required', 'array', 'min:1', 'max:12'],
            'inclui.*' => ['required', 'string', 'max:160'],
            'kpi' => ['required', 'array', 'size:4'],
            'kpi.*' => ['required', 'string', 'max:40'],
            'codigo' => ['required', 'string', 'max:40'],
            'setor' => ['required', 'string', 'max:80'],
            'plataforma' => ['required', 'string', 'max:120'],
            'stack' => ['required', 'string', 'max:120'],
            'fiscal' => ['boolean'],
            'captura' => ['nullable', 'string', 'max:255', new FicheiroCarregado],
            'ordem' => ['nullable', 'integer', 'min:0', 'max:65535'],
            'ativo' => ['boolean'],
        ];
    }
}