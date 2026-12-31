# Procedimentos — Comunicação

Este guia reúne a **árvore visual de diagnóstico**, os **30 cenários operacionais mapeados** para a infraestrutura de e-mails e os **8 checklists operacionais** recomendados para operação segura do módulo de comunicação.

## Árvore Visual de Diagnóstico para Tratamento de Falhas

### Diagrama 11 — Árvore de Decisão no Tratamento de Falhas de E-mail

<div class="areman-diagram">
  <div class="areman-diagram__caption">Diagrama 11 — Como diagnosticar rapidamente por status e sintoma antes de agir</div>
  <div class="areman-diagram__scroll">
    <svg viewBox="0 0 840 290" role="img" aria-labelledby="dg-11-title dg-11-desc">
      <title id="dg-11-title">Árvore de Decisão de Falhas em E-mails</title>
      <desc id="dg-11-desc">Triagem inicial pelo status na fila: PENDENTE (checar próximo processamento, cotas/reserva e homologação), ENVIANDO (aguardar até 10 min pela transição para INCERTO), ACEITO (checar logs_email e spam), FALHA (corrigir causa e usar Retomar), INCERTO (não retomar automaticamente, consultar Atualizar eventos e painel externo), CANCELADO (obsoleto ou campanha cancelada).</desc>
      <rect x="20" y="15" width="250" height="72" class="dg-box-warn"/>
      <text x="145" y="40" text-anchor="middle" class="dg-text">1. PENDENTE ou ENVIANDO</text>
      <text x="145" y="58" text-anchor="middle" class="dg-sub">• PENDENTE: checar cota 60m/UTC e horário</text>
      <text x="145" y="75" text-anchor="middle" class="dg-sub">• ENVIANDO &gt;10m: promove p/ INCERTO</text>

      <rect x="295" y="15" width="255" height="72" class="dg-box-ok"/>
      <text x="422" y="40" text-anchor="middle" class="dg-text">2. ACEITO ou SIMULADO</text>
      <text x="422" y="58" text-anchor="middle" class="dg-sub">• Provedor aceitou (não garante inbox)</text>
      <text x="422" y="75" text-anchor="middle" class="dg-sub">• Ver logs (Webhook / Atualizar eventos)</text>

      <rect x="575" y="15" width="245" height="72" class="dg-box"/>
      <text x="697" y="40" text-anchor="middle" class="dg-text">3. CANCELADO</text>
      <text x="697" y="58" text-anchor="middle" class="dg-sub">• Campanha cancelada ou</text>
      <text x="697" y="75" text-anchor="middle" class="dg-sub">• Aviso obsoleto cancelado no envio</text>

      <rect x="20" y="120" width="380" height="150" class="dg-box-danger"/>
      <text x="210" y="146" text-anchor="middle" class="dg-text">4. FALHA (Retomar habilitado após diagnóstico)</text>
      <text x="210" y="168" text-anchor="middle" class="dg-sub">• Bloqueio IP (554 5.7.1): liberar IP no SendPulse + Testar Conexão</text>
      <text x="210" y="187" text-anchor="middle" class="dg-sub">• Credencial (401/535): atualizar Client Secret / Senha SMTP</text>
      <text x="210" y="206" text-anchor="middle" class="dg-sub">• Permanente (550 / hard bounce): corrigir e-mail do usuário</text>
      <text x="210" y="225" text-anchor="middle" class="dg-sub">• Só depois de corrigir a causa, clicar em Retomar na aba Falhas</text>
      <text x="210" y="246" text-anchor="middle" class="dg-sub">• Nunca alterar registros manualmente no banco de dados</text>

      <rect x="430" y="120" width="390" height="150" class="dg-box-danger"/>
      <text x="625" y="146" text-anchor="middle" class="dg-text">5. INCERTO (Retomar BLOQUEADO)</text>
      <text x="625" y="168" text-anchor="middle" class="dg-sub">• Ocorreu timeout pós-envio ou interrupção de worker (&gt;10m)</text>
      <text x="625" y="187" text-anchor="middle" class="dg-sub">• Mensagem PODE ter sido aceita pelo provedor (risco de duplicar)</text>
      <text x="625" y="206" text-anchor="middle" class="dg-sub">• 1º: Abrir Detalhes -&gt; Atualizar eventos do provedor (API)</text>
      <text x="625" y="225" text-anchor="middle" class="dg-sub">• 2º: Conferir histórico no painel externo SendPulse / destinatário</text>
      <text x="625" y="246" text-anchor="middle" class="dg-sub">• Evitar novo disparo antes da confirmação real do envio</text>
    </svg>
  </div>
</div>

*Alternativa textual:* Comece consultando o status em **E-mails e Campanhas → Fila, histórico e falhas**: `PENDENTE` indica espera de cota/horário; `ACEITO` exige checar a linha do tempo de entregabilidade (`logs_email`) e caixa de spam; `FALHA` permite corrigir a causa (IP, credencial ou endereço) e usar **Retomar**; `INCERTO` bloqueia reenvio automático e exige conciliação prévia em **Atualizar eventos do provedor** ou no painel externo antes de qualquer ação. Nunca execute alterações diretas no banco de dados.

---

## Demonstração Interativa

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-emails.html?aba=fila" data-src="../../../../telas/administrador/admin-emails.html?aba=fila" title="Módulo E-mails e Campanhas" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

## Matriz Completa de Solução de Problemas (30 Cenários por Sintoma)

### Grupo A — Acesso, Autenticação e E-mails Não Recebidos

