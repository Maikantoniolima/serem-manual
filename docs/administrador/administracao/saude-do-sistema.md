# Saúde do Sistema

A **Aba 9 — Saúde do Sistema** de **Administração → Configurações** reúne indicadores de diagnóstico rápido do ambiente, monitoramento de conectividade com serviços externos, situação da fila de envios e ferramentas de gerenciamento do **Cache e Desempenho**.

## Como acessar

No menu lateral esquerdo, expanda **Administração → Configurações → Aba 9 — Saúde do Sistema**. *(A demonstração interativa `admin-configuracoes.html` contempla diretamente as abas Gerais, Integrações, E-mails e Segurança; esta página documenta os controles reais disponíveis nesta aba).*

---

## 1. Diagnóstico de Ambiente, Conectividade e Relógio Oficial

- **Plataforma e banco de dados:** exibe versões do runtime da aplicação, status de conectividade com o banco de dados, latência básica e situação resumida da fila de envios.
- **Relógio oficial do servidor:** apresenta a data e a hora correntes no fuso horário institucional oficial (**America/Manaus**), útil para conferir abertura/encerramento de prazos de inscrição e janela diária UTC de e-mails (`20h00` em Manaus = `00h00` UTC).
- **Testes de conectividade externa:** verifica sob demanda a disponibilidade de comunicação do servidor com integrações e APIs públicas essenciais — incluindo **SendPulse**, **PagBank / PagSeguro**, **Google reCAPTCHA v3**, **Cloudflare CDN** (último status consolidado salvo), **Cloudflare R2**, **Backblaze B2** e consulta pública de CEP (**ViaCEP**).

---

## 2. Monitor de Recursos e Controles de Cache e Desempenho

Para garantir estabilidade em períodos de grande volume de inscrições e publicações, a aba disponibiliza consultas ao **Monitor de Recursos** e o painel **Cache e Desempenho**, com controles de pré-cache interno e gerenciamento manual do cache externo da Cloudflare:

| Ação Disponível | Quando Utilizar |
|---|---|
| **Validar pré-cache de processo** | Conferir se o cache estrutural de um processo seletivo publicado está íntegro e atualizado. |
| **Aquecer processo** | Pré-carregar dados de um processo específico antes de picos previstos de acesso (ex.: abertura de inscrições ou divulgação de resultado). |
| **Reconstruir cache do processo** | Regenerar integralmente o cache de um certame após alterações relevantes de editais, ofertas ou regras. |
| **Atualizar cache de cronograma** | Recomendado imediatamente após alterar datas ou fases no cronograma de um certame publicado. |
| **Aquecer todos os processos publicados** | Atualiza em lote o pré-cache de todos os processos ativos. |
| **Limpar entradas expiradas** | Remove registros de cache vencidos para liberar memória/armazenamento. |
| **Alternar pré-cache automático** | Liga ou desliga a política de pré-carregamento automático nas operações suportadas. |

---

## 3. Aba 7 — Cache Cloudflare CDN (Limpeza Manual e Histórico)

Dentro do modal **Cache e Desempenho**, a **Aba 7 — Cache Cloudflare CDN** centraliza a operação manual e a rastreabilidade das invalidações enviadas à Cloudflare, complementando a configuração realizada em [Cloudflare CDN / Cache](cloudflare-cdn.md):

- **Indicadores operacionais (4 cartões):** *Status da Integração* (com hostname autorizado), *Purga Automática* (e data do último diagnóstico), *Operações (Pendentes / Processadas)* e *Operações com Falha* (com último erro sanitizado).
- **Limpar URL Específica ou Múltiplas URLs:** recebe uma URL pública por linha pertencente ao hostname autorizado e dispara purga seletiva.
- **Limpar por Prefixo:** invalida endereços sob um caminho público específico (ex.: `/publicacoes` ou `/processos`).
- **Sincronizar cache:** atualiza o conjunto principal de URLs públicas do Portal Público.
- **Limpar cache do AREMAN (por hostname):** limpa exclusivamente o cache do hostname autorizado do AREMAN mediante confirmação explícita, sem nunca executar `purge_everything` na zona inteira.
- **Histórico de Operações Cloudflare CDN:** apresenta data/hora (`America/Manaus`), tipo, origem, prioridade, entidade, responsável, tentativas, status e o botão **Reprocessar** para operações elegíveis com falha.

---

## Veja também

- [Configurações — Visão Geral](configuracoes.md)
- [Aba 3 — Visão Geral das Integrações](integracoes.md)
- [Cloudflare CDN / Cache](cloudflare-cdn.md)
- [Aba 7 — Automações e Agendamentos](automacoes-e-agendamentos.md)
- [Solução de problemas — Configurações, Backup e Permissões](../solucao-de-problemas/configuracoes-backup-e-permissoes.md)
