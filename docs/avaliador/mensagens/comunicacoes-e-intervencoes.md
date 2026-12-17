# Comunicações, E-mails e Intervenções Administrativas

Esta página detalha exatamente quais avisos, notificações e e-mails o sistema AREMAN envia aos perfis **Avaliador de Banca** e **Avaliador de Recursos**, bem como o impacto de cada intervenção realizada pela coordenação administrativa sobre a sua fila de trabalho.

## 1. Canais de comunicação disponíveis

### Faixa superior de avisos (ambos os perfis)

Quando a administração publica avisos internos direcionados ao seu portal (`Avaliador` para Avaliador de Banca ou `Recursos` para Analista de Recursos), o sistema exibe uma **única faixa fixa no topo da tela, acima de todo o cabeçalho e do menu lateral**:

- Exibe sempre **1 aviso por vez** (nunca empilha duas faixas), com cor correspondente à prioridade: **Urgente** (vermelho), **Importante** (âmbar) ou **Normal** (verde).
- Quando existem dois ou mais avisos ativos para o seu portal, a faixa alterna automaticamente a cada **12 segundos** (pausando ao passar o mouse) e disponibiliza o botão **`1/N`** para alternar manualmente.
- O botão **`×`** fecha o aviso exibido na sessão atual — passando imediatamente para o próximo aviso ou recolhendo a faixa ao dispensar o último.

### Sino de notificações na barra superior

- **Avaliador de Banca:** agrega alertas dinâmicos em tempo real (atualizados em cache curto de 60 segundos):
  1. **Fichas pendentes na fila:** *"{N} candidato(s) aguardando sua avaliação curricular"*;
  2. **Prazo próximo (`<= 3 dias`) ou vencido:** *"Atenção ao prazo: Avaliação {protocolo}"* ou *"Prazo encerrado: Avaliação {protocolo}"*;
  3. **Comprovação complementar respondida pelo candidato:** *"Comprovação enviada pelo candidato ({protocolo})"*;
  4. Notificações registradas para a conta, como **atribuição curricular encerrada pela coordenação**, **fichas redistribuídas pelo Motor** (aviso único com a quantidade) e **reserva de edição encerrada pela coordenação** (desbloqueio administrativo de uma reserva ainda válida).
  *(Observação: o botão **Marcar todas lidas** marca notificações gravadas em banco, mas os alertas dinâmicos de prazo, fila pendente e comprovação respondida permanecem visíveis até que a respectiva ficha seja concluída ou analisada.)*
- **Avaliador de Recursos:** o sino exibe a notificação **"Recurso {protocolo} atribuído a você ({papel})"** quando a coordenação atribui um recurso a você (inclusive em substituição de relator) e **"Sua atribuição ao recurso {protocolo} foi encerrada pela coordenação"** quando a atribuição é encerrada ou substituída. O aviso de atribuição é marcado como lido quando você abre o recurso; o de encerramento, quando você clica nele. Ciência de convocação, publicação e efeitos continuam sem alerta no sino. Os botões *Marcar todas lidas* e *Ir para Central de Suporte* permanecem ocultos para este perfil.

## 2. Inventário completo: o que gera e o que NÃO gera comunicação

