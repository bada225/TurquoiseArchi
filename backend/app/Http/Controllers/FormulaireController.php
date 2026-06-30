<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Formulaire;
use App\Mail\ContactEntreprise; // Ne pas oublier l'import
use Illuminate\Support\Facades\Mail; // Ne pas oublier l'import

class FormulaireController extends Controller
{
    public function store(Request $request)
    {
        // 1. Validation des données
        $validated = $request->validate([
            'nom' => 'required|string',
            'telephone' => 'required|string',
            'sujet' => 'required|string',
            'message' => 'required|string',
        ]);

        // 2. ENREGISTREMENT DANS LA BASE DE DONNÉES (XAMPP)
        $contact = Formulaire::create($validated);

        // 3. ENVOI DE L'EMAIL À L'ENTREPRISE
        // Remplace l'adresse ci-dessous par celle de l'entreprise
        Mail::to('direction@turquoisearchi.ci')->send(new ContactEntreprise($validated));

        return response()->json([
            'status' => 'success',
            'message' => 'Message enregistré et transmis à l\'équipe.'
        ], 201);
    }
}