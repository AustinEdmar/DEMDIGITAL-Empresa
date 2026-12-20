<h2>Novo pedido de demonstração</h2>
<p><strong>Nome:</strong> {{ $contacto->nome }}</p>
<p><strong>Empresa:</strong> {{ $contacto->empresa ?: '—' }}</p>
<p><strong>Telefone:</strong> {{ $contacto->telefone }}</p>
<p><strong>Email:</strong> {{ $contacto->email ?: '—' }}</p>
<p><strong>Software:</strong> {{ $contacto->produto_nome ?: '—' }}</p>
<p><strong>Plano:</strong> {{ $contacto->plano ?: '—' }}</p>
<p><strong>Mensagem:</strong><br>{!! nl2br(e((string) $contacto->mensagem)) !!}</p>
<p style="color:#666">Recebido em {{ $contacto->created_at->format('d/m/Y H:i') }}</p>