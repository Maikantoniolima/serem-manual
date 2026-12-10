# Minhas Avaliações (Fila Completa)

No menu **Banca Examinadora → Minhas Avaliações** (`/avaliador/avaliacoes`), você consulta todas as inscrições ativamente atribuídas à sua conta, aplica filtros de busca e acompanha em tempo real quais fichas estão livres ou em edição exclusiva por outro usuário.

## 1. Como funciona a atribuição de candidatos

Você **não escolhe** processos ou candidatos livremente. A coordenação do certame atribui fichas à sua conta de duas formas:

- **Atribuição manual:** a administração vincula individualmente uma inscrição aprovada na Prova Teórica à sua conta.
- **Motor de Distribuição Curricular:** a administração distribui fichas em lote (inicial, complementar ou redistribuição) e o sistema envia um e-mail automático de resumo de carga para sua conta.

Caso a coordenação **revogue ou redistribua** uma ficha que ainda não foi iniciada, ela deixa de aparecer imediatamente em **Minhas Avaliações**.

## 2. Filtros, busca e paginação

Na barra superior de filtros você dispõe de:

- **Protocolo ou Termo:** pesquise pelo número de protocolo da inscrição (ex.: `INS-2026-DEMO01`). *Observação: a busca filtra exclusivamente pelo protocolo da inscrição, não pelo nome do candidato.*
- **Situação:** selecione uma ou mais situações simultaneamente (`Pendente`, `Em Análise`, `Concluída`).
- **Filtrar** e ícone de **Limpar filtros** (redefine os critérios).
- **Busca rápida da barra superior (`Buscar no painel...`):** ao digitar um protocolo e pressionar `Enter`, redireciona para esta tela já filtrada.
- **Paginação:** exibe até **15 inscrições por página**.

<div class="areman-tela" data-guia="aval-banca-avaliacoes" data-guia-titulo="Localização de Ficha Curricular em Minhas Avaliações">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/avaliador/banca-avaliacoes.html" data-src="../../../telas/avaliador/banca-avaliacoes.html" title="Tela Minhas Avaliações do Avaliador de Banca" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios exibindo ficha Em Análise, ficha reservada por outro usuário e ficha Concluída.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 3. Colunas da tabela e coluna "Situação / Reserva"

| Coluna | O que exibe |
|---|---|
| **Protocolo / Candidato** | Protocolo da inscrição (ex.: `INS-2026-DEMO01`) e o **nome completo do candidato** logo abaixo |
| **Processo / Programa** | Nome do programa/especialidade e nome do processo seletivo |
| **Cota** | Sigla da modalidade de concorrência (`AC` para Ampla Concorrência ou código da cota) |
| **Modalidade** | Tipo da avaliação atribuída (ex.: `CURRICULAR`) |
| **Nota / Parecer** | Nota atual lançada (formato `0,00`) e situação do parecer, ou *Não lançado* |
| **Situação / Reserva** | Badge da situação da atribuição (`PENDENTE`, `EM_ANALISE` ou `CONCLUIDA`) e, logo abaixo, o indicador de **Reserva Exclusiva**: `Disponível` (cinza) ou selo âmbar com cadeado e o **nome do usuário que está editando a ficha no momento** |
| **Ações** | Botão **Abrir →** para acessar a ficha da inscrição |

## 4. Iniciar, retomar ou abrir ficha reservada

- **Iniciar avaliação (`PENDENTE`):** clique em **Abrir →**. O sistema abre a ficha curricular e cria automaticamente sua reserva exclusiva por **15 minutos**.
- **Retomar avaliação (`EM_ANALISE`):** todas as notas de critérios já gravadas e a observação de rascunho ficam preservadas; clique em **Abrir →** para continuar de onde parou.
- **Ficha com cadeado (reservada por outro usuário):** você ainda pode clicar em **Abrir →**, porém a ficha abrirá em **Modo Somente Consulta** até que o outro usuário libere a reserva ou o tempo limite de 15 minutos expire.
- **Ficha concluída (`CONCLUIDA`):** clique em **Abrir →** para consultar os critérios avaliados, a pontuação consolidada e o **Histórico Imutável da Ficha**.

## Veja também

- [Avaliação Curricular (ficha completa)](avaliacao-curricular.md)
- [Notas e Pareceres](notas-e-pareceres.md)
- [Solução de problemas: Banca e avaliação curricular](../solucao-de-problemas/banca-e-avaliacao-curricular.md)
