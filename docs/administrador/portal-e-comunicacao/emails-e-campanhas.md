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

## 4. Matriz de eventos de comunicação (Transacionais)

O sistema suporta **24 eventos transacionais** mapeados a templates. A tabela abaixo resume os principais eventos operacionais, seus gatilhos e prioridades na fila:

| Evento / Fluxo | Gatilho no sistema | Prioridade | Quem dispara |
|---|---|---|---|
| **Código de verificação de e-mail (6 dígitos)** | Cadastro inicial de candidato (quando ativo em Segurança) | `CRITICA` (Reserva Prioritária) | Automático |
| **Código 2FA administrativo** | Login de administrador com 2FA ativo | `CRITICA` (Reserva Prioritária) | Automático |
| **Link de recuperação de senha** | Solicitação do usuário ou botão na ficha do candidato | `CRITICA` (Reserva Prioritária) | Automático / Admin |
| **Confirmação de inscrição enviada** | Finalização da inscrição pelo candidato | `ALTA` | Automático |
| **`PAGAMENTO_CONFIRMADO`** | Liquidação da cobrança para `PAGO` (webhook ou conciliação) | `ALTA` | Automático |
| **Isenção deferida / indeferida** | Decisão administrativa na ficha da inscrição | `ALTA` | Admin |
| **Pendência documental / Reenvio solicitado** | Recusa ou solicitação de reenvio de documento pelo admin | `ALTA` | Admin |
| **Homologação / Indeferimento da inscrição** | Decisão de homologação na ficha da inscrição | `ALTA` | Admin |
| **Retirada de oferta / Reescolha de vaga** | Retirada segura de oferta ou liberação excepcional de reescolha | `ALTA` | Admin |
| **Solicitação de comprovação curricular** | Solicitação documental na Avaliação Curricular | `ALTA` | Admin / Banca |
| **Protocolo de recurso recebido** | Envio de recurso pelo candidato | `NORMAL` | Automático |
| **Resultado de recurso publicado** | Publicação individual ou em lote do julgamento de recurso | `ALTA` | Admin |
| **Convocação de heteroidentificação / banca** | Registro de convocação no módulo de Recursos | `ALTA` | Admin |
| **`SUPORTE_RESPONDIDO`** | Resposta pública enviada ao candidato em um chamado | `ALTA` | Admin |
| **Campanhas `OPERACIONAL` / `INFORMATIVA`** | Disparo programado ou manual em E-mails e Campanhas | `NORMAL` / `BAIXA` | Admin |

> **Módulos que NÃO disparam e-mail automático:** o lançamento de notas na [Prova Teórica](../etapas-de-selecao/prova-teorica.md) e o cálculo interno da [Apuração de Resultados](../etapas-de-selecao/apuracao-de-resultados.md) não enviam e-mails automáticos; quando desejar avisar os candidatos sobre uma publicação de resultado, utilize uma campanha `OPERACIONAL` ou `INFORMATIVA`.

## Veja também

- [Configurações (Integrações e E-mails e Notificações)](../administracao/configuracoes.md)
- [Suporte (Chamados)](suporte-chamados.md)
- [Solução de problemas — Comunicação, Relatórios e Portal](../solucao-de-problemas/comunicacao-relatorios-e-portal.md)
