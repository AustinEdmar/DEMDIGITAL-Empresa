<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('contactos', function (Blueprint $t) {
            $t->id();
            $t->string('nome', 120);
            $t->string('empresa', 160)->nullable();
            $t->string('telefone', 25);
            $t->string('email', 160)->nullable();
            $t->foreignId('produto_id')->nullable()->constrained('produtos')->nullOnDelete();
            $t->string('produto_nome', 120)->nullable();
            $t->string('plano', 80)->nullable();
            $t->text('mensagem')->nullable();
            $t->string('estado', 20)->default('novo');
            $t->text('notas')->nullable();
            $t->foreignId('atribuido_a')->nullable()->constrained('users')->nullOnDelete();
            $t->string('ip', 45)->nullable();
            $t->string('user_agent', 255)->nullable();
            $t->timestamp('aceitou_privacidade_em')->nullable();
            $t->timestamps();
            $t->index('estado');
            $t->index('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('contactos');
    }
};