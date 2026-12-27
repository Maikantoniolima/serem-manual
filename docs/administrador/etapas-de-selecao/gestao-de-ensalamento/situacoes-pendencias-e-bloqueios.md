# Situações, pendências e bloqueios

Esta página explica com transparência **quem é considerado elegível** para o ensalamento, como funcionam as **ofertas indisponíveis**, quais são os **6 status oficiais** de uma aplicação e como resolver cada tipo de pendência ou bloqueio.

---

## 1. Critérios oficiais de elegibilidade no Ensalamento

A elegibilidade é consultada sempre diretamente nos registros oficiais atualizados do sistema (sem utilizar informações em cache defasadas). Para entrar no universo elegível de uma aplicação, a inscrição precisa atender **simultaneamente** a todos os critérios abaixo:

| Critério | Condição exigida |
|---|---|
| **Processo seletivo** | A inscrição pertence ao mesmo processo seletivo da aplicação. |
| **Editais abrangidos** | O edital da inscrição está marcado na Etapa 1 da aplicação. |
| **Programas abrangidos** | Se a abrangência for **Todos os programas dos editais**, qualquer programa dos editais selecionados; se for **Programas selecionados**, o programa da inscrição deve estar marcado explicitamente na Etapa 1. |
| **Cadastro e inscrição ativos** | A inscrição e o cadastro do candidato não foram excluídos. |
| **Inscrição finalizada** | A inscrição foi efetivamente finalizada pelo candidato (rascunhos nunca entram). |
| **Homologação** | A situação da inscrição está exatamente como **`Homologada`**. Inscrições *Em análise*, *Com pendência*, *Aguardando pagamento*, *Indeferidas* ou *Canceladas* não são elegíveis. |
| **Ausência de cancelamento efetivado** | A inscrição não foi cancelada nem possui solicitação de cancelamento aprovada, deferida, concluída ou reembolsada. |
| **Regularidade financeira** | Atende a uma das condições válidas abaixo, **sem** estorno, devolução, reembolso, contestação/chargeback, análise pendente ou cancelamento financeiro:<br>• **Taxa paga:** pagamento confirmado (ou quitação administrativa regular);<br>• **Isenção deferida:** situação financeira `Isento` ou `Dispensado` (isenção em análise ou indeferida **não** libera elegibilidade);<br>• **Gratuidade explícita:** inscrição gratuita / sem cobrança de taxa (taxa zero), sem bloqueio financeiro. |

### Diferença entre inscrição homologada e candidato apto à aplicação

Uma inscrição pode constar como **Homologada** na listagem geral de Inscrições e, ainda assim, **não aparecer** em determinada aplicação de ensalamento quando:

1. O **programa** da inscrição não foi marcado na abrangência daquela aplicação (por exemplo, o candidato é de um programa de *Pré-requisito* e você está olhando a aplicação de *Acesso Direto*);
2. O **edital** da inscrição não foi incluído na aplicação;
3. Houve **estorno, chargeback, disputa financeira ou cancelamento efetivado** após a homologação;
4. O candidato possui **conflito de horário** com outra aplicação simultânea na mesma data e turno (neste caso ele consta no escopo, mas gera pendência de conflito de candidato).

---

## 2. Ofertas indisponíveis, retiradas e reescolha

!!! warning "Comportamento real sobre ofertas retiradas ou indisponíveis"
    O motor de elegibilidade do ensalamento verifica o status da **inscrição** (`Homologada`), sua regularidade financeira e a abrangência de edital/programa. **Ele NÃO exclui automaticamente** uma inscrição apenas porque a oferta de vagas do programa/instituição foi posteriormente desativada ou suspensa por errata **se a inscrição continuar com o status `Homologada`**.

    Para que uma inscrição vinculada a uma oferta retirada não seja convocada indevidamente:

    - Caso o candidato vá migrar para outra oferta/programa, autorize a **Alteração de Escolhas (Reescolha)** na gestão de inscrições antes do ensalamento; ou
    - Caso a inscrição deva ser encerrada ou recusada por suspensão da oferta, registre o **Indeferimento** (com motivo fundamentado informando a errata) ou o **Cancelamento** na gestão de inscrições — assim a inscrição deixa automaticamente de ser elegível para o ensalamento.

---

## 3. Os seis status oficiais da aplicação de ensalamento

