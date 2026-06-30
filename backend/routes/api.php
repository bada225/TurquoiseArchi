<?php
use App\Http\Controllers\FormulaireController;

Route::post('/contact', [FormulaireController::class, 'store']);