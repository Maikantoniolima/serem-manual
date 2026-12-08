# Configurações

## Visão geral

O módulo **Configurações** (`/admin/configuracoes`) centraliza os parâmetros institucionais, o controle de usuários e permissões, as integrações externas, os padrões de inscrição e comunicação, as políticas de segurança/LGPD, as automações, o armazenamento com backup externo e o acompanhamento de saúde do sistema.

Ele é organizado em **9 abas fixas**. Alterações em configurações sensíveis exigem perfil autorizado (em especial `ADMIN`) e ficam registradas na [Auditoria](auditoria.md).

## Como acessar

No menu lateral esquerdo, expanda **Administração → Configurações**.

## Conhecendo a interface

<div class="areman-tela">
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

---

## Aba 2 — Usuários e Permissões

Gerencia todas as contas internas do painel administrativo e da banca avaliadora:

- **Perfis disponíveis:** `ADMIN`, `OPERADOR`, `ANALISTA_RECURSOS` e `AVALIADOR`.
- **Operações:** criação de contas, edição de dados e perfil, ajuste fino na **matriz de permissões (RBAC)**, ativação/inativação e **revogação imediata de sessões ativas** (útil em caso de desligamento ou suspeita de acesso indevido).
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

- Cada integração possui **botão de teste de conexão** para validar a comunicação após salvar os parâmetros.
- **Boas práticas de segurança:** nunca compartilhe chaves, tokens ou segredos de integração fora do painel administrativo; após trocar credenciais em produção, execute o teste de conexão imediatamente.

---

## Aba 4 — E-mails e Notificações

Configura o comportamento global de mensageria:

- Nome e endereço do remetente institucional padrão e parâmetros operacionais da fila de envio.
- **6 chaves (toggles) de ativação/desativação** de grupos de eventos transacionais.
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

- **Testar Conexão:** valida o acesso ao provedor configurado antes de ativar.
- **Executar Backup Manual:** dispara um ciclo imediato de sincronização de documentos pendentes.
- **Verificar Integridade:** confere se os arquivos enviados continuam íntegros no destino externo.
- **Reenfileirar Falhas:** coloca novamente na fila os arquivos que falharam em tentativas anteriores.
- **Restauração Isolada:** permite restaurar um documento específico a partir do backup externo mediante **justificativa obrigatória** (mínimo de 5 caracteres), com registro completo em auditoria.

> **Atenção — Escopo do Backup Externo:** esta funcionalidade realiza o backup dos **arquivos e documentos** do sistema (comprovantes, PDFs, anexos). O **backup do banco de dados (MySQL)** é uma rotina separada sob responsabilidade da administração do servidor/hospedagem — ambos são complementares e indispensáveis.

---

## Aba 9 — Saúde do Sistema

Oferece uma visão operacional para diagnóstico rápido do ambiente:

- Versões da plataforma, status de conectividade com o banco de dados, latência básica, situação da fila de envios e **relógio oficial do servidor (fuso Manaus)**.
- **Monitor de Recursos** e **Cache e Desempenho:** consultas sob demanda para a equipe administrativa verificar saúde operacional e acionar rotinas seguras de atualização de cache quando necessário.

## Veja também

- [Acesso e Perfis](../primeiros-passos/acesso-e-perfis.md)
- [Auditoria](auditoria.md)
- [Tipos de Documentos](tipos-de-documentos.md)
- [Solução de problemas — Configurações, Backup e Permissões](../solucao-de-problemas/configuracoes-backup-e-permissoes.md)
