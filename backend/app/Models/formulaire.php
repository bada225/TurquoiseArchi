<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory; // Optionnel mais recommandé
use Illuminate\Database\Eloquent\Model;

class Formulaire extends Model
{
    use HasFactory;

    
    protected $table = 'formulaire'; 

  
    protected $fillable = ['nom', 'telephone', 'sujet', 'message'];

    public $timestamps = false;
}