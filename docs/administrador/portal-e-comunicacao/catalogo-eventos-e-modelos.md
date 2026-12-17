# Aba Templates — Editor, Variáveis e Versionamento

Na aba **Templates** de **E-mails e Campanhas**, o administrador personaliza os **40 modelos centrais de eventos** (integrados ao [Catálogo Oficial dos 42 Eventos em 9 Categorias](../administracao/gatilhos-e-eventos.md)) e acompanha o histórico completo de versões. Os **2 fluxos dedicados** (`ADMIN_2FA` e `AVALIADOR_CARGA_DISTRIBUIDA`) utilizam geração estruturada própria sem editor de template na Central; modelos livres também podem ser utilizados em campanhas.

> **Onde ativar ou desativar o disparo de cada evento?** As chaves de gatilho por evento ficam em [Configurações → Aba 4 — E-mails e Notificações → Gatilhos e Eventos](../administracao/gatilhos-e-eventos.md). Aqui em **E-mails e Campanhas → Templates** você edita texto, HTML, variáveis, prévia e versões.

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

## 1. Catálogo de Referência (42 Eventos / 40 Modelos Centrais)

Para evitar duplicação entre menus, a tabela completa com todos os **42 eventos oficiais distribuídos em 9 categorias** (identificador, operação de origem, destinatário, prioridade, estado inicial provisionado, elegibilidade para Reserva Prioritária e integração com o Sino interno) é mantida em uma única referência principal:

- Consulte o catálogo integral em **[Gatilhos e Catálogo dos 42 Eventos](../administracao/gatilhos-e-eventos.md)**.

## 2. Regras Exatas de Ativação, Fallback e Efeito na Fila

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

- [Gatilhos e Catálogo dos 42 Eventos (Configurações)](../administracao/gatilhos-e-eventos.md)
- [E-mails e Campanhas — Aba Fila, Histórico e Falhas](emails-e-campanhas.md)
- [Aba Campanhas — Campanhas e Segmentação](campanhas-e-segmentacao.md)
- [Regras de E-mail — Prioridades, Status e Contingência](../administracao/regras-de-email.md)
