# Procedimentos — Relatórios

## 1. Por que um relatório apresenta total diferente do Painel Geral ou de outro relatório?

Nem todos os relatórios utilizam a mesma regra de contagem. Antes de considerar um número "errado", confira as regras reais abaixo:

| Origem | Regra oficial de contagem |
|---|---|
| **Central de Relatórios → Inscrições e Candidatos** | `Inscritos Gerais` inclui rascunhos/não finalizados conforme filtro; `Homologados` conta somente `HOMOLOGADA`; `Pagantes` exclui `ISENTO`/`DISPENSADO`. |
| **Central de Relatórios → Financeiro e Isenções** | Garante relação **1:1 por inscrição (`inscricao_id`)** para não duplicar tentativas de pagamento e **exclui `ISENTO` e `ESTORNADO`** da arrecadação líquida. |
| **Central de Relatórios → Documentos** | Filtra automaticamente apenas **`versao_atual = 1`** (não soma arquivos antigos substituídos). |
| **Central de Relatórios → Resultados e Classificação (4 presets)** | Baseado apenas na **Prova Teórica** — não representa a classificação final ponderada (que fica em **Etapas de Seleção → Apuração de Resultados**). |
| **Inteligência Gerencial (10 abas)** | Opera sobre **snapshots analíticos em cache** atualizados automaticamente a cada **15 minutos** (com atualização manual sujeita a cooldown de 60 segundos). |

## 2. Problemas de exportação e visualização

- **PDF incompleto ou bloqueado acima de 500 linhas:** a exportação em **PDF** da Central de Relatórios possui limite de **500 linhas**. Para extrações maiores (até **15.000 linhas**), exporte em **XLSX** (multiabas até 60 abas) ou **CSV**.
- **CPF aparece mascarado no relatório:** comportamento padrão LGPD. A exibição do `cpf_completo` exige permissão sensível específica atribuída ao perfil em **Configurações → Usuários e Permissões**.
- **Aba Financeiro ou Eficiência Operacional oculta na Inteligência Gerencial:** o servidor omite métricas financeiras e de produtividade individual quando o usuário não possui `analytics.view_financial` ou `analytics.view_operational`.

### Demonstração interativa

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-central-relatorios.html" data-src="../../../../telas/administrador/admin-central-relatorios.html" title="Central de Relatórios" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>