#### 1. E-mail não recebido pelo candidato ou usuário
- **Sintoma:** Destinatário relata ausência do e-mail esperado.
- **Possíveis causas:** Evento sem e-mail automático, gatilho ou template desativado, item ainda `PENDENTE` na fila, filtro de spam ou endereço digitado errado.
- **Onde verificar:** `E-mails e Campanhas → Fila, histórico e falhas` (buscar destinatário) e `Configurações → E-mails e Notificações`.
- **Comportamento automático:** Se `ACEITO`, encerra o transporte; se `PENDENTE`, aguarda o cron (a cada minuto) e o Sino interno funciona mesmo sem e-mail.
- **Procedimento recomendado:** Confirmar se o evento dispara e-mail e se o gatilho/template estão ativos; verificar endereço no cadastro; orientar checar Spam/Lixo Eletrônico; aguardar ou processar lote se `PENDENTE`.
- **O que evitar:** Reenviar ou recriar mensagens sem checar se já constam como `ACEITO` ou `INCERTO`.
- **Quando escalar ao suporte técnico:** Se aparecer falha técnica recorrente no provedor sem causa administrativa evidente.
- **Como confirmar a solução:** Registro confirmado como `ACEITO` (e `EMAIL_ENTREGUE` quando houver webhook) e recebimento pelo destinatário.

#### 2. Código de autenticação (2FA) não recebido
- **Sintoma:** Administrador ou avaliador não recebe o código de 6 dígitos ao autenticar.
- **Possíveis causas:** Cooldown ativo (60s), teto por usuário atingido (`5/h` ou `15/dia`), dia UTC zerado no SendPulse com ambos provedores inoperantes, ou filtro de spam corporativo.
- **Onde verificar:** `E-mails e Campanhas → Fila/Falhas`, `Auditoria` e `Configurações → Integrações`.
- **Comportamento automático:** Dispara em `CRITICA` com Reserva Prioritária; se a capacidade global estiver zerada sem failover, permanece `PENDENTE` sem travar a aplicação.
- **Procedimento recomendado:** Aguardar 60s para novo código, conferir saúde do SendPulse/SMTP em Integrações e orientar verificar Spam.
- **O que evitar:** Desativar o 2FA globalmente sem necessidade em vez de corrigir o provedor.
- **Quando escalar ao suporte técnico:** Se limite diário fixo (`15/dia`) bloquear usuário legítimo ou ambos os provedores estiverem indisponíveis.
- **Como confirmar a solução:** Novo código recebido dentro da validade de 10 minutos e login concluído.

#### 3. Recuperação de senha não recebida
- **Sintoma:** Candidato solicita *Esqueci minha senha* e não recebe o link.
- **Possíveis causas:** Limite temporal anti-repetição (por destinatário ou IP em janela de 15 min), endereço não cadastrado como candidato, spam ou provedor indisponível.
- **Onde verificar:** `Fila` (buscar o e-mail), Ficha do Candidato (botão admin *Recuperar Senha*) e `Auditoria`.
- **Comportamento automático:** A tela pública sempre mostra resposta neutra para proteger privacidade; o disparo usa prioridade `CRITICA` e Reserva Prioritária.
- **Procedimento recomendado:** Confirmar na ficha se a conta pertence ao perfil candidato com e-mail correto, conferir fila e orientar aguardar janela de proteção ou acionar recuperação administrativa na ficha.
- **O que evitar:** Disparar pedidos seguidos em loop (aumenta o bloqueio temporário de segurança).
- **Quando escalar ao suporte técnico:** Se constar `FALHA` persistente em ambos os provedores.
- **Como confirmar a solução:** Status `ACEITO` na fila para o e-mail correto e redefinição concluída dentro de 30 minutos.

---

### Grupo B — Cotas, Janela Móvel, Limite Diário UTC e Reserva

#### 4. Limite horário do SendPulse esgotado
- **Sintoma:** Campanhas ou notificações comuns ficam acumuladas como `PENDENTE` na fila.
- **Possíveis causas:** `consumo_hora` atingiu `limite_hora - reserva_prioritaria` (travando comuns) ou atingiu o teto horário total.
- **Onde verificar:** Painel de Consumo SendPulse em `E-mails e Campanhas → Fila` (*Últimos 60 minutos*, *Comuns*, *Próxima vaga*).
- **Comportamento automático:** Vagas são recuperadas continuamente conforme registros antigos completam 60 minutos; fluxos especiais seguem na reserva.
- **Procedimento recomendado:** Aguardar o horário exibido em **Próxima vaga** ou ativar o **SMTP Padrão secundário** (se aplicável quando a capacidade total zerar).
- **O que evitar:** Aumentar o limite manual no AREMAN acima do limite real contratado no SendPulse.
- **Quando escalar ao suporte técnico:** Quando o volume rotineiro exigir ampliação de plano no provedor.
- **Como confirmar a solução:** Saldo de vagas comuns voltar acima de zero e fila diminuir nos lotes seguintes.

#### 5. Limite diário UTC esgotado
- **Sintoma:** Até códigos de verificação e 2FA ficam retidos ou acionam SMTP secundário antes do esperado.
- **Possíveis causas:** `consumo_dia` atingiu o limite diário UTC (que conta desde `20h00` de Manaus do dia anterior até `19h59` atual).
- **Onde verificar:** Painel de Consumo SendPulse (*Consumo diário (dia UTC)* e *zera às 20:00*).
- **Comportamento automático:** Como `capacidade_geral = min(saldo_hora, saldo_dia)`, dia zerado bloqueia comuns e Reserva Prioritária no SendPulse, acionando failover para SMTP secundário se ativo.
- **Procedimento recomendado:** Ativar SMTP secundário operacional ou aguardar a virada diária às **20h00 (Manaus / 00h00 UTC)**.
- **O que evitar:** Aguardar a meia-noite local achando que o reset é às 00h00 de Manaus.
- **Quando escalar ao suporte técnico:** Quando o calendário oficial demandar capacidade diária maior ou envio dedicado por SMTP institucional.
- **Como confirmar a solução:** Saldo diário renovado após 20h00 (Manaus) e fila fluindo.

