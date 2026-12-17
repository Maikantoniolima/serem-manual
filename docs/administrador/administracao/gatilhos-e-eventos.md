# Aba 4 — Gatilhos e Catálogo de 42 Eventos

Na **Aba 4 — E-mails e Notificações** de **Administração → Configurações**, o administrador controla **quais eventos automáticos podem disparar e-mail** e qual modelo alternativo utilizar. Já a edição de texto, variáveis e histórico de versões dos modelos ocorre no módulo [E-mails e Campanhas → Aba Templates](../portal-e-comunicacao/catalogo-eventos-e-modelos.md).

O sistema possui **42 eventos oficiais distribuídos em 9 categorias** (**40 templates centrais** vinculados a eventos + **2 fluxos dedicados** fora do catálogo de modelos editáveis: `ADMIN_2FA` e `AVALIADOR_CARGA_DISTRIBUIDA`).

> **Importante:** A coluna *Estado inicial provisionado* indica apenas o comportamento padrão de fábrica em novas instalações ou restaurações de padrões; cada instituição decide conscientemente quais gatilhos opcionais habilitar em produção.

## Conhecendo a interface (Central de E-mails em Configurações)

<div class="areman-tela" data-guia="admin-config-emails" data-guia-titulo="Central de E-mails e Notificações (Configurações)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-configuracoes.html?tab=emails" data-src="../../../telas/administrador/admin-configuracoes.html?tab=emails" title="Aba 4 — E-mails e Notificações" style="height: 860px;"></iframe>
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

## 1. Catálogo Completo dos 42 Eventos (9 Categorias) — Referência Principal

### 1.1. Cadastro e Segurança (10 eventos)

| # | Identificador (`evento`) | Operação de Origem e Destinatário | Prioridade | Controle / Estado Inicial | Reserva? | Sino? |
|---|---|---|---|---|---|---|
| 1 | `CADASTRO_REALIZADO` | Autocadastro inicial → **Candidato** | `NORMAL` | Operacional (`Ativo` padrão) | Não | Sim |
| 2 | `CADASTRO_VERIFICACAO_EMAIL` | Envio de código de 6 dígitos → **Candidato** | `CRITICA` | Essencial (segue **Segurança**) | **Sim** | Sim |
| 3 | `RECUPERACAO_SENHA_CANDIDATO` | Esqueci minha senha ou botão admin → **Candidato** | `CRITICA` | Essencial (**Sempre ativo**) | **Sim** | Não |
| 4 | `ADMIN_2FA` *(Fluxo dedicado)* | Código 2FA de login interno → **Admin / Avaliador** | `CRITICA` | Essencial (segue **Segurança**) | **Sim** | Não |
| 5 | `CONTA_CANDIDATO_BLOQUEADA` | Bloqueio na ficha do candidato → **Candidato** | `ALTA` | Operacional (`Inativo` padrão) | Não | Não |
| 6 | `CONTA_CANDIDATO_INATIVADA` | Inativação na ficha do candidato → **Candidato** | `ALTA` | Operacional (`Inativo` padrão) | Não | Não |
| 7 | `CONTA_CANDIDATO_REATIVADA` | Reativação na ficha do candidato → **Candidato** | `ALTA` | Operacional (`Inativo` padrão) | Não | Sim |
| 8 | `CONTA_CANDIDATO_CPF_ALTERADO` | Correção de CPF (mascarado) → **Candidato** | `ALTA` | Operacional (`Inativo` padrão) | Não | Sim |
| 9 | `CONTA_CANDIDATO_EMAIL_ALTERADO` | Correção de e-mail → **Novo endereço** | `CRITICA` | Operacional (`Ativo` padrão) | **Não** | Sim |
| 10 | `CONTA_CANDIDATO_EMAIL_ALTERADO_ALERTA_ANTERIOR` | Correção de e-mail (neutro) → **E-mail anterior** | `CRITICA` | Operacional (`Ativo` padrão) | **Não** | Não |

### 1.2. Inscrições e Homologação (6 eventos)

| # | Identificador (`evento`) | Operação de Origem e Destinatário | Prioridade | Controle / Estado Inicial | Reserva? | Sino? |
|---|---|---|---|---|---|---|
| 11 | `INSCRICAO_INICIADA` | Abertura de inscrição rascunho → **Candidato** | `NORMAL` | Operacional (modelo nasce `Inativo`) | Não | Sim |
| 12 | `INSCRICAO_FINALIZADA` | Confirmação/envio da inscrição → **Candidato** | `ALTA` | Operacional (`Ativo` se modelo ativo) | Não | Sim |
| 13 | `REESCOLHA_LIBERADA` | Liberação de alteração de escolhas → **Candidato** | `ALTA` | Condicional (modelo nasce `Inativo`) | Não | Sim |
| 14 | `REESCOLHA_CONFIRMADA` | Retificação confirmada → **Candidato** | `ALTA` | Operacional (modelo nasce `Inativo`) | Não | Sim |
| 15 | `INSCRICAO_EXCLUIDA_ADMIN` | Exclusão administrativa (sem promessa de estorno) → **Candidato** | `ALTA` | Operacional (`Inativo` padrão) | Não | Sim |
| 16 | `HOMOLOGACAO_REAVALIADA` | Retorno da homologação para reanálise → **Candidato** | `ALTA` | Operacional (`Inativo` padrão) | Não | Sim |

