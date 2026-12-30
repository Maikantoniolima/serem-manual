# Usuários e Permissões

A **Aba 2 — Usuários e Permissões** de **Administração → Configurações** centraliza o cadastro das contas internas da equipe administrativa e das bancas, o controle de permissões granulares (RBAC) e o gerenciamento de sessões ativas.

## Como acessar

No menu lateral esquerdo, expanda **Administração → Configurações → Aba 2 — Usuários e Permissões**. *(A interface interativa completa das abas pré-carregadas de Configurações pode ser consultada na demonstração geral em [Configurações — Visão Geral](configuracoes.md); esta aba específica ainda não possui reprodução estática dedicada em `admin-configuracoes.html` e está documentada diretamente a partir da tela real do sistema).*

---

## 1. Perfis Internos Disponíveis

| Perfil | Finalidade Principal |
|---|---|
| **`ADMIN`** | Acesso administrativo completo à gestão do sistema, configurações globais, usuários internos e trilha de [Auditoria](auditoria.md). |
| **`OPERADOR`** | Operação rotineira de processos seletivos, inscrições, análise documental e relatórios, conforme escopo concedido. |
| **`ANALISTA_RECURSOS`** | Análise exclusiva dos recursos atribuídos na fila de recursos recebidos. |
| **`AVALIADOR`** | Acesso exclusivo às bancas e fichas de avaliação curricular atribuídas. |

Para conferir as diferenças detalhadas entre perfis, restrições por processo (`processos.own_only`) e fluxos de redefinição de senha interna, consulte [Acesso e Perfis](../primeiros-passos/acesso-e-perfis.md).

---

## 2. Operações de Gerenciamento Disponíveis

- **Criação e edição de contas:** cadastro de novos usuários internos, atualização de nome/e-mail e troca de perfil. *(Os avisos opcionais por e-mail sobre criação, alteração de acesso, inativação e revogação de sessões são configuráveis em [Gatilhos e Catálogo de Eventos](gatilhos-e-eventos.md) e jamais trafegam senhas em texto puro).*
- **Matriz de permissões (RBAC):** ajuste fino por módulo e por ação (separando, por exemplo, consulta de gerenciamento em *E-mails e Campanhas* ou exibição sensível de CPF completo nos relatórios).
- **Ativação e inativação:** suspensão imediata do acesso de colaboradores desligados preservando o histórico em auditoria.
- **Gestão de sessões ativas:** listagem de dispositivos e sessões autenticadas com **revogação remota de sessão específica** ou **encerramento de outras sessões em lote**, recomendada diante de troca de equipamento, desligamento ou suspeita de acesso indevido.

### Permissões granulares do módulo LGPD e Privacidade

O módulo [LGPD e Privacidade](lgpd-e-privacidade.md) segue a política de **menor privilégio**: nenhuma permissão abaixo é atribuída automaticamente a operadores ou avaliadores sem concessão explícita.

| Permissão | Finalidade |
|---|---|
| `lgpd.view` | Consultar registros de aceite mascarados, emitir comprovante PDF mascarado e ler a aba *Cookies e privacidade*. |
| `lgpd.view_sensitive` | Visualizar CPF completo, IP e User-Agent no detalhe e no comprovante PDF (exige também `lgpd.view`). |
| `lgpd.export` | Exportar registros filtrados em CSV e XLSX (exige também `lgpd.view`). |
| `lgpd.manage_cookies` | Gerenciar o aviso de cookies, validade e versão na aba *Cookies e privacidade* (não concede acesso aos registros cadastrais de candidatos). |

---

## 3. Travas Permanentes Contra Auto-Bloqueio

Para impedir que a instituição fique sem acesso administrativo por erro operacional, o servidor impõe duas proteções invioláveis:

1. **Proteção da própria conta:** o sistema **impede** que qualquer administrador desative ou exclua a **própria conta** atualmente autenticada.
2. **Preservação do último administrador:** o sistema **impede** desativar, rebaixar ou remover o **último usuário `ADMIN` ativo** no banco de dados.

---

## Veja também

- [Configurações — Visão Geral](configuracoes.md)
- [Acesso e Perfis](../primeiros-passos/acesso-e-perfis.md)
- [Aba 6 — Segurança e LGPD](seguranca-e-lgpd.md)
- [LGPD e Privacidade](lgpd-e-privacidade.md)
- [Auditoria](auditoria.md)