| Evento | Avaliador de Banca — E-mail | Avaliador de Banca — Sino / Faixa | Avaliador de Recursos — E-mail | Avaliador de Recursos — Sino / Faixa |
|---|---|---|---|---|
| **Criação, edição ou bloqueio de conta pela gestão** | Não | Não | Não | Não |
| **Redefinição de senha ou `/esqueci-senha`** | Não | Não | Não | Não |
| **Código de Verificação 2FA no login** *(quando ativo)* | Não se aplica | Não se aplica | **Sim (envio imediato)** | Não |
| **Distribuição em lote pelo Motor Curricular** | **Sim** *(para quem recebe fichas)* | **Sim** *(alerta dinâmico de pendentes)* | Não se aplica | Não se aplica |
| **Atribuição manual avulsa de ficha curricular** | **Opcional** *(somente se a coordenação ativar o gatilho; nasce desativado)* | **Sim** *(alerta dinâmico de pendentes/prazo)* | Não se aplica | Não se aplica |
| **Revogação / remoção de atribuição curricular** | Não | **Sim** *(notificação para quem perdeu a ficha; aponta para Minhas Avaliações)* | Não se aplica | Não se aplica |
| **Redistribuição pelo Motor (avaliador de origem)** | Não | **Sim** *(um único aviso com a quantidade de fichas transferidas)* | Não se aplica | Não se aplica |
| **Desbloqueio administrativo de reserva válida** | Não | **Sim** *(reserva de edição encerrada pela coordenação)* | Não se aplica | Não se aplica |
| **Expiração natural da reserva ou liberação pelo próprio avaliador** | Não | Não | Não se aplica | Não se aplica |
| **Revisão pós-finalização feita pela coordenação** | Não | Não *(registrada no Histórico Imutável da Ficha)* | Não se aplica | Não se aplica |
| **Prazo de avaliação curricular próximo (`<= 3d`) ou vencido** | Não | **Sim** *(alerta dinâmico no sino)* | Não se aplica | Não se aplica |
| **Candidato envia e confirma comprovação complementar** | Não | **Sim** *(alerta dinâmico no sino)* | Não se aplica | Não se aplica |
| **Atribuição como Relator (inclusive substituição)** | Não se aplica | Não se aplica | **Opcional** *(somente se a coordenação ativar o gatilho; nasce desativado)* | **Sim** |
| **Atribuição como Membro da banca** | Não se aplica | Não se aplica | Não | **Sim** |
| **Encerramento da sua atribuição ou substituição por outro relator** | Não se aplica | Não se aplica | Não | **Sim** *(sem o motivo; não significa julgamento)* |
| **Candidato confirma ciência em convocação de recurso** | Não se aplica | Não se aplica | Não | Não *(status muda para `Ciente` na ficha)* |
| **Publicação, retificação ou efeitos em Recurso** | Não se aplica | Não se aplica | Não | Não *(atualiza a ficha para consulta)* |
| **Aviso interno publicado para o portal** | Não | **Sim** *(Faixa superior `Avaliador`)* | Não | **Sim** *(Faixa superior `Recursos`)* |

!!! info "Não existe chat nem caixa de mensagens para avaliadores"
    Diferentemente da Área do Candidato, nenhum dos dois perfis de avaliador possui caixa de mensagens ou canal de resposta direta com candidatos. As únicas comunicações enviadas ao candidato a partir de ações do avaliador são a **solicitação de comprovação complementar** (Avaliador de Banca) e os avisos de **convocação / reagendamento / cancelamento presencial** (Avaliador de Recursos).

## 3. Exemplos sanitizados dos e-mails reais enviados aos avaliadores

### Novas Avaliações Curriculares Atribuídas (Avaliador de Banca — Motor de Distribuição)

<div class="doc-email-sample">
  <div class="doc-email-sample__head">
    <strong>Assunto:</strong> [AREMAM] Novas avaliações curriculares atribuídas a você
  </div>
  <div class="doc-email-sample__body">
    <p><strong>Novas Avaliações Curriculares Atribuídas</strong></p>
    <p>Olá, <strong>Dr. Carlos Eduardo Mendes</strong>,</p>
    <p>Informamos que <strong>3 nova(s) inscrição(ões)</strong> foram distribuídas para a sua responsabilidade de análise na etapa de <strong>Avaliação Curricular</strong>.</p>
    <p><strong>Resumo da Atribuição:</strong><br>
    Processo Seletivo: Processo Seletivo Unificado de Residência Médica 2026 (Exemplo)<br>
    Edital: Edital nº 01/2026 — Acesso Direto (Exemplo)<br>
    Novas Fichas: +3<br>
    Carga Total Pendente: 3 ficha(s)</p>
    <p>Por favor, acesse o painel do avaliador para analisar a documentação comprobatória, atribuir as pontuações e registrar seus pareceres dentro do cronograma do certame.</p>
    <p><em>[Botão: Acessar Painel do Avaliador]</em></p>
    <p>Mensagem gerada automaticamente pelo sistema do AREMAM. Não responda a este e-mail.</p>
  </div>
