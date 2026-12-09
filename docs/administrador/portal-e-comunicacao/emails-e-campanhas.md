# E-mails e Campanhas

## Visão geral

O módulo **E-mails e Campanhas** (`/admin/emails-campanhas`) concentra a comunicação por e-mail do AREMAN em três frentes integradas:

1. **Campanhas:** disparos segmentados para grupos de candidatos (informativos ou operacionais).
2. **Templates:** modelos reutilizáveis com variáveis autorizadas e histórico de versões (`v1..vN`).
3. **Fila de E-mails:** acompanhamento em tempo real de envios pendentes, histórico aceito pelo provedor e tratamento de falhas com failover automático entre provedor principal e secundário.

## Como acessar

No menu lateral esquerdo, expanda **Portal e Comunicação → E-mails e Campanhas**.

## Conhecendo a interface

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-emails.html" data-src="../../../telas/administrador/admin-emails.html" title="Módulo E-mails e Campanhas" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 1. Campanhas de E-mail

### Tipos de campanha e regra LGPD (opt-out)

| Tipo | Regra de destinatários | Quando usar |
|---|---|---|
| **`INFORMATIVA`** | **Respeita o opt-out** do candidato (exclui automaticamente quem desativou comunicações informativas). | Lembretes opcionais, divulgação de novos processos, comunicados institucionais gerais. |
| **`OPERACIONAL`** | **Ignora o opt-out** por necessidade estrita de execução do processo seletivo. | Convocações, avisos críticos de prazo, retificações urgentes, orientações obrigatórias de prova. |

### Controles de segurança e limites de disparo

- **Teto por campanha:** máximo de **5.000 destinatários** por campanha.
- **Proteção contra divergência de público (`audience_hash` + `lock_version`):** entre o cálculo da prévia e a confirmação do disparo, o sistema valida se a audiência e a campanha não foram alteradas concorrentemente.
- **E-mail de teste:** antes de disparar para os candidatos, envie uma prévia para o seu próprio e-mail administrativo e confira assunto, variáveis e links.
- **Status da campanha:** `RASCUNHO`, `AGENDADA`, `EM_ENVIO`, `CONCLUIDA`, `COM_ERROS`, `CANCELADA`.

## 2. Templates e Variáveis

- Cada template possui assunto, corpo HTML/texto e **lista fechada (whitelist) de variáveis** permitidas para aquele contexto (ex.: nome do candidato, protocolo, nome do processo seletivo, link de acesso).
- **Proteção LGPD de CPF:** a variável `{{cpf}}` (e seus aliases) é automaticamente mascarada no formato `***.XXX.***-XX` ao renderizar assuntos, corpos e prévias de e-mail, preservando o dado completo apenas no cadastro protegido.
- **Separação de permissões:** operadores com perfil somente de consulta podem visualizar e abrir prévias dos templates, enquanto a criação, edição, ativação e disparo exigem permissão de gerenciamento de comunicação (`ADMIN` ou perfil autorizado).
- Alterações em templates geram automaticamente uma entrada no **histórico de versões**, permitindo consultar versões anteriores.

## 3. Fila de E-mails, Prioridades e Failover

A aba de fila organiza os envios em **3 sub-abas**:

| Sub-aba | Status exibidos | Significado |
|---|---|---|
| **Fila** | `PENDENTE`, `ENVIANDO` | Mensagens aguardando processamento ou em transmissão no momento. |
| **Histórico** | `ACEITO`, `SIMULADO`, `CANCELADO` | Mensagens aceitas pelo provedor de envio, simuladas em ambiente de teste ou canceladas. |
| **Falhas** | `FALHA`, `INCERTO` | Mensagens que falharam na transmissão ou cujo retorno do provedor ficou indeterminado. |

### Prioridades e Reserva Prioritária

- A fila classifica mensagens em 4 níveis: **`CRITICA`**, **`ALTA`**, **`NORMAL`** e **`BAIXA`**.
- Mensagens de autenticação, código 2FA e recuperação de senha utilizam **Reserva Prioritária**, garantindo que campanhas grandes nunca atrasem o login ou a recuperação de acesso de candidatos e administradores.

### Provedor Principal e Secundário (Failover)

- O AREMAN opera com **provedor principal** (ex.: SendPulse) e **provedor secundário** (ex.: SMTP Padrão) configurados em [Configurações → Integrações](../administracao/configuracoes.md).
- Em caso de indisponibilidade do provedor principal, o sistema realiza **failover automático** para o secundário.

### Reprocessamento manual e segurança contra duplicidade

- **Processar Lote Manual:** processa até **15 itens** da fila sob demanda diretamente pelo painel.
- **Reenviar Falhas:** disponível **apenas para status `FALHA`**.
- **Regra do status `INCERTO`:** registros marcados como `INCERTO` (quando a conexão cai após o envio antes de receber a confirmação do provedor) **nunca são reenviados automaticamente** para evitar envio duplicado ao candidato; avalie o caso antes de qualquer nova ação.
- **Exportação:** é possível exportar a fila/histórico em **CSV**.

> **Interpretação técnica correta:**
> - Status **`ACEITO`** significa que o provedor de e-mail aceitou a mensagem para entrega — **não garante** que ela chegou à caixa de entrada (pode ser filtrada por spam ou bloqueada pelo servidor do destinatário).
> - Indicadores de **abertura** dependem do carregamento de imagens no cliente de e-mail e **não garantem leitura humana efetiva** (nem a ausência de abertura prova que o e-mail não foi lido).

