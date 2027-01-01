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

Ao abrir o perfil de um candidato (`/admin/candidatos/{id}`), o cabeçalho exibe a **foto de perfil (avatar)** cadastrada pelo candidato — quando existente e mediante autorização `candidatos.view`, em modo **somente leitura** (sem edição de foto de terceiros) — ou suas iniciais como fallback. O avatar é exclusivo para identificação interna na ficha e não aparece em resultados públicos, publicações oficiais, cartões de convocação ou documentos emitidos.

O sistema organiza as informações da ficha em **8 abas**:

| Aba | O que apresenta e permite |
|---|---|
| **1. Visão Geral** | Resumo da conta, completude cadastral, situação do e-mail e atalhos rápidos. |
| **2. Dados Pessoais** | Consulta e edição assistida (**Editar Dados Pessoais**) + botão **Corrigir CPF / E-mail**. |
| **3. Endereço** | Consulta e atualização do endereço completo. |
| **4. Formação** | Consulta, inclusão e edição de formações acadêmicas e registro profissional. |
| **5. Documentos** | Acervo documental do perfil e de inscrições com visualização segura e download auditado. |
| **6. Inscrições** | Todas as inscrições do candidato com atalho para detalhes, link direto para a página dedicada do pagamento e exclusão controlada (respeitando as travas de histórico financeiro relevante e de recursos protocolados). |
| **7. Histórico e Auditoria** | Trilha de alterações cadastrais e eventos vinculados ao candidato. |
| **8. Suporte** | Todos os chamados abertos pelo candidato na Central de Suporte. |

## 3. Operações administrativas do cabeçalho e correções cadastrais

### Editar Dados Pessoais (`candidatos.update`)

- Acessível na Aba 2 (**Dados Pessoais → Editar Dados Pessoais**), inclusive durante o **Modo de Assistência**.
- Aplica integralmente as mesmas regras de padronização em maiúsculas e validação estrutural do Portal do Candidato aos campos **Nome Completo** (mínimo de 2 palavras válidas e 5 letras, sem abreviações, números, emojis ou caracteres especiais incompatíveis), **Nome Social** (opcional, permite uma única palavra), **Nome da Mãe** (com suporte à opção *Mãe não declarada*) e **Nome do Pai** (opcional; quando preenchido, exige nome e sobrenome válidos).
- Exibe contadores locais de palavras e caracteres e orientação permanente abaixo do **Nome Completo**, bloqueando o salvamento tanto na interface quanto no servidor quando o nome estiver fora dos requisitos.
- Exige **Justificativa Administrativa Obrigatória** (mínimo 5 caracteres), sincroniza automaticamente o nome do candidato com o usuário vinculado, invalida seletivamente o cache do painel do candidato e registra evento completo em auditoria (`ADMIN_CANDIDATO_DADOS_PESSOAIS_ATUALIZADOS`), preservando snapshots de inscrições anteriormente finalizadas.

### Corrigir CPF / E-mail (`candidatos.update_cpf`)

- Acessível na Aba 2 (**Dados Pessoais → Corrigir CPF / E-mail**).
- Valida CPF com 11 dígitos e unicidade de CPF e e-mail tanto na tabela de candidatos quanto na de usuários.
- Exige **justificativa obrigatória** (mínimo 5 caracteres) e registra evento de nível `WARNING` na auditoria (`ADMIN_CANDIDATO_IDENTIFICACAO_CORRIGIDA`).
- **Atenção:** a correção atualiza o cadastro vigente da conta, sem alterar snapshots congelados de inscrições já finalizadas.

### Recuperar Senha (`candidatos.recover_password`) {#recuperar-senha}

Quando o candidato não consegue acessar a conta por esquecimento de senha:

1. No cabeçalho da ficha do candidato, clique em **Recuperar Senha** para abrir o modal **Enviar Link Seguro de Recuperação de Senha**.
2. Confira o e-mail destinatário cadastrado e, se desejar, informe uma **Observação / Justificativa (Opcional)** (ex.: número do chamado de suporte).
3. Clique em **Disparar Link de Recuperação**.
4. O sistema envia diretamente para o e-mail cadastrado um **link criptografado de uso único válido por 30 minutos**, processado em prioridade crítica, e grava o evento na auditoria (`ADMIN_ENVIO_RECUPERACAO_SENHA`).

