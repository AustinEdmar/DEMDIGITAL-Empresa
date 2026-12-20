<?php

namespace App\Models;

use App\Models\Concerns\Conteudo;
use Illuminate\Database\Eloquent\Model;

class Faqs extends Model
{
    use Conteudo;

    protected $table = 'faqs';

    protected $fillable = ['pergunta', 'resposta', 'ordem', 'ativo'];

    protected function casts(): array
    {
        return ['ativo' => 'boolean', 'ordem' => 'integer'];
    }

    public function paraFront(): array
    {
        return ['q' => $this->pergunta, 'a' => $this->resposta];
    }
}