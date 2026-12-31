# Entenda os status do sistema

Este glossário reúne os principais status exibidos ao longo do Painel Administrativo, agrupados por domínio funcional, com o significado prático e o impacto operacional de cada estado.

---

## 1. Processos Seletivos

O painel administrativo distingue o **status administrativo** (controle de publicação/ciclo no cadastro), a **situação operacional** (derivada em tempo real do período de inscrições e das fases ativas no horário de Manaus) e a **situação das inscrições**.

### Status administrativo

| Status | Significado | Impacto operacional |
|---|---|---|
| `Rascunho` | Processo em configuração interna. | Invisível no Portal Público; edição livre de estrutura. |
| `Publicado` | Processo divulgado oficialmente. | Visível no Portal Público; situação operacional acompanha o cronograma oficial. |
| `Encerrado` | Processo encerrado definitivamente. | Bloqueia novas inscrições e alterações de rotina; mantido para consulta e relatórios. |
| `Cancelado` | Processo cancelado formalmente. | Impede operação normal, preservando histórico e auditoria. |

### Situação operacional (calculada dinamicamente em `America/Manaus`)

| Situação exibida | Significado | Impacto operacional |
|---|---|---|
| **Em breve** | Processo publicado antes da data/hora de abertura das inscrições. | Exibido no Portal Público com data prevista de abertura; novas inscrições ainda bloqueadas. |
| **Inscrições Abertas** | Janela oficial de inscrições ativa (data/hora atual entre início e fim das inscrições). | Candidatos podem iniciar, editar e finalizar inscrições. |
| **Em Andamento** | Período de inscrições encerrado, mas o certame possui fase vigente ou fases futuras no cronograma. | Novas inscrições bloqueadas; painel destaca a fase vigente ou a próxima etapa cronológica efetiva (em intervalos entre fases, exibe acompanhamento contextual, como *Aguardando aplicação da prova teórica*). |
| **Cronograma Concluído** | Processo ainda `Publicado`, mas todas as fases com data já foram encerradas. | Sinaliza à equipe administrativa que o cronograma terminou e o processo pode ser encerrado formalmente após a homologação final. |
| **Finalizado** / **Encerrado** | Processo definitivamente encerrado/homologado. | Consulta histórica, relatórios e resultados publicados. |
| **Cancelado** | Processo cancelado administrativamente. | Operações bloqueadas em todos os portais. |

---

## 2. Inscrições

| Status | Significado | Impacto operacional |
|---|---|---|
| `RASCUNHO` / `INICIADA` | Inscrição não finalizada pelo candidato. | Não entra em filas de homologação ou prova teórica. |
| `ENVIADA` / `AGUARDANDO_PAGAMENTO` | Inscrição submetida aguardando quitação ou análise de isenção. | Aguarda confirmação financeira ou decisão de isenção. |
| `EM_ANALISE` | Em conferência documental/administrativa. | Aguarda validação dos documentos e checklist de homologação. |
| `PENDENTE_DOCUMENTACAO` | Existe documento recusado ou com reenvio solicitado. | Bloqueia homologação até regularização dentro do prazo. |
| `HOMOLOGADA` | Inscrição validada e deferida. | Candidato apto a prosseguir nas etapas do certame. |
| `INDEFERIDA` | Inscrição negada mediante motivo registrado. | Não participa das etapas seguintes, salvo reversão por recurso. |
| `CANCELADA` | Inscrição cancelada. | Excluída das filas operacionais ativas. |

---

## 3. Pagamentos e Isenções

