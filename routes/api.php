<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\AuthController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::patch('/usuarios/{id}/cambiar-password', [AuthController::class, 'cambiarPassword']);
Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
Route::patch('/usuarios/{id}/reset-password', [AuthController::class, 'resetPassword']);


use App\Http\Controllers\MateriaController;

Route::post('/materias', [MateriaController::class, 'store']);
Route::get('/materias/{id_usuario}', [MateriaController::class, 'index']);
Route::put('/materias/{id}', [MateriaController::class, 'update']);
Route::delete('/materias/{id_materia}', [MateriaController::class, 'destroy']);


use App\Http\Controllers\TareaController;

Route::post('/tareas', [TareaController::class, 'store']);
Route::get('/tareas/{id_materia}', [TareaController::class, 'index']);
Route::put('/tareas/{id_tarea}', [TareaController::class, 'update']);
Route::delete('/tareas/{id_tarea}', [TareaController::class, 'destroy']);
Route::patch('/tareas/{id}/estado', [TareaController::class, 'cambiarEstado']);
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/cronograma', [TareaController::class, 'cronograma']);
Route::get('/tarea/{id}', [TareaController::class, 'show']);    
});




