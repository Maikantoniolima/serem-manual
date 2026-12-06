# Primeiro Acesso e Alertas do Painel

Logo após criar sua conta e concluir a verificação de e-mail (quando exigida pelo sistema), seu primeiro acesso à Área do Candidato apresenta um conjunto específico de alertas e pendências automáticas porque apenas os dados iniciais de cadastro foram preenchidos (completude inicial de **12%** — **88% pendente**).

Esta página explica exatamente o que aparece no primeiro login, o que cada aviso significa, onde clicar para regularizar e o que muda no painel após completar seu perfil.

## Como o Painel aparece no primeiro acesso

Ao entrar pela primeira vez com uma conta recém-criada, o sistema exibe o **Painel** com alertas de cadastro incompleto e nenhum processo iniciado:

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/painel-primeiro-acesso.html" data-src="../../../telas/candidato/painel-primeiro-acesso.html" title="Painel do Candidato no Primeiro Acesso" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (conta recém-criada com 12% de completude).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Todos os alertas e elementos exibidos no primeiro login

### 1. Barreira de verificação de e-mail <span class="doc-tag doc-tag--cond">Condicional</span>

- **Texto exibido:** *Segurança da Conta — Etapa Obrigatória* · *Confirme seu endereço de e-mail* (com aviso: *"Para continuar sua inscrição, confirme seu e-mail com o código de segurança enviado."*).
- **Quando aparece:** somente quando a verificação obrigatória de e-mail estiver ativa no sistema e a conta ainda não tiver o e-mail confirmado.
- **O que fazer / onde clicar:** informar o código numérico de 6 dígitos e clicar em **Confirmar e Ativar Conta** (ou usar **Corrigir e-mail** / **Não recebeu o código? Clique para reenviar**).
- **Impede operações?** **Sim.** Bloqueia todas as demais telas da Área do Candidato até a confirmação do código.
- **Quando desaparece:** imediatamente após validar o código de 6 dígitos.

### 2. Aviso no cabeçalho: "Complete seu cadastro."

- **Texto exibido:** `Complete seu cadastro.` acompanhado do link **Completar**.
- **Quando aparece:** sempre que o perfil obrigatório ainda não atingiu 100% ou o endereço residencial ainda não foi cadastrado.
- **O que significa:** faltam dados obrigatórios em **Dados Pessoais** (RG, órgão emissor, data de nascimento, sexo, estado civil e nome da mãe), **Endereço Residencial** e/ou **Formação e CRM**.
- **Onde clicar:** clique em **Completar** (leva para [Meu Cadastro](meu-cadastro.md)).
- **Quando desaparece:** assim que as 3 abas de **Meu Cadastro** atingirem 100% e o endereço estiver salvo.

### 3. Banner superior de pendências

- **Texto exibido:** *"Você possui 1 pendência que precisa de atenção."* e *"Acesse a Central de Pendências e Tarefas para regularizar documentos, pagamentos, cadastro ou rascunhos em aberto."*
- **Quando aparece:** sempre que existe ao menos 1 item na aba **Ação necessária** da Central de Pendências (no primeiro login, corresponde ao item de cadastro incompleto).
- **Onde clicar:** clique em **Ver Pendências** (abre [Pendências](../inscricao/homologacao-e-pendencias.md)).
- **Quando desaparece:** quando todos os itens de **Ação necessária** forem regularizados.

### 4. Cartão em "Alertas Importantes": "Cadastro Incompleto"

- **Texto exibido:** título **Cadastro Incompleto** e descrição *"Seu cadastro de dados pessoais e endereço ainda não está completo. Complete as informações para garantir suas inscrições."*
- **Quando aparece:** enquanto o perfil não estiver 100% completo ou faltar endereço salvo.
- **Onde clicar:** clique em **Completar Cadastro** (leva para [Meu Cadastro](meu-cadastro.md)).
- **Quando desaparece:** ao concluir os campos obrigatórios de **Meu Cadastro**.

### 5. Cartão em "Alertas Importantes": "Cronograma Oficial"

