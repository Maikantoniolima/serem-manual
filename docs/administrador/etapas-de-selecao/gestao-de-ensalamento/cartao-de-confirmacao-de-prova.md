# Cartão de Confirmação de Prova

O **Cartão de Confirmação de Prova** é o documento individual em PDF disponibilizado ao candidato na Área do Candidato que informa oficialmente **onde, quando e em que sala** ele realizará a prova.

!!! warning "Não confunda os documentos"
    - **Comprovante Oficial de Inscrição:** comprova que a inscrição foi registrada e mostra dados da escolha e situação financeira.
    - **Cartão de Confirmação de Prova:** emitido somente após o ensalamento oficial publicado, informa local, endereço, bloco, andar, sala, horários e orientações da prova.
    - **Cartão-resposta (folha de respostas):** não é gerado pelo módulo Gestão de Ensalamento.

---

## Fluxo de Disponibilização dos Cartões e Condições Impeditivas

<div class="areman-flow" role="region" aria-label="Fluxo de disponibilização e bloqueio do Cartão de Confirmação de Prova">
  <div class="areman-flow__head">
    <p class="areman-flow__title"><span class="areman-flow__title-badge">Fluxo dos Cartões</span>5 condições cumulativas para o download pelo candidato</p>
  </div>
  <div class="areman-flow__vertical">
    <div class="areman-flow__track">
      <div class="areman-flow__node"><div class="areman-flow__node-top"><span class="areman-flow__num">1</span><span class="areman-flow__tag">Etapa 5</span></div><p class="areman-flow__node-title">Versão Oficial Vigente</p><p class="areman-flow__node-desc">Aplicação em status Publicado ou Retificado (nunca Suspenso ou Cancelado).</p></div>
      <div class="areman-flow__node"><div class="areman-flow__node-top"><span class="areman-flow__num">2</span><span class="areman-flow__tag">Ativação</span></div><p class="areman-flow__node-title">Disponibilização Ativada</p><p class="areman-flow__node-desc">Operação independente da publicação oficial, acionada na Etapa 5.</p></div>
      <div class="areman-flow__node"><div class="areman-flow__node-top"><span class="areman-flow__num">3</span><span class="areman-flow__tag">America/Manaus</span></div><p class="areman-flow__node-title">Janela Autorizada</p><p class="areman-flow__node-desc">Data/hora atual igual ou posterior ao início e anterior ao encerramento (se houver).</p></div>
      <div class="areman-flow__node"><div class="areman-flow__node-top"><span class="areman-flow__num">4</span><span class="areman-flow__tag">Tempo real</span></div><p class="areman-flow__node-title">Elegibilidade Ativa</p><p class="areman-flow__node-desc">Inscrição permanece Homologada, financeiramente regular e convocada na versão.</p></div>
    </div>
    <div class="areman-flow__connector">Verificação em tempo real no momento do download</div>
    <div class="areman-flow__branches">
      <div class="areman-flow__node areman-flow__node--ok">
        <div class="areman-flow__node-top"><span class="areman-flow__num">5A</span><span class="areman-flow__tag">Liberado</span></div>
        <p class="areman-flow__node-title">Download na Área do Candidato → Minhas Inscrições</p>
        <p class="areman-flow__node-desc">Gera PDF sob demanda com sala, término individual e código de autenticidade verificável publicamente.</p>
      </div>
      <div class="areman-flow__node areman-flow__node--danger">
        <div class="areman-flow__node-top"><span class="areman-flow__num">5B</span><span class="areman-flow__tag">Bloqueio imediato</span></div>
        <p class="areman-flow__node-title">Condições Impeditivas</p>
        <p class="areman-flow__node-desc">Suspensão cautelar, Cancelamento oficial, perda de elegibilidade ou janela fechada/não ativada impedem o download instantaneamente.</p>
      </div>
    </div>
  </div>
</div>

---

## 1. O que consta no Cartão de Confirmação de Prova (PDF)

O documento em formato A4 é gerado a partir do registro congelado da **versão oficial vigente** e contém:

1. **Cabeçalho institucional** com sigla/órgão, selo *Documento Oficial* e indicação da **Versão** (`VERSÃO 1`, `VERSÃO 2`...);
2. **Identificação do certame:** processo seletivo, edital e nome da aplicação;
3. **Identificação do candidato:**
   - **Nome de Exibição** (priorizando o nome social, quando informado e configurado);
   - **Protocolo de Inscrição**;
   - **Programa de Residência** e, quando houver, **Instituição de Referência (1ª Preferência)**;
   - **CPF (Mascarado — LGPD)** (ex.: `***.456.789-**`);
4. **Data e Horários Oficiais** *(Horário Oficial de Manaus — America/Manaus)*:
   - **Data da Prova** e **Turno**;
   - **Abertura dos Portões**, **Fechamento dos Portões**, **Início da Prova** e **Término Previsto** *(já refletindo o **término individual** quando houver tempo adicional autorizado em atendimento especial)*;
