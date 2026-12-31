# Automações e Agendamentos

A **Aba 7 — Automações e Agendamentos** de **Administração → Configurações** oferece uma visão operacional consolidada das rotinas periódicas em segundo plano responsáveis por manter pagamentos, comunicações, indicadores e limpeza de arquivos em dia.

## Como acessar

No menu lateral esquerdo, expanda **Administração → Configurações → Aba 7 — Automações e Agendamentos**. *(A reprodução estática `admin-configuracoes.html` concentra-se atualmente nas abas Gerais, Integrações, E-mails e Segurança; as informações abaixo refletem integralmente a interface real desta aba sem expor comandos internos de infraestrutura).*

---

## 1. Rotinas Periódicas Monitoradas

Nesta aba o administrador acompanha o estado, a última execução registrada e a regularidade das tarefas recorrentes do AREMAN, entre elas:

- **Conciliação financeira automática:** atualização e conferência periódica de cobranças pendentes junto ao gateway configurado.
- **Processamento da fila de e-mails:** consumo contínuo dos registros `PENDENTE` na fila operacional respeitando prioridades, janela móvel de 60 minutos, cota diária UTC, Reserva Prioritária e contingência ([Regras de E-mail](regras-de-email.md)).
- **Sincronização automática do monitoramento de entrega SMTP Padrão *(opcional — desativada por padrão)*:** reutiliza o agendador único existente nos intervalos configuráveis de **5, 10, 15 ou 30 minutos** ([SMTP Padrão](smtp-padrao.md#2-monitoramento-de-entrega-opcional)). Seleciona apenas pendências SMTP vencidas no banco de dados (com intervalos progressivos persistentes, estratégia híbrida de consulta e limites adaptativos), encerra automaticamente tentativas com desfecho definitivo ou retenção expirada e recorre à fila interna de processamento em segundo plano quando o servidor web não pode consultar diretamente. Não consulta quando não há pendências vencidas e não provoca reenvios automáticos.
- **Atualização de snapshots analíticos:** consolidação periódica dos indicadores de desempenho e relatórios gerenciais.
- **Limpeza de arquivos temporários:** remoção controlada de artefatos transitórios expirados.
- **Invalidação de cache na Cloudflare CDN:** processamento em segundo plano das purgas automáticas e manuais enfileiradas após confirmação no banco de dados, com retentativas automáticas em falhas transitórias e respeito aos limites do plano configurado ([Cloudflare CDN / Cache](cloudflare-cdn.md)).
- **Envio de backups externos:** sincronização programada de documentos conforme a política configurada em [Aba 8 — Armazenamento e Arquivos](armazenamento-e-arquivos.md).

---

## 2. Como Interpretar e Agir Diante de Atrasos

1. Verifique a indicação de horário da última execução de cada rotina monitorada.
2. Caso a fila de e-mails ou a conciliação financeira apresente atraso contínuo em comparação com o relógio oficial do servidor, consulte também a [Aba 9 — Saúde do Sistema](saude-do-sistema.md).
3. Se alguma rotina aparecer sem execução recente por período prolongado, **acione a equipe de infraestrutura** responsável pelo agendador de tarefas do servidor *(esta aba é de monitoramento operacional e não executa comandos de sistema operacional diretamente pelo navegador)*.

---

## Veja também

- [Configurações — Visão Geral](configuracoes.md)
- [Aba 4 — Regras de E-mail, Fila e Contingência](regras-de-email.md)
- [Aba 8 — Armazenamento e Arquivos](armazenamento-e-arquivos.md)
- [Aba 9 — Saúde do Sistema](saude-do-sistema.md)
