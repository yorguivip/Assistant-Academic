<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Usuario;

class TestController extends Controller
{
    public function test()
    {
        return Usuario::all();
    }
}
