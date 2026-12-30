# Segurança e LGPD

A **Aba 6 — Segurança e LGPD** de **Administração → Configurações** reúne as políticas de proteção de acesso do sistema e controla os gatilhos essenciais de autenticação por e-mail protegidos pela **Reserva Prioritária**.

Para visualizar a visão geral das 9 abas, acesse [Configurações — Visão Geral](configuracoes.md).

## Conhecendo a interface (Aba Segurança e LGPD)

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-configuracoes.html?tab=seguranca" data-src="../../../telas/administrador/admin-configuracoes.html?tab=seguranca" title="Configurações — Aba 6 — Segurança e LGPD" style="height: 860px;"></iframe>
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

## 1. Controles Disponíveis na Aba 6

| Controle | Tipo / Valores | Comportamento Efetivo |
|---|---|---|
| **Tempo Limite de Sessão Administrativa** | Seleção (`15`, `30`, `60` ou `120` min) | Define o tempo máximo de inatividade até exigir nova autenticação administrativa |
| **Autenticação em Dois Fatores (2FA por E-mail)** | Alternador (`boolean`) | Ativa ou desativa a exigência de código temporário por e-mail no login administrativo |
| **Verificação de E-mail no Cadastro do Candidato** | Alternador (`boolean`, padrão inativo) + 4 parâmetros | Exige confirmação por código de 6 dígitos enviado ao e-mail do candidato antes de liberar a conta |
| **Modo Manutenção** | Alternador (`boolean`) + mensagem | Suspende temporariamente áreas públicas e de candidatos exibindo aviso institucional sem bloquear administradores |

---

## 2. Verificação de E-mail, 2FA e Recuperação de Senha

Os três fluxos críticos de acesso operam com prioridade `CRITICA` e elegibilidade à **Reserva Prioritária** (detalhes das fórmulas e cotas em [SendPulse — Cotas e Reserva Prioritária](cotas-e-reserva-prioritaria.md)):

| Fluxo | Parametrizável em Segurança e LGPD? | Regras e Limites Confirmados |
|---|---|---|
| **Verificação de E-mail no Cadastro** (`CADASTRO_VERIFICACAO_EMAIL`) | **Sim:** ativação, validade do código (`5–60` min, padrão `10`), intervalo entre reenvios (`30–180`s, padrão `60`s), reenvios/hora (`2–10`, padrão `3`) e tentativas máximas (`3–10`, padrão `5`) | Possui também teto diário fixo de **10 reenvios em 24 horas móveis** por cadastro |
| **2FA Administrativo** (`ADMIN_2FA`) | **Parcial:** apenas ativação/desativação global na aba | Validade de **10 min**, cooldown de **60s**, máximo de **5 tentativas**, limites fixos de **5 códigos/hora** e **15/dia** por usuário |
| **Recuperação de Senha** (`RECUPERACAO_SENHA_CANDIDATO`) | Sempre ativa (não desativável) | Disponível na tela pública *Esqueci minha senha* e pelo botão administrativo na ficha do candidato; link válido por **30 min** (uso único), resposta neutra de privacidade na tela pública e proteção automática contra pedidos repetidos |

---

## 3. Proteções de Privacidade e LGPD na Comunicação

- **Mascaramento obrigatório de CPF:** qualquer ocorrência de `{{cpf}}`, `{{cpf_anterior}}` e `{{cpf_atual}}` (e seus aliases) em templates, campanhas e prévias é mascarada automaticamente como **`***.XXX.***-XX`**.
- **Alteração administrativa de e-mail:** envia alerta neutro ao endereço anterior **sem revelar o novo e-mail cadastrado** (`CONTA_CANDIDATO_EMAIL_ALTERADO_ALERTA_ANTERIOR`), e aviso ao novo endereço (`CONTA_CANDIDATO_EMAIL_ALTERADO`). *(Embora ambos tenham prioridade `CRITICA`, não utilizam a Reserva Prioritária).*
- **Gestão de usuários internos:** os eventos `CONTA_INTERNA_*` jamais transportam senhas em texto puro.
- **Opt-out de campanhas informativas:** candidatos gerenciam sua preferência de recebimento de comunicados informativos; apenas campanhas **`OPERACIONAL`** ignoram opt-out por necessidade estrita da seleção ([Aba Campanhas](../portal-e-comunicacao/campanhas-e-segmentacao.md)).
- **Proteção contra cache compartilhado (CDN / navegador):** todas as áreas autenticadas (Painel Administrativo, Área do Candidato e Avaliador), telas de login, pagamentos, webhooks e documentos oficiais revogáveis emitem cabeçalhos estritos `Cache-Control: private, no-store` e `CDN-Cache-Control: no-store`, impedindo o armazenamento de dados pessoais ou documentos revogados na Cloudflare CDN ([Cloudflare CDN / Cache](cloudflare-cdn.md)).
- **Aceites eletrônicos e gestão de cookies:** para consultar os registros de aceite eletrônico dos candidatos, emitir comprovantes em PDF e configurar o aviso/banner de cookies do Portal Público, utilize o módulo dedicado [Administração → LGPD e Privacidade](lgpd-e-privacidade.md).

---

## Veja também

- [LGPD e Privacidade](lgpd-e-privacidade.md)
- [Métricas e Rastreamento](metricas-e-rastreamento.md)
- [SendPulse — Cotas e Reserva Prioritária](cotas-e-reserva-prioritaria.md)
- [Cloudflare CDN / Cache](cloudflare-cdn.md)
- [Gatilhos e Catálogo de 42 Eventos](gatilhos-e-eventos.md)
- [Configurações — Visão Geral](configuracoes.md)
