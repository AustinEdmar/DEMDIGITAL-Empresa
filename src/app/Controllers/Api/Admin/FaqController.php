<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Faq;
use App\Models\Faqs;
use Illuminate\Database\Eloquent\Model;

class FaqController extends ConteudoController
{
    protected string $model = Faqs::class;
    protected array $pesquisa = ['pergunta', 'resposta'];

    protected function regras(?Model $registo = null): array
    {
        return [
            'pergunta' => ['required', 'string', 'max:255'],
            'resposta' => ['required', 'string', 'max:3000'],
            'ordem' => ['nullable', 'integer', 'min:0', 'max:65535'],
            'ativo' => ['boolean'],
        ];
    }
}