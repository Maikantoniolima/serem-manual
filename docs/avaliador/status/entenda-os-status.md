# Entenda os Status do Sistema — Área do Avaliador

Consulte abaixo o significado exato, a cor oficial e os efeitos de cada etiqueta exibida nos portais de **Avaliador de Banca** e **Avaliador de Recursos**.

## 1. Atribuições de Banca (Painel Geral e Minhas Avaliações)

| Status | Significado | Ações disponíveis | Próximo passo |
|---|---|---|---|
| <span class="st-badge st-amber">Pendente</span> / <span class="st-badge st-amber">PENDENTE</span> | Ficha atribuída à sua conta, ainda sem lançamento iniciado. | Abrir ficha (**Avaliar** / **Abrir**), iniciar análise e adquirir reserva exclusiva. | Passa para **Em Análise** ao iniciar lançamentos ou salvar rascunho. |
| <span class="st-badge st-blue">Em Análise</span> / <span class="st-badge st-blue">EM_ANALISE</span> | Avaliação em andamento (com itens avaliados ou rascunho salvo). | Continuar avaliação, alterar notas/decisões, solicitar comprovação, salvar rascunho e finalizar. | Passa para **Concluída** ao finalizar. |
| <span class="st-badge st-emerald">Concluída</span> / <span class="st-badge st-emerald">CONCLUIDA</span> | Avaliação finalizada e consolidada. | **Somente consulta** para o avaliador (histórico e notas). Edição bloqueada. | Eventual ajuste depende exclusivamente de **Revisão Pós-Finalização** pela administração. |

## 2. Reserva Exclusiva (Lock / Concorrência na Ficha Curricular)

| Indicador | Significado | Ações disponíveis | Próximo passo |
|---|---|---|---|
| <span class="st-badge st-slate">Disponível</span> | Nenhuma reserva ativa sobre a inscrição na tabela **Minhas Avaliações**. | Clicar em **Abrir** para assumir reserva exclusiva de 15 minutos. | Ativa **Reserva Exclusiva Ativa**. |
| <span class="st-badge st-emerald">Reserva Exclusiva Ativa</span> | Você detém o bloqueio exclusivo da ficha (renovado a cada 60s com a aba visível). | Avaliar critérios, solicitar comprovação, salvar rascunho e finalizar. | Liberar ao sair (**Voltar à Fila**) ou ao finalizar. |
| <span class="st-badge st-amber">Modo Somente Consulta</span> | Outro usuário detém a reserva ativa (exibe cadeado com nome na lista e aviso âmbar na ficha). | Leitura de documentos e histórico apenas; todas as gravações bloqueadas (`HTTP 409`). | Aguardar liberação/expiração (15 min) ou desbloqueio forçado administrativo. |

## 3. Ficha da Avaliação Curricular (`Controle da Análise`)

| Status | Significado | Ações disponíveis | Próximo passo |
|---|---|---|---|
| <span class="st-badge st-slate">AGUARDANDO</span> | Submissão curricular aguardando início da análise pela banca. | Abrir ficha e avaliar critérios. | Muda para **EM_ANALISE**. |
| <span class="st-badge st-blue">EM_ANALISE</span> | Análise curricular em andamento pela banca. | Avaliar itens, salvar rascunho e finalizar (quando completa). | Muda para **CONCLUIDA** ou **AGUARDANDO_COMPROVACAO**. |
| <span class="st-badge st-amber">AGUARDANDO_COMPROVACAO</span> | Existe solicitação de comprovação complementar aberta para algum critério. | Avaliar demais critérios; **finalização bloqueada** até resposta do candidato. | Retorna para análise quando o candidato confirmar o ajuste. |
| <span class="st-badge st-emerald">CONCLUIDA</span> | Nota curricular consolidada definitivamente. | Apenas consulta para o avaliador. | Consolidação na classificação pelo módulo administrativo. |

## 4. Critérios, Documentos Curriculares e Regras de Bloqueio

