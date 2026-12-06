# Avaliador de Banca

O portal do **Avaliador de Banca** (`/avaliador`) reúne as ferramentas destinadas aos membros da **Banca Examinadora** para acompanhar fichas atribuídas, consultar documentos comprobatórios em visualizador protegido, lançar pontuações curriculares, solicitar comprovações complementares e consolidar pareceres.

## Mapa do menu real do Avaliador de Banca

No topo da barra lateral esquerda fica o botão principal **Minhas Avaliações** e, no rodapé fixo, os atalhos **Suporte** (abre `/ajuda`), **Ir para site** (abre o Portal Público em nova aba) e **Sair**. A navegação principal possui dois grupos:

| Grupo no sistema | Item do menu | O que você encontra |
|---|---|---|
| **Visão Geral** | [Painel Geral](painel.md) | 4 indicadores da sua carga, fila prioritária de até 8 fichas e atalho para a fila completa |
| **Banca Examinadora** | [Minhas Avaliações](minhas-avaliacoes.md) | Fila completa paginada, busca por protocolo, filtro de situação, status de reserva exclusiva (lock) e acesso às fichas |
| **Banca Examinadora** | [Notas e Pareceres](notas-e-pareceres.md) | Histórico das avaliações já iniciadas ou concluídas pela sua conta, com consulta à ficha |

## Jornada típica de avaliação curricular

1. **Verifique sua carga:** acompanhe o [Painel Geral](painel.md), a faixa superior de avisos e o sino de notificações (ou o e-mail de distribuição em lote enviado quando a coordenação executa o motor de distribuição).
2. **Abra uma ficha em [Minhas Avaliações](minhas-avaliacoes.md):** ao abrir a ficha, o sistema cria automaticamente sua **Reserva Exclusiva** de 15 minutos (renovada a cada 60 segundos enquanto a aba estiver visível).
3. **Analise documentos e pontue item a item na [Avaliação Curricular](avaliacao-curricular.md):** abra os PDFs no visualizador interno com marca d'água, valide/pontue (ou invalide com justificativa) cada critério ou solicite comprovação complementar com prazo individual.
4. **Salve rascunho ou finalize:** utilize **Salvar Rascunho** para registrar observação geral sem encerrar, ou **Finalizar e Consolidar Avaliação** quando todos os itens com documento estiverem analisados e não houver comprovação complementar em aberto.
5. **Libere a reserva ao sair:** utilize **Voltar à Fila** ou **Sair da Avaliação e Liberar Reserva** para liberar imediatamente o bloqueio da ficha.

## O que este perfil faz e o que NÃO faz

- **Visualiza apenas atribuições ativas vinculadas à sua conta:** fichas revogadas, atribuídas a outro avaliador ou fora da sua banca não aparecem na lista e têm acesso bloqueado.
- **Não há modo anônimo/cego:** o nome completo do candidato é exibido na lista **Minhas Avaliações** e no cabeçalho da ficha de avaliação.
- **Não há reabertura pelo avaliador após finalizar:** uma vez marcada como `CONCLUIDA`, a edição é bloqueada para o avaliador; eventual ajuste posterior depende exclusivamente de revisão justificada pela administração.
- **Não há exportação (PDF/CSV/XLSX) nem botão de impressão** no portal do avaliador.
- **Modo alternativo (outras modalidades de banca):** quando existir uma atribuição não vinculada a um processo curricular estruturado, o sistema abre o formulário simplificado documentado em [Avaliação por parecer geral](avaliacao-geral.md).
