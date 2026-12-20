<?php

namespace App\Mail;

use App\Models\Contacto;
use App\Models\Contactos;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NovoContactoMail extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    public function __construct(public Contactos $contacto)
    {
    }

    public function envelope(): Envelope
    {
        $nome = trim((string) preg_replace('/\s+/', ' ', $this->contacto->nome));

        return new Envelope(
            subject: 'Novo pedido de demonstração — ' . $nome,
            replyTo: $this->contacto->email ? [new Address($this->contacto->email, $nome)] : [],
        );
    }

    public function content(): Content
    {
        return new Content(view: 'emails.novo-contacto');
    }
}