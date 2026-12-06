# Avaliação Curricular <span class="doc-tag doc-tag--cond">Condicional</span>

A **Avaliação Curricular** permite enviar os documentos comprobatórios exigidos pelos critérios do edital para pontuação curricular. Essa etapa é exibida somente para candidatos **aprovados na prova teórica** (com resultado publicado) em processos seletivos que possuam processo curricular publicado ou ativo.

## Acesso à lista de avaliações curriculares

1. No menu lateral esquerdo, clique em **Avaliação Curricular**.
2. O sistema lista as inscrições habilitadas com o período de envio (início e fim no horário de Manaus) e a situação atual da ficha (`Não enviado`, `Parcial` ou `Enviado`).
3. Clique no botão da inscrição para abrir a ficha de envio de documentos.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/avaliacao-curricular-lista.html" data-src="../../../telas/candidato/avaliacao-curricular-lista.html" title="Lista de Avaliações Curriculares" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Envio, reutilização e remoção de documentos por critério

Dentro da ficha da Avaliação Curricular, cada critério do edital aparece com seu código, descrição, pontuação máxima, natureza (pontuável, eliminatório ou misto) e instruções de comprovação.

1. **Enviar novo arquivo:** clique no botão de envio do critério e selecione arquivo em `PDF`, `JPG`, `JPEG` ou `PNG` (até 10 MB por arquivo). Conforme a configuração do critério, o sistema aceita arquivo único ou múltiplos arquivos.
2. **Reutilizar documento do perfil:** quando você já possui um documento compatível cadastrado em [Meus Documentos](../primeiros-passos/meus-documentos.md), clique em **Encaminhar para Avaliação** para vinculá-lo ao critério sem precisar fazer novo upload.
3. **Visualizar ou remover:** enquanto o prazo da janela curricular estiver aberto, você pode abrir o visualizador do arquivo enviado ou clicar em **Remover** para substituir um comprovante incorreto.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/avaliacao-curricular.html" data-src="../../../telas/candidato/avaliacao-curricular.html" title="Ficha da Avaliação Curricular" style="height: 880px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Nenhum arquivo real é transmitido.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

!!! info "Salvamento automático — não existe botão Finalizar ficha"
    Na janela regular de envio da Avaliação Curricular, **não há botão de finalização manual** nem geração de comprovante em PDF separado. Cada envio, reutilização ou remoção é registrado e sincronizado automaticamente no servidor (`Não enviado` → `Parcial` → `Enviado`).

## Solicitação de Comprovação Complementar <span class="doc-tag doc-tag--cond">Condicional</span>

Durante a análise pela banca avaliadora, caso seja necessário complementar ou esclarecer algum documento de um critério específico, a banca pode abrir uma **Solicitação de Comprovação Complementar** com prazo definido.

Quando houver solicitação aberta (`Aguardando candidato`), um alerta de atenção em amarelo aparece no topo da tela e no critério correspondente:

1. Leia atentamente a justificativa da solicitação e o prazo limite exibido.
2. Envie o(s) novo(s) arquivo(s) ou remova o arquivo inadequado no critério indicado.
3. **Passo obrigatório:** após concluir os ajustes, clique em **Confirmar Ajuste e Enviar à Banca**.

!!! warning "Enviar o arquivo não basta na comprovação complementar"
    Diferentemente do envio regular, na Solicitação de Comprovação Complementar o upload **não** devolve automaticamente o item para a banca. Você precisa clicar em **Confirmar Ajuste e Enviar à Banca** antes do término do prazo; caso saia da tela sem confirmar, o sistema exibe um aviso de segurança e a solicitação permanece pendente até ser confirmada ou expirar.

## O que esta tela não exibe

A Área do Candidato exibe a situação de envio da ficha curricular e eventuais pedidos de comprovação complementar, mas **não exibe**:

- Notas individuais atribuídas pela banca em cada critério;
- Nota curricular consolidada;
- Status de validação por item (`Válido` / `Inválido`) ou pareceres individuais dos avaliadores.

A divulgação oficial das notas curriculares e da classificação ocorre conforme o cronograma previsto no edital, por meio das **Publicações Oficiais** no Portal Público.

## Veja também

- [Prova teórica e resultados](prova-teorica.md)
- [Meus Documentos](../primeiros-passos/meus-documentos.md)
- [Recursos administrativos](recursos.md)
- [Solução de problemas: Prova e avaliação curricular](../solucao-de-problemas/prova-e-avaliacao-curricular.md)