#### 6. Reserva Prioritária esgotada
- **Sintoma:** Até códigos 2FA/verificação/recuperação ficam `PENDENTE` no SendPulse.
- **Possíveis causas:** Alto volume de solicitações esgotou as vagas reservadas após a capacidade comum ter chegado a zero (`capacidade_geral = 0`).
- **Onde verificar:** Painel de Consumo SendPulse (*Reservadas = 0* e *Saldo total = 0*).
- **Comportamento automático:** Aciona SMTP secundário se configurado e operacional; caso contrário, preserva os registros em `PENDENTE`.
- **Procedimento recomendado:** Manter `reserva_prioritaria` dimensionada corretamente durante picos de campanhas e manter SMTP secundário validado.
- **O que evitar:** Zerar a Reserva Prioritária durante campanhas em massa.
- **Quando escalar ao suporte técnico:** Se houver pico atípico indicando abuso externo em cadastros/recuperação.
- **Como confirmar a solução:** Vagas reservadas restauradas e códigos de autenticação aceitos em segundos.

#### 7. SendPulse bloqueado por cota externa (`HTTP 429` / Quota Exceeded)
- **Sintoma:** Lote registra retorno de cota excedida externa mesmo com saldo local aparente.
- **Possíveis causas:** Consome-se cota da mesma conta SendPulse fora do AREMAN ou atingiu-se o teto do plano no provedor.
- **Onde verificar:** `E-mails e Campanhas → Falhas` e painel externo da conta SendPulse.
- **Comportamento automático:** Pausa SendPulse em cache por **15 minutos**, devolve o item (`+20 min`) **sem consumir tentativas**, ou aciona SMTP secundário.
- **Procedimento recomendado:** Conferir uso externo no painel SendPulse, reduzir limites manuais no AREMAN para refletir a cota real e garantir SMTP secundário ativo.
- **O que evitar:** Clicar repetidamente em *Processar Fila* sem aliviar a causa.
- **Quando escalar ao suporte técnico:** Em caso de suspensão comercial da conta no provedor.
- **Como confirmar a solução:** Ausência de novos erros `429` após expiração da pausa.

#### 8. Divergência entre consumo local do AREMAN e painel do SendPulse
- **Sintoma:** AREMAN exibe capacidade disponível, mas o SendPulse acusa uso maior (ou vice-versa).
- **Possíveis causas:** Uso externo da mesma chave/conta SendPulse por outros scripts/campanhas web, `ENVIANDO`/`INCERTO` contados preventivamente por 60 min, ou visualização dos subcontadores de aceitos após períodos com failover SMTP.
- **Onde verificar:** Painel de Consumo (*Nota de Transparência*) vs. relatórios do painel SendPulse.
- **Comportamento automático:** O controle real exclui envios confirmados pelo SMTP Padrão da cota do SendPulse, enquanto soma `ENVIANDO`/`INCERTO` por segurança.
- **Procedimento recomendado:** Dedicar conta/chave exclusiva ao AREMAN e calibrar os limites manuais abaixo do limite total da conta quando houver outros remetentes.
- **O que evitar:** Somar limites máximos no AREMAN ignorando outros envios da instituição na mesma conta SendPulse.
- **Quando escalar ao suporte técnico:** Somente se o comportamento não corresponder às regras após isolar usos externos.
- **Como confirmar a solução:** Consistência estável entre consumo local e saldo disponível no provedor.

---

### Grupo C — Bloqueio de IP, Circuit Breaker, Failover e Credenciais

#### 9. IP não autorizado no SendPulse (`554 5.7.1`)
- **Sintoma:** Envios falham informando IP deste servidor não autorizado no SendPulse.
- **Possíveis causas:** O IP público de saída do servidor não está cadastrado nas listas de autorização de SMTP Basic ou API Restricted Access no painel SendPulse.
- **Onde verificar:** Modal SendPulse e detalhes da aba `Falhas e Incertos`.
- **Comportamento automático:** Na **1ª ocorrência**, suspende o SendPulse por **300 segundos** e **bloqueia failover automático** para proteger a operação estrutural.
- **Procedimento recomendado:** Cadastrar o IP público de saída no painel SendPulse (*SMTP → SMTP settings → Basic* e *Account Settings → API → API keys*), voltar ao AREMAN e clicar em **Testar Conexão**.
- **O que evitar:** Salvar apenas limites/webhook achando que desbloqueia (não limpa o bloqueio estrutural) ou expor o IP real de produção em canais públicos.
- **Quando escalar ao suporte técnico:** Se o provedor de hospedagem tiver trocado o IP de saída do servidor.
- **Como confirmar a solução:** **Testar Conexão** retornar sucesso e fila voltar a processar para `ACEITO`.

#### 10. SMTP secundário não assumiu a contingência
- **Sintoma:** SendPulse parou ou atingiu o limite comum, porém o SMTP Padrão não assumiu os envios.
- **Possíveis causas:** (a) Apenas a **capacidade comum** terminou enquanto ainda há **Reserva Prioritária** (regra intencional: SMTP não assume nesse caso); (b) Erro bloqueado para failover (`INCERTO`, erro permanente de destinatário, configuração de remetente ou bloqueio de IP); (c) SMTP Padrão inativo ou com falha de credencial.
- **Onde verificar:** Painel de Consumo SendPulse (*Comuns* vs *Saldo total*) e cartão *SMTP Padrão* em `Configurações → Integrações`.
- **Comportamento automático:** Bloqueia failover por segurança quando há reserva restante ou risco de duplicidade/reputação.
- **Procedimento recomendado:** Confirmar se `Saldo total = 0` ou erro elegível; testar SMTP Padrão via **Testar Conexão** e garantir que ele esteja **Ativo** como **Secundário**.
- **O que evitar:** Alterar status diretamente no banco de dados.
- **Quando escalar ao suporte técnico:** Se firewall do servidor bloquear portas SMTP `465`/`587`.
- **Como confirmar a solução:** Teste de conexão SMTP aprovado e novos lotes saindo como `ACEITO` com identificador de failover.

