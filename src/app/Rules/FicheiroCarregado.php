<?php

namespace App\Rules;

use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Support\Facades\Storage;

class FicheiroCarregado implements ValidationRule
{
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        $ok = is_string($value)
            && str_starts_with($value, 'uploads/')
            && !str_contains($value, '..')
            && Storage::disk('public')->exists($value);

        if (!$ok) {
            $fail('O ficheiro indicado não existe. Envie-o primeiro por /admin/uploads e use o "path" devolvido.');
        }
    }
}