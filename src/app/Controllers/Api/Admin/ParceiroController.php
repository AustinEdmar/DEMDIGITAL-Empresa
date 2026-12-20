<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Parceiro;
use App\Models\Parceiros;
use App\Rules\FicheiroCarregado;
use Illuminate\Database\Eloquent\Model;

class ParceiroController extends ConteudoController
{
    protected string $model = Parceiros::class;
    protected array $pesquisa = ['nome'];

    protected function regras(?Model $registo = null): array
    {
        return [
            'nome' => ['required', 'string', 'max:120'],
            'logo' => ['nullable', 'string', 'max:255', new FicheiroCarregado],
            'url' => ['nullable', 'url', 'max:255'],
            'ordem' => ['nullable', 'integer', 'min:0', 'max:65535'],
            'ativo' => ['boolean'],
        ];
    }
}