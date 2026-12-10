# Avaliação Curricular (Ficha Completa)

Ao abrir uma inscrição de modalidade **CURRICULAR** em [Minhas Avaliações](minhas-avaliacoes.md), o sistema carrega a **Ficha de Avaliação Curricular** (`/avaliador/avaliacoes/{atribuicao}`). É nesta tela que você visualiza os comprovantes enviados pelo candidato, valida ou invalida cada critério, atribui pontuações, solicita comprovação complementar, salva rascunhos e finaliza a avaliação.

## 1. Visão geral da ficha em análise

No topo da ficha aparecem o protocolo da inscrição, o selo **Banca: CURRICULAR**, a situação atual, os dados de **Processo**, **Programa** e **Cota**, e o botão **Voltar à Fila** (que libera automaticamente sua reserva exclusiva antes de retornar à lista).

Logo abaixo, o cartão de resumo apresenta quatro blocos:

1. **Candidato / Inscrição:** nome completo do candidato e protocolo oficial.
2. **Edital / Programa:** número/nome do edital e especialidade pretendida.
3. **Entrega Curricular:** situação do envio pelo candidato (ex.: `PARCIAL` ou `ENVIADO`), quantidade de critérios com documento enviado e a nota obtida na **Prova Teórica**.
4. **Total Provisório / Total Consolidado:** soma atual das pontuações válidas comparada à nota máxima total dos critérios do edital (sempre em **2 casas decimais**, ex.: `1,50 / 6,00 pts`).

<div class="areman-tela" data-guia="aval-banca-ficha" data-guia-titulo="Avaliação Curricular: Visualização Obrigatória, Pontuação e Finalização">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/avaliador/banca-ficha-em-analise.html" data-src="../../../telas/avaliador/banca-ficha-em-analise.html" title="Ficha de Avaliação Curricular em Análise (Interativa)" style="height: 980px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo interativo com dados fictícios. Experimente clicar em Visualizar, Validar e Pontuar, Invalidar, Alterar Nota, Solicitar Comprovação, Salvar Rascunho ou Finalizar.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 2. Controle de Reserva Exclusiva (Lock)

Para evitar que duas pessoas alterem a mesma ficha ao mesmo tempo (por exemplo, um avaliador e um administrador), o sistema utiliza uma **reserva exclusiva de edição**:

- **Aquisição automática:** ao abrir a ficha disponível, o sistema ativa o indicador verde **Reserva Exclusiva Ativa** com validade de **15 minutos**.
- **Renovação automática (heartbeat):** enquanto a aba do navegador permanecer visível e aberta, o sistema renova automaticamente a reserva a cada **60 segundos**.
- **Liberação ao sair:** clique sempre em **Voltar à Fila** ou **Sair da Avaliação e Liberar Reserva** (coluna direita) ao encerrar sua consulta. Se você apenas fechar a aba do navegador, a ficha continuará reservada por até 15 minutos (ou até desbloqueio administrativo).
- **Modo Somente Consulta:** se outro usuário já detiver a reserva exclusiva, o sistema exibe o aviso âmbar **Ficha em Edição Exclusiva por [Nome]** com o horário limite e abre todos os dados apenas para leitura. O avaliador **não** possui botão para forçar desbloqueio (recurso exclusivo da administração).

<div class="areman-tela" data-guia="aval-banca-bloqueada" data-guia-titulo="Bloqueio Exclusivo da Ficha (Reserva Temporária)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/avaliador/banca-ficha-bloqueada.html" data-src="../../../telas/avaliador/banca-ficha-bloqueada.html" title="Ficha de Avaliação Curricular em Modo Somente Consulta (Bloqueada por Outro Usuário)" style="height: 860px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios exibindo o aviso de reserva exclusiva ativa por outro usuário.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 3. Visualização protegida dos comprovantes e obrigatoriedade para pontuar {#3-visualizacao-protegida-dos-comprovantes}

Em cada critério que recebeu arquivo do candidato, clique em **Visualizar** para abrir o **visualizador interno protegido**:

- **Visualização obrigatória antes de pontuar:** somente o avaliador que visualizar **todos os documentos comprobatórios ativos** de um critério consegue avaliar, validar/invalidar ou atribuir pontuação àquele item.
  - Enquanto um arquivo não tiver sido aberto por você, ele exibe o selo âmbar **Visualização obrigatória** e os botões de decisão do critério permanecem bloqueados, acompanhados do aviso com cadeado *"Visualize o(s) documento(s) comprobatório(s) acima para liberar a avaliação e pontuação deste item."*.
  - Assim que você abre o arquivo pelo botão **Visualizar**, o selo muda para **Visualizado** (verde) e, quando todos os arquivos do critério estiverem visualizados, os botões de avaliação e pontuação são liberados.
  - **Controle individual no servidor:** a verificação é vinculada ao **seu usuário** nos registros de auditoria de visualização. Mesmo que outro avaliador ou um administrador já tenha consultado o arquivo anteriormente, você precisa abri-lo na sua própria sessão antes de registrar a nota ou o parecer.
