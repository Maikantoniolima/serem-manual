# Categorias de Relatórios (Catálogo Completo)

## Visão geral

Esta página documenta todas as **6 categorias operacionais** listadas diretamente no menu **Relatórios** do Painel Administrativo, detalhando cada um dos **33 relatórios pré-configurados (presets)** efetivamente implementados no sistema e suas regras de contagem e proteção de dados.

---

## 1. Inscrições e Candidatos

Menu: **Relatórios → Inscrições e Candidatos** (**8 presets**).

| Preset | Finalidade operacional |
|---|---|
| **Inscritos Gerais** (`inscritos-gerais`) | Relação completa de inscrições do recorte, com dados de identificação, programa, status e situação financeira. |
| **Homologados** (`homologados`) | Lista apenas as inscrições efetivamente homologadas no processo seletivo. |
| **Não Finalizados** (`nao-finalizados`) | Inscrições em rascunho ou iniciadas que não concluíram o envio, útil para ações de acompanhamento. |
| **Por Edital** (`por-edital`) | Consolidação e listagem agrupada por edital. |
| **Por Programa** (`por-programa`) | Distribuição de inscritos por programa/residência médica. |
| **Por Instituição** (`por-instituicao`) | Distribuição de inscritos por instituição participante. |
| **Por Cota** (`por-cota`) | Recorte de inscritos por modalidade de cota / reserva de vagas. |
| **Pagantes** (`pagantes`) | Inscritos sujeitos ao pagamento de taxa (excluindo isentos/dispensados). |

> **Privacidade (LGPD):** a coluna `cpf_completo` só fica disponível para perfis com permissão sensível de visualização de CPF completo; para os demais perfis, o CPF sai mascarado.

---

## 2. Financeiro e Isenções

Menu: **Relatórios → Financeiro e Isenções** (**7 presets**).

| Preset | Finalidade operacional |
|---|---|
| **Pagantes Confirmados** (`pagantes-confirmados`) | Inscrições com pagamento efetivamente liquidado (`PAGO`). |
| **Pagamentos Pendentes** (`pagamentos-pendentes`) | Cobranças aguardando compensação ou confirmação no gateway. |
| **Solicitações de Isenção** (`solicitacoes-isencao`) | Todas as inscrições que solicitaram isenção da taxa, independente do desfecho. |
| **Isenções Deferidas** (`isencoes-deferidas`) | Pedidos de isenção aprovados pela equipe administrativa. |
| **Isenções Indeferidas** (`isencoes-indeferidas`) | Pedidos de isenção negados (com respectivo motivo). |
| **Estornos** (`estornos`) | Transações estornadas ou em disputa/solicitação de estorno. |
| **Arrecadação por Processo** (`arrecadacao-processo`) | Consolidação financeira da arrecadação líquida por processo seletivo. |

> **Regra de contagem financeira:** os relatórios financeiros garantem relação **1:1 por inscrição (`inscricao_id`)** para evitar dupla contagem em casos de múltiplas tentativas de cobrança, e excluem automaticamente registros `ISENTO` e `ESTORNADO` do cálculo de arrecadação líquida.

---

## 3. Documentos

Menu: **Relatórios → Documentos** (**5 presets**).

| Preset | Finalidade operacional |
|---|---|
| **Pendentes de Análise** (`pendentes-analise`) | Documentos enviados pelos candidatos que aguardam conferência administrativa. |
| **Aprovados** (`aprovados`) | Documentos já validados e aprovados. |
| **Recusados** (`recusados`) | Documentos indeferidos na conferência. |
| **Reenvio Solicitado** (`reenvio-solicitado`) | Documentos com pendência aberta aguardando substituição pelo candidato. |
| **Por Cota** (`por-cota`) | Situação documental específica dos comprovantes vinculados às modalidades de cota. |

> **Versionamento:** todos os presets da categoria **Documentos** filtram automaticamente apenas a **versão atual** de cada documento (`versao_atual = 1`), evitando poluir o relatório com arquivos antigos já substituídos.