| Status | Significado | Impacto operacional |
|---|---|---|
| `PAGO` | Cobrança confirmada pelo PagBank. | Contabilizada em **Valor Arrecadado**; dispara e-mail `PAGAMENTO_CONFIRMADO` (`ALTA`). |
| `PENDENTE` / `WAITING` | Aguardando pagamento ou compensação bancária. | Pode ser consultada via **Conciliar** ou **Motor de Compensação**. |
| `EM_ANALISE` / `IN_ANALYSIS` | Transação em validação pelo emissor/gateway (comum em cartão). | Aguarda retorno definitivo do PagBank. |
| `EXPIRADO` / `EXPIRED` | Prazo de pagamento do boleto ou QR Code vencido. | Não gera crédito; verificar compensação tardia se o candidato pagou no último dia. |
| `CANCELADO` / `CANCELED` | Cobrança cancelada no gateway. | Sem liquidação válida. |
| `RECUSADO` / `DECLINED` | Transação recusada pelo emissor/cartão. | Candidato pode gerar nova tentativa enquanto a janela estiver aberta. |
| `ESTORNADO` / `REFUNDED` | Valor devolvido ao pagador via PagBank. | Excluído da arrecadação líquida nos relatórios financeiros. |
| `ESTORNO_SOLICITADO` / `REFUND_PENDING` | Pedido de estorno em andamento. | Requer conferência financeira antes de homologar. |
| `CHARGEBACK_EM_DISPUTA` | Contestação bancária em análise. | Sinaliza atenção financeira obrigatória. |
| `ISENTO` / `DISPENSADO` | Taxa dispensada por isenção deferida ou edital gratuito. | Libera elegibilidade à homologação e prova teórica sem pagamento. |

---

## 4. Documentos

| Status | Significado | Impacto operacional |
|---|---|---|
| `PENDENTE` | Enviado pelo candidato e aguardando análise administrativa. | Aparece na fila de análise documental. |
| `APROVADO` | Conferido e aceito pela equipe. | Atende ao requisito no checklist de homologação. |
| `RECUSADO` | Rejeitado por inconsistência, ilegibilidade ou desconformidade. | Bloqueia o requisito; exige justificativa registrada. |
| `REENVIO_SOLICITADO` | Equipe solicitou substituição do arquivo. | Abre envio de nova versão para o candidato (mantendo histórico de versões). |

---

## 5. Gestão de Ensalamento, Prova Teórica e Avaliação Curricular

| Status | Módulo | Significado |
|---|---|---|
| `RASCUNHO` | Gestão de Ensalamento | Aplicação em configuração (etapas 1 a 3); invisível aos candidatos. |
| `DISTRIBUIDO` | Gestão de Ensalamento | Candidatos alocados operacionalmente nas salas, aguardando revisão e publicação oficial. |
| `PUBLICADO` | Gestão de Ensalamento | Versão oficial publicada vigente; a disponibilização do Cartão de Confirmação de Prova depende de ativação própria e da janela configurada na Etapa 5 (publicação e disponibilização são operações distintas). |
| `RETIFICADO` | Gestão de Ensalamento | Nova versão oficial vigente emitida após ajuste ou correção, preservando histórico imutável; cartões da versão anterior são marcados como substituídos. |
| `SUSPENSO` | Gestão de Ensalamento | Divulgação suspensa cautelarmente; bloqueia imediatamente a emissão de cartões até revalidação e restabelecimento ou retificação oficial. |
| `CANCELADO` | Gestão de Ensalamento | Aplicação encerrada definitivamente; impede novas alterações e bloqueia definitivamente a emissão de cartões, preservando trilha de auditoria. |
| `PENDENTE` | Prova Teórica | Nota/situação ainda não consolidada. |
| `APROVADO` | Prova Teórica | Classificado na prova teórica; habilitado para Avaliação Curricular após publicação. |
| `REPROVADO` | Prova Teórica | Não atingiu critério de aprovação na etapa teórica. |
| `PENDENTE` / `NAO_ATRIBUIDA` | Avaliação Curricular | Aguardando distribuição para um avaliador de banca. |
| `EM_ANDAMENTO` / `EM_ANALISE` | Avaliação Curricular | Em análise ativa por um avaliador (bloqueada contra edição simultânea). |
| `CONCLUIDA` | Avaliação Curricular | Avaliação finalizada com pontuação e parecer consolidados. |

