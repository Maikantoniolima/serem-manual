# Pagamentos

No menu **Acompanhamento → Pagamentos** (e também logo após finalizar a inscrição na tela de **Conclusão**), você acompanha todas as cobranças vinculadas às suas inscrições, realiza pagamentos no ambiente seguro do PagBank, emite boleto bancário direto (quando habilitado), monitora confirmações e baixa comprovantes de quitação.

## 1. Visão geral da Central Meus Pagamentos

Na tela **Pagamentos**, você encontra:

- **Botões superiores:** **Minhas Inscrições** (atalho para suas candidaturas) e **Ajuda** (atalho para a Central de Suporte).
- **4 indicadores financeiros:**
  - **Total de Cobranças** (*Inscrições com taxa*): quantidade de inscrições elegíveis pagas ou com taxa pendente (inscrições em rascunho sem histórico financeiro, isentas ou gratuitas não entram nessa contagem);
  - **Confirmados** (*Taxas compensadas*): quantidade de cobranças já com status `PAGO`;
  - **Pendentes** (*Aguardando pagamento*): quantidade de cobranças de inscrições finalizadas ainda em aberto;
  - **Valor Pendente** (*Total a quitar*): soma em reais das taxas pendentes elegíveis.

!!! info "Somente inscrições finalizadas liberam pagamento"
    - Inscrições ainda em **Rascunho** não aparecem como cobranças disponíveis na Central Meus Pagamentos nem liberam links de pagamento, PIX ou boleto. Conclua primeiro todas as etapas e finalize sua inscrição.
    - Caso exista um **pagamento histórico confirmado** vinculado a uma inscrição posteriormente **Cancelada**, **Indeferida** ou em situação irregular, o registro financeiro permanece visível na tela como **Registro histórico** para transparência e consulta, sem botões para gerar novas cobranças.

<div class="areman-tela" data-guia="cand-pagamentos" data-guia-titulo="Acompanhar e Pagar a Taxa de Inscrição">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/pagamentos.html" data-src="../../../telas/candidato/pagamentos.html" title="Central Meus Pagamentos — Cobrança Pendente" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (inscrição com taxa pendente). Nenhum pagamento real é processado.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 2. Monitoramento automático de pagamento

Sempre que você possuir ao menos uma cobrança pendente, o sistema exibe o aviso:

> **Já efetuou o pagamento via Pix ou Cartão?**  
> *Se você já realizou o pagamento, aguarde a confirmação. O sistema verificará automaticamente a situação junto ao PagBank sem a necessidade de recarregar a página.* (`Monitorando em tempo real`)

- **Como funciona na prática:** ao abrir a tela **Pagamentos**, o sistema concilia automaticamente cobranças recentes junto ao PagBank e, enquanto a aba permanece visível no navegador, verifica atualizações de status automaticamente a cada 25 segundos. Assim que a confirmação chega, a tela exibe *"Pagamento confirmado com sucesso!"* e atualiza os indicadores.
- **PIX e Cartão de Crédito:** monitorados via integração PagBank; a confirmação costuma ser refletida logo após a aprovação do pagamento.
- **Boleto Bancário:** depende do processamento e compensação da rede bancária (o sistema não define um prazo fixo de compensação).
- **Quando procurar o suporte:** se um pagamento via PIX/cartão continuar pendente após algumas horas ou se um boleto pago dentro do vencimento não compensar após o prazo bancário regular, abra um chamado em [Suporte](../comunicacao/suporte-e-chamados.md) na categoria **Pagamento** anexando o comprovante.

## 3. Filtros e busca de cobranças

Use o campo de busca (por protocolo, processo ou edital) e as **7 pílulas de filtro**:

| Filtro | O que exibe |
|---|---|
| **Todos** | Todas as suas inscrições (incluindo pagas, pendentes, isentas e canceladas) |
| **Pendentes** | Inscrições ativas (não canceladas) aguardando pagamento da taxa |
| **Pagos** | Inscrições com taxa confirmada (`PAGO`) |
| **Em processamento** | Cobranças em processamento ou em análise no gateway PagBank |
| **Vencidos** | Inscrições não pagas e não isentas cujo prazo limite de pagamento expirou ou cujo checkout expirou |
| **Isentos** | Inscrições gratuitas ou com isenção deferida/concedida (`ISENTO`) |
| **Cancelados** | Inscrições canceladas (`status = CANCELADA` ou `status_pagamento = CANCELADO`) |

## 4. Detalhes de uma cobrança e tela de Conclusão

- **Na listagem de Pagamentos:** cada cobrança pendente de inscrição finalizada dentro do prazo financeiro exibe os botões **Pagar** (reutiliza sessão PagBank válida por até 30 minutos), **Novo Link** (gera nova sessão quando o link anterior expirou) e o ícone de olho para abrir os **Detalhes da Cobrança** (com linha do tempo e histórico de tentativas anteriores). Após a confirmação (`PAGO`), fica disponível o botão **Comprovante PDF**.
- **Na tela de Conclusão da Inscrição:** ao abrir a tela de conclusão após finalizar a inscrição, o sistema exibe o resumo da candidatura, o protocolo definitivo e os botões de pagamento sem criar cobranças automaticamente apenas pelo carregamento da página. A cobrança (checkout PagBank PIX/Cartão ou **Boleto Bancário Direto** <span class="doc-tag doc-tag--cond">Condicional</span>, que exige endereço residencial completo em [Meu Cadastro](../primeiros-passos/meu-cadastro.md)) só é gerada quando você aciona explicitamente o botão de pagamento. Também fica disponível o botão **Já realizou o pagamento? Atualizar situação agora**.
- **Prazo de pagamento após encerramento das inscrições:** se sua inscrição foi finalizada dentro do prazo, o pagamento continua liberado até a data e hora limite financeira definida no edital (horário de Manaus), mesmo após o fechamento de novas inscrições.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/conclusao-pagamento.html" data-src="../../../telas/candidato/conclusao-pagamento.html" title="Tela Conclusão da Inscrição e Meios de Pagamento" style="height: 860px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (checkout PagBank e Boleto Direto). Nenhuma cobrança real é gerada.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 5. Alteração de pagamento pendente para isento (isenção administrativa)

