# Parecer Técnico, Decisão Formal e Publicação

Na seção **Parecer e Decisão** da ficha do recurso, o **Avaliador de Recursos** elabora pareceres técnicos internos e — quando sua atribuição incluir permissão específica — registra a decisão formal do protocolo. O sistema separa claramente **parecer interno**, **decisão registrada (ainda sigilosa)** e **decisão publicada (visível ao candidato)**.

## 1. Parecer Técnico (Interno)

Todo analista atribuído a um recurso em tramitação (`Recebido`, `Em triagem`, `Em análise` ou `Aguardando comparecimento`) pode elaborar pareceres técnicos:

- **Quando o analista NÃO possui autorização de decisão:** o formulário **Parecer técnico fundamentado** aparece aberto diretamente na ficha, acompanhado do aviso informativo *"O registro da decisão formal exige permissão específica. Registre o parecer técnico para a gestão decidir."* (demonstrado em [Ficha do recurso e análise](ficha-e-analise.md)).
- **Quando o analista POSSUI autorização de decisão:** o parecer interno fica acessível pelo botão **Parecer interno** (ou **Continuar parecer interno** se já houver rascunho salvo), abrindo uma janela dedicada.

### Campos e regras do Parecer Técnico

- **Texto do parecer (obrigatório):** entre **10** e **50.000 caracteres**.
- **Sugestão de decisão (opcional):** `Deferido`, `Deferido parcialmente`, `Indeferido` ou `Não conhecido`.
- **Salvar rascunho:** grava um rascunho **privado** visível apenas para você, podendo ser editado quantas vezes precisar enquanto o recurso estiver em tramitação.
- **Registrar parecer:** abre a janela **Confirmar registro do parecer** → **Confirmar e registrar parecer**. Ao confirmar, o parecer recebe número de versão (`v1`, `v2`...) e torna-se **imutável**.

!!! info "O Parecer Técnico nunca é exibido ao candidato"
    Registrar um parecer técnico **não muda a situação do recurso** nem gera resultado para o candidato — ele fica registrado internamente no histórico do protocolo para subsidiar a decisão formal (sua ou da gestão). Você pode registrar novas versões caso precise complementar sua análise antes do julgamento.

## 2. Decisão Formal <span class="doc-tag doc-tag--cond">Condicional</span>

O formulário **Registrar Decisão Formal** aparece na ficha **somente quando a gestão marcou a opção de autorização de decisão (`pode_decidir`) na sua atribuição ativa**.

<div class="areman-tela" data-guia="aval-recursos-decisao" data-guia-titulo="Registro de Decisão Formal (Analista Autorizado)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/avaliador/recursos-ficha-decisao.html" data-src="../../../telas/avaliador/recursos-ficha-decisao.html" title="Ficha do Recurso — Analista Autorizado a Registrar Decisão Formal" style="height: 980px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (analista com autorização de decisão e botão Aproveitar último parecer).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Resultados oficiais disponíveis

Selecione exatamente um dos quatro resultados configurados no sistema:

- **Deferido**
- **Deferido parcialmente**
- **Indeferido**
- **Não conhecido**

### Como registrar a decisão

1. Se já existir um parecer técnico formal registrado no protocolo, você pode clicar em **Aproveitar último parecer** para preencher automaticamente a sugestão de decisão e o texto na fundamentação (revisando livremente antes de confirmar).
2. Selecione um dos 4 resultados em **Decisão**.
3. Preencha **Fundamentação da decisão** (obrigatório, entre **20** e **50.000 caracteres** — este texto será exibido ao candidato quando a gestão publicar a decisão).
4. Marque a caixa de confirmação obrigatória e clique em **Registrar decisão**.

### Bloqueios automáticos que impedem o julgamento