#### 11. Credencial inválida (`401` / `403` / `535` ou Chave Incompatível)
- **Sintoma:** Cartão exibe falha de autenticação ou aviso de chave criptográfica incompatível.
- **Possíveis causas:** Client Secret ou senha SMTP incorretos/revogados no provedor, ou troca de `APP_KEY` do servidor após salvamento das credenciais.
- **Onde verificar:** `Configurações → Integrações` (cartões SendPulse e SMTP Padrão).
- **Comportamento automático:** Classifica como `autenticacao` (retentativa em 30 min e failover permitido se outro provedor estiver válido).
- **Procedimento recomendado:** Reinformar a senha ou segredo no modal, salvar e executar **Testar Conexão**.
- **O que evitar:** Salvar campo de senha vazio pensando que apaga o valor anterior (campo em branco preserva a senha antiga; use **Remover credencial / Remover senha**).
- **Quando escalar ao suporte técnico:** Em caso de rotação de chave criptográfica do ambiente.
- **Como confirmar a solução:** Status *Operacional* com último teste *Sucesso*.

#### 12. Circuit breaker aberto (`60s` por conectividade vs. `300s` por IP)
- **Sintoma:** Mensagens voltam para `PENDENTE` sem consumir tentativas imediatamente.
- **Possíveis causas:** **3 falhas de conectividade em 180s** abriram o circuito por **60s**, ou **1 bloqueio de IP** abriu por **300s**.
- **Onde verificar:** Status do SendPulse em Integrações e histórico em logs do sistema.
- **Comportamento automático:** Em conectividade (`60s`), desvia para SMTP secundário se operacional ou devolve para `PENDENTE` sem gastar tentativa.
- **Procedimento recomendado:** Aguardar o intervalo de suspensão, conferir conectividade externa e executar **Testar Conexão**.
- **O que evitar:** Ficar clicando em *Processar Fila* em loop durante a janela de suspensão.
- **Quando escalar ao suporte técnico:** Se timeouts de rede persistirem continuamente após o período.
- **Como confirmar a solução:** Novo lote executado normalmente sem reabertura do circuito.

#### 13. Ambos os provedores indisponíveis
- **Sintoma:** Nenhum envio avança e registros acumulam em `PENDENTE` ou vão para `FALHA`.
- **Possíveis causas:** SendPulse sem cota ou fora do ar simultaneamente ao SMTP Padrão inativo ou com erro.
- **Onde verificar:** `Configurações → Integrações` (testar os dois cartões).
- **Comportamento automático:** Envia para `FALHA` com backoff (até `3` tentativas) ou preserva `PENDENTE` em caso de cota/circuito.
- **Procedimento recomendado:** Restabelecer ao menos um dos dois provedores validando com **Testar Conexão**, e depois usar **Retomar** apenas nos itens em `FALHA`.
- **O que evitar:** Acionar *Retomar* em lote antes de validar que pelo menos um provedor está operacional.
- **Quando escalar ao suporte técnico:** Falha generalizada de saída de rede do servidor.
- **Como confirmar a solução:** Pelo menos um cartão *Operacional* e fila diminuindo.

---

### Grupo D — Fila, Status (`ENVIANDO`, `INCERTO`, `CANCELADO`, `FALHA`) e Webhook

#### 14. Fila acumulada em `PENDENTE`
- **Sintoma:** Grande quantidade de e-mails parados aguardando envio.
- **Possíveis causas:** Campanha grande recém-confirmada (cron processa até `30` por minuto), fila pausada administrativamente, rotina do agendador parada ou trava de homologação automática desligada.
- **Onde verificar:** `E-mails → Fila` (banners e contadores) e `Configurações → Automações e Agendamentos`.
- **Comportamento automático:** Processa 30 itens/minuto respeitando prioridade e promoção temporal (30m/45m).
- **Procedimento recomendado:** Conferir se o cron está ativo em Automações; verificar se há aviso de pausa ou ambiente de homologação; usar *Processar Fila* (15/clique) apenas se necessário e dentro das cotas.
- **O que evitar:** Disparar campanhas operacionais enormes de última hora acima da capacidade horária.
- **Quando escalar ao suporte técnico:** Se `Configurações → Automações` apontar cron `emails:processar-fila` parado.
- **Como confirmar a solução:** Taxa constante de redução na sub-aba *Fila*.

#### 15. Processamento interrompido (`ENVIANDO` travado)
- **Sintoma:** Registros permanecem marcados como *Em processamento* (`ENVIANDO`) por muitos minutos.
- **Possíveis causas:** Queda ou timeout do worker PHP/cPanel no meio da requisição de envio.
- **Onde verificar:** Sub-aba `Fila` filtrando por `ENVIANDO`.
- **Comportamento automático:** Após **10 minutos**, a varredura automática move o registro expirado diretamente para **`INCERTO`** com registro em Auditoria (nunca devolve automaticamente para reenvio).
- **Procedimento recomendado:** Aguardar a transição automática após 10 min e seguir o protocolo de `INCERTO`.
- **O que evitar:** Reenviar manualmente enquanto o item ainda está `ENVIANDO` ou apagá-lo no banco.
- **Quando escalar ao suporte técnico:** Se ocorrer repetidamente nos primeiros segundos de lotes curtos.
- **Como confirmar a solução:** Ausência de itens presos em `ENVIANDO` acima de 10 minutos.

#### 16. Mensagem `PENDENTE` isolada não sai junto com as demais
- **Sintoma:** Outros e-mails são enviados normalmente, mas um item segue `PENDENTE`.
- **Possíveis causas:** `Próximo Processamento` futuro (backoff de falha transitória ou campanha agendada) ou prioridade `BAIXA` retida enquanto só existe Reserva Prioritária.
- **Onde verificar:** Coluna *Próximo Processamento* na sub-aba `Fila`.
- **Comportamento automático:** Aguarda o horário programado ou recuperação de capacidade comum.
- **Procedimento recomendado:** Conferir o horário em *Próximo Processamento*; utilizar *Enviar agora* somente se o item for elegível, urgente e houver cota.
- **O que evitar:** Assumir falha oculta sem ler a coluna *Próximo Processamento*.
- **Quando escalar ao suporte técnico:** Se o horário já passou há muito tempo e a fila tem capacidade comum livre.
- **Como confirmar a solução:** Migração do item para *Histórico* após o horário previsto.

