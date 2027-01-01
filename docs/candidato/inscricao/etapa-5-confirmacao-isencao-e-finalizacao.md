# Etapa 5: Confirmação, Isenção e Finalização

Na última etapa do assistente, você revisa todos os dados da inscrição, escolhe entre pagar a taxa ou solicitar isenção (quando disponível), preenche as declarações obrigatórias e finaliza a inscrição para gerar o protocolo definitivo.

## Passo a passo

1. Caso exista alguma pendência de etapas anteriores, o sistema exibe um alerta no topo listando o que falta corrigir. Utilize os links **Corrigir Dados**, **Corrigir Escolhas** ou **Corrigir Documentação** se precisar ajustar alguma informação.
2. Revise as seções **1. Dados Cadastrais do Candidato**, **2. Especialidade, Hospitais e Modalidade** e **3. Documentação Comprobatória Enviada**.
3. Na seção **4. Informações Financeiras e Taxa de Inscrição**:
   - Em processos gratuitos, é exibida a confirmação de inscrição gratuita.
   - Em processos com taxa e **isenção habilitada dentro do prazo** <span class="doc-tag doc-tag--cond">Condicional</span>, escolha entre **Efetuar Pagamento da Taxa** ou **Solicitar Isenção de Taxa**. Ao solicitar isenção, selecione o enquadramento previsto no edital, informe o **Número de Identificação Social (NIS)** com 11 dígitos (quando exigido) ou a justificativa (na hipótese *Outra*) e anexe os documentos comprobatórios solicitados.
4. Na seção **5. Declarações Obrigatórias e Aceite do Edital**:
   - Responda sobre **Residência Médica Prévia ou em Andamento** (se responder *Sim*, preencha o campo detalhando programa, instituição e situação).
   - Marque a **Declaração de Veracidade e Exatidão das Informações** e a **Ciência e Concordância com as Regras do Edital**.
5. Clique em **Finalizar Inscrição** e confirme em **Sim, Finalizar Inscrição** na janela de confirmação.

<div class="areman-tela" data-guia="cand-etapa5-confirmacao" data-guia-titulo="Inscrição — Etapa 5: Confirmação, Isenção e Finalização">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/etapa5-confirmacao.html" data-src="../../../telas/candidato/etapa5-confirmacao.html" title="Tela Etapa 5 — Confirmação e Finalização" style="height: 920px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Regras importantes

- **Prazo da isenção:** quando o período de solicitação de isenção ainda não começou ou já encerrou, a tela informa o prazo e mantém disponível apenas o pagamento da taxa.
- **Análise da isenção:** ao finalizar com solicitação de isenção, nenhuma cobrança é gerada inicialmente; a inscrição aguarda julgamento pela comissão organizadora.
- **Liberação do pagamento somente após finalização:** em processos com taxa, a cobrança (PIX, cartão ou boleto) só é liberada após a finalização oficial da inscrição, com geração do protocolo definitivo (`INS-AAAA-XXXXXX`), snapshot congelado e declarações obrigatórias aceitas. Inscrições mantidas em **Rascunho** não permitem pagamento.
- **Prazo financeiro independente do prazo de inscrição:** se você finalizou sua inscrição dentro do prazo de inscrições, o pagamento da taxa permanece disponível até a data e hora limite de pagamento prevista no edital (horário oficial de Manaus — `America/Manaus`), mesmo que o período de novas inscrições já tenha encerrado.
- **Preservação de pagamentos já confirmados:** caso exista algum pagamento histórico previamente confirmado vinculado à inscrição, a finalização preserva integralmente esse registro financeiro e evita a geração de cobrança duplicada.
- **Após finalizar:** a inscrição recebe protocolo definitivo (`INS-AAAA-XXXXXX`) e não pode mais ser editada diretamente, salvo autorização excepcional de reescolha pela comissão.

## Isenção realizada administrativamente <span class="doc-tag doc-tag--cond">Condicional</span> {#isencao-realizada-administrativamente}

Além do pedido comum feito pelo candidato nesta Etapa 5, existe uma situação operacional excepcional em que a **comissão organizadora concede a isenção diretamente no prontuário da inscrição** (por exemplo, após atendimento administrativo, decisão judicial ou recurso deferido).

### Diferença entre solicitação normal e isenção administrativa

| Aspecto | Solicitação normal na Etapa 5 | Concessão administrativa pela comissão |
|---|---|---|
| **Prazo** | Exige janela de isenção aberta no edital | Pode ser concedida a qualquer momento (exceto se a taxa já estiver paga) |
| **Situação imediata** | Fica como **Isenção em Análise** e aguarda decisão (bloqueia homologação até julgamento) | **Deferimento financeiro imediato:** a situação financeira já passa para **Isento / Gratuito** (`ISENTO`), eventuais cobranças pendentes são canceladas e não bloqueia a homologação |
| **Documentos** | Obrigatórios antes de finalizar | Opcionais; a comissão pode conceder sem exigir novos arquivos ou **solicitar o envio de comprovantes específicos** como pendência |