## 4. Matriz de eventos de comunicação: o que gera e-mail automático × o que não gera

O sistema possui **26 eventos transacionais** mapeados no catálogo de templates (além dos fluxos dedicados de código 2FA administrativo e distribuição de carga para avaliadores). Modelos ainda sem gatilho automático implementado (como `PRAZO_ENCERRADO` e `RESULTADO_PUBLICADO`) são identificados na Central de E-mails e Notificações com o selo **Sem gatilho implementado**. A tabela abaixo mostra exatamente **o que gera disparo automático de e-mail** e quem o aciona:

| Evento / Fluxo | Gatilho no sistema | Prioridade | Quem dispara |
|---|---|---|---|
| **Código de verificação de e-mail (6 dígitos)** | Cadastro inicial de candidato (quando ativo em Segurança) | `CRITICA` (Reserva Prioritária) | Automático |
| **Código 2FA administrativo** | Login de administrador/avaliador com 2FA ativo | `CRITICA` (Reserva Prioritária) | Automático |
| **Link de recuperação de senha** | Solicitação do usuário ou botão **Recuperar Senha** na ficha do candidato | `CRITICA` (Reserva Prioritária) | Automático / Admin |
| **Confirmação de inscrição (`INSCRICAO_INICIADA` / `FINALIZADA`)** | Abertura ou finalização da inscrição pelo candidato | `ALTA` | Automático |
| **`PAGAMENTO_CONFIRMADO`** | Liquidação da cobrança para `PAGO` (webhook ou conciliação) | `ALTA` | Automático |
| **Pendência documental / Reenvio solicitado (`DOCUMENTO_PENDENTE` / `REENVIO_SOLICITADO`)** | Solicitação de reenvio de documento pelo admin ou isenção administrativa com solicitação documental | `ALTA` | Admin |
| **Bonificação (`BONIFICACAO_CONCEDIDA_ADMIN` / `DEFERIDA` / `INDEFERIDA` / `REENVIO_SOLICITADO`)** | Atribuição administrativa (quando marcada opção de envio) ou análise da solicitação de bonificação | `ALTA` | Admin |
| **Retirada de oferta / Reescolha de vaga (`REESCOLHA_LIBERADA` / `REESCOLHA_CONFIRMADA`)** | Liberação individual/lote de alteração de escolhas e confirmação da nova escolha pelo candidato (quando ativados na central) | `ALTA` | Admin / Automático |
| **Solicitação de comprovação curricular** | Solicitação documental na Avaliação Curricular (`AVALIACAO_CURRICULAR_COMPROVACAO_SOLICITADA`) | `ALTA` | Admin / Banca |
| **Carga atribuída ao avaliador (`AvaliadorCargaDistribuidaMail`)** | Execução do Motor de Distribuição na Avaliação Curricular | `NORMAL` | Admin |
| **Protocolo, decisão publicada e convocação de recurso (`RECURSO_*`)** | Envio pelo candidato, publicação individual/lote de decisão ou convocação | `NORMAL` / `ALTA` | Automático / Admin |
| **`SUPORTE_RESPONDIDO`** | Resposta pública enviada ao candidato em um chamado | `ALTA` | Admin |
| **Campanhas `OPERACIONAL` / `INFORMATIVA`** | Disparo programado ou manual em E-mails e Campanhas | `NORMAL` / `BAIXA` | Admin |

### Operações administrativas que NÃO geram e-mail automático hoje

Para evitar expectativas incorretas no atendimento, **estas operações atualizam apenas o Painel / Área do Candidato / Portal Público e NÃO disparam e-mail automático** na versão atual do sistema:

- **Homologação, Indeferimento, Pendência de homologação ou Reavaliação de inscrição** (`Homologar`, `Indeferir`, `Registrar Pendência` e `Reavaliar` na Aba 5 de Inscrições).
- **Decisão de solicitação de isenção pelo candidato** (`Deferir Isenção` / `Indeferir Isenção`) e **Isenção administrativa sem solicitação de comprovantes** (`Isentar Inscrição` quando nenhum documento é solicitado).
- **Aprovação simples de documento** (`APROVADO`) e **Recusa definitiva sem pedido de reenvio** (`RECUSADO`).
- **Importação ou publicação de notas/cartões da Prova Teórica**, **Fechamento da Apuração de Resultados** e **Publicação de atos em Publicações Oficiais**.
- **Alteração de status da conta** (`Bloquear` / `Inativar` / `Reativar` na ficha do candidato).

Quando a coordenação desejar avisar os candidatos sobre qualquer um desses marcos (como abertura de resultados ou prazo de homologação), utilize uma **Campanha (`OPERACIONAL` ou `INFORMATIVA`)** neste módulo ou publique aviso em [Gestão do Portal](gestao-do-portal.md).

## Veja também

- [Configurações (Integrações e E-mails e Notificações)](../administracao/configuracoes.md)
- [Suporte (Chamados)](suporte-chamados.md)
- [Solução de problemas — Comunicação, Relatórios e Portal](../solucao-de-problemas/comunicacao-relatorios-e-portal.md)
