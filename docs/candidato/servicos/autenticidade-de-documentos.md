# Autenticidade de Documentos

Os documentos oficiais de **Inscrição**, **Protocolo de Recurso Administrativo** e **Cartão de Confirmação de Prova** emitidos na Área do Candidato possuem uma **Chave de Autenticação Digital (SHA-256)** de 32 caracteres que permite comprovar sua veracidade publicamente, sem login.

## Onde emitir e validar seus documentos

1. **Comprovante Oficial de Inscrição:** em [Minhas Inscrições](../inscricao/acompanhamento-e-comprovante.md), clique em **Comprovante**. A chave SHA-256 aparece na caixa tracejada no rodapé do PDF.
2. **Comprovante de Protocolo de Recurso:** em [Recursos → Meus Protocolos](../etapas/recursos.md), clique em **Comprovante**. Além do PDF, a página web do comprovante traz o atalho direto **Validar autenticidade**.
3. **Cartão de Confirmação de Prova:** em [Minhas Inscrições](../inscricao/acompanhamento-e-comprovante.md), após a publicação oficial do ensalamento e a ativação da disponibilização dos cartões, emita o cartão em PDF e consulte a chave no rodapé do documento.
4. **Como validar:** acesse o autenticador público (link **Verificar Autenticidade** no Portal Público ou o endereço indicado no rodapé do documento) e informe a chave e/ou o protocolo.

<div class="areman-tela" data-guia="cand-autenticidade" data-guia-titulo="Validar Autenticidade de Comprovante Oficial">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/autenticidade.html" data-src="../../../telas/candidato/autenticidade.html" title="Consulta no Autenticador Público de Documentos" style="height: 820px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo local. Teste com INS-2026-DEMO01, DEMO-2026-AREM-0001-SIMU-LACA-0000-TEST ou REC-000001.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Pontos importantes

- O nome e o CPF do candidato são exibidos de forma parcialmente mascarada (LGPD), sem expor dados sensíveis, anexos ou decisões não publicadas.
- O **Comprovante de Pagamento em PDF** não possui consulta no autenticador público `/autenticidade`, e os comprovantes atuais não utilizam QR Code.
- Para consultar todas as regras detalhadas, estados de retorno e limites de consulta do serviço público, acesse a página principal em [Portal Público — Autenticidade de Documentos](../../portal/autenticidade-de-documentos.md).
