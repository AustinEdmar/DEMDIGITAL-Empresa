<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('depoimentos', function (Blueprint $t) {
            $t->id();
            $t->text('texto');
            $t->string('autor', 120);
            $t->string('cargo', 120);
            $t->string('empresa', 120)->nullable();
            $t->string('foto')->nullable();
            $t->foreignId('produto_id')->nullable()->constrained('produtos')->nullOnDelete();
            $t->unsignedInteger('ordem')->default(0);
            $t->boolean('ativo')->default(true); // só aparece no site se estiver ativo (aprovado)
            $t->timestamps();
            $t->index(['ativo', 'ordem']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('depoimentos');
    }
};