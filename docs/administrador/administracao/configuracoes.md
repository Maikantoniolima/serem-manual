# Configurações

## Visão geral

O módulo **Configurações** (`/admin/configuracoes`) centraliza os parâmetros institucionais, o controle de usuários e permissões, as integrações externas, os padrões de inscrição e comunicação, as políticas de segurança/LGPD, as automações, o armazenamento com backup externo e o acompanhamento de saúde do sistema.

Ele é organizado em **9 abas fixas**. Alterações em configurações sensíveis exigem perfil autorizado (em especial `ADMIN`) e ficam registradas na [Auditoria](auditoria.md). Cada grupo configurável conta também com a ação **Restaurar padrões**, que repõe imediatamente os valores padrão daquela seção sem alterar as demais abas.

## Como acessar

No menu lateral esquerdo, expanda **Administração → Configurações**.

## Conhecendo a interface

<div class="areman-tela" data-guia="admin-config-emails" data-guia-titulo="Central de E-mails e Notificações (Configurações)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-configuracoes.html" data-src="../../../telas/administrador/admin-configuracoes.html" title="Módulo de Configurações" style="height: 860px;"></iframe>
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

## Aba 1 — Configurações Gerais

Define a identidade institucional exibida no Portal Público, na Área do Candidato, nos e-mails e nos relatórios:

- Nome da instituição, sigla, textos de rodapé, contatos oficiais e regionalização (fuso horário institucional).
- Upload de ativos visuais institucionais: **Logotipo**, **Favicon** e **Banner padrão**.
- O cartão de remetente desta aba é a **identidade institucional de fallback**: usada apenas quando o provedor de e-mail não possui remetente ou e-mail de resposta próprios.
- Os links públicos nos e-mails usam sempre o domínio oficial configurado; o endereço do portal só é aceito se pertencer a esse mesmo domínio.

---

## Aba 2 — Usuários e Permissões

Gerencia todas as contas internas do painel administrativo e da banca avaliadora:

- **Perfis disponíveis:** `ADMIN`, `OPERADOR`, `ANALISTA_RECURSOS` e `AVALIADOR`.
- **Operações:** criação de contas, edição de dados e perfil, ajuste fino na **matriz de permissões (RBAC)**, ativação/inativação e **gestão de sessões ativas** (listagem dos dispositivos/sessões conectadas e revogação remota de sessão específica ou encerramento em lote — útil em caso de desligamento ou suspeita de acesso indevido).
- **Travas de proteção contra auto-bloqueio:**
  - O sistema **impede** que um administrador desative ou exclua a **própria conta**.
  - O sistema **impede** desativar ou remover o **último administrador (`ADMIN`) ativo** do sistema.

---

## Aba 3 — Integrações

Centraliza o gerenciamento das integrações externas oficiais do AREMAN diretamente pelo Painel Administrativo, com armazenamento seguro e criptografado das credenciais sensíveis no banco de dados:

| Integração | Finalidade operacional |
|---|---|
| **PagBank** | Processamento de pagamentos de taxa de inscrição (PIX, Boleto e Cartão), notificações automáticas e conciliação financeira. |
| **SendPulse** | Provedor principal de envio transacional e de campanhas de e-mail. |
| **SMTP Padrão** | Provedor secundário (failover) ou alternativo para envio de e-mails. |
| **Google reCAPTCHA v3** | Proteção invisível contra bots em formulários públicos e de acesso. |

- Cada integração possui **botão de teste de conexão** (e, no caso dos provedores de e-mail, **e-mail de teste** para validar entregas antes de liberar em produção).
- **Remoção individual e limites do SendPulse:** é possível **remover credenciais/tokens salvos por tipo** (por exemplo, credencial de API, SMTP ou ambas no SendPulse) sem apagar outras integrações, bem como acionar **Sincronizar limites** para atualizar as cotas de envio registradas no provedor.
- **Remetente e e-mail de resposta por provedor:** SendPulse e SMTP Padrão operam como provedores **independentes**, podendo utilizar contas, credenciais, transportes (API REST ou SMTP Relay no SendPulse e SMTP próprio no SMTP Padrão), nomes de remetente, e-mails de remetente e **e-mail de resposta (Reply-To)** distintos entre si. Deixar um campo opcional em branco faz o envio recorrer à **identidade institucional de fallback**, e campos ausentes ou não alterados durante o salvamento nunca sobrescrevem credenciais ou configurações já salvas no outro provedor. No failover, a mensagem utiliza exclusivamente a identidade do provedor que efetivamente realiza a transmissão.
- **Webhook e proteção contra bloqueio de IP (SendPulse):** a configuração do SendPulse inclui a aba **Webhook** (com URL de retorno, token e **Secret Key** para validação criptográfica obrigatória das notificações de entrega, abertura, clique e rejeição, compatível tanto com o formato atual quanto com o formato legado do provedor e com o evento de teste autenticado). Caso o provedor recuse conexões por **IP do servidor não autorizado**, o circuito de proteção interrompe temporariamente novas tentativas para preservar a fila; salvar ajustes apenas de remetente, limites ou webhook não reinicia esse bloqueio automaticamente até que os dados de conexão/autenticação sejam revisados e validados.
- **Boas práticas de segurança:** nunca compartilhe chaves, tokens, Secret Keys ou credenciais fora do painel administrativo; após trocar credenciais ou revisar a lista de IPs autorizados no provedor, execute o teste de conexão imediatamente.

