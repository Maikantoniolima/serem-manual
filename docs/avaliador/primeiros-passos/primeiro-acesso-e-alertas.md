# Primeiro Acesso e Alertas Iniciais

Ao acessar pela primeira vez tanto o portal do **Avaliador de Banca** quanto o portal do **Avaliador de Recursos**, o sistema exibe orientações iniciais, atalhos fixos no topo e estados vazios caso a coordenação ainda não tenha distribuído atribuições para a sua conta.

## 1. Modal de boas-vindas: "Primeira vez avaliando?"

No primeiro acesso pelo navegador, ambos os perfis exibem automaticamente uma janela centralizada de boas-vindas com o guia do avaliador:

- **Título:** **Primeira vez avaliando?**
- **Conteúdo exibido:** apresentação rápida em três pontos (*1. Onde ver os candidatos atribuídos a você*, *2. Como pontuar a análise curricular* e *3. Como registrar seu parecer e concluir*).
- **Botões disponíveis:**
  - **Abrir guia do avaliador ↗:** abre este manual (`https://manual.cermam.com.br/avaliador/`) em uma nova aba e registra que a mensagem já foi visualizada;
  - **Agora não:** fecha a janela imediatamente sem sair da tela atual.
- **Quando desaparece:** após clicar em **Abrir guia do avaliador ↗**, em **Agora não**, fora da janela ou pressionar `Esc` (a confirmação fica salva no navegador para o seu usuário).
- **Como reabrir depois:** o manual permanece sempre acessível pelo ícone **`?`** (**Manual do Avaliador**) na barra superior.

!!! note "Observação para o Avaliador de Recursos"
    No portal do **Analista de Recursos**, o modal inicial reutiliza o mesmo texto introdutório de boas-vindas do guia do avaliador e direciona para a página inicial desta documentação, onde você escolhe diretamente a seção **Avaliador de Recursos**.

### Primeiro acesso no Avaliador de Banca (sem atribuições)

<div class="areman-tela" data-guia="aval-banca-primeiro-acesso" data-guia-titulo="Primeiro Acesso do Avaliador de Banca Curricular">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/avaliador/banca-painel-primeiro-acesso.html" data-src="../../../telas/avaliador/banca-painel-primeiro-acesso.html" title="Primeiro Acesso do Avaliador de Banca com Modal Inicial" style="height: 840px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Clique em Agora não para inspecionar o painel sem atribuições.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Primeiro acesso no Avaliador de Recursos (fila vazia)

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/avaliador/recursos-fila-vazia.html" data-src="../../../telas/avaliador/recursos-fila-vazia.html" title="Primeiro Acesso do Avaliador de Recursos com Modal Inicial" style="height: 840px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Clique em Agora não para ver a fila vazia de recursos.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 2. Barra superior, faixa de avisos e alertas iniciais

| Elemento | Avaliador de Banca | Avaliador de Recursos |
|---|---|---|
| **Faixa superior de avisos** | Exibida acima de todo o cabeçalho e menu lateral quando a administração publica avisos para `Avaliador`. Mostra 1 aviso por vez (`Urgente`, `Importante` ou `Normal`), alterna automaticamente (`1/N`) e pode ser fechada com **`×`**. | Exibida acima do cabeçalho e menu lateral quando há avisos publicados para `Recursos`. Mesmo comportamento: 1 aviso por vez, alternância `1/N` e botão **`×`**. |
| **Ícone do sino (Notificações)** | Exibe ponto indicador e lista alertas dinâmicos de fichas pendentes, prazos próximos (`<= 3 dias`) ou vencidos e comprovações respondidas por candidatos, além de avisos de atribuição encerrada, fichas redistribuídas e reserva de edição encerrada pela coordenação. | Lista as notificações de recursos atribuídos a você e de atribuições encerradas pela coordenação. Sem avisos, exibe *"Nenhuma notificação no momento."*. |
| **Ícone de ajuda (`?`)** | Abre diretamente `https://manual.cermam.com.br/avaliador/` em nova aba (**Manual do Avaliador**). | Abre diretamente `https://manual.cermam.com.br/avaliador/` em nova aba (**Manual do Avaliador**). |
| **Campo `Buscar no painel...`** | Pesquisar por protocolo e pressionar `Enter` redireciona para **Minhas Avaliações** filtrado. | Campo exibido na barra superior sem filtro vinculado; utilize o campo **Pesquisar** da própria tela **Recursos Administrativos**. |
| **Estado vazio inicial** | Painel exibe KPIs zerados e *"Nenhuma avaliação pendente na sua fila"*. | Fila exibe KPIs zerados e *"Nenhum recurso está atribuído a você no momento."* |

## 3. Recomendação imediata no primeiro acesso

- **Avaliador de Banca:** recomenda-se acessar o menu do seu nome no canto superior direito → **Segurança** e substituir a senha provisória recebida da coordenação por uma senha pessoal segura. Veja [Minha conta e segurança](../minha-conta/perfil-e-seguranca.md).
- **Avaliador de Recursos:** confira se o subtítulo no canto superior direito exibe `Analista de Recursos` e aguarde a atribuição de protocolos pela gestão em **Recursos Recebidos**. Caso precise atualizar sua senha provisória, solicite apoio à coordenação administrativa.

## Veja também

- [Acesso ao portal e identificação do perfil](acesso-e-perfis.md)
- [Painel do Avaliador de Banca](../banca/painel.md)
- [Painel e fila do Avaliador de Recursos](../recursos/painel-e-fila.md)
- [Comunicações e intervenções administrativas](../mensagens/comunicacoes-e-intervencoes.md)
