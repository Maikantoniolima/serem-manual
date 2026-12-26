# Autenticidade de Documentos

O **Autenticador Público de Documentos** permite que qualquer candidato, instituição ou órgão conferente verifique, sem necessidade de login, se um comprovante oficial emitido pelo sistema AREMAN é autêntico e corresponde aos registros oficiais do processo seletivo.

## O que é a autenticação digital

Ao finalizar uma inscrição ou protocolar um recurso administrativo, o sistema gera automaticamente uma **Chave de Autenticação Digital (SHA-256)** de 32 caracteres hexadecimais, exibida em 8 blocos de 4 caracteres separados por hífen (por exemplo: `DEMO-2026-AREM-0001-SIMU-LACA-0000-TEST`).

## Quais documentos possuem chave verificável

**Três tipos de documentos oficiais** possuem chave gravada e consultável no autenticador público:

1. **Comprovante Oficial de Inscrição** (emitido em **Minhas Inscrições → Comprovante** ou na tela de Conclusão);
2. **Comprovante Oficial de Protocolo de Recurso Administrativo** (emitido em **Recursos → Meus Protocolos → Comprovante**);
3. **Cartão de Confirmação de Prova** (emitido em **Minhas Inscrições → Cartão de Confirmação** após publicação oficial do ensalamento e ativação da disponibilização dos cartões).

!!! note "Documentos sem consulta no autenticador público e QR Code"
    - O **Comprovante de Pagamento em PDF** apresenta um código interno de 24 caracteres denominado *Autenticação Eletrônica*, porém esse código **não é consultável** no autenticador público `/autenticidade`.
    - Os comprovantes oficiais atuais **não possuem QR Code** — a validação é realizada digitando a chave SHA-256 e/ou o número do protocolo no endereço oficial `/autenticidade`.

## Onde localizar a chave de autenticação

- **No Comprovante Oficial de Inscrição (PDF ou impressão):** na caixa tracejada no rodapé do documento, identificada como **Chave de Autenticação Digital (SHA-256)**.
- **No Comprovante de Protocolo de Recurso:** na caixa tracejada do rodapé do PDF e também na tela web de comprovante (que traz o link direto **Validar autenticidade** com a chave pré-preenchida).
- **No Cartão de Confirmação de Prova (PDF):** no bloco de autenticidade no rodapé do cartão, vinculado à versão oficial publicada do ensalamento.

## Como consultar a autenticidade

1. Acesse o **Autenticador Público** (pelo link **Verificar Autenticidade** no Portal Público ou pelo endereço exibido no rodapé do comprovante).
2. Informe a **Chave de Autenticação Digital (SHA-256)** (aceita com ou sem hífens, sem diferenciar maiúsculas de minúsculas) e/ou o **Protocolo** (`INS-...` ou `REC-...`). O formulário aceita somente a chave, somente o protocolo ou ambos juntos para validação cruzada.
3. Clique em **Verificar Autenticidade**.

<div class="areman-tela" data-guia="cand-autenticidade" data-guia-titulo="Validação Pública de Autenticidade de Documentos">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../telas/candidato/autenticidade.html" data-src="../../telas/candidato/autenticidade.html" title="Autenticador Público de Documentos" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo local (não consulta o ambiente de produção). Teste com o protocolo INS-2026-DEMO01, a chave DEMO-2026-AREM-0001-SIMU-LACA-0000-TEST ou o protocolo REC-000001.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Como interpretar o resultado da consulta

### 1. Documento localizado (`DOCUMENTO OFICIAL AUTÊNTICO E VÁLIDO`)

Exibe cartão verde confirmando a autenticidade com:

- Tipo de documento verificado (**Comprovante Oficial de Inscrição**, **Comprovante Oficial de Protocolo de Recurso Administrativo** ou **Cartão de Confirmação de Prova**);
- **Protocolo Oficial**, **Chave SHA-256 Confirmada**, **Processo Seletivo**, **Edital**, **Programa / Especialidade** e **Data e Hora de Registro**;
- **Situação Registrada:**
  - Para **Inscrição:** `Inscrição Confirmada e Paga`, `Inscrição Confirmada com Isenção Deferida`, `Inscrição Registrada (Isenção em Análise)`, `Inscrição Registrada (Aguardando Pagamento)`, `Inscrição Registrada Regularmente` ou `Inscrição Cancelada`.
  - Para **Recurso:** `Protocolo Recebido`, `Em Triagem`, `Em Análise pela Comissão` (inclusive quando julgado mas ainda não publicado), `Aguardando Comparecimento`, `Decisão Publicada` ou `Encerrado`.
  - Para **Cartão de Confirmação de Prova:** indica se a convocação está **vigente** (exibindo versão oficial atual, local, sala, data e horários — inclusive após o encerramento da janela de download, desde que a convocação continue válida) ou se o cartão foi **substituído por retificação oficial**, **suspenso cautelarmente**, **cancelado oficialmente** ou **invalidado por perda de elegibilidade** da inscrição.
- **Proteção de dados (LGPD):** o nome e o CPF do titular aparecem parcialmente mascarados (por exemplo, `M****** S**** O*******` e `***.456.789-**`). E-mail, telefone, endereço, anexos e o conteúdo integral do recurso nunca são exibidos publicamente.

### 2. Documento não localizado ou chave inválida

Quando a chave tiver formato incorreto, não corresponder a nenhum registro oficial ou divergir do protocolo informado, o sistema exibe o cartão vermelho **Documento Não Localizado ou Chave Inválida** (*"Nenhum registro oficial foi localizado para a chave de autenticação ou protocolo informado..."*).

### 3. Campos vazios ou excesso de consultas

- Se clicar em verificar sem preencher nenhum campo, o sistema exibe o aviso *"Informe a Chave de Autenticação Digital ou o Protocolo para consultar."*
- Por segurança, há limite de **30 consultas por minuto por IP**. Se ultrapassado, aguarde alguns instantes antes de consultar novamente.

## Veja também

- [Minhas Inscrições e Comprovante Oficial](../candidato/inscricao/acompanhamento-e-comprovante.md)
- [Recursos Administrativos](../candidato/etapas/recursos.md)
- [Solução de problemas: Inscrições](../candidato/solucao-de-problemas/inscricoes.md)
