<?php

namespace App\Models;

use App\Models\Concerns\Conteudo;
use Illuminate\Database\Eloquent\Model;

class Passos extends Model
{
    use Conteudo;

    protected $table = 'passos';

    protected $fillable = ['titulo', 'descricao', 'ordem', 'ativo'];

    protected function casts(): array
    {
        return ['ativo' => 'boolean', 'ordem' => 'integer'];
    }
}