5. **Local e Sala de Aplicação da Prova:**
   - **Local de Prova** e **Sala Designada**;
   - **Endereço Completo** (logradouro, número, complemento, bairro, município/UF e CEP);
   - **Bloco**, **Andar**, **Ponto de Referência** e **Orientações de Acesso ao Local** (quando preenchidos no catálogo);
6. **Orientações Oficiais da Aplicação:** texto oficial cadastrado na Etapa 1 e, quando aplicável, informações operacionais estritamente necessárias da alocação (por exemplo, indicação de tempo adicional autorizado — sem jamais exibir CID ou dados clínicos);
7. **Controle Documental e Verificação de Autenticidade:**
   - **Código de Autenticidade** único daquela convocação/versão;
   - Endereço do **Autenticador Público de Documentos**;
   - Versão oficial, tipo do evento, data da publicação oficial e data/hora de emissão do PDF.

> Quando uma mesma inscrição for convocada para mais de uma aplicação publicada vigente (por exemplo, prova em dois turnos ou dias distintos), o PDF reúne cada aplicação em sua respectiva página numerada (*Aplicação 1 de 2*, *Aplicação 2 de 2*).

---

## 2. Como ativar, agendar ou desativar a disponibilização (Etapa 5)

Na **Etapa 5 — Revisão e Publicação**, o painel **Cartão de Confirmação de Prova** (à direita da Validação Pré-Publicação) exibe a situação atual dos cartões e as datas configuradas.

!!! important "Publicação e disponibilização são operações distintas"
    Publicar o ensalamento (`v1`) **não libera automaticamente** os cartões caso você não marque essa opção no modal de publicação. A disponibilização pode ser ativada, agendada ou desativada a qualquer momento enquanto houver uma versão oficial publicada vigente.

### Ações contextuais conforme a situação dos cartões

Quando a aplicação possuir versão oficial publicada vigente e você tiver permissão de publicação, os campos **Início da Disponibilização (America/Manaus)**, **Encerramento (opcional)** e **Observação / Justificativa (opcional, auditada)** permanecem editáveis e os botões se adaptam automaticamente à situação efetiva retornada pelo servidor:

| Situação efetiva | Orientação exibida | Botões disponíveis |
|---|---|---|
| **Cartões não liberados** | Disponibilização desativada (preserva eventuais datas anteriores). | **Ativar disponibilização dos cartões** |
| **Liberação programada** | Os cartões estarão disponíveis automaticamente na data e horário configurados, respeitando as condições de elegibilidade e validade. | **Salvar alterações da disponibilização** *(habilitado apenas quando houver mudança efetiva nas datas)* e **Cancelar liberação programada** |
| **Downloads disponíveis** | Os candidatos elegíveis já podem realizar o download do Cartão de Confirmação de Prova na Área do Candidato. | **Salvar alterações da disponibilização** *(habilitado apenas quando houver mudança efetiva nas datas)* e **Desativar disponibilização dos cartões** |
| **Janela encerrada** | O prazo configurado para disponibilização foi encerrado. | **Reprogramar disponibilização** *(habilitado ao ajustar as datas)* e **Desativar disponibilização dos cartões** |
| **Bloqueado por suspensão / cancelamento** | Controles bloqueados até restabelecimento autorizado (suspensão) ou permanentemente (cancelamento). | Nenhum controle de edição exibido |

### Como configurar, ajustar ou encerrar a disponibilização

1. Informe **Início da Disponibilização (America/Manaus)**:
   - Se deixado em branco ao ativar, a liberação começa **imediatamente** (`Downloads disponíveis`);
   - Se informada data/hora futura, a disponibilização fica agendada (`Liberação programada`) e libera automaticamente naquele instante exato.
2. Informe **Encerramento (opcional)**:
   - Se deixado em branco, os cartões permanecem disponíveis sem prazo de término;
   - Se preenchido, deve ser estritamente posterior ao início.
3. Preencha **Observação / Justificativa (opcional, auditada)** ao ativar ou alterar datas.
4. Clique em **Ativar disponibilização dos cartões** (ou em **Salvar alterações da disponibilização** / **Reprogramar disponibilização** quando ajustar datas já ativas).
5. Para **Cancelar liberação programada** ou **Desativar disponibilização dos cartões**:
   - O sistema abre um modal de confirmação administrativa exigindo **Justificativa Administrativa obrigatória** (mínimo de 10 caracteres);
   - No cancelamento de liberação programada, os cartões não serão liberados na data agendada;
   - Na desativação de cartões disponíveis, **novos downloads são bloqueados imediatamente** (documentos anteriormente baixados não podem ser removidos dos dispositivos dos candidatos);
   - Em ambos os casos, **as datas anteriormente configuradas são preservadas** para eventual reativação e a **versão oficial publicada do ensalamento permanece inalterada**.

> **Regra de horário:** todas as janelas respeitam o fuso oficial **`America/Manaus`**, com **início inclusivo** (disponível a partir do minuto exato informado) e **término exclusivo** (encerra no minuto exato do término).

### Interface demonstrativa 1 — Gestão Administrativa dos Cartões {#demonstracao-cartao-admin}