---

## 4. Avaliações e Notas

Menu: **Relatórios → Avaliações e Notas** (**5 presets**).

| Preset | Finalidade operacional |
|---|---|
| **Resultado da Prova Teórica** (`resultado-prova-teorica`) | Notas lançadas, situação (`APROVADO`, `REPROVADO`, `PENDENTE`) e existência de cartão-resposta. |
| **Avaliação Curricular** (`avaliacao-curricular`) | Pontuação curricular com **colunas dinâmicas por critério** do edital selecionado. |
| **Avaliações Pendentes** (`avaliacoes-pendentes`) | Fila de avaliações curriculares ainda não concluídas pelas bancas. |
| **Avaliações Concluídas** (`avaliacoes-concluidas`) | Avaliações curriculares finalizadas com nota total e data de conclusão. |
| **Produtividade dos Avaliadores** (`produtividade-avaliadores`) | Volume de avaliações atribuídas, em andamento e concluídas por avaliador. |

> **Limite de critérios curriculares dinâmicos:** na etapa curricular da categoria **Avaliações e Notas**, são exibidas até **15 colunas de critérios por edital** e até **45 colunas de critérios no total** quando múltiplos editais são selecionados simultaneamente, para preservar a legibilidade da tabela e o desempenho das exportações. Caso o recorte ultrapasse esse teto, o sistema exibe um **aviso explícito de truncamento** na tela, no PDF e na planilha Excel (`.xlsx`), além de sinalizá-lo no cabeçalho da exportação CSV. Para visualizar e exportar **100% dos critérios** sem recorte, filtre menos editais por vez ou utilize o módulo [Resultados e Classificação por Item](resultados-por-item.md).

---

## 5. Resultados e Classificação

Menu: **Relatórios → Resultados e Classificação** (**4 presets**).

| Preset | Finalidade operacional |
|---|---|
| **Aprovados na Teórica** (`aprovados-teorica`) | Candidatos classificados/aprovados na etapa de Prova Teórica. |
| **Reprovados na Teórica** (`reprovados-teorica`) | Candidatos não aprovados na Prova Teórica. |
| **Por Programa** (`por-programa`) | Listagem de resultados teóricos agrupados por programa/residência. |
| **Por Cota** (`por-cota`) | Listagem de resultados teóricos segmentados por modalidade de cota. |

> **Atenção — Diferença entre este menu e a Apuração Final:** os 4 presets desta categoria são baseados nos resultados da **Prova Teórica** (não representam a classificação final ponderada com curricular e bonificação). Para a classificação final oficial (Nota Final ponderada + desempates + listas oficiais), utilize o módulo [Apuração de Resultados](../etapas-de-selecao/apuracao-de-resultados.md). Para a matriz detalhada de pontos por critério curricular, utilize [Resultados e Classificação por Item](resultados-por-item.md).

---

## 6. Operacionais

Menu: **Relatórios → Operacionais** (**4 presets**).

| Preset | Finalidade operacional |
|---|---|
| **Chamados de Suporte** (`chamados-suporte`) | Histórico de protocolos, categorias, prioridades, status e tempos de atendimento do suporte. |
| **Recursos** (`recursos`) | Relação de recursos administrativos interpostos, categorias, situação de julgamento e publicação. |
| **Histórico de E-mails** (`historico-emails`) | Registro de envios transacionais e de campanhas com status de processamento na fila. |
| **Eventos de Auditoria** (`eventos-auditoria`) | Extração estruturada de registros de auditoria por módulo, ator, resultado e período. |

## Veja também

- [Central de Relatórios](central-de-relatorios.md)
- [Inteligência Gerencial](inteligencia-gerencial.md)
- [Resultados e Classificação por Item](resultados-por-item.md)
- [Apuração de Resultados](../etapas-de-selecao/apuracao-de-resultados.md)
