# Procedimentos — Cadastro e Acesso

## 1. Candidato solicita alteração de e-mail

### Situação
O candidato precisa trocar o e-mail cadastrado porque digitou incorretamente no cadastro ou perdeu acesso definitivo à caixa postal antiga (o campo de e-mail é bloqueado na Área do Candidato em contas já ativas).

### Possíveis causas
- Erro de digitação no momento da criação da conta.
- Encerramento ou perda de acesso ao provedor de e-mail antigo.

### Onde verificar
**Gestão de Candidatos → Candidatos → [Ficha do Candidato] → Aba Dados Pessoais**.

### O que conferir antes de agir
1. Identidade do solicitante (documento oficial com foto enviado no chamado ou conferência cadastral).
2. Se o novo e-mail já está em uso por outra conta no sistema (o e-mail deve ser único).
3. Se o candidato consegue entrar com **CPF + senha** (quando lembra a senha) ou se também esqueceu a senha (neste caso, o pedido pode chegar pelos canais institucionais do edital).

### Permissões necessárias
Perfil `ADMIN` ou operador autorizado à edição cadastral de candidatos.

### Como resolver
1. Receba a solicitação via [Suporte (Chamados)](../../portal-e-comunicacao/suporte-chamados.md) (ou canal oficial do edital se o candidato perdeu acesso total).
2. Acesse **Gestão de Candidatos → Candidatos**, localize o candidato pelo CPF ou nome e abra a ficha.
3. Na aba **Dados Pessoais**, acione a alteração do endereço de e-mail.
4. Informe o **novo endereço de e-mail** e registre a **justificativa administrativa** (ex.: número do chamado `SUP-000001`).
5. Confirme a alteração.

### Demonstração interativa

<div class="areman-tela" data-guia="admin-correcao-email" data-guia-titulo="Correção Administrativa de E-mail">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-candidato-detalhe.html" data-src="../../../../telas/administrador/admin-candidato-detalhe.html" title="Ficha do Candidato — Correção de E-mail" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Resultado esperado
- O novo e-mail passa a constar imediatamente na ficha do candidato.
- O login por e-mail e todas as futuras notificações, links de recuperação de senha e avisos passam a ser direcionados ao novo endereço.

### Impacto no candidato
O candidato entra imediatamente com o novo e-mail (ou com seu CPF) e a mesma senha. Se também esqueceu a senha, já pode usar **Esqueci minha senha** recebendo o link no novo endereço. Consulte [Área do Candidato: Acesso e cadastro](../../../candidato/solucao-de-problemas/acesso-e-cadastro.md).

### Comunicações geradas
Envio de e-mail transacional de notificação/recuperação (quando acionado) pela fila prioritária.

### Modelo sugerido de resposta ao chamado

!!! tip "Sugestão editorial de atendimento (não é template oficial cadastrado no sistema)"
    ```text
    Olá. Conforme solicitado no protocolo SUP-000001, atualizamos o endereço de e-mail vinculado ao seu cadastro no AREMAN. A partir de agora, utilize o novo e-mail (ou seu CPF) para acessar a Área do Candidato e acompanhar as comunicações do processo seletivo. Caso precise redefinir sua senha, utilize a opção "Esqueci minha senha" na tela de login.
    ```

### Encerramento e Auditoria
Altere o chamado para `RESOLVIDO`/`ENCERRADO` e confirme o registro da alteração em **Administração → Auditoria** filtrando pelo módulo de Candidatos.

### Quando não é possível resolver
Se o novo e-mail já pertence a outra conta ativa no sistema, o AREMAN bloqueia a duplicidade. Informe o candidato para fornecer um endereço exclusivo.

---

## 2. Candidato solicita correção de CPF

### Situação
O candidato cadastrou o CPF com erro de digitação e o campo aparece bloqueado com o selo **Protegido** em **Meu Cadastro**.

> **Regra obrigatória:** **nunca oriente o candidato a criar uma segunda conta** para corrigir CPF incorreto.

### Possíveis causas
Erro de digitação no cadastro inicial.

### Onde verificar
**Gestão de Candidatos → Candidatos → [Ficha do Candidato] → Aba Dados Pessoais**.

### O que conferir antes de agir
1. Documento oficial com foto e CPF legível anexado ao chamado.
2. Pesquise em **Candidatos** se já existe outra conta cadastrada com o CPF correto (tratamento de cadastro duplicado exige análise da coordenação antes de qualquer alteração).
3. Valide os 11 dígitos do CPF informado.

### Permissões necessárias
Perfil `ADMIN` com permissão específica de alteração de CPF (`update_cpf`).

### Como resolver
1. Abra a ficha do candidato em **Gestão de Candidatos → Candidatos**.
2. Na aba **Dados Pessoais**, acione a edição do CPF.
3. Informe o CPF corrigido (o sistema valida dígitos verificadores e unicidade) e preencha a **justificativa obrigatória** com referência ao protocolo de suporte.
4. Salve e confirme que as inscrições vinculadas àquela conta passaram a refletir o CPF corrigido.

### Resultado esperado e Impacto no candidato
Todas as inscrições, comprovantes e relatórios vinculados ao candidato passam a exibir o CPF corrigido, e o login por CPF passa a exigir o novo número imediatamente.

### Modelo sugerido de resposta ao chamado

!!! tip "Sugestão editorial de atendimento (não é template oficial cadastrado no sistema)"
    ```text
    Olá. Após conferência do documento oficial anexado ao chamado SUP-000001, realizamos a correção do CPF em seu cadastro. A atualização já reflete automaticamente em suas inscrições e no acesso à Área do Candidato.
    ```

### Quando não é possível resolver
Se já existir uma segunda conta ativa com o CPF correto (cadastro duplicado), o sistema bloqueia a sobrescrita por unicidade; encaminhe o caso à coordenação para avaliação de inativação da conta duplicada sem inscrições válidas.

---

## 3. Recuperação de acesso, bloqueios e outras correções cadastrais

| Problema | Quem resolve | Procedimento administrativo real |
|---|---|---|
| **Esqueceu a senha (tem acesso ao e-mail)** | Próprio candidato (`Esqueci minha senha`) ou Admin | Na ficha do candidato, clique em **Enviar Link de Recuperação de Senha** (prioridade `CRITICA` / Reserva Prioritária). **Nunca solicite a senha do candidato.** |
| **Código de verificação de e-mail (6 dígitos) não chega** | Candidato (`Reenviar` / `Corrigir e-mail`) ou Admin | Conferir a aba **Falhas** em [E-mails e Campanhas](../../portal-e-comunicacao/emails-e-campanhas.md) e validar se o e-mail está digitado corretamente. |
| **Bloqueio temporário (5 tentativas incorretas)** | Automático (15 minutos) | Orientar o candidato a aguardar 15 minutos ou redefinir a senha. |
| **Conta bloqueada ou inativada administrativamente** | Admin (`ADMIN`) | Na ficha do candidato, verificar o histórico em Auditoria e, se autorizado, reativar a conta. |
| **Nome, data de nascimento, endereço, telefone, formação ou CRM** | **Próprio candidato** em **Meu Cadastro** (3 abas) | Orientar o candidato a corrigir diretamente em [Meu Cadastro](../../../candidato/primeiros-passos/meu-cadastro.md). Somente **CPF** e **e-mail** em conta ativa são bloqueados para edição pelo candidato. |
