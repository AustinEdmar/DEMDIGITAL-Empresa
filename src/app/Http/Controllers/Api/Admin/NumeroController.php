<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Numero;
use App\Models\Numeros;
use Illuminate\Database\Eloquent\Model;

class NumeroController extends ConteudoController
{
    protected string $model = Numeros::class;
    protected array $pesquisa = ['valor', 'rotulo'];

    protected function regras(?Model $registo = null): array
    {
        return [
            'valor' => ['required', 'string', 'max:20'],
            'rotulo' => ['required', 'string', 'max:120'],
            'ordem' => ['nullable', 'integer', 'min:0', 'max:65535'],
            'ativo' => ['boolean'],
        ];
    }
}