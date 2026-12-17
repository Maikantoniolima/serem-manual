# E-mails e Notificações

O sistema AREMAN utiliza **três canais distintos** para manter você informado durante o processo seletivo. Nem todo acontecimento envia e-mail — por isso, é fundamental entender a diferença entre eles:

1. **Faixa superior de avisos e notificações internas:** avisos institucionais ativos para candidatos aparecem em uma **faixa única no topo da tela** (acima de todo o cabeçalho e menu lateral, exibindo 1 aviso por vez com alternância e botão `×` para dispensar), além de ficarem listados junto às mensagens individuais no ícone do sino na barra superior e na tela [Mensagens](../comunicacao/mensagens-e-comunicados.md) (somente leitura).
2. **Alertas do Painel e Central de Pendências:** exibidos dinamicamente no [Painel](../painel.md) e em [Pendências](../inscricao/homologacao-e-pendencias.md) enquanto houver uma ação aberta.
3. **E-mails transacionais:** enviados para o endereço cadastrado na sua conta conforme as regras de cada evento e a configuração ativa do portal. E-mails críticos (como código de verificação e recuperação de senha) são disparados imediatamente; os demais seguem pela fila automática do sistema.

## Inventário de eventos que geram comunicação ao candidato

| Evento | Assunto oficial | E-mail | Mensagem interna (Sino / Mensagens) | Alerta no Painel / Pendências | Ação esperada e destino |
|---|---|---|---|---|---|
| **Cadastro realizado** | *Seu cadastro foi realizado* | Sim (se notificação de cadastro estiver ativa) | Sim | Alerta **Cadastro Incompleto** até atingir 100% | Completar perfil → [Meu Cadastro](../primeiros-passos/meu-cadastro.md) |
| **Verificação de e-mail** <span class="doc-tag doc-tag--cond">Condicional</span> | *Código de Verificação: 000000 — Confirmação de Cadastro AREMAM* | Sim (envio imediato) | Sim | Bloqueia acesso até confirmar o código | Informar código de 6 dígitos → tela de verificação |
| **Recuperação de senha** | *Recuperação de senha — Portal AREMAM* | Sim (envio imediato; validade 30 min) | Não | Não | Acessar o link recebido e definir nova senha |
| **Inscrição iniciada (Rascunho)** | *Inscrição iniciada* | Condicional (somente se o modelo estiver ativo no portal) | Sim | Alerta **Inscrição em Andamento** + item em **Pendências** | Continuar e finalizar a inscrição → [Minhas Inscrições](../inscricao/acompanhamento-e-comprovante.md) |
| **Inscrição finalizada** | *Inscrição INS-AAAA-XXXXXX finalizada* | Condicional (se notificação e modelo estiverem ativos) | Sim | Se houver taxa, alerta **Pagamento de Taxa Pendente** | Ver comprovante ou pagar → [Conclusão e Pagamentos](../inscricao/pagamento-da-taxa.md) |
| **Pagamento confirmado** | *Pagamento confirmado* | Sim (se notificação de pagamento estiver ativa) | Sim | Move pendência para **Regularizadas** e avança linha do tempo | Baixar recibo PDF → [Pagamentos](../inscricao/pagamento-da-taxa.md) |
| **Documento recebido (reenvio)** | *Documento recebido* | Condicional (se modelo estiver ativo) | Sim | Move item para **Aguardando análise** | Acompanhar conferência → [Detalhes da Inscrição](../inscricao/acompanhamento-e-comprovante.md) |
| **Documento recusado** | *Há documento pendente* | Sim (se notificação de recusa estiver ativa) | Sim | Item em **Pendências** (`Documento recusado`) | Ler motivo em [Detalhes → 2. Documentos](../inscricao/homologacao-e-pendencias.md) |
| **Reenvio de documento solicitado** *(inclui documentos de isenção administrativa)* | *Reenvio de documento solicitado* | Sim (se notificação de recusa estiver ativa) | Sim | Alerta **Comprovação de Isenção Solicitada** (quando isenção administrativa) + item urgente em **Pendências** com upload inline | Enviar nova versão → [Pendências](../inscricao/homologacao-e-pendencias.md) |
| **Bonificação vinculada administrativamente** | *AREMAM — Vinculação administrativa de bonificação no processo...* | Opcional (somente se a comissão marcar envio de e-mail) | Sim (sempre) | Alerta **Comprovação de Bonificação Solicitada** + item em **Pendências** | Enviar comprovante e confirmar declaração → [Bonificação administrativa](../inscricao/etapa-4-documentacao-e-bonificacoes.md#bonificacao-realizada-administrativamente) |
| **Bonificação deferida / indeferida / reenvio** | *AREMAM — Bonificação deferida / indeferida / Envio de documento de bonificação solicitado* | Sim (se modelo estiver ativo) | Sim | Em caso de reenvio, gera pendência e alerta no Painel | Consultar parecer ou reenviar → **Detalhes → 2. Documentos** |
| **Alteração de inscrição autorizada (Reescolha)** | *Alteração de escolhas liberada pela comissão* | Condicional (conforme modelo configurado no portal) | Sim | Banner prioritário no Painel + Alerta urgente + **Pendências** | Executar alteração dentro do prazo → [Alteração de inscrição](../inscricao/alteracao-de-inscricao.md) |
| **Alteração de inscrição confirmada** | *Retificação de escolhas confirmada* | Condicional | Sim | Banner azul de inscrição retificada nos Detalhes | Conferir comprovante atualizado → **Detalhes da Inscrição** |
| **Comprovação complementar (Avaliação Curricular)** | *Comprovação complementar solicitada — Avaliação Curricular — AREMAM* | Sim (prioridade alta) | Sim | Alerta amarelo dentro de **Avaliação Curricular** *(não aparece em Pendências)* | Enviar arquivo e clicar em **Confirmar Ajuste e Enviar à Banca** → [Avaliação Curricular](../etapas/avaliacao-curricular.md) |
| **Recurso protocolado** | *Recurso REC-XXXXXX protocolado* | Sim | Sim | Não | Baixar comprovante PDF → [Recursos](../etapas/recursos.md) |
| **Convocação em recurso** *(emitida / reagendada / cancelada)* | *Convocação para comparecimento / reagendada / cancelada — recurso REC-XXXXXX* | Sim | Sim | Status `Aguardando comparecimento` em **Recursos** *(não aparece em Pendências)* | Ler data/local e clicar em **Estou ciente** → [Recursos](../etapas/recursos.md) |
| **Decisão de recurso publicada** | *Decisão publicada — recurso REC-XXXXXX* | Sim | Sim | Não | Consultar decisão e parecer → [Recursos](../etapas/recursos.md) |
| **Suspensão ou retomada de recursos** | *Recebimento de recursos suspenso / retomado* | Condicional (inativo por padrão) | Sim | Não | Acompanhar prazos → [Recursos](../etapas/recursos.md) |
| **Alteração administrativa de e-mail da conta** | *[AREMAM] Aviso de segurança: e-mail da conta alterado* | **Sim** *(ativo por padrão; alerta neutro também ao e-mail anterior sem revelar o novo endereço)* | Sim *(apenas no novo cadastro)* | Alerta de segurança cadastral | Conferir se você solicitou a alteração ou acionar suporte |
| **Alterações opcionais configuráveis pela instituição** *(Bloqueio/Inativação/Reativação, Correção de CPF mascarado, Exclusão administrativa de inscrição, Reavaliação de homologação, Publicação oficial da Prova Teórica)* | Assunto institucional correspondente | **Condicional** *(nascem desativados por padrão; só disparam se habilitados pela comissão)* | Sim *(exceto bloqueio/inativação)* | Banner ou atualização no Painel / Minhas Inscrições | Acompanhar sempre o Painel e Minhas Inscrições |
| **Resposta em chamado de Suporte** | *Atualização do chamado SUP-XXXXXX* | Sim *(somente resposta pública)* | Sim | Não | Ler resposta e responder, se necessário → [Suporte](../comunicacao/suporte-e-chamados.md) |

!!! info "Eventos que NÃO enviam e-mail automático"
    Decisões comuns de **homologação ou indeferimento de inscrição**, **deferimento/indeferimento comum de isenção**, **concessão de isenção administrativa sem pedido de documentos**, **lançamento interno de notas antes da publicação oficial** e **fechamento/reabertura de apuração** não disparam e-mail automático — acompanhe sempre o Painel, **Minhas Inscrições**, **Pendências**, **Resultados** e **Suporte**. Já comunicações de **alteração administrativa de e-mail** nascem ativas, e comunicados de **conta, CPF, exclusão/reavaliação e publicação oficial da prova teórica** dependem da ativação institucional da comissão.

## Exemplos sanitizados de e-mails institucionais

Os modelos abaixo reproduzem o conteúdo institucional real utilizado pelo sistema (com dados, protocolos e links meramente demonstrativos).

### Verificação de e-mail (código de 6 dígitos)

<div class="doc-email-sample">
  <div class="doc-email-sample__head">
    <strong>Assunto:</strong> Código de Verificação: 000000 — Confirmação de Cadastro AREMAM
  </div>
  <div class="doc-email-sample__body">
    <p>Olá, Mariana Souza Oliveira!</p>
    <p>Seja bem-vindo(a) ao Portal do Candidato AREMAM.</p>
    <p>Para confirmar o seu endereço de e-mail e ativar a sua conta, utilize o código de segurança de 6 dígitos abaixo:</p>
    <p class="doc-email-sample__code">000000</p>
    <p>Este código de verificação é válido por 10 minutos.</p>
    <p>Caso você não tenha iniciado este cadastro no sistema AREMAM, por favor desconsidere este e-mail.</p>
    <p>Atenciosamente,<br>Associação de Residência Médica do Amazonas — AREMAM</p>
  </div>
</div>

### Recuperação de senha

<div class="doc-email-sample">
  <div class="doc-email-sample__head">
    <strong>Assunto:</strong> Recuperação de senha — Portal AREMAM
  </div>
  <div class="doc-email-sample__body">
    <p>Olá, Mariana Souza Oliveira!</p>
    <p>Recebemos uma solicitação para redefinir a senha de acesso ao Portal AREMAM.</p>
    <p>Para criar uma nova senha, acesse o link temporário enviado nesta mensagem. Este link ficará disponível por 30 minutos e poderá ser utilizado apenas uma vez.</p>
    <p>Se você não solicitou essa alteração, ignore esta mensagem. Sua senha permanecerá inalterada.</p>
    <p>Atenciosamente,<br>Associação de Residência Médica do Amazonas — AREMAM.</p>
  </div>
</div>

### Solicitação de documentos (reenvio ou isenção administrativa)

<div class="doc-email-sample">
  <div class="doc-email-sample__head">
    <strong>Assunto:</strong> Reenvio de documento solicitado
  </div>
  <div class="doc-email-sample__body">
    <p>Olá, Mariana Souza Oliveira.</p>
    <p>Foi solicitado o reenvio de um documento. Consulte a orientação na sua área autenticada para verificar qual comprovante precisa ser enviado.</p>
    <p>Atenciosamente,<br>AREMAN</p>
  </div>
</div>

### Comprovação complementar na Avaliação Curricular

<div class="doc-email-sample">
  <div class="doc-email-sample__head">
    <strong>Assunto:</strong> Comprovação complementar solicitada — Avaliação Curricular — AREMAM
  </div>
  <div class="doc-email-sample__body">
    <p>Olá, Mariana Souza Oliveira.</p>
    <p>O avaliador da banca solicitou comprovação complementar no módulo de Avaliação Curricular para sua inscrição INS-2026-DEMO01.</p>
    <p><strong>Documento / Item:</strong> Histórico Escolar da Graduação em Medicina<br>
    <strong>Justificativa da Banca:</strong> Enviar frente e verso legíveis com assinatura da instituição.<br>
    <strong>Prazo Limite para Resposta:</strong> 15/12/2026 às 23:59</p>
    <p>Acesse sua área autenticada para anexar a comprovação solicitada e confirmar o envio dentro do prazo estabelecido.</p>
  </div>
</div>

### Atualização de chamado de Suporte

<div class="doc-email-sample">
  <div class="doc-email-sample__head">
    <strong>Assunto:</strong> Atualização do chamado SUP-000001
  </div>
  <div class="doc-email-sample__body">
    <p>Olá, Mariana Souza Oliveira.</p>
    <p>Seu chamado SUP-000001 recebeu uma atualização. Consulte a conversa na área autenticada.</p>
    <p>Atenciosamente,<br>AREMAN</p>
  </div>
</div>

## Não recebi um e-mail. O que fazer?

1. Verifique as pastas de **Spam**, **Lixo eletrônico**, **Promoções** e **Atualizações** buscando por `AREMAN`.
2. Lembre-se de que nem todos os eventos disparam e-mail automático e que comunicados não críticos são enviados pela fila do sistema (podendo levar alguns minutos).
3. Confira diretamente na área autenticada em [Mensagens](../comunicacao/mensagens-e-comunicados.md), [Pendências](../inscricao/homologacao-e-pendencias.md) e [Suporte](../comunicacao/suporte-e-chamados.md) — as notificações internas ficam disponíveis imediatamente, independentemente do e-mail.
4. Para ajustar o recebimento de **e-mails informativos gerais**, acesse o rodapé de [Suporte](../comunicacao/suporte-e-chamados.md#preferencia-de-notificacoes-informativas). E-mails transacionais essenciais continuam sendo enviados mesmo se os informativos estiverem desmarcados.

## Veja também

- [Mensagens](../comunicacao/mensagens-e-comunicados.md)
- [Suporte](../comunicacao/suporte-e-chamados.md)
- [Recuperação de senha](../primeiros-passos/recuperar-senha.md)
