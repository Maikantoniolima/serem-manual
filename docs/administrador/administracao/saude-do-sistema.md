# Aba 9 — Saúde do Sistema

A **Aba 9 — Saúde do Sistema** de **Administração → Configurações** reúne indicadores de diagnóstico rápido do ambiente, monitoramento de conectividade com serviços externos, situação da fila de envios e ferramentas de gerenciamento do **Cache e Desempenho**.

## Como acessar

No menu lateral esquerdo, expanda **Administração → Configurações → Aba 9 — Saúde do Sistema**. *(A demonstração interativa `admin-configuracoes.html` contempla diretamente as abas Gerais, Integrações, E-mails e Segurança; esta página documenta os controles reais disponíveis nesta aba).*

---

## 1. Diagnóstico de Ambiente, Conectividade e Relógio Oficial

- **Plataforma e banco de dados:** exibe versões do runtime da aplicação, status de conectividade com o banco de dados, latência básica e situação resumida da fila de envios.
- **Relógio oficial do servidor:** apresenta a data e a hora correntes no fuso horário institucional oficial (**America/Manaus**), útil para conferir abertura/encerramento de prazos de inscrição e janela diária UTC de e-mails (`20h00` em Manaus = `00h00` UTC).
- **Testes de conectividade externa:** verifica sob demanda a disponibilidade de comunicação do servidor com integrações e APIs públicas essenciais — incluindo **SendPulse**, **PagBank / PagSeguro**, **Google reCAPTCHA v3**, **Cloudflare R2**, **Backblaze B2** e consulta pública de CEP (**ViaCEP**).

---

## 2. Monitor de Recursos e Controles de Cache e Desempenho

Para garantir estabilidade em períodos de grande volume de inscrições e publicações, a aba disponibiliza consultas ao **Monitor de Recursos** e ações controladas de pré-cache de processos seletivos:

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

## Veja também

- [Configurações — Visão Geral](configuracoes.md)
- [Aba 3 — Visão Geral das Integrações](integracoes.md)
- [Aba 7 — Automações e Agendamentos](automacoes-e-agendamentos.md)
- [Solução de problemas — Configurações, Backup e Permissões](../solucao-de-problemas/configuracoes-backup-e-permissoes.md)