| Status | Significado | Ações permitidas | O que fica bloqueado |
|---|---|---|---|
| **Rascunho** | Aplicação em configuração inicial, sem alocações definitivas. | Editar Etapas 1–3, gerenciar Atendimento Especial, simular, executar **Distribuição Inicial**, cancelar rascunho. | Publicação oficial (exige alocações), listas presenciais PDF/ZIP. |
| **Distribuído** | Candidatos alocados operacionalmente (Etapa 4), ainda invisíveis aos candidatos. | **Consultar Etapas 1–3 (somente leitura)**, simular/executar **Complementar** ou **Redistribuição**, ajustes individuais, Atendimento Especial, **Validar** e **Publicar Oficialmente**, exportar planilhas operacionais. | Alteração/salvamento das Etapas 1–3; listas presenciais oficiais PDF/ZIP; Cartão de Confirmação. |
| **Publicado** | Versão oficial vigente divulgada (`v1` ou após publicação complementar). | **Consultar Etapas 1–3 (somente leitura)**, ativar/agendar/desativar cartões, exportar todos os relatórios (inclusive listas PDF/ZIP), **Distribuição Complementar** + **Publicação Complementar**, ajustes + **Retificação Oficial**, **Suspender** e **Cancelar Oficialmente**. | Alteração/salvamento das Etapas 1–3; alteração direta da versão publicada sem nova versão. |
| **Retificado** | Nova versão oficial vigente emitida após retificação, preservando histórico anterior. | **Consultar Etapas 1–3 (somente leitura)** e mesmas ações de **Publicado** (novas complementares, novas retificações, gestão de cartões, relatórios, suspender ou cancelar). | Alteração/salvamento das Etapas 1–3; alteração de versões históricas. |
| **Suspenso** | Divulgação suspensa cautelarmente; salas e candidatos seguem reservados. | **Consultar Etapas 1–3 (somente leitura)**, ajustes na Etapa 4, **Retificação Oficial** (mantendo suspenso), **Restabelecer Aplicação** (após revalidação) ou **Cancelar Oficialmente**. | Alteração/salvamento das Etapas 1–3; download de Cartões de Confirmação; emissão de listas presenciais PDF/ZIP; liberação de cartões. |
| **Cancelado** | Aplicação encerrada definitivamente (**estado terminal irreversível**). | **Consultar Etapas 1–3 (somente leitura)**, histórico oficial (Etapa 5), auditoria e exportações históricas de conferência. | Todas as mutações: edição, Etapa 4, distribuição, publicação, retificação, cartões e reativação. |

!!! note "Proteção contra alterações × Consulta da configuração salva"
    Em todos os status fora de **Rascunho** (e também para usuários que possuem apenas permissão de consulta), as abas **1, 2 e 3** continuam clicáveis com o selo **Consulta** e o aviso institucional **Consulta da configuração salva**. O bloqueio de edição permanece rigorosamente aplicado no servidor, sem impedir a conferência integral dos parâmetros cadastrados.

### Diagrama de transições permitidas

<div class="areman-flow" role="region" aria-label="Diagrama de transições de status do ensalamento">
  <div class="areman-flow__head">
    <p class="areman-flow__title"><span class="areman-flow__title-badge">Ciclo de Status</span>Transições oficiais permitidas na Gestão de Ensalamento</p>
  </div>
  <div class="areman-flow__vertical">
    <div class="areman-flow__branches">
      <div class="areman-flow__node">
        <div class="areman-flow__node-top"><span class="areman-flow__num">1</span><span class="areman-flow__tag">Inicial</span></div>
        <p class="areman-flow__node-title">Rascunho</p>
        <p class="areman-flow__node-desc">Editável nas Etapas 1–3. Pode avançar por <strong>Distribuição Inicial</strong> ou encerrar via <strong>Cancelar rascunho</strong>.</p>
      </div>
      <div class="areman-flow__node areman-flow__node--decision">
        <div class="areman-flow__node-top"><span class="areman-flow__num">2</span><span class="areman-flow__tag">Interno</span></div>
        <p class="areman-flow__node-title">Distribuído</p>
        <p class="areman-flow__node-desc">Alocações gravadas internamente. Avança via <strong>Publicação Oficial Inicial</strong> na Etapa 5.</p>
      </div>
    </div>
    <div class="areman-flow__connector">Após Publicação Oficial Inicial (v1)</div>
    <div class="areman-flow__branches">
      <div class="areman-flow__node areman-flow__node--ok">
        <div class="areman-flow__node-top"><span class="areman-flow__num">3A</span><span class="areman-flow__tag">Vigente</span></div>
        <p class="areman-flow__node-title">Publicado / Retificado</p>
        <p class="areman-flow__node-desc">Aceita Publicação Complementar, Retificação Oficial (<code>v2+</code>), Suspensão Cautelar ou Cancelamento Oficial.</p>
      </div>
      <div class="areman-flow__node areman-flow__node--warn">
        <div class="areman-flow__node-top"><span class="areman-flow__num">3B</span><span class="areman-flow__tag">Cautelar</span></div>
        <p class="areman-flow__node-title">Suspenso</p>
        <p class="areman-flow__node-desc">Bloqueia cartões e listas presenciais. Pode voltar via <strong>Restabelecer</strong> (após revalidação), receber Retificação ou ser Cancelado.</p>
      </div>
      <div class="areman-flow__node areman-flow__node--danger">
        <div class="areman-flow__node-top"><span class="areman-flow__num">4</span><span class="areman-flow__tag">Terminal irreversível</span></div>
        <p class="areman-flow__node-title">Cancelado</p>
        <p class="areman-flow__node-desc">Encerramento definitivo com histórico somente leitura; bloqueia todas as mutações e emissão de cartões.</p>
      </div>
    </div>
  </div>
