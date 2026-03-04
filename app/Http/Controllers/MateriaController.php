<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Materia;

class MateriaController extends Controller
{
    // Crear materia
    public function store(Request $request)
    {
        $materia = Materia::create([
            'id_usuario' => $request->id_usuario,
            'nombre' => $request->nombre,
            'profesor' => $request->profesor,
            'color' => $request->color
        ]);

        return response()->json([
        'message' => 'Materia creada correctamente',
        'materia' => $materia
    ], 201);
    }

    // Listar materias por usuario
    public function index($id_usuario)
    {
        return Materia::where('id_usuario', $id_usuario)->get();
    }

    // Editar materia
public function update(Request $request, $id)
{
    $materia = Materia::find($id);

    if (!$materia) {
        return response()->json([
            'message' => 'Materia no encontrada'
        ], 404);
    }

    $materia->update([
        'nombre' => $request->nombre,
        'profesor' => $request->profesor,
        'color' => $request->color
    ]);

    return response()->json([
        'message' => 'Materia actualizada correctamente',
        'materia' => $materia
    ]);
}
    
    // Eliminar materia
    public function destroy($id_materia)
    {
        Materia::where('id_materia', $id_materia)->delete();
        return response()->json(['message' => 'Materia eliminada']);
    }
}
