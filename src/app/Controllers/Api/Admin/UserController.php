<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;

class UserController extends Controller
{
    private function papeis(): array
    {
        return [User::ADMIN, User::EDITOR];
    }

    /** o utilizador é o único administrador ativo? */
    private function ultimoAdmin(User $u): bool
    {
        return $u->role === User::ADMIN && $u->ativo
            && User::where('role', User::ADMIN)->where('ativo', true)->where('id', '!=', $u->id)->doesntExist();
    }

    public function index(): AnonymousResourceCollection
    {
        return UserResource::collection(User::orderBy('name')->paginate(50));
    }

    public function store(Request $request): \Illuminate\Http\JsonResponse
    {
        $dados = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:160', Rule::unique('users', 'email')],
            'password' => ['required', Password::min(10)->letters()->numbers()],
            'role' => ['required', Rule::in($this->papeis())],
            'ativo' => ['boolean'],
        ]);

        $user = User::create($dados)->refresh();

        return (new UserResource($user))->response()->setStatusCode(201);
    }

    public function show(User $utilizador): UserResource
    {
        return new UserResource($utilizador);
    }

    public function update(Request $request, User $utilizador): UserResource
    {
        $dados = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:120'],
            'email' => ['sometimes', 'required', 'email', 'max:160', Rule::unique('users', 'email')->ignore($utilizador->id)],
            'password' => ['sometimes', 'nullable', Password::min(10)->letters()->numbers()],
            'role' => ['sometimes', 'required', Rule::in($this->papeis())],
            'ativo' => ['sometimes', 'boolean'],
        ]);

        if (blank($dados['password'] ?? null)) {
            unset($dados['password']);
        }

        $perdeAcesso = (isset($dados['role']) && $dados['role'] !== User::ADMIN) || (isset($dados['ativo']) && !$dados['ativo']);

        if ($perdeAcesso && $utilizador->is($request->user())) {
            abort(422, 'Não pode retirar o seu próprio acesso de administrador.');
        }
        if ($perdeAcesso && $this->ultimoAdmin($utilizador)) {
            abort(422, 'Tem de existir pelo menos um administrador ativo.');
        }

        $utilizador->update($dados);

        // desativar ou mudar a palavra-passe termina as sessões desse utilizador
        if (!$utilizador->ativo || isset($dados['password'])) {
            $utilizador->tokens()->delete();
        }

        return new UserResource($utilizador->refresh());
    }

    public function destroy(Request $request, User $utilizador): Response
    {
        if ($utilizador->is($request->user())) {
            abort(422, 'Não pode apagar a sua própria conta.');
        }
        if ($this->ultimoAdmin($utilizador)) {
            abort(422, 'Tem de existir pelo menos um administrador ativo.');
        }

        $utilizador->tokens()->delete();
        $utilizador->delete();

        return response()->noContent();
    }
}