# SMTP Padrão Institucional

O **SMTP Padrão** permite conectar um servidor SMTP convencional próprio (como servidor cPanel/Exim, relay institucional ou conta externa dedicada) ao AREMAN. Ele funciona de maneira **totalmente independente** do SendPulse, podendo atuar como **provedor principal** ou como **provedor secundário (contingência / failover)**.

Para visualizar o cartão e o modal correspondentes na demonstração interativa, acesse [Aba 3 — Integrações](integracoes.md).

---

## 1. Campos e Controles de Envio

No cartão **SMTP Padrão** (clique em **Configurar**), estão disponíveis os seguintes controles de transmissão:

| Campo / Botão | Tipo / Padrão | Regras e Efeito no Sistema |
|---|---|---|
| **Habilitar SMTP Padrão** (`ativo`) | Alternador | Ativa ou desativa este provedor na fila operacional |
| **Papel no Disparo** (`papel`) | Seleção (`Secundário` / `Principal`) | **Exclusividade mútua automática:** promover o SMTP Padrão para `Principal` rebaixa automaticamente o SendPulse para `Secundário`, e vice-versa |
| **Host SMTP** | Texto | Endereço do servidor SMTP institucional (obrigatório quando ativo) |
| **Porta** | Número (padrão `465`) | Porta de saída SMTP utilizada pelo servidor (`465`, `587`, etc.) |
| **Criptografia** | Seleção (`SSL` / `TLS` / `Nenhuma`) | Padrão inicial `SSL` (combinado à porta `465`) ou `TLS` (`587`) |
| **Usuário SMTP** | Texto | Login de autenticação no servidor SMTP |
| **Senha SMTP** | Senha criptografada | Armazenada de forma criptografada no banco de dados. **Deixar em branco preserva a senha atual**; para limpar, use **Remover senha** |
| **E-mail / Nome do Remetente e Reply-To** | E-mail / Texto | **Identidade própria deste provedor** (preenchimento opcional: campos vazios recorrem ao fallback institucional de [Configurações](configuracoes.md)) |
| **Testar Conexão** | Botão sob demanda | Executa handshake autenticado SMTP **sem enviar e-mail real** |
| **Enviar E-mail de Teste** | Submodal | Dispara mensagem de teste real para o endereço informado para validar entrega e cabeçalhos |

---

## 2. Monitoramento de Entrega (Opcional)

Logo após as configurações de envio no modal do **SMTP Padrão**, existe a seção opcional **Monitoramento de entrega**, aplicável a servidores SMTP locais baseados em **cPanel / Exim** e dedicada a acompanhar a confirmação de entrega, adiamentos temporários e falhas definitivas posteriores ao aceite SMTP.

!!! info "Independência total em relação ao envio SMTP"
    O monitoramento de entrega nasce **desativado por padrão** e é **completamente independente do envio de e-mails**. Desativar o monitoramento (ou enfrentar uma indisponibilidade temporária da consulta) **não interrompe** os disparos pelo SMTP Padrão, nem altera o SendPulse ou as regras de failover. A homologação operacional final deste recurso em produção permanece pendente.

### Controles e indicadores disponíveis

Quando o interruptor principal é ativado, os campos complementares são exibidos:

| Campo / Indicador / Botão | Comportamento |
|---|---|
| **Ativar monitoramento de entrega** | Habilita ou desabilita a conciliação de eventos de entrega do SMTP Padrão. Ao desativar, a sincronização automática também é desativada automaticamente |
| **Sincronização automática** | Quando habilitada (desativada por padrão), executa a conciliação periodicamente pelo agendador do sistema conforme o intervalo escolhido |
| **Método** | Somente leitura: **cPanel / Exim — API local** (não exige token, usuário root nem senha adicional) |
| **Intervalo de sincronização** | Opções disponíveis: **5 minutos** *(padrão)*, **10 minutos**, **15 minutos** ou **30 minutos** |
| **Status da conexão** | Exibe o último resultado verificado da disponibilidade local: **Disponível**, **Indisponível**, **Erro**, **Enfileirado (fila CLI)** ou **Não testado** |
| **Última sincronização** | Mostra data/hora e resumo sanitizado da última conciliação concluída, parcial/incompleta, enfileirada ou com erro |
| **Testar monitoramento** | Verifica se a consulta local ao servidor de e-mail está acessível **sem disparar e-mails** e **sem alterar registros de entrega** |
| **Sincronizar agora** | Executa manualmente a conciliação exclusiva dos envios SMTP elegíveis — inclusive para mensagens SMTP anteriores mesmo quando o SendPulse estiver como provedor principal para novos disparos |

