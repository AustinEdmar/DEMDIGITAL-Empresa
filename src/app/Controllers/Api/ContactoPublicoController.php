<?php

namespace App\Http\Controllers\Api;

use App\Enums\EstadoContacto;
use App\Http\Controllers\Controller;
use App\Mail\NovoContactoMail;
use App\Models\Contacto;
use App\Models\Contactos;
use App\Models\Produto;
use App\Models\Produtos;
use App\Support\Definicoes;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

class ContactoPublicoController extends Controller
{
    private const OK = 'Pedido recebido. Entraremos em contacto em breve.';

    public function store(Request $request): JsonResponse
    {
        // campo invisível no formulário: só os robôs o preenchem
        if ($request->filled('website')) {
            return response()->json(['message' => self::OK], 201);
        }

        $d = $request->validate([
            'nome' => ['required', 'string', 'max:120'],
            'empresa' => ['nullable', 'string', 'max:160'],
            'telefone' => ['required', 'string', 'regex:/^[0-9+()\s\-]{7,25}$/'],
            'email' => ['nullable', 'email', 'max:160'],
            'software' => ['nullable', 'string', 'max:120'], // slug ou nome do produto
            'plano' => ['nullable', 'string', 'max:80'],
            'mensagem' => ['nullable', 'string', 'max:2000'],
            'aceita_privacidade' => ['accepted'],
        ]);

        $produto = isset($d['software'])
            ? Produtos::where('slug', $d['software'])->orWhere('nome', $d['software'])->first()
            : null;

        $contacto = Contactos::create([
            'nome' => $d['nome'],
            'empresa' => $d['empresa'] ?? null,
            'telefone' => $d['telefone'],
            'email' => $d['email'] ?? null,
            'produto_id' => $produto?->id,
            'produto_nome' => $produto?->nome ?? ($d['software'] ?? null),
            'plano' => $d['plano'] ?? null,
            'mensagem' => $d['mensagem'] ?? null,
            'estado' => EstadoContacto::Novo,
            'ip' => $request->ip(),
            'user_agent' => Str::limit((string) $request->userAgent(), 250, ''),
            'aceitou_privacidade_em' => now(),
        ]);

        // o pedido fica guardado; falhar o email nunca deve falhar o formulário
        try {
            $destino = config('dem.email_contactos') ?: Definicoes::get('contacto.email');
            if ($destino) {
                Mail::to($destino)->send(new NovoContactoMail($contacto));
            }
        } catch (\Throwable $e) {
            report($e);
        }

        return response()->json(['message' => self::OK], 201);
    }
}