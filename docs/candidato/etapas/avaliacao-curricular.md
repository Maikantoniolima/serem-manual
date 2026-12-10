# Avaliação Curricular <span class="doc-tag doc-tag--cond">Condicional</span>

A **Avaliação Curricular** permite encaminhar os documentos comprobatórios exigidos pelos critérios do edital para pontuação curricular. Essa etapa é habilitada exclusivamente para inscrições **aprovadas na Prova Teórica** (com resultado oficialmente publicado) em processos seletivos que possuam processo curricular publicado, ativo ou encerrado.

## Condições de acesso e elegibilidade

1. **Aprovação publicada na Prova Teórica:** inscrições com situação `Reprovado`, `Pendente`, em `Rascunho`, `Iniciada` ou `Cancelada`, ou cujo resultado da prova teórica ainda não foi publicado oficialmente, não têm acesso à ficha curricular.
2. **Processo curricular publicado:** o processo seletivo precisa possuir um processo curricular nas situações `Publicado`, `Ativo` ou `Encerrado`. Quando nenhuma inscrição atender a esses critérios, a tela exibe o aviso **Nenhuma Avaliação Curricular disponível no momento** com atalho para **Consultar Resultados da Prova Teórica**.
3. **Múltiplas inscrições elegíveis:** caso você possua mais de uma inscrição aprovada e habilitada, botões no cabeçalho permitem alternar entre os protocolos.
4. **Acesso inicial não gera envio:** abrir a página da Avaliação Curricular não cria submissão vazia no servidor; o identificador da submissão exibe `Ainda sem envio registrado` até o primeiro upload ou confirmação de aproveitamento de documento.

No menu lateral esquerdo, clique em **Avaliação Curricular** para listar as inscrições habilitadas e abrir a ficha de envio.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/avaliacao-curricular-lista.html" data-src="../../../telas/candidato/avaliacao-curricular-lista.html" title="Lista de Avaliações Curriculares" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Janela de envio e Resumo dos Documentos Encaminhados

No topo da ficha, o sistema exibe o protocolo da inscrição, o nome da avaliação curricular, o período de envio (início e encerramento) e o selo de situação da janela:

- **Aberta para envio:** você pode anexar, confirmar aproveitamento do cadastro, substituir e remover comprovantes livremente até a data e hora de encerramento.
- **Agendada:** o período de envio ainda não iniciou; os botões de envio permanecem bloqueados com a legenda **Período Ainda Não Iniciado**.
- **Encerrada:** o prazo geral foi concluído e os botões ficam bloqueados com a legenda **Prazo Encerrado**. Apenas critérios com **Solicitação de Comprovação Complementar** aberta dentro do prazo individual permitem novo envio.

Logo abaixo do cartão de prazo, o bloco colapsável **Resumo dos Documentos Encaminhados** (**Ver resumo** / **Ocultar resumo**) consolida tudo o que foi efetivamente encaminhado para conferência do candidato:

- **Selo de consolidação:** exibe **Resumo Parcial (alterável até o prazo)** enquanto a janela está aberta, **Resumo Consolidado (janela encerrada)** após o encerramento ou **Aguardando abertura** quando agendada.
- **Indicadores de conferência:** exibe **Inscrição / Protocolo**, **Identificador da Submissão** (UUID gerado a partir do primeiro envio), **Último Envio Registrado** e **Situação do Envio** (`Nenhum comprovante encaminhado`, `Participação parcial (X/Y itens)` ou `Todos os itens com comprovante`).
- **Origem dos arquivos:** discrimina quais comprovantes foram marcados como **Reaproveitado do cadastro** e quais foram **Enviado do computador**, com data e hora do registro.
- **Itens sem comprovante anexado:** lista os códigos dos critérios ainda sem documento e esclarece que itens pontuáveis sem comprovante **não configuram pendência obrigatória** caso você não possua título para aquele critério — os demais itens encaminhados são avaliados normalmente pela banca *(ressalvados critérios condicionantes ou eliminatórios do edital)*.

!!! note "Documentos do cadastro geral não são enviados automaticamente"
    Arquivos presentes apenas em [Meus Documentos](../primeiros-passos/meus-documentos.md) não entram automaticamente na Avaliação Curricular. Para que sejam avaliados pela banca, é obrigatório clicar em **Confirmar aproveitamento** no critério correspondente ou enviar um arquivo do computador.

## Envio, aproveitamento do cadastro, visualização, substituição e remoção

Em **Itens do Meu Edital**, cada critério ativo do seu edital apresenta código, descrição, pontuação máxima, tipo de documento esperado, instruções de comprovação e eventuais selos de regra especial:

- **Múltiplos Arquivos:** o critério aceita o envio de vários arquivos independentes (`Adicionar Mais Arquivo(s) neste Item`). Quando não exibido, o critério aceita arquivo único e um novo envio substitui a versão anterior (**Substituir por Outro Arquivo**), preservando o histórico versionado (`v1`, `v2`, etc.).
- **Requisito Obrigatório · Sem Nota:** critério de natureza eliminatória com `0,00 pts diretos`.
- **Condicionante:** alerta vermelho informando que o envio e o deferimento desse item são obrigatórios; a ausência ou o indeferimento pela banca zera a pontuação de todos os demais comprovantes curriculares na consolidação (`0,00 pts`).
- **Critério Eliminatório:** alerta indicando que a ausência ou o indeferimento do documento desclassifica o candidato do certame.