### Como o painel trata indisponibilidade, fila e consultas incompletas

- **Indisponibilidade:** caso o ambiente não disponha de permissão ou serviço de consulta local, o sistema registra o estado **Indisponível** de forma clara, sem interromper o envio de e-mails e sem sinalizar sucesso indevido.
- **Sincronização enfileirada:** quando o servidor web não pode executar a consulta diretamente, mas o processamento em segundo plano do agendador está ativo, a solicitação de teste ou sincronização é encaminhada para execução controlada pela fila interna. O painel informa que a ação foi **enfileirada** e só apresenta o resultado após a conclusão efetiva.
- **Sincronização incompleta:** em períodos de alto volume no servidor ou quando o limite de processamento do ciclo é atingido, o painel sinaliza explicitamente **consulta incompleta** em vez de marcá-la como concluída integralmente; os envios restantes seguem elegíveis para o próximo ciclo.

---

## 3. Acompanhamento Inteligente de Mensagens

O monitoramento de entrega do SMTP Padrão foi projetado para acompanhar somente as mensagens que realmente precisam de atualização, evitando consultas excessivas e registros redundantes:

- **Acompanhamento individual por tentativa:** cada mensagem enviada pelo SMTP Padrão (ou via SMTP Failover) com identificador válido do servidor possui seu próprio ciclo de acompanhamento, isolado de tentativas anteriores.
- **Foco exclusivo em pendências:** o sistema consulta somente mensagens que ainda aguardam confirmação de entrega ou que estão temporariamente adiadas.
- **Encerramento automático de estados definitivos:** assim que uma mensagem recebe **Entrega confirmada** ou **Falha na entrega** definitiva (ou ultrapassa o prazo de retenção do servidor), ela deixa de ser consultada nos ciclos seguintes.
- **Continuidade para entregas adiadas:** mensagens marcadas como **Entrega adiada** permanecem acompanhadas até que o servidor de destino confirme o recebimento ou registre falha definitiva.
- **Intervalos progressivos:** quando uma consulta não encontra resultado definitivo, o intervalo até a próxima verificação daquela mensagem aumenta gradualmente, evitando consultas repetidas desnecessárias.
- **Agrupamento de consultas e economia de chamadas:** quando há várias mensagens pendentes, o sistema agrupa a verificação em lote em vez de consultar uma por uma; quando não existe nenhuma pendência vencida, nenhuma consulta é realizada.
- **Independência do SendPulse e sem reenvio automático:** envios feitos pelo SendPulse mantêm seu próprio acompanhamento (webhook e API SendPulse) e nunca entram nas consultas do SMTP Padrão. Além disso, eventos de entrega ou falha registrados pelo monitoramento **nunca** disparam reenvio automático — qualquer nova tentativa exige decisão manual explícita do administrador.

---

## 4. Identidade Própria no Failover e Logotipo Embutido

- **Precedência de remetente em 3 níveis:** (1) campos cadastrados no próprio cartão **SMTP Padrão**; (2) identidade institucional padrão configurada em **Configurações → Gerais / E-mails**; (3) parâmetros padrão de infraestrutura ou o próprio usuário SMTP quando o remetente configurado ainda for genérico.
- **Uso da identidade própria no failover:** sempre que o SMTP Padrão assume a transmissão no lugar do SendPulse, a mensagem utiliza **a identidade do SMTP Padrão** (nunca a do SendPulse), evitando falhas de SPF/DKIM quando os domínios autorizados diferem entre os dois serviços.
- **Logotipo institucional embutido (CID):** quando há arquivo de logotipo local configurado em **Configurações → Gerais**, o transporte SMTP Padrão realiza o embed inline no layout HTML institucional.

---

## 5. Diferenças: SMTP Padrão × SendPulse SMTP Relay

| Critério | SMTP Padrão Institucional | SendPulse SMTP Relay (`driver = smtp`) |
|---|---|---|
| **Finalidade** | Provedor independente (principal alternativo ou contingência) | Transporte SMTP autenticado na conta SendPulse (`smtp-pulse.com`) |
| **Contagem nas cotas locais SendPulse** | **Não** — excluído do controle local de 60 min e dia UTC do SendPulse | **Sim** — contabilizado integralmente nas cotas horária/diária e Reserva Prioritária |
| **Sujeito ao Circuit Breaker do SendPulse** | **Não** *(bloqueios de IP no SendPulse não afetam o SMTP Padrão quando este é o principal)* | **Sim** |
| **Acompanhamento após o aceite** | **Monitoramento de entrega opcional** via consulta local ao servidor cPanel/Exim *(entrega, adiamento e falha; sem abertura nem cliques)* | Depende do webhook e/ou consulta à API REST configurados na conta SendPulse *(inclui abertura e cliques)* |
| **Limites de envio externos** | **Não é ilimitado:** respeita integralmente as cotas por hora/dia do servidor SMTP externo contratado | Respeita limites manuais/API e limites do plano SendPulse |

