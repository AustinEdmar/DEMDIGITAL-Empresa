<?php

namespace App\Models;

use App\Models\Concerns\Conteudo;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Produtos extends Model
{
    use Conteudo;

    protected $table = 'produtos';

    protected $fillable = [
        'slug',
        'nome',
        'frase',
        'resto',
        'descricao',
        'ideal',
        'inclui',
        'kpi',
        'codigo',
        'setor',
        'plataforma',
        'stack',
        'fiscal',
        'captura',
        'ordem',
        'ativo',
    ];

    protected array $ficheiros = ['captura'];

    protected function casts(): array
    {
        return ['inclui' => 'array', 'kpi' => 'array', 'fiscal' => 'boolean', 'ativo' => 'boolean', 'ordem' => 'integer'];
    }

    public function dores(): HasMany
    {
        return $this->hasMany(Dor::class);
    }

    /** formato exato do tipo Produto em lib/dados.ts */
    public function paraFront(): array
    {
        $resto = (string) $this->resto;
        // o Laravel apara espaços ao receber dados; devolvemos o espaço que o front concatena
        if ($resto !== '' && !preg_match('/^[\s,.;:!?]/u', $resto)) {
            $resto = ' ' . $resto;
        }

        return [
            'id' => $this->slug,
            'frase' => $this->frase,
            'resto' => $resto,
            'nome' => $this->nome,
            'desc' => $this->descricao,
            'ideal' => $this->ideal,
            'inclui' => $this->inclui ?? [],
            'kpi' => $this->kpi ?? [],
            'codigo' => $this->codigo,
            'setor' => $this->setor,
            'plataforma' => $this->plataforma,
            'stack' => $this->stack,
            'fiscal' => $this->fiscal,
            'captura' => $this->ficheiroUrl($this->captura),
        ];
    }
}