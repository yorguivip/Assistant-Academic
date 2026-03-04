<?php

use App\Http\Controllers\TestController;

Route::get('/', function () {
    return 'Laravel funcionando correctamente 🚀';
});

Route::get('/test', [TestController::class, 'test']);