- **Convocação em aberto (`Aguardando comparecimento`):** o sistema bloqueia o julgamento exibindo *"Conclua a convocação de comparecimento antes de julgar o recurso."* Primeiro registre o comparecimento/ausência ou cancele a convocação.
- **Regra especial de Heteroidentificação:** em recursos da categoria `Heteroidentificação`, o sistema exige que a comissão recursal ativa seja composta por **número ímpar igual ou superior a 3 membros** e que **nenhum membro ativo (nem quem julga) tenha impedimento registrado** por ter participado da banca inicial. O aviso colorido na coluna lateral indica se a comissão está apta ou bloqueada.

## 3. Alterar ou Reverter Decisão (antes da publicação) <span class="doc-tag doc-tag--cond">Condicional</span>

Assim que a decisão formal é registrada, o recurso passa para a situação **Julgado** — porém continua **oculto para o candidato** até que um administrador realize a publicação oficial.

Enquanto o recurso permanecer em **Julgado** (não publicado) e você tiver permissão de decisão:

1. A ficha exibe o resumo **Decisão formal registrada** e o selo `(ainda não publicada)`.
2. Clique em **Alterar / Reverter decisão** para abrir o modal de revisão.
3. Informe a **Nova decisão**, a **Fundamentação da decisão** (`20` a `50.000` caracteres), o **Motivo da alteração / reversão** (obrigatório, **mínimo de 10** e máximo de **2.000 caracteres**), marque a confirmação e clique em **Confirmar nova decisão**.
4. A versão anterior da decisão permanece preservada no histórico e a nova versão passa a valer para publicação.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/avaliador/recursos-ficha-julgado.html" data-src="../../../telas/avaliador/recursos-ficha-julgado.html" title="Ficha do Recurso Julgado — Alterar ou Reverter Decisão antes da Publicação" style="height: 880px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (recurso Julgado aguardando publicação pela gestão, com botão Alterar / Reverter decisão).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 4. Após a Publicação (`Decisão publicada`) e Efeitos da Decisão

A publicação individual ou em lote da decisão é uma atribuição **exclusiva da administração**. Quando a gestão publica o resultado:

- O status passa definitivamente para **Decisão publicada** e o candidato recebe e-mail e notificação interna.
- A ficha exibe o cartão **Decisão Publicada** em modo **somente leitura** para o analista (não é mais possível editar nem reverter).
- **Existe reabertura de recurso?** **Não.** O sistema não retorna um recurso `Julgado` ou `Decisão publicada` para `Em análise`. Após a publicação, apenas um administrador pode executar **Retificar decisão publicada**, gerando nova versão publicada com motivo obrigatório.

### Alteração de pontuação, inscrição ou classificação (`Efeitos da Decisão`)

O **Avaliador de Recursos nunca altera diretamente** notas de prova, notas curriculares, homologações, isenções ou classificação:

- Quando um recurso publicado é **Deferido** ou **Deferido parcialmente**, a gestão registra e acompanha os desdobramentos operacionais no cartão **Efeitos da Decisão** (ex.: `Revisão de nota`, `Anulação de questão`, `Alteração de gabarito`, `Deferimento de inscrição`, `Deferimento de isenção`, `Reclassificação`), definindo alcance (`Individual` ou `Coletivo`) e módulo de destino.
- Para o Analista de Recursos, o cartão **Efeitos da Decisão** fica visível **apenas para consulta** (exibindo status como `Pendente de aplicação`, `Aplicação registrada` ou `Cancelado`), sem botões de criação ou aplicação.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/avaliador/recursos-ficha-publicado.html" data-src="../../../telas/avaliador/recursos-ficha-publicado.html" title="Ficha do Recurso com Decisão Publicada e Efeitos da Decisão em Consulta" style="height: 920px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios exibindo Decisão Publicada e Efeitos da Decisão em modo somente leitura.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Veja também

- [Ficha do recurso e análise](ficha-e-analise.md)
- [Convocação presencial e histórico](convocacao-e-historico.md)
- [Entenda os status do sistema](../status/entenda-os-status.md)
