# Procedimentos — Documentos

## 1. Documento ilegível, incorreto ou incompleto (Recusar vs Solicitar Reenvio)

### Situação
Durante a conferência documental de uma inscrição, a equipe identifica um comprovante ilegível, cortado, vencido ou divergente do tipo de documento exigido.

### Diferença crítica entre as duas ações
| Ação administrativa | Efeito na Área do Candidato | Quando usar |
|---|---|---|
| **Solicitar Reenvio** (`REENVIO_SOLICITADO`) | Abre botão de envio de nova versão inline em **Pendências** e **Detalhes da Inscrição**, mantendo a versão anterior no histórico. | Quando o edital/cronograma ainda permite regularização pelo candidato. |
| **Recusar** (`RECUSADO`) | Marca o documento como indeferido **sem abrir reenvio direto**; o candidato só poderá contestar via módulo **Recursos** (se houver prazo). | Quando o documento não atende ao requisito do edital e não cabe mais substituição simples. |

### Onde verificar
**Processos Seletivos → Inscrições → [Ficha da Inscrição] → Aba Documentos**.

### O que conferir antes de agir
1. Abra o arquivo para conferir legibilidade, nome do candidato, datas e assinatura/autenticidade.
2. Verifique se você está analisando a **versão atual** (`versao_atual = 1`).
3. Confirme se o prazo de regularização documental ainda está aberto.

### Permissões necessárias
Perfil `ADMIN` ou operador com permissão de análise documental.

### Como resolver
1. Na aba **Documentos** da ficha da inscrição, clique em **Visualizar** para inspecionar o PDF/imagem (no ambiente demonstrativo, confira o PDF de exemplo [historico-escolar-graduacao-demo.pdf](../../../assets/documentos-demo/historico-escolar-graduacao-demo.pdf)).
2. Escolha a ação adequada:
   - **Aprovar (`APROVADO`):** quando o documento atende integralmente ao edital.
   - **Solicitar Reenvio (`REENVIO_SOLICITADO`):** informe um parecer objetivo explicando exatamente o que precisa ser corrigido (ex.: *"Enviar frente e verso legíveis em único PDF"*).
   - **Recusar (`RECUSADO`):** registre a justificativa formal obrigatória.
3. Após o candidato enviar a nova versão, ela aparecerá como versão atual (`v2`, `v3`...) com status `PENDENTE` para nova conferência.

### Demonstração interativa

<div class="areman-tela" data-guia="admin-reenvio-documento" data-guia-titulo="Solicitação de Reenvio Documental">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-inscricao-detalhe.html" data-src="../../../../telas/administrador/admin-inscricao-detalhe.html" title="Ficha da Inscrição — Solicitação de Reenvio Documental" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Impacto no candidato e Comunicações geradas
- Em `REENVIO_SOLICITADO`, gera pendência na [Central de Pendências](../../../candidato/inscricao/homologacao-e-pendencias.md) e enfileira e-mail transacional (`ALTA`). No acompanhamento do envio (`SendPulse`), `1 check` indica aceitação/entrega ao servidor e `2 checks` indica evento técnico de abertura — que não garante leitura humana nem deve ser usado isoladamente para indeferimento sem conferir o status na ficha.
- Já a ação **`RECUSADO`** (recusa definitiva sem pedir reenvio) **não envia e-mail automático**, atualizando apenas o status na ficha do candidato.
- Enquanto houver documento obrigatório `PENDENTE`, `REENVIO_SOLICITADO` ou `RECUSADO` (exceto documentos do escopo `ISENCAO` e `BONIFICACAO`), o checklist bloqueia a homologação da inscrição.

### Modelo sugerido de resposta ao chamado

!!! tip "Sugestão editorial de atendimento (não é template oficial cadastrado no sistema)"
    ```text
    Olá. Analisamos o documento vinculado à sua inscrição e registramos uma solicitação de reenvio para regularização. Acesse a Área do Candidato → Pendências, leia a orientação registrada no item e envie o novo arquivo legível (PDF, JPG ou PNG) dentro do prazo estabelecido.
    ```

---

## 2. Outras situações documentais frequentes

- **Candidato atualizou documento em "Meus Documentos" (perfil), mas a inscrição continua com a versão antiga:** comportamento **normal e intencional** do sistema. Alterações em **Meus Documentos** não sobrescrevem retroativamente documentos já vinculados a inscrições finalizadas. Para atualizar o documento da inscrição, a administração precisa registrar **Solicitar Reenvio** naquela inscrição.
- **Documento aprovado ou recusado por engano:** utilize a ação de revisão documental disponível na ficha da inscrição registrando justificativa obrigatória (toda reversão fica gravada em **Auditoria**). **Nunca exclua arquivos diretamente fora dos mecanismos autorizados.**
- **Arquivo não abre ou está corrompido:** verifique se o documento possui cópia no Backup Externo em [Configurações → Armazenamento e Arquivos](../../administracao/configuracoes.md) (restauração isolada com justificativa ≥ 5 caracteres) ou solicite reenvio ao candidato.
