<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class UploadController extends Controller
{
    /** multipart/form-data com o campo "ficheiro". Devolve o "path" a usar nos outros endpoints. */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'ficheiro' => ['required', 'file', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        $caminho = $request->file('ficheiro')->store('uploads/' . now()->format('Y/m'), 'public');

        return response()->json([
            'path' => $caminho,
            'url' => Storage::disk('public')->url($caminho),
        ], 201);
    }
}