Quando sua inscrição foi finalizada com taxa pendente (`AGUARDANDO PAGAMENTO`), mas posteriormente a comissão concede **isenção administrativa**, ocorre a seguinte transição real no sistema:

### Antes da intervenção administrativa

- A inscrição consta como **Aguardando pagamento**, exibindo cobrança pendente na tela **Pagamentos** (acima), somando `1` em **Total de Cobranças**, `1` em **Pendentes** e o valor da taxa em **Valor Pendente**;
- O Comprovante Oficial exibe `AGUARDANDO PAGAMENTO`.

### Depois da concessão administrativa de isenção

1. **Cobrança anterior:** o registro original de cobrança pendente **não é excluído** — seu status interno muda para `CANCELADO` e o sistema tenta inativar o checkout pendente no PagBank.
2. **Situação da inscrição:** passa imediatamente para **`ISENTO`** (`Isento / Gratuito`).
3. **Indicadores de Meus Pagamentos:** **Total de Cobranças** diminui em `1`, **Pendentes** diminui em `1`, **Valor Pendente** reduz o valor da taxa (zerando, se não houver outras taxas pendentes), **Confirmados** não muda e o banner de monitoramento deixa de aparecer quando `Pendentes = 0`.
4. **Filtros:** a inscrição sai de **Pendentes** e passa a aparecer em **Todos** e em **Isentos** (ela **não** aparece no filtro **Cancelados**, pois a inscrição continua ativa). Os botões **Pagar** e **Novo Link** desaparecem da listagem.
5. **Linha do tempo, Comprovante e Pendências:** no [Painel](../painel.md), a Etapa 2 avança para **Isenção de Taxa Confirmada**; o [Comprovante Oficial](acompanhamento-e-comprovante.md#comprovante-oficial-de-inscricao-pdf) passa a exibir `ISENTO / GRATUITO`; e, caso a comissão tenha marcado comprovantes de isenção, você recebe notificação/e-mail e vê os arquivos solicitados em [Pendências](homologacao-e-pendencias.md).

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/pagamentos-isento.html" data-src="../../../telas/candidato/pagamentos-isento.html" title="Central Meus Pagamentos Após Concessão de Isenção Administrativa" style="height: 820px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios: após isenção administrativa, a cobrança pendente sai dos contadores e a inscrição exibe ISENTO.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 6. Prazo de solicitação de isenção encerrado

Diferencie claramente as três situações relacionadas à isenção da taxa:

- **Solicitação normal dentro do prazo:** enquanto a janela de isenção do edital estiver aberta, a Etapa 5 exibe a opção **Solicitar Isenção de Taxa** com as hipóteses e documentos exigidos ([Etapa 5](etapa-5-confirmacao-isencao-e-finalizacao.md)).
- **Solicitação indisponível por encerramento do prazo:** após a data e hora limite de isenção do edital, a Etapa 5 exibe o alerta âmbar **Prazo de Solicitação de Isenção Encerrado** (*"O período para solicitação de isenção da taxa encerrou em DD/MM/AAAA às HH:mm. Para confirmar sua candidatura, prossiga com o pagamento da taxa."*) e mantém disponível apenas o pagamento regular. (Se o período ainda não tiver começado, exibe **Período de Solicitação de Isenção em Breve**.)
- **Intervenção administrativa excepcional:** a concessão administrativa de isenção é uma prerrogativa excepcional da comissão (ex.: decisão administrativa ou judicial) e **não** constitui direito automático de solicitar isenção após o encerramento do prazo do edital.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/etapa5-isencao-encerrada.html" data-src="../../../telas/candidato/etapa5-isencao-encerrada.html" title="Etapa 5 com Alerta de Prazo de Solicitação de Isenção Encerrado" style="height: 860px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (alerta exibido na Seção 4 quando o prazo de isenção está encerrado).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 7. Regras de pagamento após indeferimento de isenção e estorno

- **Isenção indeferida:** a situação financeira passa automaticamente para `PENDENTE`, liberando os botões **Pagar** e **Novo Link** até a data limite de pagamento do edital.
- **Estorno e reembolso:** não existe botão para solicitar estorno diretamente na Central de Pagamentos (`ESTORNADO` na tabela é apenas informativo quando processado pela administração/PagBank). Em caso de pagamento em duplicidade, abra chamado na categoria **Pagamento** em [Suporte](../comunicacao/suporte-e-chamados.md). A solicitação direta de cancelamento com chave PIX pelo candidato existe apenas durante a [Alteração de inscrição (Reescolha Excepcional)](alteracao-de-inscricao.md).

## Veja também

- [Minhas Inscrições e Comprovante](acompanhamento-e-comprovante.md)
- [Pendências](homologacao-e-pendencias.md)
- [Entenda os status do sistema](../status-do-sistema.md)
- [Solução de problemas: Isenção e pagamentos](../solucao-de-problemas/isencao-e-pagamentos.md)