#### 17. Mensagem `ACEITO`, porém não entregue ao destinatário
- **Sintoma:** E-mail consta em *Histórico* como `ACEITO`, mas o candidato afirma não ter recebido.
- **Possíveis causas:** Rejeição posterior (*soft/hard bounce*), filtro anti-spam do destinatário, caixa cheia ou erro de digitação no e-mail do usuário.
- **Onde verificar:** Botão *Detalhes* na sub-aba *Histórico* (`logs_email`), coluna *Confirmação de Entrega* e botão *Atualizar eventos do provedor* (compatível com SendPulse e com SMTP Padrão quando o monitoramento de entrega estiver ativo).
- **Comportamento automático:** `ACEITO` permanece no status do provedor; eventos recebidos via webhook, API SendPulse ou monitoramento SMTP são anexados à linha do tempo da tentativa vigente (e falhas definitivas de entrega movem o envio para *Falhas* sem reenvio automático).
- **Procedimento recomendado:** Consultar os detalhes e o motivo classificado (diferenciando destinatário inexistente/conta inativa de caixa postal cheia, DNS reverso/PTR ou limites do servidor), conferir o e-mail do cadastro e orientar checar Spam/Lixo Eletrônico.
- **O que evitar:** Reenviar para endereço marcado como destinatário inexistente antes de corrigir o e-mail na ficha, ou confundir falha de infraestrutura/PTR com e-mail inválido.
- **Quando escalar ao suporte técnico:** Se vários destinatários acusarem bloqueio de domínio indicando ajuste de SPF/DKIM/DMARC no DNS.
- **Como confirmar a solução:** Registro `EMAIL_ENTREGUE` após correção de e-mail ou confirmação do recebimento.

#### 18. Mensagem com status `INCERTO`
- **Sintoma:** Envio aparece em `Falhas e Incertos` com status `INCERTO` e botão *Retomar* desabilitado.
- **Possíveis causas:** Timeout (`cURL 28`/`504`), perda de conexão pós-transmissão, worker expirado (`>10 min`) ou falha interna logo após aceite.
- **Onde verificar:** `Falhas e Incertos → Detalhes do envio`.
- **Comportamento automático:** Bloqueia reenvio automático, bloqueia failover e bloqueia *Retomar*; contabiliza na cota de 60 minutos.
- **Procedimento recomendado:** Acionar **Atualizar eventos do provedor** (se SendPulse API) e verificar no painel externo do SendPulse se a mensagem saiu antes de decidir por qualquer comunicado novo.
- **O que evitar:** Gerar outro e-mail ou campanha substituta às cegas (risco de duplicidade).
- **Quando escalar ao suporte técnico:** Se `INCERTO` ocorrer com alta frequência indicando instabilidade de rede ou banco pós-transporte.
- **Como confirmar a solução:** Confirmação do evento real no painel do provedor e registro no atendimento.

#### 19. Mensagem com status `CANCELADO`
- **Sintoma:** Registro movido para *Histórico* com badge `CANCELADO`.
- **Possíveis causas:** Campanha cancelada pelo administrador antes da transmissão **ou** cancelamento automático por obsolescência (revogação de atribuição curricular, substituição de relator ou despublicação de prova antes do disparo).
- **Onde verificar:** `Histórico → Detalhes` → descrição na linha do tempo de `logs_email`.
- **Comportamento automático:** Estado terminal definitivo; webhooks tardios não reativam mensagens canceladas.
- **Procedimento recomendado:** Validar no detalhe que a operação de origem foi cancelada ou revogada intencionalmente.
- **O que evitar:** Tentar "desfazer" o cancelamento automático de avisos obsoletos.
- **Quando escalar ao suporte técnico:** Apenas se ocorrer cancelamento indevido de aviso ainda vigente.
- **Como confirmar a solução:** Auditoria coerente com o status atual da ficha/campanha.

#### 20. Mensagem rejeitada (`FALHA` permanente)
- **Sintoma:** Item na aba `Falhas` interrompeu novas tentativas mesmo abaixo de 3 tentativas.
- **Possíveis causas:** Endereço inexistente (`550 5.1.1`), formato inválido ou bloqueio definitivo (`hard bounce`) no destino.
- **Onde verificar:** `Falhas → Detalhes` (campo de erro diagnosticado).
- **Comportamento automático:** Marca erro como permanente, interrompe backoff e não aciona failover.
- **Procedimento recomendado:** Corrigir primeiro o e-mail na ficha do usuário, salvar e só então acionar **Retomar** (ou enviar nova comunicação ao e-mail atualizado).
- **O que evitar:** Clicar em *Retomar* repetidamente sem alterar o endereço errado.
- **Quando escalar ao suporte técnico:** Somente se um endereço comprovadamente válido e funcional sofrer recusa injustificada recorrente.
- **Como confirmar a solução:** Envio concluído para o endereço corrigido.

#### 21. Caixa postal cheia (`EMAIL_BOUNCE_TEMPORARIO`)
- **Sintoma:** Linha do tempo exibe evento de bounce temporário / caixa cheia após envio `ACEITO`.
- **Possíveis causas:** Caixa do destinatário sem espaço disponível ou recusa transitória `452` no servidor do candidato.
- **Onde verificar:** `Histórico → Detalhes → logs_email`.
- **Comportamento automático:** Registra o evento na linha do tempo, mas **não** devolve automaticamente à fila do AREMAN porque o próprio provedor gerencia retentativas temporárias.
- **Procedimento recomendado:** Orientar o candidato a liberar espaço em sua caixa de entrada e acompanhar avisos diretamente no portal interno (Sino).
- **O que evitar:** Criar dezenas de novos disparos manuais enquanto a caixa continuar cheia.
- **Quando escalar ao suporte técnico:** Não aplicável.
- **Como confirmar a solução:** Confirmação posterior de `EMAIL_ENTREGUE` ou leitura no portal.

