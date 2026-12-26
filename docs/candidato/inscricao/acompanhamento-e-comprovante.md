# Minhas Inscrições

Em **Visão Geral → Minhas Inscrições**, você acompanha todos os seus rascunhos e inscrições finalizadas, consulta os detalhes completos em 5 abas, acessa o comprovante oficial em PDF, verifica solicitações de reenvio documental e acompanha eventuais autorizações de alteração de escolhas.

## 1. Listagem de Minhas Inscrições

1. No menu lateral esquerdo, clique em **Minhas Inscrições**.
2. Use os filtros de busca (protocolo, processo ou edital), ano e situação da inscrição.
3. No cartão de cada inscrição, utilize as ações disponíveis conforme o status:
   - **Continuar Inscrição:** retoma um rascunho na próxima etapa pendente (enquanto o prazo do edital estiver aberto).
   - **Ver Detalhes:** abre a visão completa da inscrição em 5 abas.
   - **Comprovante:** emite o **Comprovante Oficial de Inscrição em PDF** com protocolo e chave SHA-256.
   - **Ir para Pagamento:** exibido quando há taxa pendente dentro do prazo.
   - **Cartão de Confirmação** <span class="doc-tag doc-tag--cond">Condicional</span>: exibido quando o ensalamento da prova está publicado vigente, a disponibilização dos cartões foi ativada dentro da janela configurada e sua inscrição permanece elegível e convocada.
   - **Resultado da Prova** <span class="doc-tag doc-tag--cond">Condicional</span>: exibido após publicação oficial pelo edital.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/minhas-inscricoes.html" data-src="../../../telas/candidato/minhas-inscricoes.html" title="Tela Minhas Inscrições" style="height: 760px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 2. Detalhes da Inscrição (5 abas)

Ao clicar em **Ver Detalhes**, a inscrição abre sempre na aba **1. Resumo** e disponibiliza 5 abas:

1. **1. Resumo:** situação geral da inscrição (`Finalizada`, `Em análise`, `Com pendência`, `Homologada`, `Indeferida` ou `Cancelada`), situação documental, situação financeira, dados de identificação e ordem de preferência das instituições.
2. **2. Documentos:** seção **Documentos Submetidos na Inscrição**, organizada em **Documentação Geral Obrigatória** (incluindo documentos de isenção quando houver), **Comprovação de Modalidade de Cota**, **Documentação Específica do Programa** e **Bonificações e Pontuação Adicional**. Quando um arquivo estiver em **Reenvio Solicitado**, o botão **Enviar Documento** / **Enviar Nova Versão** aparece diretamente nessa aba.
3. **3. Pagamento:** resumo financeiro e atalho para **Pagamentos**.
4. **4. Histórico:** linha do tempo dos eventos auditáveis da inscrição (incluindo homologação, reavaliação, retificações de reescolha e eventos complementares de bonificação).
5. **5. Mensagens:** chamados de suporte vinculados a esta inscrição.

<div class="areman-tela" data-guia="cand-detalhes-inscricao" data-guia-titulo="Acompanhar Detalhes da Inscrição (5 Abas)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/detalhes-inscricao.html" data-src="../../../telas/candidato/detalhes-inscricao.html" title="Tela Detalhes da Inscrição" style="height: 840px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 3. Comprovante Oficial de Inscrição (PDF) {#comprovante-oficial-de-inscricao-pdf}

Ao clicar em **Comprovante**, o sistema gera o documento oficial em formato A4 contendo:

1. **Cabeçalho institucional** e selo *Via do Candidato*;
2. **Protocolo Oficial**, **Data e Hora de Registro** e **Situação Cadastral**;
3. **1. Identificação do Candidato** (nome, CPF, data de nascimento, e-mail, telefone e CRM);
4. **2. Opção de Especialidade e Modalidade de Concorrência**;
5. **3. Ordem de Preferência das Instituições Ofertantes**;
6. **4. Documentação Comprobatória Vinculada** (quando houver arquivos enviados, listando tipo, nome do arquivo, versão e data);
7. **5. Situação Financeira da Inscrição** (`Status Financeiro`, `Valor da Taxa` e `Vencimento`);
8. **Declaração e Chave de Autenticação Digital (SHA-256)** de 32 caracteres com o endereço do [Autenticador Público de Documentos](../servicos/autenticidade-de-documentos.md).

