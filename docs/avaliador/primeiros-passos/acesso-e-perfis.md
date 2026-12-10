# Acesso ao Portal e Identificação do Perfil

Os avaliadores de banca e os avaliadores de recursos utilizam a mesma página de login do sistema AREMAN, mas são direcionados automaticamente para portais, menus e conjuntos de permissões diferentes conforme o perfil cadastrado pela coordenação.

## 1. Como obter suas credenciais de acesso

As contas de **Avaliador de Banca** e de **Avaliador de Recursos** não possuem autocadastro público:

- Sua conta é criada diretamente pela administração do certame, com e-mail institucional ou pessoal informado e senha provisória definida no cadastro.
- A criação da conta **não dispara e-mail automático** com a senha; a coordenação informa diretamente suas credenciais iniciais.
- Não existe um botão ou recurso para criar conta de avaliador pela tela de cadastro de candidatos.

## 2. Como fazer login

1. Acesse o endereço oficial do portal e abra a tela **Acesso ao Portal** (`/login`).
2. No campo **CPF ou E-mail**, informe o **e-mail cadastrado** para sua conta de avaliador.
3. Informe sua **Senha**.
4. Opcionalmente, marque **Lembrar de mim neste dispositivo** (apenas em computadores de uso individual).
5. Clique no botão de entrada para acessar o sistema.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/login.html" data-src="../../../telas/candidato/login.html" title="Tela de Acesso ao Portal (Login Unificado)" style="height: 820px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Avaliadores entram na mesma tela de login utilizando e-mail e senha.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Proteções de segurança no login

- **Credenciais incorretas:** por segurança, o sistema exibe a mensagem neutra *"Não foi possível entrar. Verifique seus dados de acesso e tente novamente."*
- **Bloqueio temporário automático:** após **5 tentativas consecutivas** com senha incorreta, o acesso fica bloqueado temporariamente por **15 minutos** (*"Muitas tentativas de acesso. Por motivos de segurança, aguarde N minuto(s) antes de tentar novamente."*).
- **Verificação anti-bot (reCAPTCHA):** pode ser exigida automaticamente em segundo plano; se falhar por tempo de tela aberta, recarregue a página e tente novamente.
- **Conta inativa ou bloqueada:** se a coordenação inativar ou bloquear sua conta, o sistema encerra imediatamente todas as sessões ativas e impede novo acesso exibindo *"Sua conta de usuário está inativa ou bloqueada. Entre em contato com a administração."*

## 3. Verificação em Dois Fatores (2FA) por e-mail <span class="doc-tag doc-tag--cond">Condicional</span>

A política global de verificação em dois fatores por e-mail aplica-se de forma diferente aos dois perfis:

- **Avaliador de Banca:** **não** passa por etapa de 2FA; após validar e-mail e senha, entra diretamente em **Painel do Avaliador** (`/avaliador`).
- **Avaliador de Recursos (Analista de Recursos):** quando a verificação em dois fatores administrativa estiver ativada no sistema, após informar e-mail e senha você será direcionado para a tela **Verificação de Segurança (2FA)** antes de acessar a fila de recursos.

Na tela de 2FA:

1. O sistema envia imediatamente um código numérico de **6 dígitos** para o seu e-mail cadastrado (com validade de **10 minutos** e até **5 tentativas**).
2. Digite os 6 dígitos no campo **Código de Liberação** e clique em **Validar e Entrar**.
3. Se o código não chegar ou expirar, aguarde **60 segundos** e clique em **Reenviar código por e-mail** (limite de 5 envios por hora e 15 por dia).

<div class="areman-tela" data-guia="aval-recursos-2fa" data-guia-titulo="Verificação em Dois Fatores (2FA) — Analista de Recursos">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/avaliador/recursos-2fa.html" data-src="../../../telas/avaliador/recursos-2fa.html" title="Tela de Verificação em Dois Fatores (2FA) para Analista de Recursos" style="height: 820px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (exibida ao Analista de Recursos quando o 2FA global está ativo).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 4. Recuperação de senha e sessão expirada

!!! warning "O link 'Esqueci minha senha' não funciona para avaliadores"
    O fluxo público de recuperação de senha (`/esqueci-senha`) é restrito exclusivamente a contas de **candidatos**. Mesmo que a tela exiba a confirmação genérica *"Solicitação recebida!"*, **nenhum e-mail é enviado** para contas de Avaliador de Banca ou Avaliador de Recursos. Caso esqueça sua senha, solicite nova credencial diretamente à coordenação administrativa do certame.

- **Sessão expirada:** a sessão permanece ativa por **120 minutos** de inatividade. Ao expirar, qualquer ação redireciona para a tela de login com o aviso *"Sua sessão expirou por inatividade. Faça login novamente para continuar."*
- **Encerramento da sessão (Sair):** clique em **Sair** no rodapé do menu lateral ou no menu do seu nome no canto superior direito.

## 5. Como identificar seu perfil e quais são seus limites

Ao entrar no sistema, você identifica imediatamente o seu perfil observando o subtítulo abaixo do seu nome no canto superior direito da tela:

| Característica | Avaliador de Banca (`Avaliador da Banca`) | Avaliador de Recursos (`Analista de Recursos`) |
|---|---|---|
| **Endereço inicial** | `/avaliador` | `/admin/recursos/recebidos` |
| **Itens de menu visíveis** | `Painel Geral`, `Minhas Avaliações`, `Notas e Pareceres` | Apenas `RECURSOS → Recursos Recebidos` |
| **O que visualiza** | Apenas inscrições com atribuição ativa para sua conta | Apenas protocolos de recurso com atribuição ativa para sua conta |
| **Acesso a outros módulos** | Bloqueado; redireciona automaticamente para `/avaliador` | Bloqueado; qualquer outra URL redireciona para `Recursos Recebidos` |
| **Uma conta pode ter os dois perfis ou alternar entre eles?** | **Não.** Pela gestão de usuários do sistema, cada conta interna possui um único perfil exclusivo, sem botão de alternância entre áreas. | **Não.** Para atuar simultaneamente em banca curricular e em recursos, a coordenação precisa definir contas distintas ou o perfil adequado. |
| **Alteração de senha e perfil próprio** | Disponível em [Minha conta e segurança](../minha-conta/perfil-e-seguranca.md) | Indisponível no painel (solicitar à coordenação administrativa) |

## Veja também

- [Primeiro acesso e alertas](primeiro-acesso-e-alertas.md)
- [Minha conta e segurança](../minha-conta/perfil-e-seguranca.md)
- [Solução de problemas: Acesso e conta](../solucao-de-problemas/acesso-e-conta.md)
