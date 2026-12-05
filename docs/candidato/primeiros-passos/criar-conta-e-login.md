# Criar Conta, Verificação de E-mail e Login

Para participar de um processo seletivo, crie sua conta com CPF e e-mail válidos, confirme o código enviado por e-mail quando exigido e acesse o portal com suas credenciais.

## Criar cadastro

1. Na tela de acesso, clique em **Crie seu cadastro para inscrever-se**.
2. Preencha CPF, Nome Completo, E-mail, Telefone / WhatsApp, Senha e Confirmar Senha.
3. Marque a caixa de aceite dos Termos de Uso e da Política de Privacidade.
4. Clique em **Criar cadastro**.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/cadastro.html" data-src="../../../telas/candidato/cadastro.html" title="Tela Criar cadastro" style="height: 760px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Exemplo de CPF para teste: 123.456.789-09.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Campos do cadastro inicial

| Campo | Obrigatório | Regra |
|---|---|---|
| CPF | Sim | 11 dígitos válidos; único por candidato |
| Nome Completo | Sim | Nome e sobrenome (mínimo 2 palavras) |
| E-mail | Sim | Endereço válido e único no sistema |
| Telefone / WhatsApp | Sim | 10 ou 11 dígitos com DDD |
| Senha | Sim | Mínimo de 8 caracteres |
| Confirmar Senha | Sim | Igual à senha informada |
| Termos de Uso e Privacidade | Sim | Aceite obrigatório para concluir |

## Verificação de e-mail <span class="doc-tag doc-tag--cond">Condicional</span>

Quando a verificação de e-mail estiver ativa no sistema, após criar a conta você será direcionado à tela **Confirme seu endereço de e-mail**:

1. Localize na sua caixa de entrada (ou spam) o código numérico de 6 dígitos.
2. Informe os 6 dígitos nos campos exibidos e clique em **Confirmar e Ativar Conta**.
3. Caso tenha digitado o e-mail incorretamente, clique em **Corrigir e-mail**, informe o novo endereço e clique em **Atualizar e Reenviar**.
4. Se o código não chegar após o tempo indicado no contador (padrão de 60 segundos), clique em **Não recebeu o código? Clique para reenviar**.

Enquanto a verificação estiver pendente, as demais páginas da Área do Candidato permanecem bloqueadas. Cada código tem validade padrão de 10 minutos e permite até 5 tentativas.

## Acesso ao Portal (Login)

1. Informe seu CPF (com ou sem pontuação) ou e-mail cadastrado no campo **CPF ou E-mail**.
2. Informe sua senha e clique em **Já tem login? Clique aqui**.
3. Para recuperar a senha, clique em **Esqueci minha senha**, informe seu CPF ou e-mail e utilize o link recebido (válido por 30 minutos).

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/login.html" data-src="../../../telas/candidato/login.html" title="Tela Acesso ao Portal" style="height: 760px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Dúvidas frequentes e erros comuns

??? question "Este CPF já está cadastrado no sistema"
    Já existe uma conta vinculada ao CPF informado. Volte à tela de login e entre com seu CPF/e-mail ou utilize **Esqueci minha senha**.

??? question "Muitas tentativas de acesso"
    Após 5 tentativas incorretas de senha, o login é bloqueado temporariamente por 15 minutos por segurança. Aguarde o prazo ou redefina sua senha.

??? question "Posso alterar meu CPF depois de criar a conta?"
    Não. O CPF identifica o candidato de forma única. Caso haja erro no cadastro inicial, abra um chamado em **Suporte**.

## Próximo passo

- [Meu Cadastro](meu-cadastro.md)