#### 22. Webhook ou monitoramento de entrega não atualiza os eventos posteriores ao `ACEITO`
- **Sintoma:** Envios chegam a `ACEITO`, mas não recebem atualização posterior de entrega, adiamento ou falha automaticamente.
- **Possíveis causas:** No SendPulse, webhook não cadastrado ou URL/segredo incorreto; no SMTP Padrão, **Monitoramento de entrega** ou **Sincronização automática** desativados, servidor sem suporte à consulta local ou registro histórico sem identificador do servidor (*Não monitorado*).
- **Onde verificar:** Modal SendPulse → aba *Webhook*; modal SMTP Padrão → seção *Monitoramento de entrega* (*Status da conexão* e *Última sincronização*); botão *Atualizar eventos do provedor* na sub-aba *Histórico*.
- **Comportamento automático:** Os disparos seguem funcionando normalmente; desativar ou enfrentar indisponibilidade no monitoramento nunca interrompe o envio de e-mails.
- **Procedimento recomendado:** Para SendPulse, validar URL `https://<dominio>/webhooks/sendpulse` e segredos; para SMTP Padrão, acionar **Testar monitoramento** e **Sincronizar agora** no cartão SMTP Padrão (ou usar **Atualizar eventos do provedor** no Histórico).
- **O que evitar:** Desabilitar autenticação do webhook ou esperar rastreamento de abertura/cliques pelo SMTP Padrão (que acompanha apenas entrega, adiamento e falha definitiva).
- **Quando escalar ao suporte técnico:** Se firewall/WAF bloquear webhooks do SendPulse ou se o teste do monitoramento SMTP retornar *Indisponível* de forma persistente.
- **Como confirmar a solução:** Teste aprovado e atualização dos estados na coluna *Confirmação de Entrega*.

#### 23. Webhook rejeitado (`401`, `403`, `413` ou `503`)
- **Sintoma:** Painel externo do SendPulse exibe erros HTTP nos logs de entrega de webhook.
- **Possíveis causas:** Divergência no Token (`X-Webhook-Token`) ou na Chave HMAC (`X-Signature`), uso de `?secret=` na URL com flag desativada (`401`/`403`), lote > 1MB/500 itens (`413`), ou chegada simultânea enquanto o item ainda está `ENVIANDO` (`503`).
- **Onde verificar:** Aba `Webhook` nas Configurações e seção de Logs de Webhooks no painel SendPulse (histórico de 30 dias).
- **Comportamento automático:** `503 Retry-After: 60` solicita ao SendPulse retentar em 1m/5m/30m; `401`/`403` recusa payload inválido protegendo integridade.
- **Procedimento recomendado:** Copiar exatamente Token e Chave HMAC entre os painéis (dando preferência ao cabeçalho `X-Webhook-Token` + `X-Signature`); respostas `503` ocasionais se resolvem sozinhas na retentativa do SendPulse.
- **O que evitar:** Remover validação de segredo.
- **Quando escalar ao suporte técnico:** Se mesmo com segredos idênticos persistir rejeição de assinatura.
- **Como confirmar a solução:** Logs externos retornando HTTP `200 OK` e eventos gravados no AREMAN.

---

### Grupo E — Modelos, Campanhas, Publicação e Homologação

#### 24. Modelo desativado ou gatilho desligado
- **Sintoma:** Ação ocorreu no portal (Sino interno foi gravado), porém nenhum registro surgiu na fila de e-mails.
- **Possíveis causas:** Flag do evento em `Configurações → E-mails e Notificações` desativada ou template vinculado inativo sem fallback ativo.
- **Onde verificar:** Cartão do evento em `Configurações → E-mails` e lista em `E-mails → Templates`.
- **Comportamento automático:** O Sino interno continua gravando normalmente; desativar um modelo impede apenas novos enfileiramentos sem cancelar itens que já estavam `PENDENTE`.
- **Procedimento recomendado:** Ativar o interruptor do evento e confirmar que o template selecionado está `Ativo`.
- **O que evitar:** Desligar o template achando que vai cancelar e-mails que já estão aguardando na fila.
- **Quando escalar ao suporte técnico:** Apenas se um cartão permanecer bloqueado após salvar alterações autorizadas.
- **Como confirmar a solução:** Teste operacional enfileirando o próximo evento normalmente.

#### 25. Variável não substituída (`{{...}}`) ou salvamento bloqueado
- **Sintoma:** Texto apresenta marcador literal ou o editor recusa salvar o modelo.
- **Possíveis causas:** Uso de marcador fora das 31 variáveis canônicas e 69 aliases oficiais, chave `{{` não fechada, ou variável permitida sem valor naquele contexto (renderizada vazia).
- **Onde verificar:** Editor do template (paleta de variáveis oficiais + Prévia).
- **Comportamento automático:** O servidor valida e bloqueia salvamento com sintaxe desconhecida; variáveis sem valor no contexto ficam vazias sem quebrar o envio.
- **Procedimento recomendado:** Clicar diretamente nos marcadores exibidos no editor e validar o resultado na prévia antes de salvar.
- **O que evitar:** Digitar variáveis inventadas ou copiar tags de outros sistemas.
- **Quando escalar ao suporte técnico:** Se uma variável oficial esperada do evento estiver chegando em branco por falha de origem.
- **Como confirmar a solução:** Prévia limpa e criação da nova versão `v(N+1)`.

