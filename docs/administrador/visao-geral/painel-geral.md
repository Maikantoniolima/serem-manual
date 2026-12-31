# Painel Geral

## Visão geral

O **Painel Geral** (`/admin`) é a tela inicial do Painel Administrativo. Ele consolida em uma única visão os principais indicadores de candidatos, inscrições, arrecadação confirmada, processos ativos, filas operacionais pendentes, catálogo acadêmico, alertas prioritários e histórico recente de atividades.

## Como acessar

No menu lateral esquerdo, clique em **Visão Geral → Painel Geral** (tela carregada automaticamente após o login administrativo).

## Conhecendo a interface

<div class="areman-tela" data-guia="admin-painel-geral" data-guia-titulo="Navegação e Filtros do Painel Geral">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-painel.html" data-src="../../../telas/administrador/admin-painel.html" title="Painel Geral Administrativo" style="height: 920px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Atalhos do cabeçalho e filtros

- **Botões do cabeçalho:** **Publicar** (abre [Gestão do Portal](../portal-e-comunicacao/gestao-do-portal.md), condicional à permissão) e **Ver Inscrições** (abre [Inscrições](../processos-seletivos/inscricoes.md)).
- **Filtros primários:** **Processo seletivo** (multisseleção) e **Período** (`Ciclo Completo`, `Últimos 30 dias`, `Últimos 7 dias` ou `Hoje`).
- **Mais Filtros:** **Edital** (multisseleção) e **Programa / Especialidade** (multisseleção).

## Indicadores e como interpretá-los

### Linha 1 — Indicadores principais (4 cartões)

| Indicador | O que representa | Detalhe complementar | Módulo de detalhe |
|---|---|---|---|
| **Total de Candidatos** | Total de candidatos no escopo filtrado | Quantidade com perfil completo e novos cadastros nos últimos 7 dias | [Candidatos](../gestao-de-candidatos/candidatos.md) |
| **Inscrições Finalizadas** | Inscrições concluídas (fora de rascunho) | Taxa de conclusão (%) sobre o total de inscrições iniciadas com barra de progresso | [Inscrições](../processos-seletivos/inscricoes.md) |
| **Pagamentos Confirmados** | Valor total arrecadado (R$) de pagamentos liquidados | Quantidade de pagamentos liquidados e percentual de compensação | [Pagamentos](../gestao-financeira/pagamentos.md) |
| **Processos Ativos** | Quantidade de processos em andamento | Quantidade de processos em rascunho e homologados | [Gestão de Processos](../processos-seletivos/gestao-de-processos.md) |

### Linha 2 — Filas operacionais (5 cartões)

1. **Rascunhos:** inscrições ainda em preenchimento pelos candidatos.
2. **Docs Pendentes:** documentos enviados aguardando conferência da comissão.
3. **Avaliações Curriculares:** fichas em fila de análise curricular.
4. **Recursos em Análise:** protocolos de recursos administrativos em tramitação.
5. **Chamados Suporte:** atendimentos em aberto na Central de Suporte.

### Linha 2B — Resumo do catálogo acadêmico (5 cartões)

Exibe os totais de **Editais Publicados**, **Programas**, **Instituições**, **Vagas Disponíveis** (ofertas distribuídas) e **Publicações Oficiais** registradas no escopo.

## Alertas operacionais prioritários

O painel destaca automaticamente alertas acionáveis quando há pendências críticas:

- **Urgente — Fila de Validação Documental:** exibido quando há documentos pendentes; atalho **Revisar Documentos**.
- **Atenção — Recursos Administrativos em Aberto:** exibido quando há recursos em análise; atalho **Ver Recursos**.
- **Cronograma:** destaca processos ativos com encerramento previsto nos próximos 7 dias; atalho **Ver Processo**.
- **Suporte — Atendimento ao Candidato:** exibido quando há chamados abertos; atalho **Abrir Fila de Suporte**.
- **Configuração — Processos Seletivos em Preparação:** exibido quando há processos em rascunho e menos de 3 alertas prioritários ativos; atalho **Gerenciar Processos**.

## Gráficos, tabela de processos e atividades recentes

- **Tendência de Inscrições:** gráfico de linha/área dos últimos 7 dias com total diário, dia de pico e média diária.
- **Distribuição por Especialidade:** top 5 programas por inscritos/vagas com barras horizontais proporcionais.
- **Processos Seletivos em Andamento:** lista até 10 processos ativos (incluindo certames publicados cujo período de inscrições já encerrou mas que seguem em andamento), exibindo na primeira coluna o **nome completo**, o **código** do processo e, quando houver descrição cadastrada, um ícone de informação (`info`) que abre a descrição completa em balão (mouse, clique ou teclado) sem expandir a altura da linha. Mostra ainda a **situação operacional resolvida em tempo real** (`Em breve`, `Inscrições abertas`, `Em andamento`, `Cronograma concluído`), a **fase vigente** (ou a **próxima etapa cronológica** com data/horário em `America/Manaus`) e ações rápidas (**Ver Detalhes**, **Configurar Processo**, **Filtrar Métricas deste Processo** e atalho para **Inteligência Gerencial**), além dos links **Todos os Processos**, **Análise Gerencial** e **Relatórios**.
- **Mudanças de Status Recentes:** feed com até 5 eventos recentes de inscrições e auditoria, com atalho **Ver histórico completo** para [Auditoria](../administracao/auditoria.md).

## Atualização e cache dos dados

- Os cálculos do Painel Geral utilizam **cache de 90 segundos** por usuário/escopo e combinação de filtros para preservar o desempenho do banco de dados. A situação operacional, a fase vigente e a próxima etapa de cada processo são **recalculadas em tempo real após a leitura do cache** (no fuso `America/Manaus`), garantindo atualização imediata quando uma janela de inscrição ou etapa abre ou encerra.
- Ao solicitar atualização manual (`?refresh=1`), o sistema aplica um **intervalo mínimo de 5 segundos** por usuário para evitar recargas repetitivas simultâneas.
- Usuários com permissão restrita ao próprio processo (`processos.own_only`) visualizam apenas os dados dos processos criados por sua conta.

## Veja também

- [Inteligência Gerencial (BI)](../relatorios/inteligencia-gerencial.md)
- [Gestão de Processos](../processos-seletivos/gestao-de-processos.md)
- [Inscrições](../processos-seletivos/inscricoes.md)
