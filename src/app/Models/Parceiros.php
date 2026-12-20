<?php

namespace App\Models;

use App\Models\Concerns\Conteudo;
use Illuminate\Database\Eloquent\Model;

class Parceiros extends Model
{
    use Conteudo;

    protected $table = 'parceiros';

    protected $fillable = ['nome', 'logo', 'url', 'ordem', 'ativo'];

    protected array $ficheiros = ['logo'];

    protected function casts(): array
    {
        return ['ativo' => 'boolean', 'ordem' => 'integer'];
    }

    public function paraFront(): array
    {
        return ['nome' => $this->nome, 'logo' => $this->ficheiroUrl($this->logo), 'url' => $this->url];
    }
}