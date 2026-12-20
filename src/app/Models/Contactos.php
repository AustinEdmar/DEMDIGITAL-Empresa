<?php

namespace App\Models;

use App\Enums\EstadoContacto;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Contactos extends Model
{
    protected $table = 'contactos';

    protected $fillable = [
        'nome',
        'empresa',
        'telefone',
        'email',
        'produto_id',
        'produto_nome',
        'plano',
        'mensagem',
        'estado',
        'notas',
        'atribuido_a',
        'ip',
        'user_agent',
        'aceitou_privacidade_em',
    ];

    protected function casts(): array
    {
        return ['estado' => EstadoContacto::class, 'aceitou_privacidade_em' => 'datetime'];
    }

    public function produto(): BelongsTo
    {
        return $this->belongsTo(Produtos::class);
    }

    public function atribuido(): BelongsTo
    {
        return $this->belongsTo(User::class, 'atribuido_a');
    }
}