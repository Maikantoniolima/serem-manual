# Configurações — Visão Geral

## Visão geral

O módulo **Configurações** (`/admin/configuracoes`) centraliza os parâmetros institucionais, o controle de usuários e permissões, as integrações externas, as regras e gatilhos de comunicação, os padrões de inscrição, as políticas de segurança e LGPD, o acompanhamento das automações, o armazenamento com backup externo e a saúde do sistema.

Ele é organizado em **9 abas fixas** (na ordem exata apresentada na barra superior da tela), cada uma com página dedicada no menu lateral esquerdo sob **Administração → Configurações**.

## Orientações iniciais

- **Permissões e Auditoria:** alterações em configurações sensíveis exigem perfil autorizado (em especial `ADMIN`) e ficam registradas automaticamente na trilha de [Auditoria](auditoria.md).
- **Restauração isolada:** cada grupo configurável possui a ação **Restaurar padrões**, que repõe apenas os valores padrão daquela seção sem interferir nas demais abas.
- **Preservação de segredos:** em campos de senhas, tokens ou chaves secretas, deixar o campo em branco ao salvar preserva a credencial criptografada já existente; use os botões específicos de remoção quando desejar apagar uma credencial.
- **Navegação interativa:** a demonstração abaixo pré-carrega interativamente as abas **Configurações Gerais**, **Integrações**, **E-mails e Notificações** e **Segurança e LGPD**; nas páginas das demais abas constam todas as operações reais documentadas a partir do sistema.

## Mapa das 9 Abas Reais

| # | Aba Real na Interface | O que Configura ou Monitora | Página no Manual |
|---|---|---|---|
| **1** | **Configurações Gerais** | Identidade institucional, logotipo/favicon/banner, fuso horário e remetente de fallback global | [Aba 1 — Configurações Gerais](configuracoes-gerais.md) |
| **2** | **Usuários e Permissões** | Contas internas (`ADMIN`, `OPERADOR`, `ANALISTA_RECURSOS`, `AVALIADOR`), matriz RBAC, sessões ativas e travas anti-bloqueio | [Aba 2 — Usuários e Permissões](usuarios-e-permissoes.md) |
| **3** | **Integrações** | PagBank / PagSeguro, SendPulse (Conexão, Cotas, Reserva Prioritária e Webhook), SMTP Padrão e Google reCAPTCHA v3 | [Aba 3 — Visão Geral das Integrações](integracoes.md) |
| **4** | **E-mails e Notificações** | Regras da fila, prioridades, status, contingência (22 cenários) e Central de Gatilhos (42 eventos em 9 categorias) | [Regras de E-mail](regras-de-email.md) / [Gatilhos e Eventos](gatilhos-e-eventos.md) |
| **5** | **Parâmetros de Inscrição** | Padrões globais para novos editais, extensões/tamanhos e obrigatoriedade fixa de CPF e LGPD | [Aba 5 — Parâmetros de Inscrição](parametros-de-inscricao.md) |
| **6** | **Segurança e LGPD** | Timeout de sessão, 2FA por e-mail, verificação no cadastro, recuperação de senha, Modo Manutenção e proteção LGPD | [Aba 6 — Segurança e LGPD](seguranca-e-lgpd.md) |
| **7** | **Automações e Agendamentos** | Monitoramento operacional das rotinas periódicas do sistema (conciliação, fila de e-mails, snapshots, limpeza e backup) | [Aba 7 — Automações e Agendamentos](automacoes-e-agendamentos.md) |
| **8** | **Armazenamento e Arquivos** | Disco local cPanel (privado/público) e Backup Externo em nuvem (Cloudflare R2 e Backblaze B2) | [Aba 8 — Armazenamento e Arquivos](armazenamento-e-arquivos.md) |
| **9** | **Saúde do Sistema** | Versões, banco de dados, latência, relógio oficial (Manaus), conectividade externa e Cache e Desempenho | [Aba 9 — Saúde do Sistema](saude-do-sistema.md) |

## Como acessar

No menu lateral esquerdo, expanda **Administração → Configurações** e escolha a aba ou funcionalidade desejada.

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

## Veja também

- [Aba 1 — Configurações Gerais](configuracoes-gerais.md)
- [Aba 2 — Usuários e Permissões](usuarios-e-permissoes.md)
- [Aba 3 — Visão Geral das Integrações](integracoes.md)
- [Aba 4 — Regras de E-mail, Fila e Contingência](regras-de-email.md)
- [Aba 4 — Gatilhos e Catálogo de 42 Eventos](gatilhos-e-eventos.md)
- [Aba 5 — Parâmetros de Inscrição](parametros-de-inscricao.md)
- [Aba 6 — Segurança e LGPD](seguranca-e-lgpd.md)
- [Aba 7 — Automações e Agendamentos](automacoes-e-agendamentos.md)
- [Aba 8 — Armazenamento e Arquivos](armazenamento-e-arquivos.md)
- [Aba 9 — Saúde do Sistema](saude-do-sistema.md)
- [E-mails e Campanhas](../portal-e-comunicacao/emails-e-campanhas.md)
- [Auditoria](auditoria.md)
- [Tipos de Documentos](tipos-de-documentos.md)
- [Solução de problemas — Configurações, Backup e Permissões](../solucao-de-problemas/configuracoes-backup-e-permissoes.md)