</div>

### Código de Liberação de Acesso Administrativo — 2FA (Avaliador de Recursos) <span class="doc-tag doc-tag--cond">Condicional</span>

<div class="doc-email-sample">
  <div class="doc-email-sample__head">
    <strong>Assunto:</strong> [AREMAM] Código de Liberação de Acesso Administrativo: 000000
  </div>
  <div class="doc-email-sample__body">
    <p>Olá, Dra. Patrícia Almeida Costa.</p>
    <p>Seu código de liberação de acesso administrativo (AREMAM) é:</p>
    <p class="doc-email-sample__code">000000</p>
    <p>Validade: 10 minutos.<br>
    IP de origem: 203.0.113.10</p>
    <p>Se você não solicitou este acesso, altere sua senha imediatamente.<br>
    Comissão Estadual de Residência Médica do Amazonas</p>
  </div>
</div>

## 4. Intervenções administrativas e seus efeitos no seu portal

| Ação realizada pela administração | O que muda para você | O que você deve fazer |
|---|---|---|
| **Nova atribuição ou redistribuição (Banca)** | As fichas passam a aparecer em **Painel Geral** e **Minhas Avaliações** (e geram e-mail quando enviadas pelo Motor). | Abrir as fichas em **Minhas Avaliações** e concluir antes do prazo limite. |
| **Revogação / remoção de atribuição (Banca)** | A ficha deixa de aparecer na sua lista (notas parciais anteriores ficam preservadas no histórico do sistema). | Nenhuma ação necessária; foque apenas nas fichas que permanecem ativas na sua fila. |
| **Forçar desbloqueio de reserva (Banca)** | Sua reserva exclusiva de 15 minutos é encerrada; se tentar gravar após o desbloqueio, o sistema exige nova reserva. | Recarregue a ficha para verificar se ela está livre ou em edição por outro usuário. |
| **Revisão pós-finalização de nota curricular (Banca)** | A pontuação consolidada é atualizada pela gestão com nova versão (`v2`, `v3`...) registrada no **Histórico Imutável da Ficha** com autor `ADMIN`. | Apenas consulta em **Notas e Pareceres → Consultar**. |
| **Alteração do prazo do Processo Curricular** | Não altera retroativamente prazos já gravados em atribuições existentes (novas atribuições usam `data_fim + 7 dias`). | Acompanhe o campo **Prazo Limite** exibido na sua tabela e eventuais avisos da faixa superior. |
| **Atribuição ou encerramento em Recurso (Recursos)** | O protocolo aparece ou some imediatamente da lista **Recursos Recebidos** (URL antiga passa a retornar acesso negado). | Acompanhe periodicamente a fila **Recursos Recebidos** *(a designação como Relator pode enviar e-mail se a coordenação ativar esse gatilho; já atribuições como membro de banca e encerramentos/substituições avisam apenas pelo Sino interno)*. |
| **Registro de impedimento em Heteroidentificação (Recursos)** | Impede nova atribuição e bloqueia o julgamento em recursos de Heteroidentificação daquele processo seletivo. | Caso já estivesse atribuído e o julgamento bloqueie, informe a gestão para recomposição da banca. |
| **Publicação, retificação ou efeitos em Recurso (Recursos)** | O protocolo muda para **Decisão publicada**, trava edições e exibe os cartões **Decisão Publicada** e **Efeitos da Decisão** em consulta. | Nenhuma ação adicional; a aplicação dos efeitos nos módulos de destino cabe à gestão. |
| **Inativação de conta ou revogação de sessões (Ambos)** | Todas as sessões ativas são encerradas imediatamente e novos logins são bloqueados. | Contatar a coordenação administrativa do certame. |

## Veja também

- [Painel do Avaliador de Banca](../banca/painel.md)
- [Painel e fila do Avaliador de Recursos](../recursos/painel-e-fila.md)
- [Suporte e canais de atendimento](../suporte/canais-de-atendimento.md)
