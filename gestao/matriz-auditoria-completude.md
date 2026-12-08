# Matriz Consolidada de Auditoria de Completude Operacional — Manual AREMAN

Documento interno de controle (mantido fora de `docs/`, sem dados sensíveis). Avalia a completude operacional real por área e módulo utilizando **denominadores explícitos** (sem percentuais estimados).

## Legenda de Situação
`Concluído` · `Interatividade validada` · `Fidelidade visual validada` · `Documentado integralmente` · `Documentado parcialmente` · `Restrito`

## Resumo Consolidado por Área

| Área | Menus reais | Telas reais capturadas | Telas com lista vazia detectada | Cobertura Textual | Cobertura Visual (HTML Real) | Cobertura Interativa | Situação |
|---|---|---|---|---|---|---|---|
| **Candidato** | 100% (7 grupos) | 46 / 46 | 0 | 46/46 (100%) | 46/46 (100%) | 46/46 (100%) | **Concluído** |
| **Avaliador (Banca e Recursos)** | 100% (2 perfis) | 16 / 16 | 0 | 16/16 (100%) | 16/16 (100%) | 16/16 (100%) | **Concluído** |
| **Administrador — Apuração de Resultados** | 1 / 1 (4 abas + wizard 4 etapas) | 5 / 5 (preenchidas) | 0 | 100% (fórmulas sem LaTeX, 6 exemplos, 4 abas, 4 etapas, 3 arquivos demo PDF/CSV/XLSX) | 5/5 (100%) | 5/5 (incluindo Memória de Cálculo local) | **Concluído** |
| **Administrador — Demais 26 itens de menu** | 26 / 26 | 32 / 32 | 2 (`admin-publicacoes.html`, `admin-resultados-item.html`) | 26/26 (100% + 14 Procedimentos Administrativos) | 30/32 preenchidas (93,8%) | Local sem rede (`adaptador-tela.js`) | **Fidelidade visual validada** *(2 listas vazias registradas)* |
| **Portal Público** | 6 / 6 + Rodapé + Serviços | 10 / 10 (+ `autenticidade.html`) | 1 (`portal-ajuda.html` sem FAQs visíveis no seed) | 10/10 (100% + 3 PDFs demo) | 9/10 preenchidas (90%) | Local sem rede | **Fidelidade visual validada** *(1 lista vazia registrada)* |

## Detalhamento de Apuração de Resultados (Fase 1 — Concluída)

| Componente / Operação | Estado na auditoria anterior | Estado após correção | Evidência |
|---|---|---|---|
| Tela principal + 4 KPIs (`Processos de Apuração`) | Listagem vazia | **Preenchida** (3 apurações: `Processada`, `Fechada (Preliminar)`, `Desatualizada`) | `admin-apuracoes.html` |
| Assistente de criação/edição (4 etapas) | Apenas Etapa 1 vazia | **4 etapas preenchidas** com processo, edital, regras, simulador e diagnóstico | `admin-apuracao-nova.html` |
| Aba `Notas Consolidadas` + `Memória de Cálculo` | Apenas descrição textual | **Preenchida** (3 inscrições consistentes) + manipulador local de Memória de Cálculo | `admin-apuracoes-notas.html` + `adaptador-tela.js` |
| Aba `Classificação` e Desempates | Apenas descrição textual | **Preenchida** por Edital × Programa + 6 critérios explicados | `admin-apuracoes-classificacao.html` |
| Aba `Histórico` (`v1`, `v2` Oficial, `v3` Trabalho) | Apenas descrição textual | **Preenchida** demonstrando Versão de Trabalho × Versão Oficial | `admin-apuracoes-historico.html` |
| Fórmulas e exemplos numéricos | LaTeX cru (`$...$`) + jargão interno | **Tabelas legíveis sem LaTeX** + rótulos reais da UI + **6 exemplos numéricos** conferidos | `apuracao-de-resultados.md` |
| Exportação (PDF, CSV, XLSX) e Publicação | Apenas texto | **3 arquivos demonstrativos funcionais** (PDF, CSV, XLSX) + fluxo em 11 passos | `docs/assets/documentos-demo/exportacao-apuracao-2026-demo.*` |

## Pendências registradas com transparência
1. `admin-publicacoes.html`, `admin-resultados-item.html` e `portal-ajuda.html` exibem estado vazio no seed atual e podem ser re-capturadas com registros preenchidos em rodada futura se desejado.
2. Configurações internas sensíveis (credenciais, endpoints privados, comandos cron literais, snapshots de banco) permanecem classificadas como **Restrito** por política de segurança do repositório público.
