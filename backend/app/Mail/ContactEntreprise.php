<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ContactEntreprise extends Mailable
{
    use Queueable, SerializesModels;

    public $infos; // Pour stocker les données du formulaire

    public function __construct($data)
    {
        $this->infos = $data;
    }

    public function build()
    {
        return $this->subject('Nouveau projet : ' . $this->infos['sujet'])
                    ->html("
                        <div style='font-family: sans-serif; color: #1c1917;'>
                            <h2 style='color: #064e3b;'>Nouveau message de TURQUOISEARCHI</h2>
                            <p><strong>Nom du client :</strong> {$this->infos['nom']}</p>
                            <p><strong>Téléphone :</strong> {$this->infos['telephone']}</p>
                            <p><strong>Type de projet :</strong> {$this->infos['sujet']}</p>
                            <hr>
                            <p><strong>Message :</strong></p>
                            <p style='font-style: italic;'>\"{$this->infos['message']}\"</p>
                        </div>
                    ");
    }
}