#### 26. Campanha retorna zero destinatários (`audiência = 0`)
- **Sintoma:** Contagem em tempo real da Etapa 2 resulta em `0`.
- **Possíveis causas:** Combinação `AND` de filtros sem interseção, seleção de destinatário incompatível com o edital escolhido ou campanha `INFORMATIVA` onde o público aplicou opt-out LGPD.
- **Onde verificar:** Etapa 2 (*Segmentação e Público-Alvo*) do assistente de campanha.
- **Comportamento automático:** Impede confirmar campanha sem público válido.
- **Procedimento recomendado:** Ampliar filtros combinados (`Processo`, `Edital`, `Status`) e verificar se a finalidade realmente deve ser `INFORMATIVA` ou se trata de necessidade estritamente `OPERACIONAL`.
- **O que evitar:** Trocar comunicado promocional/opcional para `OPERACIONAL` apenas para contornar o opt-out dos candidatos.
- **Quando escalar ao suporte técnico:** Não aplicável.
- **Como confirmar a solução:** Contagem coerente exibida acima de 0 antes da Etapa 3.

#### 27. Campanha bloqueada por excesso de audiência ou alteração entre revisão e confirmação
- **Sintoma:** Sistema barra a confirmação por ultrapassar o limite operacional vigente ou solicita nova conferência informando que a audiência ou a campanha foi alterada.
- **Possíveis causas:** Público superou o teto operacional configurado para a campanha, houve novas inscrições, alterações cadastrais ou mudanças de preferência entre a Etapa 2 e o clique final em confirmar, ou outro administrador editou o mesmo rascunho simultaneamente.
- **Onde verificar:** Etapas 2 (*Destinatários*) e 3 (*Revisar e enviar*) do construtor de campanhas.
- **Comportamento automático:** Aborta a confirmação sem duplicar nem gerar lote parcial, exibindo o novo total para conferência consciente.
- **Procedimento recomendado:** Revalidar a audiência na Etapa 2; caso ultrapasse o limite operacional vigente, dividir o público usando filtros por **Edital**, **Programa**, **Instituição**, **Situação da inscrição** ou **Regras avançadas (E/OU)** em campanhas separadas.
- **O que evitar:** Tentar confirmar repetidamente sem revisar a nova contagem apresentada.
- **Quando escalar ao suporte técnico:** Somente se o bloqueio persistir sem edição concorrente nem novos cadastros.
- **Como confirmar a solução:** Campanha confirmada e movida para `AGENDADA` ou `EM_ENVIO`, com audiência congelada no relatório individual.

#### 28. Publicação acadêmica sem envio automático de e-mail
- **Sintoma:** Coordenação lançou/retirou notas, fechou apuração ou publicou prova teórica e nenhum e-mail foi disparado.
- **Possíveis causas:** (a) Lançamento de notas internas e fechamento/reabertura de apuração **nunca** enviam e-mail automático; (b) na publicação oficial da Prova Teórica, o gatilho `RESULTADO_PUBLICADO` nasce **desativado por padrão**; (c) não existe e-mail automático de despublicação nem de publicação individual curricular.
- **Onde verificar:** `Configurações → E-mails e Notificações` (`RESULTADO_PUBLICADO`) e Sino interno dos candidatos.
- **Comportamento automático:** Ao publicar notas da prova teórica, o **Sino interno sempre registra aviso**, e o e-mail (sem nota ou classificação) só é enfileirado se gatilho e modelo estiverem ativos.
- **Procedimento recomendado:** Se a comissão desejar avisar por e-mail ao publicar a Prova Teórica, ativar `RESULTADO_PUBLICADO` **antes** da publicação oficial (ou utilizar Campanha segmentada).
- **O que evitar:** Fechar e reabrir Apuração de Resultados esperando disparar comunicados aos candidatos.
- **Quando escalar ao suporte técnico:** Se o evento estava ativo na publicação e a fila de tarefas em segundo plano (`jobs`) acusar falhas no lote.
- **Como confirmar a solução:** Registros `RESULTADO_PUBLICADO` visíveis na fila após publicação oficial.

#### 29. Alerta preventivo "Processamento temporariamente indisponível"
- **Sintoma:** Banner fixo na Fila desabilita *Processar Fila*, *Enviar agora* e *Retomar*.
- **Possíveis causas:** Atualização estrutural pendente no banco de dados após deploy de nova versão.
- **Onde verificar:** Banner no topo da aba `Fila, histórico e falhas`.
- **Comportamento automático:** Bloqueia modificações para evitar corrupção silenciosa, mantendo filtros, consultas e exportação ativos.
- **Procedimento recomendado:** Acionar a equipe técnica responsável pela implantação para concluir as atualizações pendentes de banco de dados.
- **O que evitar:** Tentar contornar ou alterar colunas manualmente no banco.
- **Quando escalar ao suporte técnico:** Imediato (dependência técnica de implantação).
- **Como confirmar a solução:** Banner desaparece e ações da fila voltam ao normal.

#### 30. Homologação local não processa fila automática via agendador
- **Sintoma:** Ambiente de desenvolvimento/homologação possui itens `PENDENTE`, mas a rotina automática do agendador não dispara nada.
- **Possíveis causas:** Proteção nativa de isolamento que inicia desligada fora de produção para impedir disparos acidentais para e-mails de bases espelhadas.
- **Onde verificar:** Banner de homologação na sub-aba *Fila, histórico e falhas*.
- **Comportamento automático:** Mantém o processamento automático bloqueado e exige confirmação consciente em modal para ações manuais.
- **Procedimento recomendado:** Utilizar o ambiente apenas com destinatários fictícios/controlados se precisar validar envio real, habilitando explicitamente a chave operacional de homologação na barra da Fila quando autorizado.
- **O que evitar:** Ativar processamento automático conectado a uma cópia sem higienização de endereços reais de candidatos.
- **Quando escalar ao suporte técnico:** Em caso de dúvida sobre o banco conectado ao ambiente.
- **Como confirmar a solução:** Processamento simulado/homologado controlado registrado em Histórico.

---

## 8 Checklists Operacionais Seguros