| Status / Selo | Significado | Ações disponíveis | Observação |
|---|---|---|---|
| <span class="st-badge st-sky">Pendente de análise</span> | Critério recebeu comprovante do candidato e aguarda julgamento do avaliador. | **Validar e Pontuar** / **Deferir Requisito**, **Invalidar** / **Indeferir** ou **Solicitar Comprovação**. | Bloqueia a finalização da ficha enquanto permanecer pendente. |
| <span class="st-badge st-emerald">Válido · X,XX pts</span> / <span class="st-badge st-emerald">Deferido / Cumprido</span> | Critério validado (com nota em 2 casas ou `0,00` se eliminatório). | **Alterar Nota** (se pontuável) ou **Invalidar / Indeferir** (com justificativa obrigatória). | Soma automaticamente no Total Provisório. |
| <span class="st-badge st-rose">Inválido · 0,00 pts</span> / <span class="st-badge st-rose">Indeferido / Não Cumprido</span> | Comprovante rejeitado com parecer obrigatório; pontuação efetiva zerada. | **Validar e Pontuar (Reverter)** / **Deferir (Reverter)** (com justificativa) ou **Solicitar Comprovação**. | Se o item for Condicionante/Eliminatório, zera o total inteiro da ficha. |
| <span class="st-badge st-amber">Comprovação solicitada</span> | Aguardando o candidato anexar novo arquivo e confirmar envio no critério. | Aguardar resposta do candidato (**bloqueia finalização**). | Solicitação vale apenas para aquele critério específico. |
| <span class="st-badge st-emerald">Comprovação Recebida — Aguardando Aceite</span> | Candidato anexou ajuste e confirmou envio à banca. | Visualizar novo arquivo (`Novo comprovante enviado`) e validar ou invalidar. | Notificação dinâmica aparece no sino do avaliador. |
| <span class="st-badge st-slate">Não enviado (—)</span> | Candidato não enviou comprovante para este critério. | Apenas **Solicitar Comprovação para este Item** (não permite lançar nota). | Não bloqueia finalização (exceto impacto de bloqueador no total). |
| <span class="st-badge st-amber">Requisito Obrigatório (Sem Nota)</span> | Critério eliminatório com nota fixa `0,00`. | **Deferir Requisito** (1 clique) ou **Indeferir Requisito** (com parecer). | Sem pontuação numérica. |
| <span class="st-badge st-rose">Condicionante</span> / <span class="st-badge st-rose">Eliminatório</span> | Regra de bloqueio configurada no edital (`ZERAR_DEMAIS_PONTOS` / `DESCLASSIFICAR`). | Requer atenção redobrada antes de indeferir. | Ausência de documento ou indeferimento zera o total da ficha para `0,00`. |

## 5. Notas e Pareceres (Histórico Emitido — Banca)

| Status | Significado | Ações disponíveis | Próximo passo |
|---|---|---|---|
| <span class="st-badge st-amber">RASCUNHO</span> | Avaliação iniciada ou salva como rascunho, ainda não concluída. | Clicar em **Consultar** para retomar a edição na ficha. | Concluir avaliação para virar **SUBMETIDA**. |
| <span class="st-badge st-emerald">SUBMETIDA</span> | Avaliação finalizada/submetida pela banca. | Clicar em **Consultar** para leitura e histórico. | Edição bloqueada para o avaliador. |

## 6. Situação dos Recursos Administrativos (Avaliador de Recursos)

