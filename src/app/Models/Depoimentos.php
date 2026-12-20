<?php

namespace App\Models;

use App\Models\Concerns\Conteudo;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Depoimentos extends Model
{
    use Conteudo;

    protected $table = 'depoimentos';

    protected $fillable = ['texto', 'autor', 'cargo', 'empresa', 'foto', 'produto_id', 'ordem', 'ativo'];

    protected array $ficheiros = ['foto'];

    protected function casts(): array
    {
        return ['ativo' => 'boolean', 'ordem' => 'integer'];
    }

    public function produto(): BelongsTo
    {
        return $this->belongsTo(Produtos::class);
    }

    public function paraFront(): array
    {
        return [
            'texto' => $this->texto,
            'autor' => $this->autor,
            'cargo' => $this->cargo,
            'empresa' => $this->empresa,
            'foto' => $this->ficheiroUrl($this->foto),
            'produto' => $this->produto?->slug,
        ];
    }
}