# Procedimentos — Comunicação

## 1. Candidato ou avaliador informa que não recebeu um e-mail

### Diferença técnica obrigatória
| Conceito | O que o AREMAN consegue comprovar |
|---|---|
| **Envio (`ACEITO`)** | O provedor de envio (SendPulse ou SMTP secundário) recebeu e aceitou a mensagem para transmissão. |
| **Entrega na caixa de entrada** | Depende do servidor de destino do usuário (filtros anti-spam, caixa cheia ou bloqueio do domínio). `ACEITO` **não garante** entrega na caixa principal. |
| **Abertura registrada** | Depende de o cliente de e-mail carregar imagens remotas; pode ter falsos positivos (pré-carregamento) e falsos negativos (imagens bloqueadas). |
| **Leitura humana** | Não pode ser garantida tecnicamente por nenhum sistema de e-mail. |

### Onde verificar e como resolver
1. Acesse **Portal e Comunicação → E-mails e Campanhas → Fila de E-mails**.
2. Busque pelo endereço do destinatário nas 3 sub-abas:
   - **Fila (`PENDENTE` / `ENVIANDO`):** aguarde o ciclo automático ou clique em **Processar Lote Manual** (até 15 itens).
   - **Histórico (`ACEITO`):** confirme se o e-mail de destino está correto (sem erro de digitação) e oriente o usuário a checar **Spam / Lixo Eletrônico / Promoções**.
   - **Falhas (`FALHA` / `INCERTO`):**
     - Se **`FALHA`:** verifique os provedores em [Configurações → Integrações](../../administracao/configuracoes.md) e acione **Reenviar**.
     - Se **`INCERTO`:** o sistema **nunca reenvia automaticamente** para evitar duplicidade; confirme com o destinatário antes de qualquer novo disparo.
3. Se o e-mail estava cadastrado incorretamente, corrija primeiro o cadastro ([Cadastro e acesso](cadastro-e-acesso.md)) e reenvie a comunicação.

### Demonstração interativa

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-emails.html" data-src="../../../../telas/administrador/admin-emails.html" title="Módulo E-mails e Campanhas" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 2. Problemas em campanhas, templates e notificações
- **Destinatário não aparece na campanha:** se a campanha for do tipo **`INFORMATIVA`**, candidatos que ativaram opt-out são excluídos automaticamente pela regra LGPD. Para avisos obrigatórios do certame (convocações, prazos críticos), utilize campanha **`OPERACIONAL`**.
- **Campanha bloqueada acima de 5.000 destinatários ou erro `audience_hash`:** segmente por edital/programa/status para ficar dentro do teto de 5.000 e atualize a prévia antes de confirmar o disparo.
- **Template sem variável esperada:** confira se o marcador utilizado consta na lista fechada (whitelist) daquele template.
- **Notificação ou e-mail não aparece após uma ação administrativa:** confira na [Matriz de eventos de comunicação](../../portal-e-comunicacao/emails-e-campanhas.md) se a operação dispara e-mail automático. Decisões como **homologar/indeferir inscrição**, **deferir/indeferir pedido de isenção**, **aprovar documento**, **publicar notas da Prova Teórica** e **fechar apuração** atualizam o portal sem envio automático de e-mail — nesses casos, crie uma campanha `OPERACIONAL` ou `INFORMATIVA` se precisar notificar os inscritos.
