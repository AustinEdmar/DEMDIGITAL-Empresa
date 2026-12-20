<?php

namespace App\Models;

use App\Support\Definicoes;
use Illuminate\Database\Eloquent\Model;

class Definicao extends Model
{
    protected $table = 'definicoes';

    protected $fillable = ['chave', 'valor'];

    protected function casts(): array
    {
        return ['valor' => 'json'];
    }

    protected static function booted(): void
    {
        static::saved(fn() => Definicao::limpar());
        static::deleted(fn() => Definicao::limpar());
    }
}