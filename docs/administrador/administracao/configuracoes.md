# Configurações — Visão Geral (9 Abas)

## Visão geral

O módulo **Configurações** (`/admin/configuracoes`) centraliza os parâmetros institucionais, o controle de usuários e permissões, as integrações externas, os padrões de inscrição e comunicação, as políticas de segurança/LGPD, as automações, o armazenamento com backup externo e o acompanhamento de saúde do sistema.

Ele é organizado em **9 abas fixas** (nesta ordem exata no cabeçalho da tela). Alterações em configurações sensíveis exigem perfil autorizado (em especial `ADMIN`) e ficam registradas na [Auditoria](auditoria.md). Cada grupo configurável conta também com a ação **Restaurar padrões**, que repõe imediatamente os valores padrão daquela seção sem alterar as demais abas.

| # | Aba Real na Interface | Conteúdo Principal | Guia Dedicado no Manual |
|---|---|---|---|
| **1** | **Configurações Gerais** | Identidade institucional, logotipo/favicon/banner, fuso horário e remetente fallback | [Aba 1 abaixo](#aba-1-configuracoes-gerais) |
| **2** | **Usuários e Permissões** | Contas internas (`ADMIN`, `OPERADOR`, `ANALISTA_RECURSOS`, `AVALIADOR`), matriz RBAC e sessões ativas | [Aba 2 abaixo](#aba-2-usuarios-e-permissoes) |
| **3** | **Integrações** | PagBank / PagSeguro, SendPulse (Conexão, Cotas, Reserva Prioritária, Webhook), SMTP Padrão e Google reCAPTCHA v3 | [Aba 3 — Integrações](integracoes.md) |
| **4** | **E-mails e Notificações** | Regras gerais da fila, seleção principal/secundário, contingência (22 cenários), remetente fallback e Central de Gatilhos (42 eventos) | [Regras de E-mail](regras-de-email.md) / [Gatilhos e Eventos](gatilhos-e-eventos.md) |
| **5** | **Parâmetros de Inscrição** | Extensões, tamanhos máximos, CPF obrigatório e aceite LGPD | [Aba 5 abaixo](#aba-5-parametros-de-inscricao) |
| **6** | **Segurança e LGPD** | Timeout de sessão, 2FA por e-mail, verificação no autocadastro, recuperação de senha e Modo Manutenção | [Aba 6 — Segurança e LGPD](seguranca-e-lgpd.md) |
| **7** | **Automações e Agendamentos** | Visão das rotinas periódicas do sistema e histórico recente | [Aba 7 abaixo](#aba-7-automacoes-e-agendamentos) |
| **8** | **Armazenamento e Arquivos** | Documentos locais e Backup Externo (Cloudflare R2 e Backblaze B2) | [Aba 8 abaixo](#aba-8-armazenamento-e-arquivos) |
| **9** | **Saúde do Sistema** | Versões, banco, fila, relógio oficial (Manaus), conectividade externa (ViaCEP, etc.) e pré-cache | [Aba 9 abaixo](#aba-9-saude-do-sistema) |

## Como acessar

No menu lateral esquerdo, expanda **Administração → Configurações** e navegue pelas subpáginas especializadas das abas **Integrações**, **E-mails e Notificações** e **Segurança e LGPD**.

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

Centraliza o gerenciamento das integrações externas oficiais diretamente pelo Painel Administrativo, com criptografia autenticada no MySQL: **PagBank / PagSeguro**, **SendPulse** (API REST OAuth2 ou SMTP Relay), **SMTP Padrão** e **Google reCAPTCHA v3**.

- Consulte o guia completo da aba com a demonstração guiada em [Aba 3 — Integrações](integracoes.md).
- Guias aprofundados de e-mail dentro de **Integrações**:
  - [SendPulse — Conexão, Bloqueios e Circuit Breaker](provedores-de-email.md)
  - [Cotas, Janela Móvel de 60 Min e Reserva Prioritária](cotas-e-reserva-prioritaria.md)
  - [Webhook e Rastreamento SendPulse](webhook-e-rastreamento.md)
  - [SMTP Padrão Institucional](smtp-padrao.md)

---

## Aba 4 — E-mails e Notificações

Reúne o remetente institucional de fallback, parâmetros globais e a **Central de Gatilhos de Comunicação** com **42 eventos em 9 categorias** (além da integração com o Sino interno e das regras de segurança da REV-003):

- **Funcionamento completo da fila, prioridades, status e failover (22 cenários):** [Regras de E-mail](regras-de-email.md).
- **Catálogo oficial dos 42 eventos, controles de ativação e regras REV-003:** [Gatilhos e Eventos](gatilhos-e-eventos.md).
- **Edição de modelos, prévia e versões:** [E-mails e Campanhas — Aba Templates](../portal-e-comunicacao/catalogo-eventos-e-modelos.md).

---

## Aba 5 — Parâmetros de Inscrição

Define os padrões globais utilizados como base para novos processos seletivos:

- Limites padrão de inscrição, extensões permitidas e tamanho máximo de arquivos enviados por candidatos.
- **Campos obrigatórios fixos:** a exigência de **CPF válido** e o **aceite formal da LGPD** são regras estruturais do sistema e não podem ser desativados.

---

## Aba 6 — Segurança e LGPD

Reúne os controles centrais de **Timeout de sessão**, **Autenticação em dois fatores (2FA) por e-mail**, **Verificação de e-mail no cadastro do candidato**, **Recuperação de senha** e **Modo Manutenção**. Consulte todos os limites configuráveis e regras de proteção em [Aba 6 — Segurança e LGPD](seguranca-e-lgpd.md).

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

- [Aba 3 — Integrações](integracoes.md)
- [SendPulse — Conexão, Bloqueios e Circuit Breaker](provedores-de-email.md)
- [Cotas, Janela de 60 Min e Reserva Prioritária](cotas-e-reserva-prioritaria.md)
- [Webhook e Rastreamento SendPulse](webhook-e-rastreamento.md)
- [SMTP Padrão Institucional](smtp-padrao.md)
- [Regras de E-mail — Fila, Prioridades, Status e Contingência](regras-de-email.md)
- [Gatilhos e Catálogo dos 42 Eventos](gatilhos-e-eventos.md)
- [Aba 6 — Segurança e LGPD](seguranca-e-lgpd.md)
- [E-mails e Campanhas](../portal-e-comunicacao/emails-e-campanhas.md)
- [Acesso e Perfis](../primeiros-passos/acesso-e-perfis.md)
- [Auditoria](auditoria.md)
- [Tipos de Documentos](tipos-de-documentos.md)
- [Solução de problemas — Configurações, Backup e Permissões](../solucao-de-problemas/configuracoes-backup-e-permissoes.md)