!!! note "Segurança da recuperação de senha"
    - O sistema **nunca exibe senha temporária nem token em texto aberto** na tela do administrador, e nunca se deve solicitar ou definir senha manualmente para o candidato.
    - Se o candidato perdeu acesso definitivo à caixa postal antiga, execute primeiro **Corrigir CPF / E-mail** na Aba 2 (**Dados Pessoais**) e só depois clique em **Recuperar Senha**.

### Bloquear / Inativar / Reativar Conta (`candidatos.manage_status`) {#bloquear-inativar-conta}

O botão **Bloquear / Inativar** (que muda para **Reativar Conta** quando a conta está restrita) atua sobre o **acesso da conta do candidato** no sistema:

1. No cabeçalho da ficha do candidato, clique em **Bloquear / Inativar** (ou **Reativar Conta**).
2. No modal **Alterar Situação da Conta do Candidato**, selecione a nova situação:
   - **`BLOQUEADO` (Bloquear Conta Administrativamente):** restringe o acesso por motivo administrativo ou de segurança;
   - **`INATIVO` (Inativar Cadastro):** desativa a conta do candidato (por exemplo, cadastro duplicado sem inscrições válidas ou solicitação formal);
   - **`ATIVO` (Reativar Conta):** restaura o acesso e recalcula automaticamente a completude cadastral (`CADASTRO_COMPLETO` ou `CADASTRO_INICIADO`).
3. Preencha a **Justificativa Obrigatória** (mínimo de 5 caracteres) e clique em **Confirmar Alteração**.
4. **Efeitos imediatos e preservação histórica:**
   - Ao alterar para `BLOQUEADO` ou `INATIVO`, o sistema **encerra imediatamente todas as sessões ativas** do candidato e impede novos logins (não dispara e-mail automático);
   - **Nenhuma inscrição, documento ou pagamento é apagado:** todo o histórico permanece preservado integralmente no banco e na auditoria (`ADMIN_CANDIDATO_CONTA_BLOQUEADA`, `ADMIN_CANDIDATO_CONTA_INATIVADA` ou `ADMIN_CANDIDATO_CONTA_REATIVADA`).

### Diferença entre Bloquear/Inativar a Conta e Excluir uma Inscrição (Aba 6 — Inscrições) {#excluir-inscricao-ficha-candidato}

Na ficha do candidato, **bloquear ou inativar** aplica-se à **conta do candidato** (não existe botão de "bloquear/inativar inscrição" isoladamente). Para atuar sobre uma **inscrição específica** dentro da ficha do candidato, utilize a **Aba 6 — Inscrições**:

- **Abrir detalhes da inscrição:** permite analisar documentos, registrar pendência, indeferir ou homologar em [Inscrições](../processos-seletivos/inscricoes.md).
- **Excluir Inscrição do Candidato** *(requer permissão `inscricoes.delete`)*:
  1. Clique no ícone de exclusão na linha da inscrição desejada e informe a **Justificativa da Exclusão** (obrigatória).
  2. **Regras de proteção aplicadas pelo sistema:**
     - **Trava de histórico financeiro relevante (selo `Protegida`):** se a inscrição possuir pagamento recebido/liquidado, cobrança externa emitida, tentativa incerta, estorno ou disputa, o botão de exclusão é substituído pelo indicador **`Protegida`** e a exclusão é bloqueada também no servidor, preservando integralmente o histórico financeiro para tratamento administrativo/cancelamento formal;
     - **Trava de recursos protocolados:** se a inscrição já possuir **recursos administrativos protocolados** vinculados a um período recursal, o sistema **bloqueia a exclusão** para preservar a integridade dos protocolos;
     - **Documentos enviados são preservados:** quando a exclusão é permitida (por exemplo, rascunhos sem histórico financeiro relevante), os arquivos pessoais/reutilizáveis enviados pelo candidato **não são excluídos** e permanecem no cadastro permanente do candidato, com registro completo em auditoria (`INSCRICAO_EXCLUIDA`).

## 4. Modo de Assistência ao Candidato {#modo-de-assistencia-ao-candidato}

Requer permissão `candidatos.assist` (ou `suporte.assist` no contexto de chamados).

O **Modo de Assistência** permite que o operador preste suporte formal e auditado a um candidato **permanecendo na sua própria sessão administrativa** — sem nunca fazer "login falso" na conta do candidato nem acessar ou alterar a senha dele.

