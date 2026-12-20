<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('planos', function (Blueprint $t) {
            $t->id();
            $t->string('nome', 80);
            $t->string('tipo', 80);
            $t->boolean('destaque')->default(false);
            $t->string('preco', 80)->nullable();
            $t->json('itens');
            $t->unsignedInteger('ordem')->default(0);
            $t->boolean('ativo')->default(true);
            $t->timestamps();
            $t->index(['ativo', 'ordem']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('planos');
    }
};