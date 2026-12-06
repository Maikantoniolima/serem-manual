# Notas e Pareceres (Histórico Emitido)

No menu **Banca Examinadora → Notas e Pareceres** (`/avaliador/notas-pareceres`), o **Avaliador de Banca** consulta o histórico das avaliações já registradas pela sua conta — tanto os rascunhos em andamento quanto os pareceres definitivamente submetidos.

## 1. O que é exibido na tela

A tela exibe o título **Notas e Pareceres**, o selo **Histórico Emitido** e a tabela paginada (**15 registros por página**, ordenados da atualização mais recente para a mais antiga):

- **Protocolo:** número da inscrição avaliada (ex.: `INS-2026-DEMO03`).
- **Processo / Programa:** certame e especialidade da inscrição.
- **Modalidade:** modalidade de avaliação (`CURRICULAR` ou modalidade atribuída).
- **Nota:** pontuação total registrada com **2 casas decimais** (ex.: `4,50`) ou `—` quando ainda não lançada.
- **Parecer:** classificação do parecer registrado (`CONCLUIDO`, `RASCUNHO`, `FAVORAVEL`, `PARCIALMENTE_FAVORAVEL` ou `DESFAVORAVEL`).
- **Situação:** etiqueta **SUBMETIDA** (verde, avaliação finalizada) ou **RASCUNHO** (âmbar, avaliação ainda em andamento).
- **Ação:** botão **Consultar** para abrir a ficha correspondente.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/avaliador/banca-notas-pareceres.html" data-src="../../../telas/avaliador/banca-notas-pareceres.html" title="Tela Notas e Pareceres (Histórico Emitido)" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios exibindo avaliações em Rascunho e Submetida.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 2. Histórico detalhado, revisões e correção após finalização

Ao clicar em **Consultar** em uma ficha concluída, você visualiza o **Histórico Imutável da Ficha** (últimos 40 eventos registrados), com data, hora, item, versão (`v1`, `v2`...), nota anterior, nota nova, justificativa e autor (`AVALIADOR` ou `ADMIN`).

### Preciso corrigir uma nota ou parecer depois de finalizar — existe reabertura?

**Não existe botão ou fluxo de reabertura** para o avaliador voltar a editar uma ficha já finalizada (`CONCLUIDA`):

1. Uma vez consolidada a avaliação, a atribuição fica encerrada para lançamentos do avaliador.
2. Caso identifique erro material de lançamento ou necessidade de ajuste após a conclusão, entre em contato com a **coordenação administrativa** informando o protocolo da inscrição, o código do critério e a justificativa técnica.
3. Somente um **administrador autorizado** pode registrar uma **Revisão Pós-Finalização** diretamente na ficha, preservando o histórico anterior e gerando uma nova versão (`v2`, `v3`...) com identificação do autor administrativo.

## 3. Limitações reais desta tela

- **Sem exportação ou comprovante de avaliação:** o portal do avaliador não possui botão para exportar esta tabela em PDF, CSV ou Excel, nem comprovante individual de avaliação para impressão.
- **Sem filtros na interface:** esta tela exibe diretamente seu histórico ordenado do mais recente para o mais antigo; para localizar uma inscrição por protocolo ou situação, utilize [Minhas Avaliações](minhas-avaliacoes.md).

## Veja também

- [Avaliação Curricular (ficha completa)](avaliacao-curricular.md)
- [Minhas Avaliações](minhas-avaliacoes.md)
- [Solução de problemas: Banca e avaliação curricular](../solucao-de-problemas/banca-e-avaliacao-curricular.md)
