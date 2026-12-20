<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** Serve todos os modelos de conteúdo; acrescenta <coluna>_url aos ficheiros. */
class ConteudoResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $dados = $this->resource->toArray();

        foreach ($this->resource->colunasFicheiro() as $coluna) {
            $dados["{$coluna}_url"] = $this->resource->ficheiroUrl($this->resource->{$coluna});
        }

        return $dados;
    }
}