### Diferenças no Comprovante conforme a situação financeira

| Situação Financeira | Status exibido no PDF | Observação |
|---|---|---|
| **Pendente** | `AGUARDANDO PAGAMENTO` | Exibe o valor da taxa e o vencimento |
| **Isenção em análise (Etapa 5)** | `AGUARDANDO PAGAMENTO` | Enquanto aguarda julgamento da comissão, o PDF ainda exibe `AGUARDANDO PAGAMENTO` |
| **Paga** | `PAGO / LIQUIDADO` *(ou `PAGAMENTO CONFIRMADO` na impressão web)* | Reflete a quitação confirmada |
| **Isenta ou gratuita** | `ISENTO / GRATUITO` | Reflete a gratuidade ou isenção deferida/concedida administrativamente |

Veja abaixo exemplos reais sanitizados do Comprovante Oficial nos três estados financeiros:

#### Exemplo 1 — Comprovante com pagamento pendente (`AGUARDANDO PAGAMENTO`)

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/comprovante-pendente.html" data-src="../../../telas/candidato/comprovante-pendente.html" title="Comprovante Oficial — Aguardando Pagamento" style="height: 860px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Documento demonstrativo sanitizado (situação financeira: AGUARDANDO PAGAMENTO).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

#### Exemplo 2 — Comprovante com taxa paga (`PAGO / LIQUIDADO`)

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/comprovante-pago.html" data-src="../../../telas/candidato/comprovante-pago.html" title="Comprovante Oficial — Pago / Liquidado" style="height: 860px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Documento demonstrativo sanitizado (situação financeira: PAGO / LIQUIDADO).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

#### Exemplo 3 — Comprovante com isenção confirmada (`ISENTO / GRATUITO`)

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/comprovante-isento.html" data-src="../../../telas/candidato/comprovante-isento.html" title="Comprovante Oficial — Isento / Gratuito" style="height: 860px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Documento demonstrativo sanitizado (situação financeira: ISENTO / GRATUITO).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 4. Cartão de Confirmação de Prova (PDF) <span class="doc-tag doc-tag--cond">Condicional</span>

Quando o ensalamento da sua prova for publicado oficialmente pela coordenação, a disponibilização dos cartões estiver ativada dentro da janela configurada (fuso oficial `America/Manaus`) e sua inscrição permanecer elegível e convocada, a ação de download do **Cartão de Confirmação de Prova (PDF)** fica disponível diretamente em **Minhas Inscrições**.

O documento é gerado sob demanda em PDF e informa nome (respeitando o nome social quando informado), CPF, protocolo, processo seletivo, edital, programa, modalidade da prova, instituição de 1ª preferência, local, endereço, bloco, andar, sala, ordem na sala, data, horários de abertura/fechamento dos portões, início e término da prova (incluindo o **término individual** quando houver tempo adicional deferido em atendimento especial), além da **Chave de Autenticação Digital (SHA-256)** verificável em [Autenticidade de Documentos](../servicos/autenticidade-de-documentos.md).

- **Retificação oficial:** se a coordenação publicar uma versão retificada, a versão anterior passa a constar como substituída — baixe novamente o cartão atualizado.
- **Suspensão, cancelamento ou perda de elegibilidade:** o download do cartão é bloqueado imediatamente.
- **Encerramento da janela de download:** caso a coordenação defina uma data de encerramento e esse prazo termine, novos downloads são encerrados, mas o PDF já baixado por um candidato validamente convocado continua autêntico no autenticador público.

## 5. Alteração de Inscrição (Reescolha Excepcional) <span class="doc-tag doc-tag--cond">Condicional</span>

Inscrições finalizadas não podem ser editadas diretamente pelo candidato. Quando a comissão autoriza uma alteração excepcional de escolhas, um aviso em destaque aparece no **Painel**, em **Minhas Inscrições**, em **Pendências** e nos **Detalhes** com o botão **Alterar Minhas Escolhas**. Consulte o guia completo em [Alteração de inscrição](alteracao-de-inscricao.md).

## Veja também

- [Alteração de inscrição](alteracao-de-inscricao.md)
- [Autenticidade de documentos](../servicos/autenticidade-de-documentos.md)
- [Pagamentos](pagamento-da-taxa.md)
- [Pendências](homologacao-e-pendencias.md)
