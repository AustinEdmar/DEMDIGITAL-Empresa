<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Membro;
use App\Models\Membros;
use App\Rules\FicheiroCarregado;
use Illuminate\Database\Eloquent\Model;

class MembroController extends ConteudoController
{
    protected string $model = Membros::class;
    protected array $pesquisa = ['nome', 'cargo'];

    protected function regras(?Model $registo = null): array
    {
        return [
            'nome' => ['required', 'string', 'max:120'],
            'cargo' => ['required', 'string', 'max:120'],
            'foto' => ['nullable', 'string', 'max:255', new FicheiroCarregado],
            'ordem' => ['nullable', 'integer', 'min:0', 'max:65535'],
            'ativo' => ['boolean'],
        ];
    }
}