---

## 6. Recursos e Apuração de Resultados

| Status | Módulo | Significado |
|---|---|---|
| `PROTOCOLADO` / `EM_ANALISE` | Recursos | Recurso interposto pelo candidato aguardando parecer/julgamento. |
| `DEFERIDO` / `DEFERIDO_PARCIALMENTE` / `INDEFERIDO` | Recursos | Decisão de mérito registrada (só fica visível ao candidato após **Publicar**). |
| `PROCESSADA` / `PRELIMINAR` / `FINAL` | Apuração de Resultados | Classificação calculada, fechada preliminarmente ou fechada em caráter definitivo. |
| `DESATUALIZADA` | Apuração de Resultados | Hash SHA-256 dos dados de entrada mudou após o cálculo; exige novo processamento antes de publicar. |

---

## 7. Portal, Publicações Oficiais, E-mails, Suporte e Backup

| Status | Módulo | Significado |
|---|---|---|
| `RASCUNHO` / `EM_REVISAO` / `APROVADO` / `PUBLICADO` / `PAUSADO` / `RETIRADO` | Portal e Publicações | Etapas do fluxo editorial e de divulgação oficial. |
| `PENDENTE` | Fila de E-mails (*Aguardando fila*) | Elegível na fila aguardando processamento automático ou manual (**Próximo Processamento:** *Imediato* ou data programada de retentativa). |
| `ENVIANDO` | Fila de E-mails (*Em processamento*) | Em transmissão ativa por um trabalhador da fila (**Próximo Processamento:** *Em execução*). |
| `ACEITO` | Fila de E-mails (*Aceito pelo provedor*) | O provedor aceitou a submissão; a **Confirmação de Entrega** posterior depende de webhook/API do SendPulse ou do monitoramento de entrega opcional do SMTP Padrão (não garante leitura humana nem caixa de entrada principal). |
| `SIMULADO` | Fila de E-mails (*Simulado*) | Registro gerado em ambiente não produtivo isolado, sem disparo externo real. |
| `CANCELADO` | Fila de E-mails (*Cancelado*) | Envio cancelado por regra operacional antes da transmissão (ex.: revogação/substituição). |
| `FALHA` | Fila de E-mails (*Falha no envio / Falha na entrega*) | Rejeição no processamento do envio ou falha definitiva posterior reportada pelo provedor/servidor; permite reenvio manual após correção da causa (**Próximo Processamento:** *Não programado*). |
| `INCERTO` | Fila de E-mails (*Resultado incerto*) | Ocorrência após possível submissão externa antes de consolidar resposta (**Próximo Processamento:** *Aguardando reconciliação*); **nunca** é reenviado automaticamente. |
| `Não monitorado` / `Aguardando conciliação` / `Em processamento` / `Entrega adiada` / `Entrega confirmada` / `Falha na entrega` | Confirmação de Entrega (E-mails) | Estados de acompanhamento da tentativa vigente após o aceite. No SMTP Padrão, registros sem identificador permanecem em *Não monitorado* e falhas de infraestrutura/PTR/limites do servidor são diferenciadas de endereços inexistentes ([E-mails e Campanhas](../portal-e-comunicacao/emails-e-campanhas.md#3-estados-de-acompanhamento-e-motivos-de-ocorrencia)). |
| `ABERTO` / `EM_TRIAGEM` / `EM_ATENDIMENTO` / `AGUARDANDO_CANDIDATO` / `RESOLVIDO` / `ENCERRADO` / `REABERTO` | Suporte (Chamados) | Ciclo de vida do protocolo de atendimento (`SUP-000001`). |
| `NAO_CONFIGURADO` / `CONFIGURADO` / `TESTADO` / `ATIVO` / `PAUSADO` / `ERRO_CONEXAO` | Backup Externo (R2/B2) | Situação operacional da sincronização externa de arquivos e documentos. |
