# SMTP Padrão Institucional

O **SMTP Padrão** permite conectar um servidor SMTP convencional próprio (como servidor cPanel, relay institucional ou conta externa dedicada) ao AREMAN. Ele funciona de maneira **totalmente independente** do SendPulse, podendo atuar como **provedor principal** ou como **provedor secundário (contingência / failover)**.

Para visualizar o cartão e o modal correspondentes na demonstração interativa, acesse [Aba 3 — Integrações](integracoes.md).

---

## 1. Campos e Controles de Configuração

No cartão **SMTP Padrão** (clique em **Configurar**), estão disponíveis os seguintes controles:

| Campo / Botão | Tipo / Padrão | Regras e Efeito no Sistema |
|---|---|---|
| **Habilitar SMTP Padrão** (`ativo`) | Alternador (`boolean`) | Ativa ou desativa este provedor na fila operacional |
| **Papel no Disparo** (`papel`) | Seleção (`secundario` / `principal`) | **Exclusividade mútua automática:** promover o SMTP Padrão para `Principal` rebaixa automaticamente o SendPulse para `Secundário`, e vice-versa |
| **Host SMTP** (`smtp_host`) | Texto | Endereço do servidor SMTP institucional (obrigatório quando ativo) |
| **Porta** (`smtp_port`) | Número (padrão `465`) | Porta de saída SMTP utilizada pelo servidor (`465`, `587`, etc.) |
| **Criptografia** (`smtp_encryption`) | Seleção (`ssl` / `tls` / `none`) | Padrão inicial `ssl` (combinado à porta `465`) ou `tls` (`587`) |
| **Usuário SMTP** (`smtp_user`) | Texto | Login de autenticação no servidor SMTP |
| **Senha SMTP** (`smtp_password`) | Senha criptografada | Criptografada no banco com segurança autenticada. **Deixar em branco preserva a senha atual**; para limpar, use **Remover senha** |
| **E-mail / Nome do Remetente e Reply-To** | E-mail / Texto | **Identidade própria deste provedor** (preenchimento opcional: campos vazios recorrem ao fallback institucional de [Configurações](configuracoes.md)) |
| **Testar Conexão** | Botão sob demanda | Executa handshake autenticado SMTP (`start()`) **sem enviar e-mail real** |
| **Enviar E-mail de Teste** | Submodal | Dispara mensagem de teste real para o endereço informado para validar entrega e cabeçalhos |

---

## 2. Identidade Própria no Failover e Logotipo Embutido

- **Precedência de remetente em 3 níveis:** (1) campos cadastrados no próprio cartão **SMTP Padrão**; (2) identidade institucional padrão configurada em **Configurações → Gerais / E-mails**; (3) parâmetros padrão de infraestrutura ou o próprio `smtp_user` quando o remetente configurado ainda for genérico.
- **Uso da identidade própria no failover:** sempre que o SMTP Padrão assume a transmissão no lugar do SendPulse, a mensagem utiliza **a identidade do SMTP Padrão** (nunca a do SendPulse), evitando falhas de SPF/DKIM quando os domínios autorizados diferem entre os dois serviços.
- **Logotipo institucional embutido (CID):** quando há arquivo de logotipo local configurado em **Configurações → Gerais**, o transporte SMTP Padrão realiza o embed inline no layout HTML institucional.

---

## 3. Diferenças: SMTP Padrão × SendPulse SMTP Relay

| Critério | SMTP Padrão Institucional | SendPulse SMTP Relay (`driver = smtp`) |
|---|---|---|
| **Finalidade** | Provedor independente (principal alternativo ou contingência) | Transporte SMTP autenticado na conta SendPulse (`smtp-pulse.com`) |
| **Contagem nas cotas locais SendPulse** | **Não** — excluído do controle local de 60 min e dia UTC do SendPulse | **Sim** — contabilizado integralmente nas cotas horária/diária e Reserva Prioritária |
| **Sujeito ao Circuit Breaker do SendPulse** | **Não** *(bloqueios de IP no SendPulse não afetam o SMTP Padrão quando este é o principal)* | **Sim** |
| **Webhook e consulta posterior pela API** | **Não possui** (o ciclo encerra em `ACEITO` ou `FALHA` imediata da sessão SMTP) | Depende do webhook configurado na conta SendPulse |
| **Limites de envio externos** | **Não é ilimitado:** respeita integralmente as cotas por hora/dia do servidor SMTP externo contratado | Respeita limites manuais/API e limites do plano SendPulse |

---

## 4. Limitações e Contingência

- O SMTP Padrão não atualiza eventos posteriores (`EMAIL_ENTREGUE`, `EMAIL_ABERTO`, bounces assíncronos), pois não possui endpoint de webhook nem API de consulta de status.
- Quando utilizado como **Secundário**, ele assume automaticamente apenas nos cenários permitidos (esgotamento da capacidade geral do SendPulse, cota externa 429, falha transitória antes do aceite ou circuito aberto por conectividade) — **não** assume quando somente a capacidade comum terminou restando Reserva Prioritária, nem diante de `INCERTO`, erro permanente do destinatário ou bloqueio estrutural de IP no SendPulse.

Consulte todas as combinações de topologia e os 22 cenários detalhados em [Regras de E-mail, Fila e Contingência](regras-de-email.md).

---

## Veja também

- [SendPulse — Conexão, Bloqueios e Circuit Breaker](provedores-de-email.md)
- [Regras de E-mail, Fila e Contingência](regras-de-email.md)
- [Aba 3 — Integrações](integracoes.md)
