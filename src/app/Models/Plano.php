<?php

namespace App\Models;

use App\Models\Concerns\Conteudo;
use Illuminate\Database\Eloquent\Model;

class Plano extends Model
{
    use Conteudo;

    protected $table = 'planos';

    protected $fillable = ['nome', 'tipo', 'destaque', 'preco', 'itens', 'ordem', 'ativo'];

    protected function casts(): array
    {
        return ['itens' => 'array', 'destaque' => 'boolean', 'ativo' => 'boolean', 'ordem' => 'integer'];
    }

    public function paraFront(): array
    {
        return [
            'nome' => $this->nome,
            'tipo' => $this->tipo,
            'destaque' => $this->destaque,
            'preco' => $this->preco,
            'itens' => $this->itens ?? [],
        ];
    }
}