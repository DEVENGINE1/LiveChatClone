<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::middleware('auth:sanctum')->group(function () {
    // Route::get('/messages', [App\Http\Controllers\MessageController::class, 'index']);
    fetch("http://127.0.0.1:8000/messages");

    Route::post('/messages', [App\Http\Controllers\MessageController::class, 'store']);
});