---

## 6. Limitações e Contingência

- **Restrição a envios identificados pelo servidor:** o monitoramento SMTP acompanha somente mensagens cujo servidor SMTP retornou identificador válido no aceite.
- **Registros históricos sem identificador:** mensagens antigas ou envios cujo servidor não informou identificador permanecem como **Não monitorado** e **nunca** recebem confirmação de entrega presumida.
- **Retenção de 10 dias:** os eventos do servidor de e-mail ficam disponíveis para conciliação dentro da janela atual de retenção de **10 dias**; após esse prazo, o acompanhamento é encerrado sem presumir entrega.
- **Consultas incompletas sob alto volume:** em períodos de tráfego intenso no servidor, uma consulta pode atingir o teto de registros ou de memória e ser marcada como incompleta, prosseguindo nos ciclos seguintes sem mascarar o resultado.
- **Sem rastreamento de abertura ou cliques:** o monitoramento SMTP acompanha exclusivamente eventos de transmissão do servidor (entrega, adiamento, processamento e falha definitiva); não registra abertura, leitura humana nem cliques em links.
- **Independência entre provedores:** a ativação, pausa ou indisponibilidade do monitoramento SMTP não afeta o SendPulse, o envio de e-mails nem as regras de contingência.
- **Homologação operacional em produção:** a funcionalidade está implementada e preparada para verificação em ambiente produtivo, com a homologação operacional final na infraestrutura ainda pendente.
- **Regras de failover (Secundário):** quando utilizado como **Secundário**, o SMTP Padrão assume automaticamente apenas nos cenários permitidos (esgotamento da capacidade geral do SendPulse, cota externa 429, falha transitória antes do aceite ou circuito aberto por conectividade) — **não** assume quando somente a capacidade comum terminou restando Reserva Prioritária, nem diante de `INCERTO`, erro permanente do destinatário ou bloqueio estrutural de IP no SendPulse.

Consulte todas as combinações de topologia e os 22 cenários detalhados em [Regras de E-mail, Fila e Contingência](regras-de-email.md).

---

## 7. Resumo Técnico Operacional (Referência Rápida)

Para equipes técnicas responsáveis pela operação e manutenção do ambiente:

- **Identificação por Exim Queue ID:** captura do identificador de fila do Exim diretamente na resposta de aceite SMTP, com comparação exata sensível a maiúsculas e minúsculas e distinção em relação ao cabeçalho `Message-ID`.
- **Seleção de pendências no MySQL:** filtragem indexada apenas de tentativas SMTP vigentes em aberto dentro da janela de 10 dias e com consulta vencida no ciclo automático, excluindo SendPulse e estados terminais.
- **Progressive Backoff persistente:** agendamento individual salvo em banco (sobrevive a limpezas de cache e reinícios), escalando progressivamente de 5 minutos iniciais até o teto de 60 minutos (com 30 minutos para adiamentos), sem avançar o intervalo quando ocorrer erro, timeout ou consulta incompleta.
- **Estratégia híbrida e limites adaptativos:** zero pendências vencidas resultam em zero consultas; uma única pendência utiliza consulta seletiva individual por filtro literal (com ampliação controlada no ciclo seguinte em caso de saturação); duas ou mais pendências utilizam uma única consulta geral em lote com teto adaptativo e detecção conservadora de truncamento silencioso.
- **Integridade, concorrência e fallback CLI:** encerramento automático de estados terminais, idempotência garantida por chave única de evento no banco, isolamento integral entre tentativas após retry manual, trava compartilhada entre execuções manuais e automáticas, reutilização do agendador único existente (sem workers persistentes) e fallback controlado pela fila CLI quando o interpretador web não pode consultar diretamente o servidor de e-mail.

---

## Veja também

- [E-mails e Campanhas — Fila, Histórico e Falhas](../portal-e-comunicacao/emails-e-campanhas.md)
- [Automações e Agendamentos](automacoes-e-agendamentos.md)
- [SendPulse — Conexão, Bloqueios e Circuit Breaker](provedores-de-email.md)
- [Regras de E-mail, Fila e Contingência](regras-de-email.md)
- [Aba 3 — Integrações](integracoes.md)
