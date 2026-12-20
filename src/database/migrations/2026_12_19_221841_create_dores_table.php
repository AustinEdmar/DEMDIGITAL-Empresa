<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('dores', function (Blueprint $t) {
            $t->id();
            $t->foreignId('produto_id')->nullable()->constrained('produtos')->nullOnDelete();
            $t->string('dor', 200);
            $t->string('sol', 255);
            $t->unsignedInteger('ordem')->default(0);
            $t->boolean('ativo')->default(true);
            $t->timestamps();
            $t->index(['ativo', 'ordem']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('dores');
    }
};