# Painel do Avaliador

O **Painel Geral** (`/avaliador`) é a tela inicial do **Avaliador de Banca**. Ele consolida sua carga de trabalho ativa, destaca fichas com prazo próximo e oferece acesso direto às avaliações prioritárias.

## 1. Estrutura do Painel com avaliações atribuídas

No topo da tela são exibidos o título **Painel do Avaliador**, o selo **Banca Examinadora** e o botão **Ver Minhas Avaliações** (que abre a fila completa). Quando a coordenação publica avisos internos para o portal **Avaliador**, uma única **faixa superior de avisos** aparece acima de todo o cabeçalho e do menu lateral.

<div class="areman-tela" data-guia="aval-banca-painel" data-guia-titulo="Painel do Avaliador de Banca Curricular">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/avaliador/banca-painel.html" data-src="../../../telas/avaliador/banca-painel.html" title="Painel do Avaliador com Atribuições e Faixa Superior de Avisos" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Clique no sino, no botão 1/2 ou no × da faixa superior para testar os controles reais.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 2. Os 4 indicadores (KPIs) do topo

Todos os contadores consideram **exclusivamente atribuições ativas** (não revogadas) vinculadas à sua conta:

| Cartão | O que contabiliza | Observação importante |
|---|---|---|
| **Fila de Atribuição** | Total de inscrições atribuídas a você (`Pendente`, `Em Análise` e `Concluída`) | Não inclui atribuições revogadas ou redistribuídas para outro avaliador |
| **Pendentes de Análise** | Fichas em situação `Pendente` ou `Em Análise` | Reduz imediatamente ao finalizar uma avaliação |
| **Prazo em Atenção (48h)** | Fichas `Pendente` ou `Em Análise` cujo prazo limite vence em até **48 horas** (inclui prazos já vencidos) | Destaca prioridade imediata de análise |
| **Pareceres Concluídos** | Total de atribuições finalizadas (`Concluída`) | Pode ser consultado em detalhe também em [Notas e Pareceres](notas-e-pareceres.md) |

## 3. Tabela "Avaliações Atribuídas à Sua Banca"

Abaixo dos cartões, o painel lista até **8 atribuições prioritárias**, ordenadas automaticamente colocando primeiro as fichas **pendentes ou em análise** e, em seguida, aquelas com **menor prazo limite**.

- **Colunas exibidas:** `Protocolo`, `Processo / Programa`, `Modalidade Banca`, `Prazo Limite` (exibe `dd/mm/aaaa hh:mm` ou `Sem limite fixo`), `Situação` (`Pendente`, `Em Análise` ou `Concluída`) e `Ação` (botão **Avaliar**).
- **Privacidade nesta tabela:** o nome completo do candidato não aparece na tabela resumida do painel — ele é exibido na lista completa [Minhas Avaliações](minhas-avaliacoes.md) e no cabeçalho da ficha.
- **Ver fila completa:** utilize o link **Ver fila completa** no canto direito do card para acessar todas as suas fichas com filtros e paginação.

## 4. Estados do Painel

### Sem atribuições na fila

Quando a sua conta ainda não recebeu fichas da coordenação (ou todas as atribuições anteriores foram revogadas), os quatro cartões ficam zerados e a tabela exibe *"Nenhuma avaliação pendente na sua fila"*. Veja a reprodução desse estado em [Primeiro acesso e alertas](../primeiros-passos/primeiro-acesso-e-alertas.md).

### Com avaliações pendentes, em atenção e concluídas

As fichas pendentes aparecem no topo da lista com o botão **Avaliar**. Ao clicar em **Avaliar**, o sistema abre a ficha correspondente e solicita automaticamente sua reserva exclusiva de edição.

## 5. Pesquisa Global Contextual da Banca (`Ctrl + K`)

A barra superior da Área do Avaliador disponibiliza o campo **Buscar avaliações ou funções...** (`Ctrl + K` ou `⌘K` no macOS) para acesso rápido à sua rotina da banca examinadora:

- **Funcionalidades locais:** ao abrir ou digitar, localiza imediatamente *Painel do Avaliador*, *Minhas Avaliações* (incluindo atalhos diretos para *Pendentes*, *Em Andamento* e *Concluídas*), *Notas e Pareceres*, *Meu Perfil*, *Segurança* e *Manual do Avaliador*.
- **Registros pesquisáveis (`Minhas Atribuições`):** permite localizar fichas **atualmente atribuídas a você** pelo protocolo da inscrição (ex.: `INS-2026-DEMO01`), nome do processo ou programa.
- **Limitações de segurança e privacidade:** atribuições revogadas ou pertencentes a outros avaliadores nunca aparecem; não é possível pesquisar por CPF, e-mail, pagamentos ou módulos administrativos. A pesquisa não substitui o controle de reserva exclusiva (*lock*) nem a visualização obrigatória de anexos.
- **Atalhos de teclado:** `Ctrl + K` / `⌘K` para abrir, `↑`/`↓` para navegar, `Enter` para abrir e `Esc` para fechar. Experimente diretamente na barra superior da tela demonstrativa acima digitando `pendentes` ou `INS-2026-DEMO01`.

## Veja também

- [Minhas Avaliações](minhas-avaliacoes.md)
- [Avaliação Curricular (ficha completa)](avaliacao-curricular.md)
- [Comunicações e intervenções administrativas](../mensagens/comunicacoes-e-intervencoes.md)