### Os dois contextos atuais do Modo de Assistência

Hoje o sistema possui **dois contextos independentes de assistência auditada**:

1. **Modo de Assistência na Ficha do Candidato (`candidatos.assist`):** iniciado no cabeçalho desta ficha, ativa o **banner global âmbar** no topo de todas as telas administrativas (com duração de até 30 minutos e atalhos para *Dados Pessoais*, *Inscrições* e *Encerrar Assistência*) e marca todas as edições cadastrais permitidas com a sinalização `em_modo_assistencia = true` na Auditoria.
2. **Assistência vinculada ao Chamado de Suporte (`suporte.assist`):** iniciado dentro de [Suporte (Chamados)](../portal-e-comunicacao/suporte-chamados.md), registra sessão e trilha de auditoria (`suporte.assistencia_iniciar`, `suporte.assistencia_visualizada`, `suporte.assistencia_encerrar`) específicas daquele protocolo, mantendo o operador na tela administrativa do chamado. Os dois contextos são independentes — iniciar assistência no chamado não ativa o banner global nem libera edição cadastral sem abrir a ficha do candidato.

### Como iniciar e encerrar na Ficha do Candidato

1. No cabeçalho da ficha do candidato, clique em **Modo Assistência**.
2. Informe a **Justificativa do Atendimento Administrativo** (obrigatória, mínimo de 5 caracteres) e clique em **Confirmar e Iniciar Assistência**.
3. O sistema ativa o banner âmbar global **Modo de Assistência Ativo** no topo do Painel Administrativo, identificando o candidato, o operador responsável e exibindo os atalhos **Dados Pessoais**, **Inscrições** e **Encerrar Assistência**.
4. Ao concluir o atendimento, clique em **Encerrar Assistência** (no banner superior ou no cabeçalho da ficha), informe o **Resumo / Justificativa de Encerramento** (obrigatório, mínimo de 5 caracteres) e confirme.

### O que o administrador PODE e o que NÃO PODE fazer no Modo Assistência

| O que PODE fazer | O que NÃO PODE fazer |
|---|---|
| **Corrigir Dados Pessoais** (Aba 2) e, quando possuir permissão específica (`candidatos.update_cpf`), **corrigir CPF e E-mail** com vínculo ao atendimento. | **Não entra na conta do candidato**, não abre a visualização real da Área do Candidato nem assume a sessão dele (o operador permanece autenticado com seu próprio usuário administrativo). |
| **Atualizar Endereço e Formação Acadêmica** (Abas 3 e 4) em nome do suporte, preservando snapshots de inscrições já finalizadas. | **Não visualiza, não solicita e não altera diretamente a senha** do candidato (para redefinição de acesso, deve usar **Recuperar Senha**). |
| **Conferir Documentos, Inscrições, Pagamentos, Histórico e Suporte** (Abas 5 a 8) mantendo a barra fixa de acompanhamento no topo do painel. | **Não cria nova inscrição** nem percorre/finaliza etapas do assistente de inscrição no lugar do candidato. |
| **Registrar rastreabilidade jurídica (LGPD):** todas as edições cadastrais realizadas durante a sessão na ficha recebem automaticamente a marcação `em_modo_assistencia = true` na Auditoria (Aba 7), além dos eventos `ADMIN_ASSISTENCIA_CANDIDATO_INICIADA` e `ADMIN_ASSISTENCIA_CANDIDATO_ENCERRADA`. | **Não envia documentos, não assina declarações e não protocola recursos** em nome do candidato, nem **troca diretamente curso/programa, instituições ou cota** (para troca de escolhas, utilize [Liberar Alteração de Escolhas](../processos-seletivos/inscricoes.md#fluxo-reescolha-excepcional)). |
| Utilizar apenas as ações já autorizadas pelo seu próprio perfil administrativo. | **Não concede permissões extras:** se o operador não tiver permissão para corrigir CPF, bloquear conta ou excluir inscrição, o Modo Assistência não libera essas ações. |

## Interface demonstrativa — Ficha do Candidato (8 Abas)

<div class="areman-tela" data-guia="admin-candidato-assistencia" data-guia-titulo="Modo Assistência e Ações da Ficha do Candidato">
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
