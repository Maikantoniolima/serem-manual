# Inteligência Gerencial

## Visão geral

O módulo **Inteligência Gerencial** (`/admin/relatorios/inteligencia-gerencial`) é o painel analítico executivo do AREMAN. Ele consolida indicadores de demanda, conversão, arrecadação, cotas, desempenho acadêmico, produtividade operacional e comparativos entre processos seletivos em **10 abas temáticas**, com exportação em **PDF** (paisagem com gráficos vetoriais), **XLSX** e **CSV**.

## Como acessar

No menu lateral esquerdo, expanda **Relatórios → Inteligência Gerencial**.

### Controle granular de permissões

O acesso às abas e ações da Inteligência Gerencial é filtrado no servidor conforme as permissões do usuário:

| Permissão | O que libera |
|---|---|
| `analytics.view` | Acesso ao painel gerencial e indicadores gerais. |
| `analytics.view_financial` | Aba **Financeiro** e métricas de receita/arrecadação. |
| `analytics.view_candidates` | Aba **Perfil dos Candidatos** e recortes demográficos. |
| `analytics.view_academic` | Aba **Desempenho Acadêmico** (notas, médias e distribuição). |
| `analytics.view_operational` | Aba **Eficiência Operacional** (produtividade de análise, avaliadores e SLA). |
| `analytics.compare_processes` | Aba **Comparativo Histórico** entre múltiplos processos seletivos. |
| `analytics.export` | Exportação dos dados em PDF, XLSX e CSV. |
| `analytics.refresh` | Botão de atualização manual dos indicadores (sujeito a intervalo mínimo). |
| `analytics.configure` | Ajustes de parâmetros analíticos e metas de acompanhamento. |

> **Segurança na origem:** quando o perfil não possui `analytics.view_financial` ou `analytics.view_operational`, o servidor omite automaticamente valores de receita e métricas individuais de avaliadores da resposta — eles não ficam ocultos apenas visualmente.

## Conhecendo a interface

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-relatorios.html" data-src="../../../telas/administrador/admin-relatorios.html" title="Módulo de Relatórios e Inteligência Gerencial" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## As 10 abas analíticas

| # | Aba | Principais indicadores apresentados |
|---|---|---|
| 1 | **Visão Geral** | Resumo executivo de inscritos, homologados, taxa de conclusão, evolução temporal e alertas do certame. |
| 2 | **Programas e Demanda** | Concorrência candidato/vaga por programa/residência, distribuição de vagas e programas com maior procura. |
| 3 | **Instituições** | Volume de inscrições, vagas ofertadas e relação candidato/vaga por instituição participante. |
| 4 | **Financeiro** | Arrecadação confirmada, ticket médio, distribuição por método (PIX, Boleto, Cartão), pendentes e estornos *(requer `analytics.view_financial`)*. |
| 5 | **Cotas e Isenções** | Participação por modalidade de reserva de vagas, pedidos de isenção deferidos/indeferidos e impacto percentual. |
| 6 | **Perfil dos Candidatos** | Distribuição agregada (faixa etária, origem, formação e recorte demográfico sem exposição de dados individuais) *(requer `analytics.view_candidates`)*. |
| 7 | **Conversão** | Funil completo do certame: cadastro → inscrição iniciada → enviada → paga/isenta → homologada → avaliada. |
| 8 | **Desempenho Acadêmico** | Estatísticas de notas da Prova Teórica e da Avaliação Curricular, médias, medianas e distribuição por edital *(requer `analytics.view_academic`)*. |
| 9 | **Eficiência Operacional** | Tempo médio de análise documental, produtividade das bancas de avaliação curricular, volume de recursos e atendimento de suporte *(requer `analytics.view_operational`)*. |
| 10 | **Comparativo Histórico** | Comparação lado a lado entre processos seletivos de diferentes ciclos/anos *(requer `analytics.compare_processes`)*. |

## Atualização dos dados (Snapshots e Cooldown)

Para manter o painel rápido sem sobrecarregar o banco de dados operacional durante picos de inscrição:

- Os indicadores são consolidados em **snapshots analíticos** em cache.
- Uma rotina agendada atualiza os snapshots automaticamente a cada **15 minutos**.
- Usuários com permissão `analytics.refresh` podem acionar a atualização manual, sujeita a um **cooldown padrão de 60 segundos** entre atualizações consecutivas.

## Exportação de painéis

Com permissão `analytics.export`, você pode exportar o recorte atual em:

- **PDF:** gerado em orientação paisagem com tabelas consolidadas e gráficos vetoriais (SVG) prontos para prestação de contas e reuniões de diretoria.
- **XLSX:** planilha formatada para análise gerencial.
- **CSV:** dados tabulares padronizados em UTF-8.

## Veja também

- [Central de Relatórios](central-de-relatorios.md)
- [Categorias de Relatórios](categorias-de-relatorios.md)
- [Resultados e Classificação por Item](resultados-por-item.md)