---

## Aba 4 — E-mails e Notificações

Configura o comportamento global de mensageria e a central unificada de gatilhos e templates do sistema:

- **Identidade institucional de fallback e precedência:** os campos globais de remetente desta aba (nome do remetente, e-mail remetente autorizado e *Reply-To*) atuam exclusivamente como **fallback institucional**, utilizado apenas quando o provedor selecionado não possui identidade própria configurada. A precedência efetiva segue a ordem: *configuração específica do provedor selecionado → identidade institucional de fallback → parâmetros padrão da infraestrutura*. Salvar esta aba nunca sobrescreve a identidade própria configurada individualmente no SendPulse ou no SMTP Padrão.
- **Organização em 9 categorias recolhíveis** com contador de eventos ativos por categoria: *Cadastro e Segurança*, *Inscrições e Homologação*, *Documentos*, *Pagamentos e Isenções*, *Bonificações*, *Prova Teórica e Resultados*, *Avaliação Curricular*, *Recursos* e *Suporte e Administração*.
- **Busca e filtros rápidos:** pesquisa instantânea por nome ou código do evento e filtros (*Todos*, *Ativos*, *Inativos*, *Segurança e Autenticação* e *Sem gatilho*).
- **Indicadores claros de estado efetivo:** cada cartão exibe o estado real de disparo (*Ativo*, *Inativo*, *Condicional*, *Essencial de segurança*, *Inativo em Segurança*, *Fluxo dedicado*, *Modelo suspenso/indisponível* ou *Sem gatilho implementado*).
- **Controles independentes e preservação operacional:** *Recusa de Documento* (`DOCUMENTO_PENDENTE`) e *Reenvio de Documento Solicitado* (`REENVIO_SOLICITADO`) possuem chaves independentes; os eventos de reescolha (`REESCOLHA_LIBERADA` e `REESCOLHA_CONFIRMADA`) também são gerenciados pela central.
- **Comunicações administrativas e segurança de contas:** a central contempla também os eventos de bloqueio/inativação/reativação de conta do candidato, correção administrativa de CPF (exibindo exclusivamente CPF mascarado), exclusão administrativa de inscrição (sem promessa de estorno), retorno da homologação para reavaliação e gestão de contas/sessões de usuários internos (sem envio de senhas em texto puro) — todos inicialmente **desativados por padrão** até habilitação consciente pela administração. A exceção de segurança é a **correção administrativa de e-mail**, que envia separadamente um alerta neutro ao endereço anterior (sem revelar o novo e-mail) e um comunicado ao novo endereço.
- **Avaliadores e relatores:** os eventos **Atribuição Curricular Manual ao Avaliador** (categoria *Avaliação Curricular*) e **Recurso — Relator Atribuído** (categoria *Recursos*) nascem **desativados**. Quando ativados, avisam por e-mail quem recebeu a ficha ou o recurso, sem dados do candidato, fundamentação, anexos ou pareceres. Revogação de atribuição curricular, desbloqueio administrativo de ficha e encerramento ou substituição de relator geram apenas notificação no sino e não aparecem como e-mail na central. Avisos de nova atribuição ainda na fila são cancelados se a atribuição for revogada ou encerrada antes da entrega.
- **Resultado publicado:** o evento **Resultado Publicado** (categoria *Prova Teórica e Resultados*) nasce **desativado**. Quando ativado, avisa por e-mail os candidatos do edital cujos resultados da prova teórica foram oficialmente publicados, **sem nota, classificação ou situação**. A notificação no sino do candidato é registrada na publicação mesmo com o e-mail desativado. Fechar ou reabrir a apuração e lançar ou retificar notas nunca geram esse aviso.
- **Notificações internas e fila:** desativar o envio automático de e-mail de um evento impede novos enfileiramentos automáticos, mas **preserva as notificações internas no sino, as pendências documentais e o reenvio manual autorizado**, sem cancelar retroativamente mensagens que já estejam na fila.
- **Comunicações essenciais de segurança:** verificação de e-mail no cadastro, recuperação de senha e código 2FA administrativo utilizam **Reserva Prioritária** e são controlados pela aba **Segurança e LGPD**, não podendo ser desativados como disparos operacionais comuns.
- Mapeamento entre eventos do sistema e os templates gerenciados em [E-mails e Campanhas](../portal-e-comunicacao/emails-e-campanhas.md).

---

## Aba 5 — Parâmetros de Inscrição

