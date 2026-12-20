<?php

namespace App\Models\Concerns;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;

trait Conteudo
{
    protected static function bootConteudo(): void
    {
        // qualquer alteração limpa a cache do endpoint público
        static::saved(fn() => Cache::forget('site.publico'));
        static::deleted(fn() => Cache::forget('site.publico'));
    }

    public function scopeAtivos(Builder $q): Builder
    {
        return $q->where('ativo', true);
    }

    public function scopeOrdenados(Builder $q): Builder
    {
        return $q->orderBy('ordem')->orderBy('id');
    }

    /** colunas que guardam caminhos de ficheiros (definidas em $ficheiros no modelo) */
    public function colunasFicheiro(): array
    {
        return property_exists($this, 'ficheiros') ? $this->ficheiros : [];
    }

    public function ficheiroUrl(?string $caminho): ?string
    {
        return $caminho ? Storage::disk('public')->url($caminho) : null;
    }
}