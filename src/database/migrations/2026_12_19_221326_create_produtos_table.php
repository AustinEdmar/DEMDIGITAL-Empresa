<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('produtos', function (Blueprint $t) {
            $t->id();
            $t->string('slug', 60)->unique();
            $t->string('nome', 120);
            $t->string('frase', 160);
            $t->string('resto', 255)->nullable();
            $t->string('descricao', 255);
            $t->string('ideal', 255);
            $t->json('inclui');
            $t->json('kpi');
            $t->string('codigo', 40);
            $t->string('setor', 80);
            $t->string('plataforma', 120);
            $t->string('stack', 120);
            $t->boolean('fiscal')->default(false);
            $t->string('captura')->nullable();
            $t->unsignedInteger('ordem')->default(0);
            $t->boolean('ativo')->default(true);
            $t->timestamps();
            $t->index(['ativo', 'ordem']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('produtos');
    }
};