### Recebi uma pendência de documentação de isenção

Quando a comissão concede a isenção administrativamente e marca a opção para solicitar documentos comprobatórios (como o comprovante atualizado do CadÚnico ou formulário do edital):

- O sistema cria registros pendentes com status **Reenvio Solicitado** e envia **notificação no sino/Mensagens** (*"Documentos de isenção solicitados — Inscrição INS-AAAA-XXXXXX"*) e **e-mail** (quando ativo).
- O **Painel Principal** exibe o banner superior de pendências e contabiliza o item em **Documentos Pendentes**.
- A **Central de Pendências** exibe o cartão na aba **Ação necessária** com a etiqueta **Isenção**, subtítulo *"Comprovante de isenção solicitado pela comissão"* e botão **Enviar Documento** — **inclusive quando sua inscrição já estiver Homologada**.

!!! note "Se a isenção administrativa for concedida sem pedido de documentos"
    Nenhuma pendência documental é aberta e nenhum e-mail automático é disparado: a inscrição simplesmente passa a constar como **Isento / Gratuito** na tela de Conclusão, em **Pagamentos** e nos **Detalhes da Inscrição**.

### Como enviar os documentos solicitados

Você pode enviar o arquivo por dois caminhos equivalentes:

1. **Pela Central de Pendências (recomendado):** acesse **Pendências → Ação necessária**, localize o cartão com etiqueta **Isenção**, clique em **Enviar Documento**, selecione o arquivo (`PDF`, `JPG`, `JPEG` ou `PNG`, até 10 MB) e clique em **Enviar Nova Versão**.
2. **Pelos Detalhes da Inscrição:** acesse **Minhas Inscrições → Ver Detalhes**, clique na aba **2. Documentos** (a tela sempre abre na aba 1 — Resumo), localize o documento solicitado no bloco **Documentação Geral Obrigatória** (com a caixa **Instrução para reenvio:**) e clique em **Enviar Documento**.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/pendencias-excepcionais.html" data-src="../../../telas/candidato/pendencias-excepcionais.html" title="Central de Pendências com Documentação de Isenção e Bonificação Solicitadas Administrativamente" style="height: 880px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios: pendências de Reescolha, Isenção e Bonificação na aba Ação necessária.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

!!! info "Sem botão adicional de finalização"
    Não existe botão separado para "confirmar envio" após o upload. Assim que o arquivo é enviado com sucesso, o comprovante muda automaticamente para **Enviado** e segue para conferência da comissão (você recebe confirmação de documento recebido). O envio permanece liberado mesmo após o prazo geral de inscrições e mesmo após a homologação.

### Como acompanhar a regularização

- Em **Minhas Inscrições → Ver Detalhes → 2. Documentos**, confira se o item saiu de **Reenvio Solicitado** para **Enviado** / **Em Análise** e, após validação da comissão, para **Aprovado**.
- Se a comissão aprovar o arquivo, sua isenção permanece confirmada (`Isento / Gratuito`).
- Se a comissão solicitar novo reenvio (`Reenvio Solicitado`), o botão de envio volta a ficar disponível com nova instrução.
- Se a comissão **recusar** o documento (`Documento Recusado`), o envio direto fica bloqueado. A recusa do documento isoladamente não cancela automaticamente a isenção, mas a comissão pode reverter a decisão e indeferir a isenção — nesse caso, a situação financeira passa para **Pendente** e o pagamento da taxa é liberado até a data limite do edital.

### O que fazer quando a pendência não desaparece

1. **Verifique o filtro de categoria em Pendências:** a categoria `Isenção` aparece na aba **Ação necessária** sem filtros, mas não aparece na lista suspensa de filtro de categorias — clique em **Todas as categorias** para visualizar todos os itens.
2. **Confira se havia mais de um documento solicitado:** a comissão pode ter marcado mais de um comprovante (por exemplo, documento de identidade e comprovante do CadÚnico). Envie todos os itens pendentes.
3. **Verifique se o status é Documento Recusado:** se a comissão marcou como **Documento Recusado** (em vermelho) em vez de **Reenvio Solicitado** (em âmbar), não há botão de envio; leia o motivo e procure o suporte ou verifique o prazo recursal.
4. **Atualize a página:** caso já tenha enviado e o cartão permaneça pendente após recarregar, abra um chamado em [Suporte e chamados](../comunicacao/suporte-e-chamados.md) informando o protocolo.

## Dúvidas frequentes

??? question "O botão Finalizar Inscrição está desabilitado"
    Verifique se existe alguma pendência listada no alerta do topo da tela e confirme se as duas caixas de declaração obrigatória na Seção 5 foram marcadas.

??? question "Escolher cota PcD na Etapa 3 dá isenção automática?"
    Não. A solicitação de isenção precisa ser marcada expressamente na Seção 4 desta Etapa 5, acompanhada da documentação exigida no edital.

## Próxima etapa

- [Conclusão e Pagamentos](pagamento-da-taxa.md)
