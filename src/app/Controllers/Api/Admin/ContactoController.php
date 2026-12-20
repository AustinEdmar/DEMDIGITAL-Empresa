<?php

namespace App\Http\Controllers\Api\Admin;

use App\Enums\EstadoContacto;
use App\Http\Controllers\Controller;
use App\Http\Resources\ContactoResource;
use App\Models\Contacto;
use App\Models\Contactos;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;
use Illuminate\Validation\Rule;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ContactoController extends Controller
{
    private function filtrar(Request $r): Builder
    {
        $r->validate([
            'estado' => ['nullable', Rule::enum(EstadoContacto::class)],
            'produto_id' => ['nullable', 'integer'],
            'de' => ['nullable', 'date'],
            'ate' => ['nullable', 'date'],
            'q' => ['nullable', 'string', 'max:100'],
            'por_pagina' => ['nullable', 'integer', 'min:1', 'max:200'],
        ]);

        $q = Contactos::query()->with('produto:id,slug,nome')->latest()->orderByDesc('id');

        if ($r->filled('estado')) {
            $q->where('estado', $r->query('estado'));
        }
        if ($r->filled('produto_id')) {
            $q->where('produto_id', $r->query('produto_id'));
        }
        if ($r->filled('de')) {
            $q->whereDate('created_at', '>=', $r->query('de'));
        }
        if ($r->filled('ate')) {
            $q->whereDate('created_at', '<=', $r->query('ate'));
        }
        if ($r->filled('q')) {
            $like = '%' . addcslashes(trim((string) $r->query('q')), '%_\\') . '%';
            $op = $q->getConnection()->getDriverName() === 'pgsql' ? 'ilike' : 'like';
            $q->where(fn(Builder $w) => $w->where('nome', $op, $like)->orWhere('empresa', $op, $like)
                ->orWhere('telefone', $op, $like)->orWhere('email', $op, $like)->orWhere('mensagem', $op, $like));
        }

        return $q;
    }

    public function index(Request $request): AnonymousResourceCollection
    {
        $por = max(1, min((int) $request->query('por_pagina', 25), 200));

        return ContactoResource::collection($this->filtrar($request)->paginate($por)->withQueryString());
    }

    public function show(Contactos $contacto): ContactoResource
    {
        return new ContactoResource($contacto->load('produto:id,slug,nome'));
    }

    public function update(Request $request, Contactos $contacto): ContactoResource
    {
        $dados = $request->validate([
            'estado' => ['sometimes', 'required', Rule::enum(EstadoContacto::class)],
            'notas' => ['sometimes', 'nullable', 'string', 'max:5000'],
            'atribuido_a' => ['sometimes', 'nullable', 'integer', Rule::exists('users', 'id')],
        ]);
        $contacto->update($dados);

        return new ContactoResource($contacto->refresh()->load('produto:id,slug,nome'));
    }

    public function destroy(Contactos $contacto): Response
    {
        $contacto->delete();

        return response()->noContent();
    }

    public function exportar(Request $request): StreamedResponse
    {
        $q = $this->filtrar($request);

        // evita "injeção de fórmulas" ao abrir o CSV no Excel
        $seguro = fn($v) => is_string($v) && preg_match('/^[=+\-@\t\r]/', $v) ? "'" . $v : $v;

        return response()->streamDownload(function () use ($q, $seguro) {
            $out = fopen('php://output', 'w');
            fwrite($out, "\xEF\xBB\xBF"); // BOM: o Excel reconhece UTF-8
            fputcsv($out, ['id', 'data', 'nome', 'empresa', 'telefone', 'email', 'software', 'plano', 'estado', 'mensagem', 'notas']);
            foreach ($q->lazy(500) as $c) {
                fputcsv($out, array_map($seguro, [
                    $c->id,
                    $c->created_at?->format('Y-m-d H:i'),
                    $c->nome,
                    $c->empresa,
                    $c->telefone,
                    $c->email,
                    $c->produto_nome,
                    $c->plano,
                    $c->estado->value,
                    $c->mensagem,
                    $c->notas,
                ]));
            }
            fclose($out);
        }, 'contactos-' . date('Ymd') . '.csv', ['Content-Type' => 'text/csv; charset=UTF-8']);
    }
}