# Acesso, Perfis Administrativos e 2FA

O acesso ao **Painel Administrativo** utiliza a tela de login unificada do sistema (`/login`) com e-mail institucional e senha. A disponibilidade de cada grupo do menu lateral, botão de ação ou aba interna depende do perfil e das permissões (RBAC) vinculados à sua conta.

## Como acessar

1. Acesse a página de login do sistema (`/login`).
2. Informe o **E-mail** cadastrado pela administração e sua **Senha**.
3. Clique em **Entrar**.
4. Caso a política global de **Verificação em Dois Fatores (2FA) por e-mail** esteja ativada nas Configurações de Segurança, o sistema redireciona para `/login/verificacao-2fa` antes de liberar o painel.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/login.html" data-src="../../../telas/candidato/login.html" title="Tela de Login Unificada" style="height: 760px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Verificação em dois fatores (2FA por e-mail) <span class="doc-tag doc-tag--cond">Condicional</span>

Quando a política de 2FA estiver ativa em **Administração → Configurações → Segurança e LGPD**, todo usuário administrativo (`ADMIN`, `OPERADOR`, `gestor_processo` e `ANALISTA_RECURSOS`) precisa confirmar um código numérico de **6 dígitos** enviado por e-mail em prioridade crítica:

- **Validade do código:** 10 minutos (sessão de desafio válida por até 15 minutos).
- **Limite de tentativas:** até **5 tentativas** por código gerado.
- **Reenvio:** intervalo mínimo de **60 segundos** entre reenvios, com teto de **5 envios por hora** e **15 envios por dia**.
- **Auditoria:** envios, códigos inválidos e verificações bem-sucedidas ficam registrados na **Auditoria do Sistema**.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/avaliador/recursos-2fa.html" data-src="../../../telas/avaliador/recursos-2fa.html" title="Verificação em Dois Fatores (2FA)" style="height: 720px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Nenhum e-mail real é enviado.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Perfis administrativos e permissões

O sistema diferencia os usuários internos por tipo e papel (RBAC). Quando um usuário não possui permissão para determinado módulo, o respectivo item é ocultado do menu lateral e o acesso direto pela URL é bloqueado pelo servidor (`403`):

| Perfil / Papel | Identificação típica | Escopo padrão de acesso | Restrições importantes |
|---|---|---|---|
| **Super Administrador** (`ADMIN` / papel `admin`) | `Super Administrador` | Acesso integral a todos os 8 grupos, configurações globais, gestão de usuários internos e **Auditoria do Sistema**. | Não pode desativar ou excluir a própria conta nem o último administrador ativo. |
| **Gestor de Processo** (`gestor_processo`) | Gestor operacional | Processos seletivos, editais, programas, instituições, cotas, bonificações, candidatos (incluindo assistência e recuperação de senha), inscrições, documentos, homologação, inteligência gerencial e apurações (exceto fechamento/reabertura sem permissão específica). | Não acessa auditoria restrita a `ADMIN` nem alterações de segurança/usuários globais sem permissão dedicada. |
| **Operador** (`OPERADOR` / `operador`) | Operador | Consulta de processos, cotas, bonificações, candidatos, inscrições, análise documental, visualização de inteligência gerencial e histórico de apurações. | Não publica processos, não homologa inscrições e não fecha apurações sem permissão adicional. |
| **Analista de Recursos** (`ANALISTA_RECURSOS`) | `Analista de Recursos` | Redirecionado automaticamente para **Recursos → Recursos Recebidos** e conta com a tela **Perfil do avaliador** (documentado em detalhe no [Manual do Avaliador de Recursos](../../avaliador/recursos/index.md)). | Não visualiza os demais grupos administrativos, nem `/admin/perfil` / **Segurança** administrativa. |
| **Escopo restrito ao próprio processo** <span class="doc-tag doc-tag--cond">Condicional</span> | Permissão `processos.own_only` | Restringe consultas e ações apenas aos processos criados pelo próprio usuário. | Bloqueia listagem global de candidatos e processos de terceiros. |

!!! warning "Recuperação de senha de contas administrativas"
    O fluxo público `/esqueci-senha` é exclusivo para candidatos. Caso um administrador ou operador esqueça sua senha, outro administrador com permissão em **Administração → Configurações → Usuários e Permissões** deve disparar o link de redefinição de senha para a conta.

## Veja também

- [Navegação, notificações, meu perfil e segurança](navegacao-e-seguranca.md)
- [Configurações — Aba 2: Usuários e Permissões](../administracao/usuarios-e-permissoes.md)
- [Manual do Avaliador](../../avaliador/index.md)
