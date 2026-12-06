# Solução de Problemas — Acesso e Conta

## Não consigo entrar no portal (credenciais inválidas)

**Problema:** Ao informar seu e-mail e senha na tela **Acesso ao Portal**, o sistema exibe *"Não foi possível entrar. Verifique seus dados de acesso e tente novamente."*

**Possíveis causas:**

- Erro de digitação no e-mail cadastrado ou na senha (ou tecla `Caps Lock` ativada);
- Tentativa de entrar informando CPF em vez do e-mail cadastrado (contas internas de avaliador autenticam por **e-mail e senha**);
- A senha provisória foi alterada anteriormente ou redefinida pela administração.

**O que fazer:**

1. Confira o e-mail exato informado pela coordenação e digite a senha verificando letras maiúsculas e minúsculas.
2. Evite exceder **5 tentativas incorretas seguidas** para não acionar o bloqueio temporário de 15 minutos.

**Quando procurar a coordenação:** Se você conferiu o e-mail e continua sem conseguir acessar, solicite à coordenação administrativa a conferência da conta ou uma nova senha.

**Veja também:** [Acesso ao portal e identificação do perfil](../primeiros-passos/acesso-e-perfis.md).

---

## Esqueci minha senha e não recebo o e-mail de "Esqueci minha senha"

**Problema:** Você clicou em **Esqueci minha senha** na tela de login, recebeu a mensagem *"Solicitação recebida!"*, mas nenhum e-mail chegou.

**Possíveis causas:**

- O fluxo público `/esqueci-senha` é restrito exclusivamente a contas de **candidatos**. Por segurança anti-enumeração, a tela exibe resposta genérica, mas **não envia e-mail** para contas de **Avaliador de Banca** nem de **Avaliador de Recursos**.

**O que fazer:**

1. Não repita novas solicitações na tela pública de recuperação de senha.
2. Solicite diretamente à coordenação administrativa do certame uma nova credencial de acesso.

**Quando procurar a coordenação:** Sempre que esquecer a senha da sua conta de avaliador.

**Veja também:** [Acesso ao portal e identificação do perfil](../primeiros-passos/acesso-e-perfis.md#4-recuperacao-de-senha-e-sessao-expirada).

---

## Muitas tentativas de acesso — conta bloqueada temporariamente

**Problema:** O sistema impede novas tentativas exibindo *"Muitas tentativas de acesso. Por motivos de segurança, aguarde N minuto(s) antes de tentar novamente."*

**Possíveis causas:**

- Foram registradas **5 tentativas consecutivas** com credenciais incorretas no mesmo dispositivo/e-mail, disparando o bloqueio automático de **15 minutos**.

**O que fazer:**

1. Aguarde o término completo do prazo informado sem realizar novas tentativas.
2. Confira suas credenciais antes de tentar novamente.

**Quando procurar a coordenação:** Se após aguardar os 15 minutos você não lembrar a senha correta.

**Veja também:** [Acesso ao portal e identificação do perfil](../primeiros-passos/acesso-e-perfis.md).

---

## Minha conta aparece como inativa ou bloqueada

**Problema:** Ao fazer login ou navegar, sua sessão é encerrada e aparece *"Sua conta de usuário está inativa ou bloqueada. Entre em contato com a administração."*

**Possíveis causas:**

- A coordenação alterou o status da sua conta para **Inativo** (o que encerra imediatamente todas as sessões ativas e bloqueia novos logins, sem envio de e-mail automático).

**O que fazer:**

1. Não tente criar uma conta nova pela tela de cadastro público (que cria perfil de candidato).
2. Confirme com a coordenação se sua participação na banca ou comissão recursal foi encerrada ou se a conta precisa ser reativada.

**Quando procurar a coordenação:** Sempre que essa mensagem for exibida.

**Veja também:** [Comunicações e intervenções administrativas](../mensagens/comunicacoes-e-intervencoes.md).

---

## Código de Verificação 2FA não chega ou expira (Avaliador de Recursos)

**Problema:** Ao fazer login como **Analista de Recursos**, o sistema solicita o código numérico de 6 dígitos na tela **Verificação de Segurança (2FA)**, mas o e-mail não chega ou o código é recusado.

**Possíveis causas:**

- A política global de 2FA por e-mail está ativa (ela se aplica ao perfil `Analista de Recursos`);
- O e-mail foi direcionado para **Spam / Lixo eletrônico**;
- O código expirou (validade de **10 minutos**), excedeu **5 tentativas** ou foi invalidado por um reenvio mais recente.

**O que fazer:**

1. Procure na caixa de entrada e no spam pelo assunto **`Código de Liberação de Acesso Administrativo`**.
2. Aguarde **60 segundos** e clique em **Reenviar código por e-mail** (limite de 5 envios/hora e 15/dia).
3. Digite sempre os 6 números do e-mail mais recente.

**Quando procurar a coordenação:** Se o e-mail cadastrado estiver desatualizado ou se o código não chegar mesmo após reenvio.

**Veja também:** [Acesso ao portal e identificação do perfil](../primeiros-passos/acesso-e-perfis.md#3-verificacao-em-dois-fatores-2fa-por-e-mail-condicional).

---

## Não consigo alterar minha senha ou não encontro "Meu Perfil"

**Problema:** Ao abrir o menu do seu nome no canto superior direito, aparecem apenas seu nome, e-mail e **Sair** (sem **Meu Perfil** nem **Segurança**).

**Possíveis causas:**

- Sua conta possui o perfil **Analista de Recursos**, cujo acesso é restrito exclusivamente às telas de **Recursos Recebidos** (sem acesso às rotas `/admin/perfil` ou `/admin/perfil/seguranca`).
- No perfil **Avaliador de Banca**, as opções **Meu Perfil** e **Segurança** ficam normalmente disponíveis no menu superior.

**O que fazer:**

1. Verifique o subtítulo abaixo do seu nome na barra superior (`Avaliador da Banca` ou `Analista de Recursos`).
2. Se for **Analista de Recursos**, solicite alteração de nome, e-mail ou senha diretamente à coordenação administrativa.
3. Se for **Avaliador de Banca**, clique no seu nome → **Segurança** e use **Alterar Senha de Acesso** (mínimo de 8 caracteres, diferente da senha atual).

**Quando procurar a coordenação:** Sempre que um Analista de Recursos precisar alterar dados cadastrais ou senha, ou se um Avaliador de Banca não lembrar a senha atual.

**Veja também:** [Minha conta e segurança](../minha-conta/perfil-e-seguranca.md).

---

## Entrei no perfil errado ou não encontro a área que preciso acessar

**Problema:** Você esperava ver a **Avaliação Curricular**, mas o sistema abriu **Recursos Recebidos** (ou o contrário), ou redirecionou ao tentar abrir outra URL.

**Possíveis causas:**

- Cada conta interna possui um **único perfil exclusivo** (`Avaliador da Banca` ou `Analista de Recursos`), sem botão de alternância entre áreas;
- O sistema redireciona automaticamente qualquer tentativa de acessar módulos fora das permissões da sua conta.

**O que fazer:**

1. Confira o subtítulo do perfil abaixo do seu nome no canto superior direito.
2. Caso você atue em outra função (ou em ambas), verifique se recebeu uma conta distinta da coordenação ou solicite o ajuste do perfil.

**Quando procurar a coordenação:** Sempre que o perfil atribuído à sua conta não corresponder à sua designação na banca/comissão.

**Veja também:** [Acesso ao portal e identificação do perfil](../primeiros-passos/acesso-e-perfis.md#5-como-identificar-seu-perfil-e-quais-sao-seus-limites).
