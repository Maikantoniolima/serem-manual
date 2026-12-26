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
| **Distribuído** | Candidatos alocados operacionalmente (Etapa 4), ainda invisíveis aos candidatos. | Simular/executar **Complementar** ou **Redistribuição**, ajustes individuais, Atendimento Especial, **Validar** e **Publicar Oficialmente**, exportar planilhas operacionais. | Edição direta das Etapas 1–3; listas presenciais oficiais PDF/ZIP; Cartão de Confirmação. |
| **Publicado** | Versão oficial vigente divulgada (`v1` ou após publicação complementar). | Ativar/agendar/desativar cartões, exportar todos os relatórios (inclusive listas PDF/ZIP), **Distribuição Complementar** + **Publicação Complementar**, ajustes + **Retificação Oficial**, **Suspender** e **Cancelar Oficialmente**. | Edição direta das Etapas 1–3; alteração direta da versão publicada sem nova versão. |
| **Retificado** | Nova versão oficial vigente emitida após retificação, preservando histórico anterior. | Mesmas ações de **Publicado** (novas complementares, novas retificações, gestão de cartões, relatórios, suspender ou cancelar). | Edição direta das Etapas 1–3; alteração de versões históricas. |
| **Suspenso** | Divulgação suspensa cautelarmente; salas e candidatos seguem reservados. | Ajustes na Etapa 4, **Retificação Oficial** (mantendo suspenso), **Restabelecer Aplicação** (após revalidação) ou **Cancelar Oficialmente**. | Download de Cartões de Confirmação; emissão de listas presenciais PDF/ZIP; liberação de cartões. |
| **Cancelado** | Aplicação encerrada definitivamente (**estado terminal irreversível**). | Consulta somente leitura ao histórico oficial, auditoria e exportações históricas de conferência. | Todas as mutações: edição, Etapa 4, distribuição, publicação, retificação, cartões e reativação. |

### Diagrama de transições permitidas

```text
  [Rascunho] --(Cancelar rascunho)--> [Cancelado]
      |
  (Distribuição Inicial)
      v
  [Distribuído] --(Publicação Oficial Inicial)--> [Publicado]
                                                   |    ^   |
                         (Retificação Oficial) <---+    |   +--(Suspender)--> [Suspenso]
                                |                       |                         |
                                v                       +----(Restabelecer)-------+
                           [Retificado]                                           |
                                |                                                 |
                                +-------------(Cancelar Oficialmente)-------------+
                                                        |
                                                        v
                                                   [Cancelado] (terminal)
```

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
| **Informação de agrupamento ausente** | O agrupamento foi configurado por *Instituição (1ª preferência)*, mas existe inscrição sem instituição de preferência registrada. | Regularize a inscrição ou altere o agrupamento para *Por Programa* / *Sem agrupamento*. |

## Próximo passo

Veja todos esses conceitos aplicados passo a passo em [Exemplos práticos](exemplos-praticos.md).
