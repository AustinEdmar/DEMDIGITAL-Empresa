<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function login(Request $request): JsonResponse
    {
        $dados = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
            'dispositivo' => ['nullable', 'string', 'max:60'],
        ]);

        $user = User::where('email', $dados['email'])->first();

        if (!$user || !$user->ativo || !Hash::check($dados['password'], $user->password)) {
            throw ValidationException::withMessages(['email' => ['Credenciais inválidas.']]);
        }

        $token = $user->createToken($dados['dispositivo'] ?? 'painel', ['*'], now()->addDays(7));

        return response()->json([
            'token' => $token->plainTextToken,
            'expira_em' => $token->accessToken->expires_at,
            'user' => new UserResource($user),
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Sessão terminada.']);
    }

    public function me(Request $request): UserResource
    {
        return new UserResource($request->user());
    }

    public function atualizarPerfil(Request $request): UserResource
    {
        $user = $request->user();
        $dados = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:160', Rule::unique('users', 'email')->ignore($user->id)],
        ]);
        $user->update($dados);

        return new UserResource($user);
    }

    public function mudarPassword(Request $request): JsonResponse
    {
        $request->validate([
            'password_atual' => ['required', 'string'],
            'password' => ['required', 'confirmed', Password::min(10)->letters()->numbers()],
        ]);

        $user = $request->user();

        if (!Hash::check($request->input('password_atual'), $user->password)) {
            throw ValidationException::withMessages(['password_atual' => ['A palavra-passe atual não está correta.']]);
        }

        $user->update(['password' => $request->input('password')]);
        // termina as outras sessões; mantém esta
        $user->tokens()->where('id', '!=', $user->currentAccessToken()->id)->delete();

        return response()->json(['message' => 'Palavra-passe alterada.']);
    }
}