<div class="areman-tela" data-guia="ens-cartao-admin" data-guia-titulo="Interface demonstrativa — Cartão de Confirmação de Prova (Gestão Administrativa)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-ensalamento-demo.html#cartao-admin" data-src="../../../../telas/administrador/admin-ensalamento-demo.html#cartao-admin" title="Gestão Administrativa do Cartão de Confirmação — Demonstração" style="height: 760px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Teste ativação programada/imediata, alteração de datas, cancelamento ou desativação com justificativa obrigatória e bloqueio por suspensão.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Interface demonstrativa 2 — Visão da Área do Candidato e Prévia do PDF {#demonstracao-cartao-candidato}

<div class="areman-tela" data-guia="ens-cartao-candidato" data-guia-titulo="Interface demonstrativa — Área do Candidato: Minhas Inscrições e Prévia do Cartão (PDF)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/candidato/cand-cartao-confirmacao.html" data-src="../../../../telas/candidato/cand-cartao-confirmacao.html" title="Área do Candidato — Cartão de Confirmação de Prova (Demonstração)" style="height: 820px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Documento ilustrativo sem validade oficial (dados 100% fictícios). Simule emissão vigente (v1), retificada (v2), suspensão e perda de elegibilidade.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

## 3. Os oito cenários de disponibilização e bloqueio

| # | Cenário | Situação exibida no painel | O candidato consegue baixar? |
|---:|---|---|:---:|
| 1 | Ensalamento publicado, mas cartões desativados | **Cartões não liberados** | **Não** — o botão não aparece na Área do Candidato. |
| 2 | Cartões ativados com **Início da Disponibilização** no futuro | **Liberação programada** | **Não** — liberado automaticamente quando atingir a data/hora de início. |
| 3 | Cartões ativados e dentro da janela (ou sem encerramento definido) | **Downloads disponíveis** | **Sim** — download imediato na Área do Candidato para convocados elegíveis. |
| 4 | Janela atingiu a data/hora de **Encerramento** | **Janela encerrada** | **Não** — download bloqueado, mas a autenticidade pública continua confirmando que a convocação permanece vigente. |
| 5 | Aplicação **Suspensa** cautelarmente | **Downloads bloqueados por suspensão** | **Não** — bloqueio imediato até restabelecimento autorizado. |
| 6 | Aplicação **Cancelada** oficialmente | **Downloads bloqueados por cancelamento** | **Não** — bloqueio definitivo. |
| 7 | Candidato específico **perdeu elegibilidade** (cancelamento, indeferimento ou irregularidade financeira) | Individual por candidato | **Não** — o download desse candidato é bloqueado imediatamente, sem afetar os demais. |
| 8 | **Publicação Complementar** ou **Retificação Oficial** concluída | Conforme configuração vigente | **Sim** (se cartões ativos na janela) — o candidato passa a baixar automaticamente o PDF da **nova versão oficial** (em caso de retificação, a versão anterior passa a constar como substituída na autenticidade). |

---

## 4. Como o candidato acessa o Cartão (Área do Candidato)

O caminho oficial na Área do Candidato é:

**Área do Candidato → Minhas Inscrições → Cartão de Confirmação de Prova**

O botão fica visível e funcional quando **todas** as condições abaixo são verdadeiras ao mesmo tempo:

1. A aplicação possui versão oficial publicada vigente (`Publicado` ou `Retificado`);
2. A disponibilização dos cartões foi ativada pela coordenação e está dentro da janela configurada (horário de Manaus);
3. A inscrição do candidato consta na versão oficial vigente **e** permanece elegível no momento do acesso.

!!! tip "Geração sob demanda — sem geração manual em massa"
    O administrador **não precisa** gerar manualmente os PDFs de todos os candidatos. Cada Cartão de Confirmação é gerado **sob demanda** no momento em que o candidato solicita o download, com proteção de acesso privado (cada candidato só pode baixar o cartão da própria inscrição) e registro em auditoria.

---

## 5. Verificação pública de autenticidade

Qualquer pessoa, fiscal ou instituição conferente pode verificar a autenticidade de um Cartão de Confirmação de Prova sem login pelo [Autenticador Público de Documentos](../../../portal/autenticidade-de-documentos.md), informando o **Código de Autenticidade** impresso no rodapé do PDF (com ou sem hífens) e/ou o **Protocolo de Inscrição**:

- **Convocação vigente:** confirma autenticidade, versão oficial atual, local, sala, data e horários (com nome e CPF mascarados conforme LGPD), mesmo que a janela de download já tenha encerrado;
- **Versão substituída por retificação:** informa que o documento é historicamente autêntico, porém foi **substituído por uma versão mais recente**, orientando a apresentar o cartão atualizado;
- **Aplicação suspensa, cancelada ou candidato sem validade atual:** sinaliza claramente que o documento perdeu validade operacional atual.

## Próximo passo

Conheça todas as planilhas e listas operacionais em [Relatórios e Exportações](relatorios-e-exportacoes.md).