- **Marca d'água dinâmica:** cada página é renderizada com marca d'água diagonal contendo a sigla institucional (`CONSULTA INTERNA`), o **seu nome de usuário** e o **protocolo da inscrição**.
- **Restrições de segurança:** o clique com botão direito fica desabilitado e não há botão de download ou impressão dentro do visualizador. Todo acesso a anexos é gravado na auditoria.
- **Controles de leitura:** utilize os botões **Maximizar / Restaurar**, **Tela Cheia**, zoom (**`–`**, seletor de `50%` a `200%`, **`+`** e **Ajustar**) e **Fechar**.
- **Versão exibida:** o avaliador visualiza exclusivamente a **versão atual** do documento anexado ao critério (versões anteriores substituídas não ficam acessíveis). Se houver múltiplos arquivos no mesmo critério, o sistema exibe a etiqueta `Arquivo X de Y` e `Reutilizado` quando o documento foi aproveitado do cadastro do candidato após confirmação explícita (**Confirmar aproveitamento**). Documentos existentes apenas em *Meus Documentos* do candidato sem confirmação de aproveitamento não aparecem nesta ficha.

!!! warning "Documentos que não abrem no visualizador ou estão ilegíveis"
    O visualizador interno renderiza arquivos **PDF** diretamente em tela. Caso o arquivo apresente erro de leitura (*"Não foi possível carregar o documento em tela. Verifique a integridade do arquivo."*), esteja corrompido ou ilegível, você pode usar **Solicitar Comprovação** para exigir novo envio legível dentro de um prazo individual, ou **Invalidar** o item registrando a justificativa técnica.

## 4. Critérios, regras de bloqueio e lançamento de pontuação

Na coluna esquerda (**Critérios do Edital e Comprovantes Enviados**), cada item traz o **código** (ex.: `1.1`, `2.1`), a **descrição**, a **pontuação máxima** e eventuais etiquetas de regra especial definidas no edital:

- **Requisito Obrigatório (Sem Nota):** critério de natureza eliminatória cuja pontuação efetiva é sempre `0,00`. Ao clicar em **Deferir Requisito**, o sistema registra o deferimento imediato em um clique; ao clicar em **Indeferir Requisito**, exige justificativa obrigatória.
- **Condicionante** ou **Eliminatório** *(regras de bloqueio)*: se qualquer critério ativo marcado com bloqueio (`Zerar demais pontos` ou `Desclassificar`) **não tiver documento enviado** ou for marcado como **Inválido / Indeferido**, a **pontuação total da ficha é automaticamente zerada para `0,00`**. O modal exibe um alerta explícito antes de confirmar a decisão.

### Regras de pontuação e validação

- **Visualização obrigatória prévia:** não é possível validar, invalidar ou atribuir pontuação a um critério antes de visualizar todos os documentos comprobatórios ativos anexados a ele (*"É obrigatório visualizar o(s) documento(s) comprobatório(s) deste item antes de avaliar ou pontuar."*).
- **Casas decimais:** todas as notas curriculares aceitam até **2 casas decimais** (passo `0,01`, formato brasileiro `0,00`, arredondamento padrão em 2 casas).
- **Limites:** a nota deve estar entre **`0,00`** e a **pontuação máxima do critério** definida no edital. Valores negativos ou acima do teto são rejeitados pelo servidor.
- **Critério sem documento (`Não enviado`):** não é possível lançar nota para um critério sem comprovante anexado (`"Não há documento comprobatório enviado para este item curricular."`). Você pode, se previsto nas diretrizes do certame, clicar em **Solicitar Comprovação para este Item**.
- **Orientações documentais:** dentro da janela de avaliação do item, expanda **Orientações documentais** para consultar exatamente o que o edital exige como comprovação naquele critério.

### Ações disponíveis por situação do item

| Situação atual do item | Botões disponíveis | Obrigatoriedade de parecer |
|---|---|---|
| **Pendente de análise** (pontuável) | **Validar e Pontuar**, **Invalidar**, **Solicitar Comprovação** | Parecer opcional ao validar; **obrigatório** ao invalidar (zera nota do item para `0,00`) |
| **Pendente de análise** (eliminatório) | **Deferir Requisito** (1 clique), **Indeferir Requisito**, **Solicitar Comprovação** | **Obrigatório** ao indeferir |
| **Válido / Deferido** | **Alterar Nota** (se pontuável), **Invalidar / Indeferir Requisito** | **Obrigatório** ao alterar decisão de `Válido` para `Inválido` |
| **Inválido / Indeferido** | **Validar e Pontuar (Reverter)** / **Deferir Requisito (Reverter)**, **Solicitar Comprovação** | **Obrigatório** ao reverter de `Inválido` para `Válido` (a nota anterior à invalidação é pré-carregada) |
| **Não enviado** | **Solicitar Comprovação para este Item** | Justificativa obrigatória (`5` a `2.000` caracteres) + prazo futuro |