| Status | Significado | Ações disponíveis | Próximo passo |
|---|---|---|---|
| <span class="st-badge st-sky">Recebido</span> | Recurso protocolado pelo candidato e atribuído para análise inicial. | Tramitar, registrar notas internas, convocar, emitir parecer e julgar (se autorizado). | Avançar para **Em triagem** ou **Em análise**. |
| <span class="st-badge st-blue">Em triagem</span> | Protocolo em conferência inicial de admissibilidade e anexos. | Mesmas ações de tramitação manual. | Avançar para **Em análise** (regredir exige motivo `>=10` chars). |
| <span class="st-badge st-amber">Em análise</span> | Recurso em análise técnica de mérito pela comissão/relator. | Notas internas, parecer técnico, convocação e decisão formal (se `pode_decidir`). | Registrar decisão (**Julgado**) ou convocar (**Aguardando comparecimento**). |
| <span class="st-badge st-purple">Aguardando comparecimento</span> | Existe convocação presencial vigente para o candidato. | Reagendar, cancelar ou registrar comparecimento (a partir do dia agendado). **Julgamento bloqueado.** | Retorna a **Em análise** após registrar comparecimento/ausência ou cancelar. |
| <span class="st-badge st-blue">Julgado</span> | Decisão formal registrada, **ainda sigilosa e não visível ao candidato**. | Consultar; **Alterar / Reverter decisão** (se `pode_decidir`, com motivo `>=10` chars); registrar notas internas. | Aguardar publicação oficial pela administração. |
| <span class="st-badge st-teal">Decisão publicada</span> | Decisão publicada pela administração e visível ao candidato. | **Somente consulta** para o analista (inclusive cartão **Efeitos da Decisão**). | Eventual retificação ou aplicação de efeitos cabe exclusivamente à gestão. |

## 7. Resultados de Decisão de Recurso

| Decisão | Significado | Observação |
|---|---|---|
| <span class="st-badge st-emerald">Deferido</span> | Pedido do candidato acolhido integralmente. | Após publicação, a gestão registra eventuais **Efeitos da Decisão** no módulo de destino. |
| <span class="st-badge st-emerald">Deferido parcialmente</span> | Pedido acolhido em parte, conforme fundamentação registrada. | Após publicação, a gestão registra e aplica os efeitos cabíveis. |
| <span class="st-badge st-rose">Indeferido</span> | Pedido rejeitado no mérito com fundamentação técnica. | Mantém inalterado o ato contestado. |
| <span class="st-badge st-slate">Não conhecido</span> | Recurso não admitido por requisito formal (ex.: intempestividade ou objeto estranho ao período). | Encerra análise sem reforma do mérito. |

## 8. Convocações Presenciais (Recursos)

| Status | Significado | Ações disponíveis |
|---|---|---|
| <span class="st-badge st-amber">Convocado</span> | Convocação enviada ao candidato, ainda sem registro de ciência no portal. | **Registrar** (no dia), **Reagendar** ou **Cancelar**. |
| <span class="st-badge st-sky">Ciente</span> | Candidato clicou em **Estou ciente** no Portal do Candidato (exibe data/hora da ciência). | **Registrar** (no dia), **Reagendar** ou **Cancelar**. |
| <span class="st-badge st-emerald">Compareceu</span> | Presença confirmada pela comissão; recurso retornado para **Em análise**. | Histórico preservado em **Convocações anteriores**. |
| <span class="st-badge st-rose">Não compareceu</span> | Ausência registrada com observação obrigatória (`>=10` chars); recurso retornado para **Em análise** *(não indefere automaticamente)*. | Prosseguir com parecer e decisão formal. |
| <span class="st-badge st-slate">Reagendado</span> / <span class="st-badge st-slate">Cancelado</span> | Convocação substituída por nova data ou cancelada com motivo obrigatório (`>=10` chars). | Preservada no histórico de convocações. |

## 9. Efeitos da Decisão (somente consulta para Analista) e Avisos Internos

| Domínio / Status | Significado | Quem atua |
|---|---|---|
| <span class="st-badge st-amber">Pendente de aplicação</span> *(Efeito)* | Efeito registrado pela gestão após publicação, aguardando execução no módulo de destino (nota, inscrição ou classificação). | Gestão administrativa |
| <span class="st-badge st-emerald">Aplicação registrada</span> *(Efeito)* | Gestão confirmou que o ajuste foi efetivamente aplicado no módulo de destino. | Gestão administrativa |
| <span class="st-badge st-slate">Cancelado</span> *(Efeito)* | Efeito cancelado pela gestão com motivo registrado. | Gestão administrativa |
| <span class="st-badge st-rose">Urgente</span> / <span class="st-badge st-amber">Importante</span> / <span class="st-badge st-emerald">Normal</span> *(Faixa de Avisos)* | Prioridade dos avisos institucionais exibidos na faixa fixa acima do cabeçalho (`Avaliador` ou `Recursos`). | Leitura e dispensa (`×`) na sessão pelo avaliador |
