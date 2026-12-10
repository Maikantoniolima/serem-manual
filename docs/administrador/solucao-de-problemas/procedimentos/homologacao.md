# Procedimentos — Homologação

## 1. Diferença entre os 5 estados de evolução da inscrição

Uma dúvida recorrente de candidatos e operadores é confundir finalização ou pagamento com homologação. Cada estado representa um marco distinto:

| Marco | O que significa | Onde verificar |
|---|---|---|
| **1. Finalização da inscrição** | Candidato concluiu as 5 etapas e clicou em finalizar (saiu de `RASCUNHO`). | Status da inscrição (`ENVIADA` / `AGUARDANDO_PAGAMENTO`). |
| **2. Regularidade financeira** | Taxa quitada via PagBank (`PAGO`), isenção deferida (`ISENTO`) ou edital gratuito (`DISPENSADO`). | Aba **Financeiro** / módulo **Pagamentos**. |
| **3. Regularidade documental** | Todos os documentos obrigatórios (pessoais, formação, cota, isenção) com status `APROVADO` na versão atual. | Aba **Documentos** da inscrição. |
| **4. Homologação** | Deferimento administrativo formal atestando que o candidato cumpriu todos os requisitos de inscrição (8 verificações). | Checklist de Homologação em **Inscrições**. |
| **5. Aprovação acadêmica** | Desempenho na Prova Teórica, Avaliação Curricular e classificação final no edital. | **Prova Teórica**, **Avaliação Curricular** e **Apuração de Resultados**. |

## 2. Inscrição bloqueada para homologação (Checklist de 8 verificações)

### Situação
O botão **Homologar Inscrição** aparece desabilitado ou retorna impedimento na ficha da inscrição.

### Onde verificar e como desbloquear cada impedimento
Acesse **Processos Seletivos → Inscrições → [Ficha da Inscrição] → Aba Resumo / Checklist**:

1. **Pagamento pendente (`AGUARDANDO_PAGAMENTO`):** conciliar cobrança em [Pagamentos](pagamentos.md) ou concluir análise de isenção em [Isenções e bonificações](isencoes-e-bonificacoes.md).
2. **Isenção confirmada, mas documento pendente:** aguardar envio do comprovante pelo candidato e aprová-lo na aba **Documentos**.
3. **Documento obrigatório pendente, recusado ou em reenvio:** conferir na aba **Documentos** ([Procedimento de Documentos](documentos.md)).
4. **Cota aguardando análise:** validar autodeclaração/laudo exigido pela modalidade de cota.
5. **Bonificação aguardando comprovação:** verificar se a bonificação foi deferida ou se o comprovante está pendente.
6. **Candidato realizou alteração após reescolha excepcional:** toda reescolha substancial exige nova conferência documental antes de re-homologar.

### Demonstração interativa

<div class="areman-tela" data-guia="admin-homologacao" data-guia-titulo="Homologação de Inscrição">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-inscricao-detalhe.html" data-src="../../../../telas/administrador/admin-inscricao-detalhe.html" title="Ficha da Inscrição — Homologação Administrativa" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 3. Inscrição homologada ou indeferida incorretamente

- **Como resolver:** abra a ficha da inscrição, revise o checklist e aplique a alteração formal de decisão registrando a **justificativa obrigatória**. A mudança é gravada em **Auditoria** e notifica o candidato.
!!! tip "Sugestão editorial de atendimento (não é template oficial cadastrado no sistema)"
    ```text
    Olá. Após revisão administrativa do seu protocolo SUP-000001, atualizamos a situação de homologação da inscrição INS-2026-DEMO01. Acompanhe o status atualizado e o comprovante na Área do Candidato → Minhas Inscrições.
    ```
