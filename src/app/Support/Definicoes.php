<?php

namespace App\Support;

use App\Models\Definicao;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Cache;

final class Definicoes
{
    /** única fonte de verdade: chaves permitidas e respetivas regras de validação */
    public const REGRAS = [
        'empresa.nome' => ['required', 'string', 'max:160'],
        'empresa.nif' => ['nullable', 'string', 'max:40'],
        'empresa.morada' => ['required', 'string', 'max:160'],
        'contacto.email' => ['required', 'email', 'max:160'],
        'contacto.whatsapp' => ['required', 'string', 'regex:/^\d{9,15}$/'],
        'contacto.linkedin' => ['nullable', 'url', 'max:255'],
        'site.agt_certificado' => ['required', 'boolean'],
        'site.descricao' => ['nullable', 'string', 'max:300'],
        'sobre.resumo' => ['required', 'string', 'max:600'],
        'sobre.paragrafos' => ['array', 'max:8'],
        'sobre.paragrafos.*' => ['string', 'max:800'],
        'sobre.fundacao' => ['nullable', 'string', 'max:20'],
        'sobre.missao' => ['nullable', 'string', 'max:300'],
        'tecnologias' => ['array', 'max:20'],
        'tecnologias.*' => ['string', 'max:40'],
    ];

    public static function chaves(): array
    {
        return array_values(array_filter(array_keys(self::REGRAS), fn(string $k) => !str_contains($k, '*')));
    }

    /** valores guardados por cima dos valores por omissão (config/dem.php), em estrutura aninhada */
    public static function todas(): array
    {
        return Cache::rememberForever('definicoes', function () {
            $guardado = Definicao::query()->pluck('valor', 'chave')->all();
            $defeito = config('dem.defaults');
            $saida = [];
            foreach (self::chaves() as $chave) {
                Arr::set($saida, $chave, array_key_exists($chave, $guardado) ? $guardado[$chave] : Arr::get($defeito, $chave));
            }

            return $saida;
        });
    }

    public static function get(string $chave, mixed $padrao = null): mixed
    {
        return Arr::get(self::todas(), $chave, $padrao);
    }

    public static function limpar(): void
    {
        Cache::forget('definicoes');
        Cache::forget('site.publico');
    }
}