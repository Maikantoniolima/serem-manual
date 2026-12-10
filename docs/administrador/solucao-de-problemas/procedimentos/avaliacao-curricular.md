# Procedimentos — Avaliação Curricular

## 1. Candidato aprovado na Prova Teórica não aparece na Avaliação Curricular

### Possíveis causas
1. A situação do candidato na [Prova Teórica](../../etapas-de-selecao/prova-teorica.md) ainda está `PENDENTE` ou `REPROVADO` (ou as notas do edital ainda não foram **publicadas** para candidatos).
2. O edital ainda não foi vinculado a um processo curricular em **Etapas de Seleção → Avaliação Curricular**.

### Como resolver
1. Confirme em **Prova Teórica** se o candidato está `APROVADO` e se o botão **Publicar Notas e Situação** do edital está ativo.
2. Em **Avaliação Curricular**, verifique se o edital está vinculado ao processo curricular e com os critérios ativos.

---

## 2. Candidato finalizou a ficha por engano, prazo encerrou ou precisa complementar documentos

### Onde verificar
**Etapas de Seleção → Avaliação Curricular** (e [Manual do Candidato: Avaliação Curricular](../../../candidato/etapas/avaliacao-curricular.md)).

### Regras reais do sistema
- **Durante o prazo aberto:** o candidato envia e substitui arquivos livremente (salvamento automático por item).
- **Solicitação de comprovação complementar:** quando a banca solicita comprovação em um item, o candidato envia o novo documento e **precisa clicar em `Confirmar Ajuste e Enviar à Banca`** para liberar o alerta amarelo e devolver o item para avaliação.
- **Reabertura após encerramento do prazo:** somente a administração (perfil `ADMIN`/coordenação) pode ajustar a janela do processo curricular ou reabrir envio quando houver deliberação formal da comissão.

---

## 3. Avaliação presa em edição ou concluída por engano pela banca

| Situação | Operação administrativa real | Efeito no Avaliador |
|---|---|---|
| **Avaliação travada em *Modo Somente Consulta* (reserva presa)** | Na aba **Distribuição e Fila**, acionar **Forçar Desbloqueio** com justificativa. | Libera o lock/lease exclusivo imediatamente para que o avaliador atribuído (ou novo avaliador) retome a análise. |
| **Avaliador finalizou ficha por engano ou precisa corrigir pontuação** | Acionar **Revisão Pós-Finalização** com justificativa obrigatória (o avaliador não consegue editar ficha `CONCLUIDA` sozinho). | Registra histórico imutável de revisão e reabre a pontuação controlada. |
| **Avaliador informa que os botões `Validar e Pontuar` / `Invalidar` estão bloqueados** | Orientar o avaliador a clicar em **Visualizar** em cada comprovante ativo (inclusive novas versões após comprovação complementar) até exibir o selo **Visualizado**. Caso seja intervenção excepcional da gestão, o administrador pode atuar diretamente na ficha. | Libera o lançamento de nota somente após registro individual de visualização do arquivo atual; a administração não dispensa a regra para o avaliador. |
| **Avaliação não atribuída ou precisa trocar de avaliador** | Utilizar o **Motor de Distribuição** ou reatribuição individual na fila. | Atualiza imediatamente a fila em **Minhas Avaliações** do novo avaliador. |

### Demonstração interativa

<div class="areman-tela" data-guia="admin-avaliacao-distribuicao" data-guia-titulo="Avaliação Curricular e Motor de Distribuição">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-avaliacoes.html" data-src="../../../../telas/administrador/admin-avaliacoes.html" title="Módulo Avaliação Curricular — Distribuição e Intervenções" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Reflexo na Apuração de Resultados
Qualquer alteração de nota curricular posterior à apuração marca a [Apuração de Resultados](apuracao-de-resultados.md) como **`DESATUALIZADA`** (SHA-256), exigindo novo processamento.
