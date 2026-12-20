<?php

namespace App\Models;

use App\Models\Concerns\Conteudo;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Dores extends Model
{
    use Conteudo;

    protected $table = 'dores';

    protected $fillable = ['produto_id', 'dor', 'sol', 'ordem', 'ativo'];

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
        return ['id' => $this->produto?->slug, 'dor' => $this->dor, 'sol' => $this->sol];
    }
}