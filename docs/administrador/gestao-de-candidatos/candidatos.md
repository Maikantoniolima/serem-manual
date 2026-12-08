# Candidatos

## Visão geral

O módulo **Candidatos** (`/admin/candidatos`) reúne a base consolidada de contas de candidatos cadastrados no sistema, permitindo consultar dados pessoais, endereço, formação, documentos, inscrições, histórico de auditoria, chamados de suporte e executar regularizações administrativas auditadas.

## Como acessar

No menu lateral esquerdo, clique em **Gestão de Candidatos → Candidatos** (requer `ADMIN`, `candidatos.view` ou `processos.view`; contas com `processos.own_only` não acessam a listagem global).

## 1. Listagem de candidatos

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-candidatos.html" data-src="../../../telas/administrador/admin-candidatos.html" title="Listagem Administrativa de Candidatos" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

A listagem apresenta 4 indicadores no topo, busca por nome, CPF ou e-mail e filtros de situação cadastral e status da conta.

## 2. Perfil completo do candidato (8 abas)

Ao abrir o perfil de um candidato (`/admin/candidatos/{id}`), o sistema organiza as informações em **8 abas**:

| Aba | O que apresenta e permite |
|---|---|
| **1. Visão Geral** | Resumo da conta, completude cadastral, situação do e-mail e atalhos rápidos. |
| **2. Dados Pessoais** | Consulta e edição assistida (**Editar Dados Pessoais**) + botão **Corrigir CPF / E-mail**. |
| **3. Endereço** | Consulta e atualização do endereço completo. |
| **4. Formação** | Consulta, inclusão e edição de formações acadêmicas e registro profissional. |
| **5. Documentos** | Acervo documental do perfil e de inscrições com visualização segura e download auditado. |
| **6. Inscrições** | Todas as inscrições do candidato com atalho para detalhes e opção de exclusão (respeitando a trava de recursos protocolados). |
| **7. Histórico e Auditoria** | Trilha de alterações cadastrais e eventos vinculados ao candidato. |
| **8. Suporte** | Todos os chamados abertos pelo candidato na Central de Suporte. |

## 3. Operações administrativas do cabeçalho e correções cadastrais

### Corrigir CPF / E-mail (`candidatos.update_cpf`)

- Acessível na Aba 2 (**Dados Pessoais → Corrigir CPF / E-mail**).
- Valida CPF com 11 dígitos e unicidade de CPF e e-mail tanto na tabela de candidatos quanto na de usuários.
- Exige **justificativa obrigatória** (mínimo 5 caracteres) e registra evento de nível `WARNING` na auditoria (`ADMIN_CANDIDATO_IDENTIFICACAO_CORRIGIDA`).
- **Atenção:** a correção atualiza o cadastro vigente da conta, sem alterar snapshots congelados de inscrições já finalizadas.

### Recuperar Senha (`candidatos.recover_password`)

- Botão **Recuperar Senha** no cabeçalho do perfil (protegido por limite de disparos).
- Envia ao e-mail cadastrado do candidato um link temporário de redefinição de senha com validade de **30 minutos** em prioridade crítica.
- Nunca solicite nem defina senhas manualmente para o candidato.

### Bloquear / Inativar / Reativar Conta (`candidatos.manage_status`)

- Permite alternar o status da conta entre **`ATIVO`**, **`BLOQUEADO`** e **`INATIVO`**.
- **Ação crítica:** ao alterar para `BLOQUEADO` ou `INATIVO`, o sistema **encerra imediatamente todas as sessões ativas** do candidato e impede novos logins (não dispara e-mail automático).

## 4. Modo de Assistência ao Candidato {#modo-de-assistencia-ao-candidato}

Requer permissão `candidatos.assist`.

O **Modo de Assistência** permite que o operador atenda formalmente um candidato sem nunca acessar a senha dele nem trocar o usuário autenticado no painel:

1. No cabeçalho do perfil do candidato (ou a partir de um chamado em [Suporte](../portal-e-comunicacao/suporte-chamados.md)), clique em **Modo Assistência** e informe o motivo do atendimento.
2. O sistema ativa o banner âmbar global **Modo de Assistência Ativo** no topo de todas as telas administrativas, identificando o candidato, o operador responsável e exibindo os atalhos **Dados Pessoais**, **Inscrições** e **Encerrar Assistência**.
3. Enquanto o modo estiver ativo, todas as edições em dados pessoais, endereço, formação e correções de CPF/e-mail ficam vinculadas na **Auditoria do Sistema** com a marcação de atendimento assistido (`ADMIN_ASSISTENCIA_CANDIDATO_INICIADA` / `ENCERRADA`).
4. Ao concluir o atendimento, clique em **Encerrar Assistência** no banner superior ou no perfil do candidato.

## Interface demonstrativa — Ficha do Candidato (8 Abas)

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-candidato-detalhe.html" data-src="../../../telas/administrador/admin-candidato-detalhe.html" title="Ficha do Candidato (8 Abas)" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Veja também

- [Inscrições](../processos-seletivos/inscricoes.md)
- [Suporte (Chamados)](../portal-e-comunicacao/suporte-chamados.md)
- [Auditoria](../administracao/auditoria.md)
- [Área do Candidato: Meu Cadastro](../../candidato/primeiros-passos/meu-cadastro.md)
