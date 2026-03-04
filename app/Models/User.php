<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $table = 'usuarios';
    protected $primaryKey = 'id_usuario';
    public $timestamps = false;

    protected $fillable = [
        'nombre',
        'correo',
        'contraseña'
    ];

    protected $hidden = [
        'contraseña'
    ];

    // 🔑 Laravel usará este campo como password
    public function getAuthPassword()
    {
        return $this->contraseña;
    }
}