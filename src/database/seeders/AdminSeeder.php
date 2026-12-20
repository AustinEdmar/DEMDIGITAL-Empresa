<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        $email = config('dem.admin.email');
        $senha = config('dem.admin.password');

        if (!$email || !$senha) {
            $this->command?->error('Defina ADMIN_EMAIL e ADMIN_PASSWORD no .env antes de correr o seeder.');

            return;
        }

        User::updateOrCreate(
            ['email' => $email],
            ['name' => config('dem.admin.nome'), 'password' => $senha, 'role' => User::ADMIN, 'ativo' => true],
        );
    }
}