</div>

### Interface demonstrativa — Laboratório de Pendências e Bloqueios (9 Cenários) {#demonstracao-pendencias}

<div class="areman-tela" data-guia="ens-pendencias" data-guia-titulo="Interface demonstrativa — Diagnóstico e Resolução de Pendências e Bloqueios">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-ensalamento-demo.html#pendencias" data-src="../../../../telas/administrador/admin-ensalamento-demo.html#pendencias" title="Situações, Pendências e Bloqueios — Demonstração Interativa" style="height: 820px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Selecione cada um dos 9 bloqueios reais para inspecionar a causa e simular a correção.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

## 4. Principais pendências e bloqueios — como resolver

| Pendência / Bloqueio | Causa real | Como resolver |
|---|---|---|
| **Capacidade total / automática insuficiente** | Há mais elegíveis do que vagas automáticas somadas nas salas. | Adicione mais salas na Etapa 2 (em rascunho) ou reduza reservas operacionais; após distribuído, avalie encaixe manual usando reserva autorizada. |
| **Sem sala acessível ou sem sala individual disponível** | Há candidato com mobilidade reduzida, acessibilidade física, lactante ou sala individual sem sala compatível livre. | Cadastre/ative a característica correta na sala em **Locais de Prova** e inclua a sala na aplicação; lembre que cada candidato de *Sala individual* exige uma sala exclusiva inteira. |
| **Atendimentos especiais deferidos não incorporados** | Existem solicitações/recursos deferidos no universo da aplicação ainda pendentes de incorporação. | Clique em **Gerenciar Atendimento Especial** e execute **Importar Atendimentos Deferidos** (ou confirme individualmente) antes de executar ou publicar. |
| **Restrição de grupo da sala / Exclusividade de grupo** | As restrições da Etapa 3 impediram encaixar determinado programa/instituição/edital nas vagas livres restantes. | Revise os programas/editais/instituições permitidos nas salas da Etapa 3 ou autorize compartilhamento controlado entre programas menores. |
| **Conflito de horário de sala** | A sala já está comprometida em outra aplicação no mesmo dia dentro da janela de horários + tempo adicional + intervalo de preparo. | Remova a sala conflitante, escolha outra sala livre ou ajuste os horários/intervalo na Etapa 1. |
| **Conflito de candidato (aplicação externa ou múltiplas inscrições)** | O mesmo candidato possui compromisso em outra aplicação com janela sobreposta na mesma data. | Verifique as aplicações daquela data e resolva a duplicidade/choque de horários antes de publicar. |
| **Candidatos alocados com perda de elegibilidade** | Uma inscrição já alocada foi indeferida, cancelada ou teve estorno/irregularidade financeira. | Na Etapa 4 → aba **Pendências**, clique em **Liberar Vaga** (ou regularize a inscrição na gestão de inscrições/pagamentos) e revalide. |
| **Sala ou local inativado no catálogo** | Uma sala vinculada à aplicação foi marcada como inativa em **Locais de Prova**. | Reative a sala em **Locais de Prova** ou transfira os candidatos e remova a sala. |
| **Atendimento especial incompatível com sala de origem ou lote acima da capacidade** | Ao conceder atendimento especial mantendo a sala atual (ou transferir um lote para uma sala), a sala não atende acessibilidade, suporte a atendimento especial, composição exclusiva, capacidade coletiva ou gera conflito temporal pelo tempo adicional. | Na prévia individual ou em lote, transfira os candidatos afetados para uma sala dedicada/compatível, divida entre salas ou remova registros impeditivos antes de confirmar. |
| **Informação de agrupamento ausente** | O agrupamento foi configurado por *Instituição (1ª preferência)*, mas existe inscrição sem instituição de preferência registrada. | Regularize a inscrição ou altere o agrupamento para *Por Programa* / *Sem agrupamento*. |

## Próximo passo

Veja todos esses conceitos aplicados passo a passo em [Exemplos práticos](exemplos-praticos.md).