### 1. Configuração Inicial dos Provedores
- [ ] Verificar domínio remetente, SPF, DKIM e DMARC no painel SendPulse e DNS.
- [ ] Cadastrar credenciais API OAuth2 (e SMTP Relay se aplicável) no modal **Configurar SendPulse** + definir **Papel** (`Principal`).
- [ ] Configurar **Identidade do Remetente** (própria ou fallback institucional) e clicar em **Testar Conexão**.
- [ ] Definir **Limites operacionais manuais** conservadores, executar **Sincronizar limites** e configurar a **Reserva Prioritária**.
- [ ] Configurar a aba **Webhook** (URL HTTPS, Token e Chave HMAC), cadastrar no painel SendPulse e validar o teste autenticado.
- [ ] Configurar e testar via **Testar Conexão** o **SMTP Padrão** como **Secundário** (com identidade de remetente própria compatível).

### 2. Rotina Diária de Monitoramento
- [ ] Abrir **E-mails e Campanhas → Fila, histórico e falhas** e conferir o **Painel de Consumo SendPulse** (*Últimos 60 min* e *Consumo diário UTC*).
- [ ] Conferir se a sub-aba **Fila** não apresenta acúmulo anormal ou itens travados em `ENVIANDO` acima de 10 minutos.
- [ ] Revisar a sub-aba **Falhas e Incertos** buscando `ip_nao_autorizado`, erros de credencial ou novos registros `INCERTO`.
- [ ] Em caso de ausência de eventos recentes de entrega, checar se o webhook está recebendo retornos normalmente.

### 3. Antes de Disparar uma Campanha
- [ ] Definir a finalidade com critério LGPD: **Informativa** (respeita preferências de comunicação) vs. **Obrigatória do processo seletivo** (somente avisos essenciais do certame).
- [ ] Revisar blocos, links e conferir a **pré-visualização** em computador e celular (garantindo ausência de erros no checklist automático).
- [ ] Conferir a modalidade de seleção na Etapa 2 (**Inscritos em um processo**, **Todos os candidatos**, **Pessoas específicas** ou **Regras avançadas E/OU**), o total elegível e as exclusões por motivo.
- [ ] Enviar **e-mail de teste** na Etapa 3 (até 5 endereços autorizados, assunto com `[TESTE]`) antes de confirmar.
- [ ] Conferir no Painel de Consumo SendPulse se o volume cabe na cota diária UTC e, se for agendar, validar a data e hora no fuso oficial **America/Manaus**.

### 4. Durante uma Campanha
- [ ] Acompanhar o escoamento pela fila respeitando a cadência de lotes (30 itens/min no cron) e prioridade `BAIXA`.
- [ ] Validar que códigos de autenticação (verificação/2FA/recuperação) seguem aceitos caso a capacidade comum seja totalmente consumida pela campanha.
- [ ] Evitar clicar em *Processar Fila* repetidamente caso o Painel de Consumo indique capacidade comum igual a zero (campanha aguardará o momento certo automaticamente).

### 5. Após a Campanha
- [ ] Abrir **Ver relatório** na listagem de campanhas para acompanhar os indicadores reais (entregas confirmadas, aberturas registradas sobre a base rastreável, mensagens sem rastreamento e falhas).
- [ ] Investigar a tabela **Falhas na entrega** (separando *Hard bounce* e endereços inválidos — bloqueados — de caixas cheias ou falhas temporárias elegíveis) e, quando apropriado, usar **Reenviar para as falhas** com confirmação explícita.
- [ ] Exportar o **Relatório em PDF** (gerencial) ou **Destinatários em Excel/CSV** respeitando permissões e regras da LGPD.

### 6. Durante Indisponibilidade de Provedor
- [ ] Identificar o provedor afetado e a categoria exata da falha (`conectividade`, `cota_externa`, `autenticacao` ou `ip_nao_autorizado`).
- [ ] Confirmar na interface se o **provedor secundário** está ativo, operacional e assumiu normalmente os envios elegíveis.
- [ ] Se houver **bloqueio de IP**, preservar os envios na fila, liberar o IP no painel SendPulse e executar **Testar Conexão** antes de retomar lotes.
- [ ] Quando normalizado, verificar se registros `FALHA` elegíveis precisam do botão **Retomar**.

### 7. Tratamento de Resultado Incerto (`INCERTO`)
- [ ] **Nunca** clicar em reenviar indiscriminadamente nem criar outra mensagem igual às cegas.
- [ ] Abrir **Detalhes do envio** e conferir se já existe `provider_message_id` e histórico na linha do tempo.
- [ ] Executar **Atualizar eventos do provedor** (se SendPulse API estiver ativo).
- [ ] Consultar o histórico diretamente no painel externo do SendPulse para confirmar se a transmissão ocorreu; só tomar nova medida após confirmação.

### 8. Publicação Acadêmica Segura
- [ ] Confirmar que todas as notas e correções internas foram concluídas antes da publicação oficial (lembrando que lançar/retificar notas e fechar apuração são ações silenciosas).
- [ ] Se desejar disparo automático de `RESULTADO_PUBLICADO` na publicação da Prova Teórica, conferir previamente em **Configurações → E-mails** se o gatilho e o modelo (sem exposição de notas) estão ativos.
- [ ] Após clicar em publicar oficialmente, acompanhar o processamento do lote no **Histórico** (caso despublique em seguida, verificar que pendências antigas foram marcadas como `CANCELADO`).

---

## Veja também

- [Solução de problemas — Comunicação, Relatórios e Portal](../comunicacao-relatorios-e-portal.md)
- [SendPulse — Conexão, Bloqueios e Circuit Breaker](../../administracao/provedores-de-email.md)
- [Cotas, Janela de 60 Min e Reserva Prioritária](../../administracao/cotas-e-reserva-prioritaria.md)
- [Webhook e Rastreamento SendPulse](../../administracao/webhook-e-rastreamento.md)
- [SMTP Padrão Institucional](../../administracao/smtp-padrao.md)
- [Regras de E-mail e Contingência (22 Cenários)](../../administracao/regras-de-email.md)
- [E-mails e Campanhas — Aba Fila, Histórico e Falhas](../../portal-e-comunicacao/emails-e-campanhas.md)
