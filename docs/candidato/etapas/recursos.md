# Recursos Administrativos

No menu lateral **Recursos**, você consulta os períodos recursais disponíveis para suas inscrições, protocola recursos fundamentados dentro do prazo, baixa o comprovante de protocolo em PDF, acompanha o andamento da análise, visualiza decisões publicadas e confirma ciência de eventuais convocações presenciais.

## 1. Central Meus Recursos

Ao abrir **Recursos**, o sistema lista suas inscrições elegíveis, indicando quantos períodos recursais estão publicados e quantos protocolos já foram enviados, além do atalho direto para **Meus Protocolos**.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/recursos.html" data-src="../../../telas/candidato/recursos.html" title="Central Meus Recursos" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 2. Períodos recursais da inscrição

Ao selecionar uma inscrição, o sistema exibe os períodos recursais publicados vinculados ao processo e ao edital, com as datas de abertura e encerramento no horário de Manaus (`America/Manaus`).

- Um período pode ser contínuo ou composto por múltiplas janelas de datas específicas (quando entre janelas, exibe `Aguardando próxima abertura`).
- A disponibilidade para protocolar depende da regra de elegibilidade definida no edital para aquela fase (por exemplo: inscrição válida, inscrição homologada, inscrição indeferida, isenção indeferida, participante da prova ou todos os inscritos) e do limite de recursos por inscrição.
- Enquanto o período estiver **Aberto**, o botão para solicitar recurso fica disponível.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/recursos-periodos.html" data-src="../../../telas/candidato/recursos-periodos.html" title="Períodos Recursais da Inscrição" style="height: 820px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 3. Como protocolar um recurso

1. No período com status **Aberto**, clique para iniciar uma nova solicitação de recurso.
2. Selecione a **Categoria** habilitada para o período (como `Questões da Prova`, `Prova`, `Impugnação`, `Resultado`, `PcD`, `Heteroidentificação`, `Isenção`, `Inscrição` ou outra categoria definida no edital).
3. Se escolher a categoria **Questões**, preencha o campo obrigatório **Número da Questão**.
4. Preencha **Assunto**, **Fundamentação** (mínimo de 10 caracteres quando exigida) e **Pedido** (mínimo de 3 caracteres).
5. Caso o período permita ou exija anexos, selecione os arquivos comprobatórios (`PDF`, `JPG`, `JPEG`, `PNG` ou `WebP`, até 10 MB por arquivo, respeitando a quantidade máxima configurada na fase — padrão de até 5 arquivos).
6. Marque a declaração obrigatória de ciência de que o recurso é **imutável após o protocolo**.
7. Clique em **Revisar e Protocolar**, confira o resumo no modal de confirmação e clique em **Confirmar e Protocolar**.

<div class="areman-tela" data-guia="cand-recursos-solicitar" data-guia-titulo="Protocolar Recurso Administrativo">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/recursos-solicitar.html" data-src="../../../telas/candidato/recursos-solicitar.html" title="Formulário de Solicitação de Recurso" style="height: 880px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Nenhum protocolo real é enviado.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

!!! danger "Imutabilidade absoluta após o protocolo"
    Após confirmar o envio, o recurso recebe um número de protocolo definitivo no formato `REC-000001` e chave de autenticação SHA-256. **Não existe rascunho, edição, exclusão, cancelamento, envio posterior de anexos nem réplica** em recursos protocolados. Revise cuidadosamente texto e arquivos antes de confirmar.

## 4. Acompanhar protocolos, decisões e comprovante

Na aba **Meus Protocolos**, você visualiza todos os recursos já enviados, com número de protocolo, categoria, data/hora e situação atual.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/recursos-protocolos.html" data-src="../../../telas/candidato/recursos-protocolos.html" title="Lista Meus Protocolos de Recurso" style="height: 820px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

Ao abrir um protocolo específico, você pode:

- Consultar a peça completa protocolada (assunto, fundamentação, pedido e anexos enviados);
- Imprimir ou baixar o **Comprovante de Protocolo** em PDF (com código `REC-XXXXXX` e chave de autenticação verificável no Portal Público);
- Acompanhar a tramitação (`Recebido`, `Em triagem`, `Em análise`, `Aguardando comparecimento`, `Decisão publicada`, `Encerrado`);
- Consultar o resultado da decisão (`Deferido`, `Deferido parcialmente`, `Indeferido` ou `Não conhecido`) e o parecer público assim que liberados segundo a regra de publicação do edital;
- **Confirmar ciência de convocação presencial** <span class="doc-tag doc-tag--cond">Condicional</span>: quando o recurso gerar convocação para comparecimento (por exemplo, banca de heteroidentificação ou perícia), clique em **Estou ciente** para registrar oficialmente sua ciência de data, horário e local.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/recursos-detalhe.html" data-src="../../../telas/candidato/recursos-detalhe.html" title="Detalhe do Protocolo de Recurso" style="height: 860px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Regras importantes

- **Sigilo pré-publicação:** mesmo que a banca já tenha registrado internamente o julgamento, enquanto a decisão não estiver oficialmente publicada conforme a regra do processo, o status exibido para você permanece **Em análise**.
- **Horário oficial:** a abertura e o encerramento de todos os períodos recursais seguem rigorosamente o relógio do servidor no fuso horário de Manaus (`America/Manaus`).

## Veja também

- [Prova teórica e resultados](prova-teorica.md)
- [Entenda os status do sistema](../status-do-sistema.md)
- [Solução de problemas: Recursos e resultados](../solucao-de-problemas/recursos-e-resultados.md)