## 5. Solicitar Comprovação Complementar <span class="doc-tag doc-tag--cond">Condicional</span>

Quando faltar parte de um comprovante (por exemplo, verso do certificado sem carga horária ou página ilegível), clique em **Solicitar Comprovação** no critério específico:

1. Informe a **Justificativa Obrigatória** (mínimo **5** e máximo **2.000 caracteres**) descrevendo exatamente o que o candidato deve enviar.
2. Defina o **Prazo Individual Autorizado** (data e hora estritamente futuras; pré-preenchido com 3 dias às 17:00).
3. Clique em **Enviar Solicitação**.

### O que acontece após enviar a solicitação

- A solicitação é aberta **exclusivamente para aquele critério** (não reabre os demais itens nem a janela geral do edital).
- O candidato recebe notificação interna e e-mail de prioridade alta para anexar o ajuste e clicar em **Confirmar Ajuste e Enviar à Banca**.
- Enquanto a solicitação estiver `AGUARDANDO_CANDIDATO`, **não é possível finalizar a ficha** (o sistema bloqueia a consolidação).
- Assim que o candidato confirma o envio, o item volta a ficar pendente com a etiqueta verde **Comprovação Recebida — Aguardando Aceite** e o sino da sua barra superior exibe o alerta **Comprovação enviada pelo candidato**.

!!! note "Atenção ao prazo da solicitação"
    Não existe botão para o avaliador cancelar uma solicitação de comprovação já aberta, nem expiração automática em lote pelo sistema. Caso o candidato não responda dentro do prazo individual concedido e a ficha permaneça travada, comunique a coordenação administrativa.

## 6. Rascunho, continuidade e salvamento

- **Cada item avaliado é salvo imediatamente:** ao clicar em **Registrar Decisão** (ou **Deferir Requisito**) em um critério, o sistema grava na hora a nota, o parecer, recalcula o **Total Provisório** e registra o evento no **Histórico Imutável da Ficha**.
- **Observação Geral da Ficha (`Salvar Rascunho`):** na coluna direita (**Controle da Análise**), você pode registrar uma **Observação Geral da Ficha (opcional)** de até **3.000 caracteres** e clicar em **Salvar Rascunho** para gravá-la sem concluir a avaliação.
- **Proteção contra conflito de edição:** se outro usuário alterar o mesmo item enquanto sua janela estiver aberta, o sistema rejeita o salvamento por conflito de versão para impedir sobrescrita acidental. Recarregue a página para ver a versão mais recente.

## 7. Finalizar e Consolidar Avaliação

Quando terminar a análise de todos os critérios com comprovante enviado:

1. Verifique na coluna direita (**Controle da Análise**) se todos os itens enviados já foram avaliados e se não há solicitação de comprovação pendente.
2. Clique em **Finalizar e Consolidar Avaliação**.
3. Na janela de confirmação (**Atenção: Ação Definitiva**), revise o aviso e clique em **Confirmar e Finalizar**.

### Requisitos obrigatórios para finalizar

- Estar com a **Reserva Exclusiva Ativa** na ficha.
- **Nenhuma** solicitação de comprovação complementar aberta (`AGUARDANDO_CANDIDATO`).
- **Todos** os critérios que possuem documento enviado avaliados como **Válido** ou **Inválido** *(critérios sem documento enviado pelo candidato não bloqueiam a finalização)*.

### O que muda após a finalização

- A ficha recebe o banner verde **Avaliação Concluída (Versão N)** com a pontuação consolidada definitiva.
- A atribuição muda para `CONCLUIDA`, o registro é sincronizado em [Notas e Pareceres](notas-e-pareceres.md) e a reserva exclusiva é **liberada automaticamente**.
- **Bloqueio de edição para o avaliador:** após a conclusão, o avaliador **não consegue mais salvar alterações** na ficha (qualquer tentativa de envio é rejeitada pelo servidor com erro de permissão). Caso identifique erro após finalizar, contate a coordenação — apenas a administração pode registrar uma **Revisão Pós-Finalização** devidamente justificada, que aparece registrada no **Histórico Imutável da Ficha**.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/avaliador/banca-ficha-concluida.html" data-src="../../../telas/avaliador/banca-ficha-concluida.html" title="Ficha de Avaliação Curricular Concluída com Histórico Imutável" style="height: 900px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios exibindo a avaliação consolidada e o Histórico Imutável com registro de revisão pós-finalização pela coordenação.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Veja também

- [Minhas Avaliações](minhas-avaliacoes.md)
- [Notas e Pareceres](notas-e-pareceres.md)
- [Solução de problemas: Banca e avaliação curricular](../solucao-de-problemas/banca-e-avaliacao-curricular.md)
- [Entenda os status do sistema](../status/entenda-os-status.md)
