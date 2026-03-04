<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Tarea extends Model
{
    protected $table = 'tareas';
    protected $primaryKey = 'id_tarea';
    
    public $timestamps = false;

    protected $fillable = [
        'id_usuario',
        'id_materia',
        'titulo',
        'descripcion',
        'fecha_entrega',
        'estado'
    ];

    // Relación con Materia
    public function Materia()
    {
        return $this->belongsTo(Materia::class, 'id_materia');
    }
}