### 1.3. Documentos (3 eventos) e Pagamentos e Isenções (1 evento)

| # | Identificador (`evento`) | Categoria / Origem / Destinatário | Prioridade | Controle / Estado Inicial | Reserva? | Sino? |
|---|---|---|---|---|---|---|
| 17 | `DOCUMENTO_RECEBIDO` | Documentos — envio de documento pelo candidato | `NORMAL` | Operacional (modelo histórico `Inativo`) | Não | Sim |
| 18 | `REENVIO_SOLICITADO` | Documentos — pedido de reenvio documental (inclui isenção admin) | `ALTA` | Operacional (`Ativo` c/ chave própria) | Não | Sim |
| 19 | `DOCUMENTO_PENDENTE` | Documentos — recusa de documento pela equipe | `ALTA` | Operacional (`Ativo` padrão) | Não | Sim |
| 20 | `PAGAMENTO_CONFIRMADO` | Pagamentos e Isenções — baixa/conciliação de taxa | `ALTA` | Operacional (`Ativo` padrão) | Não | Sim |

### 1.4. Bonificações (4 eventos)

| # | Identificador (`evento`) | Operação de Origem e Destinatário | Prioridade | Controle / Estado Inicial | Reserva? | Sino? |
|---|---|---|---|---|---|---|
| 21 | `BONIFICACAO_CONCEDIDA_ADMIN` | Vínculo administrativo (conforme caixa marcada) → **Candidato** | `NORMAL` | Condicional na ação | Não | Sim |
| 22 | `BONIFICACAO_DEFERIDA` | Deferimento de bonificação → **Candidato** | `NORMAL` | Operacional (`Ativo` padrão) | Não | Sim |
| 23 | `BONIFICACAO_INDEFERIDA` | Indeferimento de bonificação → **Candidato** | `NORMAL` | Operacional (`Ativo` padrão) | Não | Sim |
| 24 | `BONIFICACAO_REENVIO_SOLICITADO` | Solicitação de comprovação complementar → **Candidato** | `NORMAL` | Operacional (`Ativo` padrão) | Não | Sim |

### 1.5. Prova Teórica e Resultados (2 eventos) e Avaliação Curricular (3 eventos)

| # | Identificador (`evento`) | Categoria / Origem / Destinatário | Prioridade | Controle / Estado Inicial | Reserva? | Sino? |
|---|---|---|---|---|---|---|
| 25 | `RESULTADO_PUBLICADO` | Prova Teórica — publicação oficial (sem nota/situação) → **Candidato** | `BAIXA` | Operacional (`Inativo` padrão) | Não | Sim |
| 26 | `PRAZO_ENCERRADO` | Prova Teórica — modelo existente **sem gatilho automático implementado** | `NORMAL` | `Sem gatilho implementado` | Não | — |
| 27 | `AVALIACAO_CURRICULAR_COMPROVACAO_SOLICITADA` | Avaliação Curricular — pedido de comprovação complementar → **Candidato** | `ALTA` | Operacional (`Ativo` padrão) | Não | Sim |
| 28 | `AVALIADOR_CARGA_DISTRIBUIDA` *(Fluxo dedicado)* | Avaliação Curricular — lote pelo Motor de Distribuição → **Avaliador** | `NORMAL` | Fluxo dedicado do Motor | Não | Sim |
| 29 | `AVALIACAO_CURRICULAR_ATRIBUIDA` | Avaliação Curricular — atribuição manual individual → **Avaliador** | `NORMAL` | Operacional (`Inativo` padrão) | Não | Sim |

### 1.6. Recursos (8 eventos)

