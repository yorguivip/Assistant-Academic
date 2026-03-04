<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Tarea;
use Illuminate\Support\Facades\Auth;
use Carbon\Carbon;


class TareaController extends Controller
{
    // Crear tarea
    public function store(Request $request)
    {
        $tarea = Tarea::create([
    'id_usuario' => $request->id_usuario,
    'id_materia' => $request->id_materia,
    'titulo' => $request->titulo,
    'descripcion' => $request->descripcion,
    'fecha_entrega' => $request->fecha_entrega,
    'estado' => $request->estado ?? 'Pendiente',
]);

        return response()->json([
        'message' => 'Tarea creada correctamente',
        'tarea' => $tarea
    ], 201);
    }

    // Listar tareas por materia
    public function index($id_materia)
    {
        return Tarea::where('id_materia', $id_materia)->get();
    }

    // Editar tarea
    public function update(Request $request, $id_tarea)
{
    $tarea = Tarea::where('id_tarea', $id_tarea)->first();

    if (!$tarea) {
        return response()->json(['message' => 'Tarea no encontrada'], 404);
    }

    $tarea->update([
        'titulo' => $request->titulo,
        'descripcion' => $request->descripcion,
        'fecha_entrega' => $request->fecha_entrega,
        'estado' => $request->estado ?? $tarea->estado
    ]);

    return response()->json([
        'message' => 'Tarea actualizada correctamente',
        'tarea' => $tarea
    ]);
}

    // Eliminar tarea
    public function destroy($id_tarea)
{
    $tarea = Tarea::find($id_tarea);

    if (!$tarea) {
        return response()->json([
            'mensaje' => 'Tarea no encontrada'
        ], 404);
    }

    $tarea->delete();

    return response()->json([
        'mensaje' => 'Tarea eliminada correctamente'
    ], 200);
}

    // Cambiar estado de tarea 
public function cambiarEstado($id)
{
    $tarea = Tarea::find($id);

    if (!$tarea) {
        return response()->json(['message' => 'Tarea no encontrada'], 404);
    }

    $tarea->estado = $tarea->estado === 'Pendiente'
        ? 'Completada'
        : 'Pendiente';

    $tarea->save();

    return response()->json([
        'mensaje' => 'Estado de la tarea actualizado correctamente',
        'tarea' => $tarea
    ], 200);
}

    // Cronograma de tareas pendientes ordenadas por fecha de entrega
public function cronograma()
{
    $usuario = auth()->user();

    // traer tareas del usuario logueado
    $tareas = \DB::table('tareas')
        ->join('materias', 'tareas.id_materia', '=', 'materias.id_materia')
        ->where('materias.id_usuario', $usuario->id_usuario)
        ->select(
            'tareas.id_tarea',
            'tareas.titulo',
            'tareas.fecha_entrega',
            'tareas.estado',
            'materias.nombre as materia',
            'materias.color'
        )
        ->orderBy('tareas.fecha_entrega', 'asc')
        ->get();

    return response()->json([
        'usuario' => $usuario->nombre,
        'cronograma' => $tareas
    ]);
}

public function show($id)
{
    $tarea = Tarea::find($id);

    if (!$tarea) {
        return response()->json([
            'message' => 'Tarea no encontrada'
        ], 404);
    }

    return response()->json($tarea);
}

}
