<?php

use App\Http\Controllers\Api\Admin\ContactoController;
use App\Http\Controllers\Api\Admin\DefinicaoController;
use App\Http\Controllers\Api\Admin\DepoimentoController;
use App\Http\Controllers\Api\Admin\DorController;
use App\Http\Controllers\Api\Admin\FaqController;
use App\Http\Controllers\Api\Admin\MembroController;
use App\Http\Controllers\Api\Admin\NumeroController;
use App\Http\Controllers\Api\Admin\PainelController;
use App\Http\Controllers\Api\Admin\ParceiroController;
use App\Http\Controllers\Api\Admin\PassoController;
use App\Http\Controllers\Api\Admin\PlanoController;
use App\Http\Controllers\Api\Admin\ProdutoController;
use App\Http\Controllers\Api\Admin\UploadController;
use App\Http\Controllers\Api\Admin\UserController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ContactoPublicoController;
use App\Http\Controllers\Api\SiteController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {

    /* ---------- público (usado pelo Next.js) ---------- */
    Route::prefix('public')->group(function () {
        Route::get('site', [SiteController::class, 'mostrar']);
        Route::get('produtos', [SiteController::class, 'produtos']);
        Route::get('produtos/{slug}', [SiteController::class, 'produto']);
        Route::post('contactos', [ContactoPublicoController::class, 'store'])->middleware('throttle:contacto');
    });

    /* ---------- autenticação ---------- */
    Route::post('auth/login', [AuthController::class, 'login'])->middleware('throttle:login');

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('auth/logout', [AuthController::class, 'logout']);
        Route::get('auth/me', [AuthController::class, 'me']);
        Route::put('auth/me', [AuthController::class, 'atualizarPerfil']);
        Route::put('auth/password', [AuthController::class, 'mudarPassword']);

        /* ---------- painel (admin e editor) ---------- */
        Route::prefix('admin')->middleware('papel:admin,editor')->group(function () {
            Route::get('painel', [PainelController::class, 'resumo']);
            Route::post('uploads', [UploadController::class, 'store']);

            $conteudos = [
                'produtos' => ProdutoController::class,
                'planos' => PlanoController::class,
                'dores' => DorController::class,
                'passos' => PassoController::class,
                'faqs' => FaqController::class,
                'parceiros' => ParceiroController::class,
                'depoimentos' => DepoimentoController::class,
                'numeros' => NumeroController::class,
                'membros' => MembroController::class,
            ];
            foreach ($conteudos as $recurso => $controlador) {
                Route::patch("$recurso/reordenar", [$controlador, 'reordenar']); // antes do {id}
                Route::apiResource($recurso, $controlador)->parameters([$recurso => 'id']);
            }

            Route::get('contactos/exportar', [ContactoController::class, 'exportar']);
            Route::apiResource('contactos', ContactoController::class)->except('store');

            /* ---------- só administradores ---------- */
            Route::middleware('papel:admin')->group(function () {
                Route::get('definicoes', [DefinicaoController::class, 'mostrar']);
                Route::put('definicoes', [DefinicaoController::class, 'atualizar']);
                Route::apiResource('utilizadores', UserController::class)->parameters(['utilizadores' => 'utilizador']);
            });
        });
    });
});