| # | Identificador (`evento`) | Operação de Origem e Destinatário | Prioridade | Controle / Estado Inicial | Reserva? | Sino? |
|---|---|---|---|---|---|---|
| 30 | `RECURSO_PROTOCOLADO` | Protocolo de recurso → **Candidato** | `NORMAL` | Operacional (`Ativo` padrão) | Não | Sim |
| 31 | `RECURSO_CONVOCACAO` | Convocação presencial → **Candidato** | `NORMAL` | Operacional (`Ativo` padrão) | Não | Sim |
| 32 | `RECURSO_CONVOCACAO_REAGENDADA` | Reagendamento de convocação → **Candidato** | `NORMAL` | Operacional (`Ativo` padrão) | Não | Sim |
| 33 | `RECURSO_CONVOCACAO_CANCELADA` | Cancelamento de convocação → **Candidato** | `NORMAL` | Operacional (`Ativo` padrão) | Não | Sim |
| 34 | `RECURSO_CADASTRO_SUSPENSO` | Suspensão de novo recurso → **Candidatos afetados** | `NORMAL` | Operacional (modelo nasce `Inativo`) | Não | Sim |
| 35 | `RECURSO_CADASTRO_RETOMADO` | Retomada de cadastro de recurso → **Candidatos afetados** | `NORMAL` | Operacional (modelo nasce `Inativo`) | Não | Sim |
| 36 | `RECURSO_DECISAO_PUBLICADA` | Publicação oficial de decisão/parecer → **Candidato** | `NORMAL` | Operacional (`Ativo` padrão) | Não | Sim |
| 37 | `RECURSO_RELATOR_ATRIBUIDO` | Atribuição como Relator → **Analista de Recursos** | `ALTA` | Operacional (`Inativo` padrão) | Não | Sim |

### 1.7. Suporte e Administração (5 eventos)

| # | Identificador (`evento`) | Operação de Origem e Destinatário | Prioridade | Controle / Estado Inicial | Reserva? | Sino? |
|---|---|---|---|---|---|---|
| 38 | `SUPORTE_RESPONDIDO` | Resposta pública em chamado (nunca notas internas) → **Candidato** | `NORMAL` | Operacional (`Ativo` padrão) | Não | Sim |
| 39 | `CONTA_INTERNA_CRIADA` | Criação de usuário interno (sem senha em claro) → **Usuário interno** | `ALTA` | Operacional (`Inativo` padrão) | Não | Não |
| 40 | `CONTA_INTERNA_ACESSO_ALTERADO` | Alteração de perfil/acesso → **Usuário interno** | `ALTA` | Operacional (`Inativo` padrão) | Não | Sim |
| 41 | `CONTA_INTERNA_INATIVADA` | Inativação de usuário interno → **Usuário interno** | `ALTA` | Operacional (`Inativo` padrão) | Não | Não |
| 42 | `CONTA_INTERNA_SESSOES_REVOGADAS` | Revogação administrativa de sessões ativas → **Usuário interno** | `ALTA` | Operacional (`Inativo` padrão) | Não | Não |

!!! info "Eventos apenas no Sino interno (sem disparo de e-mail)"
    Revogação de atribuição curricular, redistribuição na origem pelo Motor Curricular, desbloqueio forçado de reserva de ficha, designação de membro não-relator de banca de recursos e encerramento/substituição de atribuição de recurso registram notificação interna no **Sino**, mas não possuem evento de e-mail. Se existir um e-mail `AVALIACAO_CURRICULAR_ATRIBUIDA` ou `RECURSO_RELATOR_ATRIBUIDO` ainda `PENDENTE` na fila quando a atribuição for revogada, o sistema cancela automaticamente esse aviso obsoleto antes da transmissão.

---

## 2. Regras Exatas de Ativação, Desativação e Precedência

- **Desativar um modelo cancela envios pendentes?** **Não.** Impede apenas novos enfileiramentos automáticos; mensagens que já estejam `PENDENTE` na fila continuam aguardando processamento.
- **Desativar um gatilho interrompe o Sino interno?** **Não.** Para eventos aplicáveis, o sino interno é gravado independentemente da política de envio por e-mail *(exceções sem sino citadas nas tabelas acima: bloqueio/inativação de conta, alerta ao endereço anterior, recuperação de senha, criação/inativação/revogação de conta interna)*.
- **Um modelo inativo pode ser usado manualmente?** No reenvio documental explícito acionado na ficha da inscrição, a trava de gatilho automático é contornada; já nos disparos gerais com modelo alternativo inativo selecionado, o sistema recorre ao template padrão ativo do evento.
- **Existem gatilhos essenciais que não podem ser desativados na Central?** **Sim.** `RECUPERACAO_SENHA_CANDIDATO` permanece sempre ativo; já `CADASTRO_VERIFICACAO_EMAIL` e `ADMIN_2FA` obedecem exclusivamente aos controles globais de [Segurança e LGPD](seguranca-e-lgpd.md).
- **Alterações têm efeito imediato?** **Sim.** Ao salvar grupos em Configurações ou alterar modelos, o cache interno é invalidado imediatamente e as novas operações já aplicam a regra atualizada.
- **Identidade de fallback e parâmetros globais:** os campos de remetente desta aba atuam exclusivamente como fallback institucional quando o provedor escolhido não define identidade própria, e os parâmetros globais de lote/retentativas coexistem com os limites efetivos do processador descritos em [Regras de E-mail](regras-de-email.md).

---

## Veja também

- [Aba Templates — Editor, Variáveis e Versionamento](../portal-e-comunicacao/catalogo-eventos-e-modelos.md)
- [Regras de E-mail, Fila e Contingência](regras-de-email.md)
- [Aba 6 — Segurança e LGPD](seguranca-e-lgpd.md)