### Operações disponíveis enquanto o envio estiver liberado

1. **Enviar do computador:** clique em **Enviar Comprovante** (ou **Enviar Comprovante(s) (Permite Múltiplos)** / **Ou Enviar Outro Arquivo do Computador**) e selecione arquivos em `PDF`, `JPG`, `JPEG` ou `PNG` de até **10 MB** cada. O progresso do envio aparece na tela em tempo real.
2. **Confirmar aproveitamento do cadastro:** quando você já possui um documento compatível em [Meus Documentos](../primeiros-passos/meus-documentos.md), o sistema exibe o cartão azul com o selo **Disponível no cadastro**. Clique em **Visualizar** para conferir o arquivo e em **Confirmar aproveitamento** para vinculá-lo ao critério sem novo upload.
3. **Visualizar comprovante:** clique em **Visualizar** em qualquer documento enviado ou disponível no cadastro para abrir o visualizador interno (com botões **Maximizar / Restaurar**, **Tela Cheia** e **Fechar**). Todo acesso é registrado na auditoria.
4. **Substituir ou remover arquivo:** enquanto a janela estiver aberta (ou sob solicitação ativa de comprovação complementar), você pode clicar em **Remover** para excluir um comprovante incorreto ou enviar nova versão para substituí-lo. Após o encerramento do prazo, exclusões e substituições ficam bloqueadas.

<div class="areman-tela" data-guia="cand-avaliacao-curricular" data-guia-titulo="Submissão da Avaliação Curricular">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/avaliacao-curricular.html" data-src="../../../telas/candidato/avaliacao-curricular.html" title="Ficha da Avaliação Curricular" style="height: 920px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Experimente expandir o Resumo dos Documentos Encaminhados, clicar em Visualizar, Confirmar aproveitamento ou Remover.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

!!! info "Salvamento automático — não existe botão Finalizar ficha"
    Na janela regular de envio da Avaliação Curricular, **não há botão de finalização manual** nem geração de comprovante em PDF separado. Cada envio, confirmação de aproveitamento ou remoção é salvo e sincronizado automaticamente no servidor (`Não enviado` → `Parcial` → `Enviado`), podendo ser conferido a qualquer momento em **Resumo dos Documentos Encaminhados**.

## Solicitação de Comprovação Complementar <span class="doc-tag doc-tag--cond">Condicional</span>

Durante a análise pela banca avaliadora (mesmo após o encerramento do prazo geral), a banca ou a coordenação pode abrir uma **Solicitação de Comprovação Complementar** exclusivamente para um critério específico, definindo uma justificativa e um prazo individual limite.

1. Você recebe notificação interna no sino/[Mensagens e Comunicados](../comunicacao/mensagens-e-comunicados.md) e e-mail de prioridade alta *(esse fluxo não aparece na Central de Pendências)*.
2. Na ficha da Avaliação Curricular, o critério exibe a tarja amarela com a instrução da banca, o prazo limite e o aviso **Reenvio excepcional autorizado somente neste item**.
3. Envie o novo arquivo ou confirme o aproveitamento do documento adequado no critério indicado.
4. **Passo obrigatório:** após anexar o novo documento, o sistema exibe o banner de atenção no topo da página e ativa um aviso de proteção caso você tente sair, recarregar ou voltar antes de concluir. Clique no botão verde **Confirmar Ajuste e Enviar à Banca** para protocolar oficialmente a resposta.
5. Após a confirmação, o item exibe o cartão verde **Comprovação complementar confirmada e enviada!** (**Ajuste Protocolado**) e retorna para a fila da banca. Enquanto o envio ainda estiver liberado, o botão **Reconfirmar Ajuste** permite reconfirmar caso você anexe arquivos adicionais.

!!! warning "Enviar o arquivo não basta na comprovação complementar"
    Diferentemente do envio regular, na Solicitação de Comprovação Complementar o upload **não** devolve automaticamente o item para a banca. É obrigatório clicar em **Confirmar Ajuste e Enviar à Banca** antes do término do prazo individual; caso contrário, a solicitação permanece pendente até ser confirmada ou expirar.

## O que esta tela não exibe e prazos encerrados

A Área do Candidato exibe a situação de envio, o resumo dos documentos encaminhados e eventuais solicitações de comprovação complementar, mas **não exibe**:

- Notas individuais atribuídas pela banca em cada critério;
- Nota curricular consolidada;
- Status de validação por item (`Válido` / `Inválido`) ou pareceres individuais dos avaliadores;
- Reabertura manual da ficha inteira pelo candidato após o encerramento do prazo.

A divulgação oficial das notas curriculares e da classificação ocorre conforme o cronograma previsto no edital, por meio das **Publicações Oficiais** no Portal Público. Quando o cronograma prever fase recursal para a Avaliação Curricular, eventuais recursos devem ser protocolados em [Recursos administrativos](recursos.md).

## Veja também

- [Prova teórica e resultados](prova-teorica.md)
- [Meus Documentos](../primeiros-passos/meus-documentos.md)
- [Recursos administrativos](recursos.md)
- [Solução de problemas: Prova e avaliação curricular](../solucao-de-problemas/prova-e-avaliacao-curricular.md)