Define os padrões globais utilizados como base para novos processos seletivos:

- Limites padrão de inscrição, extensões permitidas e tamanho máximo de arquivos enviados por candidatos.
- **Campos obrigatórios fixos:** a exigência de **CPF válido** e o **aceite formal da LGPD** são regras estruturais do sistema e não podem ser desativados.

---

## Aba 6 — Segurança e LGPD

Reúne os controles centrais de acesso e governança:

- **Timeout de sessão:** selecione o tempo máximo de inatividade permitido (**15**, **30**, **60** ou **120 minutos**) antes de exigir novo login.
- **Autenticação em dois fatores (2FA) por e-mail:** ativa ou desativa a exigência de código temporário por e-mail para login administrativo.
- **Verificação de e-mail no cadastro do candidato:** quando ativa, exige confirmação de código de **6 dígitos** enviado ao e-mail do candidato antes de liberar o cadastro.
- **Modo Manutenção:** suspende temporariamente o acesso público e de candidatos exibindo aviso institucional, preservando o acesso administrativo autorizado para manutenções planejadas.

---

## Aba 7 — Automações e Agendamentos

Apresenta a visão operacional das rotinas periódicas do sistema (como conciliação financeira automática, processamento da fila de e-mails, atualização de snapshots analíticos, limpeza de arquivos temporários e envio de backups), permitindo acompanhar a última execução e a regularidade de cada rotina.

> Caso alguma rotina apareça sem execução recente, acione a equipe de infraestrutura responsável pelo agendador do servidor.

---

## Aba 8 — Armazenamento e Arquivos

Monitora o armazenamento local de documentos enviados e gerencia o **Backup Externo de Documentos** com suporte a provedores de armazenamento em nuvem (**Cloudflare R2** e **Backblaze B2**).

### Status do Backup Externo

| Status | Significado |
|---|---|
| `NAO_CONFIGURADO` | Nenhum provedor externo configurado ainda. |
| `CONFIGURADO` | Parâmetros salvos, aguardando teste de conexão. |
| `TESTADO` | Conexão validada com sucesso, pronto para ativação. |
| `ATIVO` | Backup externo habilitado e operando normalmente. |
| `PAUSADO` | Envio externo temporariamente pausado por decisão administrativa. |
| `ERRO_CONEXAO` | Falha recente de comunicação com o provedor externo; verifique credenciais e teste novamente. |

### Ações operacionais disponíveis

- **Salvar parâmetros e Testar Conexão:** cadastra o provedor externo (R2 ou B2) e valida a conectividade antes de ativar.
- **Ativar, Pausar, Retomar e Desativar provedor:** controla o ciclo operacional do provedor externo sem apagar o histórico de arquivos já sincronizados.
- **Política de carga:** ajusta os parâmetros de enfileiramento e cadência da sincronização para evitar impacto em horários de pico.
- **Executar Backup Manual:** dispara um ciclo imediato de sincronização de documentos pendentes.
- **Verificar Integridade:** confere se os arquivos enviados continuam íntegros no destino externo.
- **Reenfileirar Falhas:** coloca novamente na fila os arquivos que falharam em tentativas anteriores.
- **Restauração Isolada:** permite listar e restaurar/baixar um documento específico a partir do backup externo mediante **justificativa obrigatória** (mínimo de 5 caracteres), com registro completo em auditoria.

> **Atenção — Escopo do Backup Externo vs. Backup do Banco MySQL:** o Backup Externo gerenciado nesta aba protege **exclusivamente os documentos e arquivos** do sistema (comprovantes, PDFs e anexos). O **backup do banco de dados MySQL** é realizado automaticamente pela rotina de infraestrutura **durante o processo de deploy/atualização** e nas rotinas programadas do servidor — ambos são complementares e indispensáveis.

---

## Aba 9 — Saúde do Sistema

Oferece uma visão operacional para diagnóstico rápido do ambiente:

- Versões da plataforma, status de conectividade com o banco de dados, latência básica, situação da fila de envios e **relógio oficial do servidor (fuso Manaus)**.
- **Monitor de Recursos** e **Cache e Desempenho:** consultas e controles sob demanda para verificar a saúde operacional e gerenciar o pré-cache de processos seletivos publicados, incluindo:
  - **Validar pré-cache de processo**, **Aquecer processo** e **Reconstruir cache do processo** (úteis após edições relevantes em processo publicado ou em lotes grandes);
  - **Atualizar cache de cronograma** (recomendado após alteração de datas/fases no cronograma);
  - **Aquecer todos os processos publicados**, **Limpar entradas expiradas** e **Alternar pré-cache automático**.

## Veja também

- [Acesso e Perfis](../primeiros-passos/acesso-e-perfis.md)
- [Auditoria](auditoria.md)
- [Tipos de Documentos](tipos-de-documentos.md)
- [Solução de problemas — Configurações, Backup e Permissões](../solucao-de-problemas/configuracoes-backup-e-permissoes.md)
