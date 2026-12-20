<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\ConteudoResource;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

abstract class ConteudoController extends Controller
{
    /** @var class-string<Model> */
    protected string $model;

    /** colunas pesquisáveis com ?q= */
    protected array $pesquisa = [];

    /** relações a carregar */
    protected array $relacoes = [];

    abstract protected function regras(?Model $registo = null): array;

    protected function consulta(): Builder
    {
        return $this->model::query()->with($this->relacoes)->orderBy('ordem')->orderBy('id');
    }

    protected function encontrar(string $id): Model
    {
        return $this->consulta()->whereKey($id)->firstOrFail();
    }

    /** em PATCH só se validam os campos enviados */
    protected function parcial(array $regras): array
    {
        return array_map(fn($r) => ['sometimes', ...(array) $r], $regras);
    }

    protected function ficheirosDe(Model $registo): array
    {
        $out = [];
        foreach ($registo->colunasFicheiro() as $coluna) {
            $out[$coluna] = $registo->{$coluna};
        }

        return $out;
    }

    public function index(Request $request): AnonymousResourceCollection
    {
        $q = $this->consulta();

        if ($request->filled('ativo')) {
            $q->where('ativo', $request->boolean('ativo'));
        }

        $termo = trim((string) $request->query('q', ''));
        if ($termo !== '' && $this->pesquisa) {
            $like = '%' . addcslashes($termo, '%_\\') . '%';
            $op = $q->getConnection()->getDriverName() === 'pgsql' ? 'ilike' : 'like';
            $q->where(function (Builder $w) use ($like, $op) {
                foreach ($this->pesquisa as $coluna) {
                    $w->orWhere($coluna, $op, $like);
                }
            });
        }

        $por = max(1, min((int) $request->query('por_pagina', 50), 200));

        return ConteudoResource::collection($q->paginate($por)->withQueryString());
    }

    public function store(Request $request): JsonResponse
    {
        $dados = $request->validate($this->regras());
        $dados['ordem'] = $dados['ordem'] ?? ((int) $this->model::max('ordem')) + 1;

        $registo = $this->model::create($dados)->refresh()->load($this->relacoes);

        return (new ConteudoResource($registo))->response()->setStatusCode(201);
    }

    public function show(string $id): ConteudoResource
    {
        return new ConteudoResource($this->encontrar($id));
    }

    public function update(Request $request, string $id): ConteudoResource
    {
        $registo = $this->encontrar($id);
        $regras = $this->regras($registo);
        $dados = $request->validate($request->isMethod('PATCH') ? $this->parcial($regras) : $regras);

        $antes = $this->ficheirosDe($registo);
        $registo->update($dados);

        // apaga do disco os ficheiros que foram substituídos
        foreach ($antes as $coluna => $caminho) {
            if ($caminho && $caminho !== $registo->{$coluna}) {
                Storage::disk('public')->delete($caminho);
            }
        }

        return new ConteudoResource($registo->refresh()->load($this->relacoes));
    }

    public function destroy(string $id): Response
    {
        $registo = $this->encontrar($id);
        $ficheiros = $this->ficheirosDe($registo);
        $registo->delete();

        foreach ($ficheiros as $caminho) {
            if ($caminho) {
                Storage::disk('public')->delete($caminho);
            }
        }

        return response()->noContent();
    }

    /** PATCH .../reordenar  {"ids":[3,1,2]}: a posição no array passa a ser a ordem */
    public function reordenar(Request $request): JsonResponse
    {
        $tabela = (new $this->model)->getTable();
        $dados = $request->validate([
            'ids' => ['required', 'array', 'min:1', 'max:500'],
            'ids.*' => ['integer', 'distinct', Rule::exists($tabela, 'id')],
        ]);

        DB::transaction(function () use ($dados) {
            foreach (array_values($dados['ids']) as $i => $id) {
                $this->model::query()->whereKey($id)->update(['ordem' => $i + 1]);
            }
        });
        Cache::forget('site.publico');

        return response()->json(['message' => 'Ordem atualizada.']);
    }
}