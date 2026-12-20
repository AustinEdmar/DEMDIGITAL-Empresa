<?php

namespace App\Models;

use App\Models\Concerns\Conteudo;
use Illuminate\Database\Eloquent\Model;

class Numeros extends Model
{
    use Conteudo;

    protected $table = 'numeros';

    protected $fillable = ['valor', 'rotulo', 'ordem', 'ativo'];

    protected function casts(): array
    {
        return ['ativo' => 'boolean', 'ordem' => 'integer'];
    }

    public function paraFront(): array
    {
        return ['v' => $this->valor, 'l' => $this->rotulo];
    }
}