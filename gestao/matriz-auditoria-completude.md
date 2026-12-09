# Matriz Consolidada de Auditoria de Completude Operacional — Manual AREMAN

Documento interno de controle (mantido fora de `docs/`, sem dados sensíveis). Avalia a completude operacional real por área e módulo utilizando **denominadores explícitos** (sem percentuais estimados).

## Legenda de Situação
`Concluído` · `Interatividade validada` · `Fidelidade visual validada` · `Documentado integralmente` · `Documentado parcialmente` · `Restrito`

## Resumo Consolidado por Área

| Área | Menus reais | Telas reais capturadas | Telas com lista vazia detectada | Cobertura Textual | Cobertura Visual (HTML Real) | Cobertura Interativa | Situação |
|---|---|---|---|---|---|---|---|
| **Candidato** | 100% (7 grupos) | 46 / 46 | 0 | 46/46 (100%) | 46/46 (100%) | 46/46 (100%) | **Concluído** |
| **Avaliador (Banca e Recursos)** | 100% (2 perfis) | 16 / 16 | 0 | 16/16 (100%) | 16/16 (100%) | 16/16 (100%) | **Concluído** |
| **Administrador — Apuração de Resultados** | 1 / 1 (4 abas + wizard 4 etapas) | 5 / 5 (preenchidas) | 0 | 100% (3 parâmetros decimais, travas bônus, 7 grupos diagnóstico, SHA-256 6 frentes, 29/27 colunas, limitações reais de desempate e fila) | 5/5 (100%) | 5/5 (Simulador BCMath + Diagnóstico 7 grupos + Memória de Cálculo locais) | **Concluído** |
| **Administrador — Demais 26 itens de menu** | 26 / 26 (31 links totais) | 32 / 32 | 0 | 26/26 (100% + 14 Procedimentos Administrativos revisados) | 32/32 preenchidas (100%) | Local sem rede (`adaptador-tela.js` + `admin-configuracoes-state.js` + `admin-publicacoes.html` + `admin-resultados-item.html`) | **Concluído / Homologado em navegador** |
| **Portal Público** | 6 / 6 + Rodapé + Serviços | 10 / 10 (+ `autenticidade.html`) | 0 | 10/10 (100% + 3 PDFs demo) | 10/10 preenchidas (100%) | Local sem rede (`portal-ajuda.html` com 8 FAQs e filtro interativo) | **Concluído / Homologado em navegador** |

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

## Pendências e limitações registradas com transparência
1. **Zero listagens vazias restantes:** as três telas anteriormente vazias (`admin-publicacoes.html`, `admin-resultados-item.html` e `portal-ajuda.html`) foram populadas com dados fictícios coerentes e homologadas em Google Chrome Headless (`scripts/testar_navegador.mjs`, 10/10 cenários aprovados, `externalRequests=0`, `pageExceptions=0`, `consoleErrors=0`).
2. Configurações internas sensíveis (credenciais, endpoints privados, comandos cron literais, rotina privada de backup MySQL durante deploy, `pagamentos.debug`) permanecem classificadas como **Restrito** por política de segurança do repositório público.
3. Funcionalidades documentadas exatamente conforme implementação vigente do sistema (sujeitas a eventual evolução futura de produto): dois contextos independentes do Modo Assistência (`admin_assistencia_candidato` na ficha vs `suporte_assistencia` no chamado), critérios de desempate sem resolução automática (`MAIOR_NOTA_AREA_CONHECIMENTO` e `SORTEIO_PUBLICO`) e ações sem e-mail automático (homologação/indeferimento/decidir isenção/aprovar documento/fechamento de apuração).
4. A matriz detalhada operação por operação está mantida em `gestao/matriz-homologacao-operacoes.md`.