- **Texto exibido:** título **Cronograma Oficial** e descrição *"Fique atento aos prazos de recursos e retificações de edital divulgados no Portal Oficial."*
- **Quando aparece:** **sempre** — é um aviso informativo permanente exibido para todos os candidatos.
- **Onde clicar:** clique em **Ver Comunicados** para abrir a seção de comunicados oficiais em [Mensagens e comunicados](../comunicacao/mensagens-e-comunicados.md).
- **Quando desaparece:** não desaparece; serve como lembrete contínuo para acompanhar o cronograma.

### 6. Notificação de boas-vindas no sino e botão "Mensagens e comunicados"

- **Texto exibido:** ponto colorido no ícone do sino da barra superior e botão **Mensagens e comunicados (1 não lida)** (ou 2 não lidas se houve verificação de e-mail).
- **O que significa:** ao criar a conta, o sistema envia automaticamente a notificação de boas-vindas (*"Bem-vindo(a) ao Portal do Candidato CERMAM"*).
- **Quando desaparece:** ao ler a mensagem ou clicar em **Marcar todas como lidas** em [Mensagens e comunicados](../comunicacao/mensagens-e-comunicados.md).

### 7. Bloco central: "Nenhuma inscrição ativa no momento"

- **Texto exibido:** *"Nenhuma inscrição ativa no momento"* e *"Você ainda não iniciou nenhuma candidatura para os certames vigentes. Consulte os editais abertos e inscreva-se agora mesmo."*
- **Onde clicar:** clique em **Explorar Processos Disponíveis** (ou no botão **+ Nova Inscrição** do menu lateral).
- **Quando desaparece:** assim que você inicia sua primeira inscrição.

### 8. Pendência na Central de Pendências

Ao clicar em **Ver Pendências** no primeiro login, a aba **Ação necessária** exibe o cartão **Completar Dados Cadastrais Obrigatórios** com o indicador `Completude atual do perfil: 12%` e o botão **Completar Cadastro**:

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/pendencias-primeiro-acesso.html" data-src="../../../telas/candidato/pendencias-primeiro-acesso.html" title="Central de Pendências no Primeiro Acesso" style="height: 820px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (pendência inicial de cadastro em 12%).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

!!! note "O que NÃO aparece automaticamente no primeiro login"
    - Não há modal automático de boas-vindas (o botão **Ações Rápidas** só abre quando clicado).
    - Não há alerta de documentos obrigatórios antes de iniciar uma inscrição (documentos são exigidos conforme cada edital na Etapa 4).
    - Avisos em faixa no topo só aparecem se a comissão tiver publicado avisos institucionais ativos.

## O cadastro incompleto impede iniciar uma inscrição?

Entenda exatamente onde o sistema permite avançar e onde bloqueia:

| Tela / Ação | Com cadastro incompleto (< 100%) |
|---|---|
| **Processos Disponíveis → Selecionar edital** | **Permitido.** Cria a inscrição em `Rascunho` e abre a Etapa 1. |
| **Etapa 1 → Salvar rascunho** | **Permitido.** Salva o preenchimento parcial feito até o momento. |
| **Etapa 1 → Salvar e continuar** | **Bloqueado.** Exibe aviso *"Atenção: existem dados cadastrais obrigatórios pendentes"* e impede avançar para a Etapa 2 até atingir 100%. |
| **Etapa 5 → Finalizar Inscrição** | **Bloqueado.** Revalida a completude cadastral antes da finalização definitiva. |

## O que muda depois de completar o cadastro

Assim que você preencher e salvar as 3 abas obrigatórias em [Meu Cadastro](meu-cadastro.md) (atingindo 100%):

1. Desaparecem o aviso `Complete seu cadastro.` do cabeçalho, o banner âmbar de pendências (se não houver outra pendência) e o alerta vermelho **Cadastro Incompleto**.
2. Em **Pendências**, a aba **Ação necessária** passa a exibir *"Você está em dia!"* e o item migra para a aba **Histórico** como **Cadastro Cadastral e Acadêmico Completo**.
3. Você passa a avançar livremente da Etapa 1 para as etapas seguintes da inscrição (veja o painel regularizado na página principal da [Área do Candidato](../index.md)).

## Veja também

- [Meu Cadastro](meu-cadastro.md)
- [Criar conta, verificação e login](criar-conta-e-login.md)
- [Solução de problemas: Acesso e cadastro](../solucao-de-problemas/acesso-e-cadastro.md)
