<?php

namespace App\Models;

use App\Models\Concerns\Conteudo;
use Illuminate\Database\Eloquent\Model;

class Membros extends Model
{
    use Conteudo;

    protected $table = 'membros';

    protected $fillable = ['nome', 'cargo', 'foto', 'ordem', 'ativo'];

    protected array $ficheiros = ['foto'];

    protected function casts(): array
    {
        return ['ativo' => 'boolean', 'ordem' => 'integer'];
    }

    public function paraFront(): array
    {
        return ['nome' => $this->nome, 'cargo' => $this->cargo, 'foto' => $this->ficheiroUrl($this->foto)];
    }
}