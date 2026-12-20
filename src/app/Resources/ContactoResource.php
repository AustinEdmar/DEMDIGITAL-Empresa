<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ContactoResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'nome' => $this->nome,
            'empresa' => $this->empresa,
            'telefone' => $this->telefone,
            'email' => $this->email,
            'produto' => $this->whenLoaded('produto', fn() => $this->produto ? [
                'id' => $this->produto->id,
                'slug' => $this->produto->slug,
                'nome' => $this->produto->nome,
            ] : null),
            'produto_nome' => $this->produto_nome,
            'plano' => $this->plano,
            'mensagem' => $this->mensagem,
            'estado' => $this->estado->value,
            'notas' => $this->notas,
            'atribuido_a' => $this->atribuido_a,
            'ip' => $this->ip,
            'aceitou_privacidade_em' => $this->aceitou_privacidade_em,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}