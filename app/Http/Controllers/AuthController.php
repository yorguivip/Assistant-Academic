<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{   
    // Crear usuario y encriptar contraseña
public function register(Request $request)
{
    $request->validate([
        'nombre' => 'required',
        'correo' => 'required|email|unique:usuarios,correo',
        'contraseña' => 'required|min:8'
    ]);

    $user = User::create([
        'nombre' => $request->nombre,
        'correo' => $request->correo,
        'contraseña' => Hash::make($request->contraseña)
    ]);

    return response()->json([
        'message' => 'Usuario creado correctamente',
        'user' => $user
    ], 201);
}


    // Loguear y veficar credenciales
public function login(Request $request)
{
    $request->validate([
        'correo' => 'required|email',
        'contraseña' => 'required'
    ]);

    $user = User::where('correo', $request->correo)->first();

    if (!$user || !Hash::check($request->contraseña, $user->contraseña)) {
        return response()->json([
            'message' => 'Credenciales incorrectas'
        ], 401);
    }

    $token = $user->createToken('api-token')->plainTextToken;

    return response()->json([
        'message' => 'Login exitoso',
        'token' => $token,
        'user' => $user
    ]);
}


    // Cambiar contraseña
public function cambiarPassword(Request $request, $id)
{
    $request->validate([
        'password_actual' => 'required',
        'password_nueva' => 'required|min:8|confirmed'
    ]);

    $user = User::find($id);

    if (!$user) {
        return response()->json([
            'message' => 'Usuario no encontrado'
        ], 404);
    }

    // Verificar contraseña actual
    if (!Hash::check($request->password_actual, $user->contraseña)) {
        return response()->json([
            'message' => 'Contraseña actual incorrecta'
        ], 400);
    }

    // Guardar nueva contraseña
    $user->contraseña = Hash::make($request->password_nueva);
    $user->save();

    return response()->json([
        'message' => 'Contraseña actualizada correctamente'
    ]);
}

    // Olvidé mi contraseña (Validar correo y Retornar a cambiar contraseña)
public function forgotPassword(Request $request)
{
    $request->validate([
        'correo' => 'required|email'
    ]);

    $user = User::where('correo', $request->correo)->first();

    if (!$user) {
        return response()->json([
            'message' => 'Correo no registrado'
        ], 404);
    }

    return response()->json([
        'message' => 'Correo válido',
        'id_usuario' => $user->id_usuario
    ]);
}

public function resetPassword(Request $request, $id)
{
    $request->validate([
        'password' => 'required|min:8'
    ]);

    $user = User::find($id);

    if (!$user) {
        return response()->json([
            'message' => 'Usuario no encontrado'
        ], 404);
    }

    $user->contraseña = Hash::make($request->password);
    $user->save();

    return response()->json([
        'message' => 'Contraseña actualizada correctamente'
    ]);
}

}




