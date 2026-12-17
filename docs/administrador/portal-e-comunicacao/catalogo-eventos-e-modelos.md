# Catálogo de Eventos, Modelos e Variáveis

O sistema conta com **42 eventos oficiais de comunicação distribuídos em 9 categorias**. Desse total, **40 eventos possuem modelo editável na Central de Templates**, enquanto **2 fluxos dedicados** (`ADMIN_2FA` e `AVALIADOR_CARGA_DISTRIBUIDA`) utilizam geração estruturada própria. Além dos modelos vinculados a eventos, podem existir modelos livres para campanhas.

> **Importante:** A coluna *Estado inicial provisionado* indica apenas o comportamento padrão de fábrica em novas instalações ou restaurações de padrões; em produção, cada instituição escolhe livremente quais eventos opcionais manter ativos em **Configurações → E-mails e Notificações**.

## Conhecendo a interface (Templates e Versionamento)

<div class="areman-tela" data-guia="admin-emails-templates" data-guia-titulo="Edição de Templates, Variáveis Canônicas e Histórico de Versões">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-emails.html?aba=templates" data-src="../../../telas/administrador/admin-emails.html?aba=templates" title="Templates e Histórico de Versões" style="height: 860px;"></iframe>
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

## 1. Catálogo Completo dos 42 Eventos (9 Categorias)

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

## 2. Regras Exatas de Ativação e Desativação

- **Desativar um modelo cancela envios pendentes?** **Não.** Impede apenas novos enfileiramentos automáticos; mensagens que já estejam `PENDENTE` na fila continuam aguardando processamento.
- **Desativar um gatilho interrompe o Sino interno?** **Não.** Para eventos aplicáveis, o sino interno é gravado independentemente da política de envio por e-mail. *(Exceções sem sino citadas nas tabelas acima: bloqueio/inativação de conta, alerta ao endereço anterior, recuperação de senha, criação/inativação/revogação de conta interna).*
- **Um modelo inativo pode ser usado manualmente?** No reenvio documental explícito acionado na ficha da inscrição, a trava de gatilho automático é contornada; já nos disparos gerais com modelo alternativo inativo selecionado, o sistema recorre ao template padrão ativo do evento. Em campanhas, o texto é copiado e congelado na campanha no momento da criação/confirmação.
- **Existem gatilhos essenciais que não podem ser desativados na Central?** **Sim.** `RECUPERACAO_SENHA_CANDIDATO` permanece sempre ativo; já `CADASTRO_VERIFICACAO_EMAIL` e `ADMIN_2FA` obedecem exclusivamente aos controles globais da aba **Segurança e LGPD**.
- **Alterações têm efeito imediato?** **Sim.** Ao salvar grupos em Configurações ou alterar modelos, o cache interno é invalidado imediatamente e as novas operações já aplicam a regra atualizada.

---

## 3. Passo a Passo no Editor de Templates e Versionamento

1. Acesse **Portal e Comunicação → E-mails e Campanhas → aba Templates** *(requer permissão de gerenciamento para editar; perfil de leitura visualiza e testa prévias)*.
2. Localize o evento pela categoria ou busca e clique em **Editar modelo e versões**.
3. Ajuste o **Assunto** e o **Conteúdo HTML/Texto** manualmente ou clicando nos botões de variáveis canônicas.
4. Confira o bloco de **Prévia com dados simulados**, validando especialmente o mascaramento automático de CPF (`***.XXX.***-XX`) e os links oficiais.
5. Clique em **Salvar nova versão** *(o salvamento será bloqueado se houver chave aberta incorretamente ou variável desconhecida)*.
6. Para consultar ou reutilizar versões anteriores, expanda o bloco **Histórico de Versões**, clique em **Copiar para o editor**, revise o conteúdo carregado e clique em **Salvar nova versão**. *(O editor preserva o histórico para cópia e auditoria, não havendo botão de reversão instantânea em um clique).*

> **Quando o conteúdo é renderizado:** Tanto nos disparos transacionais quanto ao confirmar campanhas, o **assunto** e o **corpo** são resolvidos e congelados no instante do enfileiramento. Por isso, editar um template posteriormente altera apenas novos enfileiramentos — não modifica retroativamente e-mails já `PENDENTE`. Apenas o envoltório visual institucional (logotipo e contatos de rodapé) é aplicado no processamento.

---

## 4. Todas as 31 Variáveis Canônicas e 69 Aliases Aceitos

Variáveis reconhecidas que não possuam valor no contexto de determinado evento são substituídas por texto vazio (`""`) sem gerar erro; marcadores fora desta lista impedem o salvamento do template:

| Finalidade | Variáveis Canônicas (`31`) | Aliases Reconhecidos (`69`) |
|---|---|---|
| **Identificação da Pessoa (LGPD)** | `nome`, `email`, `cpf`, `cpf_anterior`, `cpf_atual`, `perfil` | `nome_candidato`, `candidato_nome`, `candidato`, `nome_usuario`, `usuario`, `email_candidato`, `email_usuario`, `cpf_candidato` *(todos os CPFs mascarados como `***.XXX.***-XX`)* |
| **Processo, Inscrição e Resultado** | `protocolo`, `processo`, `edital`, `ano`, `programa`, `instituicao`, `bonificacao`, `status` | `protocolo_inscricao`, `codigo_protocolo`, `numero_protocolo`, `inscricao_numero`, `nome_processo`, `processo_seletivo`, `certame`, `numero_edital`, `edital_numero`, `nome_programa`, `residencia`, `nome_instituicao`, `hospital`, `bonificacao_nome`, `situacao` |
| **Documentos, Parecer e Taxas** | `documento`, `motivo`, `instrucao`, `valor`, `vencimento`, `data` | `nome_documento`, `tipo_documento`, `motivo_recusa`, `motivo_indeferimento`, `justificativa`, `mensagem_detalhe`, `orientacao`, `instrucoes`, `valor_taxa`, `taxa`, `valor_inscricao`, `data_vencimento`, `prazo`, `prazo_limite`, `data_limite`, `data_evento` |
| **Acesso e Códigos Críticos** | `url`, `codigo`, `validade_minutos` | `link`, `link_recuperacao`, `link_portal`, `link_acesso`, `url_portal`, `url_acesso`, `link_chamado`, `codigo_verificacao`, `codigo_seguranca`, `token`, `validade`, `minutos`, `expiracao`, `tempo_validade` |
| **Identidade Institucional Global** | `sigla`, `sistema`, `orgao`, `url_portal`, `email_suporte`, `telefone_suporte`, `whatsapp_suporte`, `assinatura` | `sigla_institucional`, `orgao_sigla`, `institucional_sigla`, `nome_sistema`, `sistema_nome`, `nome_aplicacao`, `institucional_nome`, `app_nome`, `orgao_superior`, `institucional_orgao`, `secretaria`, `portal_url`, `email_contato`, `email_atendimento`, `telefone`, `whatsapp` |

> **Proteção em alertas de conta:** Nos alertas enviados ao endereço anterior (`CONTA_CANDIDATO_EMAIL_ALTERADO_ALERTA_ANTERIOR`), nenhuma variável recebe ou expõe o novo e-mail do usuário; em e-mails de contas internas (`CONTA_INTERNA_*`), nunca trafegam variáveis com senhas em texto puro.

---

## Veja também

- [E-mails e Campanhas — Fila e Status](emails-e-campanhas.md)
- [Campanhas e Segmentação](campanhas-e-segmentacao.md)
- [Configurações — Central de E-mails e Notificações](../administracao/configuracoes.md#aba-4-e-mails-e-notificacoes)
