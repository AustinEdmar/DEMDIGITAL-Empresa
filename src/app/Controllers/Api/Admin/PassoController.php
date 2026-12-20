<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Passo;
use App\Models\Passos;
use Illuminate\Database\Eloquent\Model;

class PassoController extends ConteudoController
{
    protected string $model = Passos::class;
    protected array $pesquisa = ['titulo', 'descricao'];

    protected function regras(?Model $registo = null): array
    {
        return [
            'titulo' => ['required', 'string', 'max:80'],
            'descricao' => ['required', 'string', 'max:255'],
            'ordem' => ['nullable', 'integer', 'min:0', 'max:65535'],
            'ativo' => ['boolean'],
        ];
    }
}