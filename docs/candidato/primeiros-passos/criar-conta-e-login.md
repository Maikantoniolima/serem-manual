# Criar Conta, Verificação de E-mail e Login

Para participar de um processo seletivo, crie sua conta com CPF e e-mail válidos, confirme o código enviado por e-mail quando exigido e acesse o portal com suas credenciais.

## Criar cadastro

1. Na tela de acesso, clique em **Crie seu cadastro para inscrever-se**.
2. Preencha CPF, Nome Completo, E-mail, Telefone / WhatsApp, Senha e Confirmar Senha.
3. Consulte os **Termos de Uso** e a **Política de Privacidade** pelos links exibidos e marque a caixa: *"Declaro que li e aceito os Termos de Uso e estou ciente da Política de Privacidade do AREMAN."*
4. Clique em **Criar cadastro**.

!!! info "Aceite obrigatório no cadastro e independência de cookies"
    - O botão **Criar cadastro** permanece desabilitado enquanto a caixa de aceite não for marcada; o cadastro também é bloqueado no servidor sem confirmação válida.
    - Se a administração publicar uma nova versão dos Termos de Uso ou da Política de Privacidade enquanto você preenche o formulário, o sistema exibirá um aviso solicitando que você consulte os documentos atualizados e confirme novamente o aceite (preservando os dados seguros já preenchidos, exceto senhas).
    - O aceite cadastral **não** se confunde com cookies opcionais: rejeitar cookies analíticos no Portal Público nunca impede criar conta, fazer login, inscrever-se, pagar taxas ou consultar resultados.

<div class="areman-tela" data-guia="cand-cadastro" data-guia-titulo="Criar Conta no AREMAN">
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
| Nome Completo | Sim | Nome civil completo conforme documento oficial, convertido automaticamente para maiúsculas, com mínimo de 2 palavras válidas e 5 letras, sem abreviações, números, emojis ou símbolos incompatíveis |
| E-mail | Sim | Endereço válido e único no sistema |
| Telefone / WhatsApp | Sim | 10 ou 11 dígitos com DDD |
| Senha | Sim | Mínimo de 8 caracteres |
| Confirmar Senha | Sim | Igual à senha informada |
| Termos de Uso e Privacidade | Sim | Aceite obrigatório para concluir |

## Verificação de e-mail <span class="doc-tag doc-tag--cond">Condicional</span>

Quando a verificação de e-mail estiver ativa no sistema, após criar a conta você é direcionado à tela **Confirme seu endereço de e-mail**:

1. Localize na sua caixa de entrada (ou pasta de spam/lixo eletrônico) o código numérico de 6 dígitos.
2. Informe os 6 dígitos nos campos exibidos e clique em **Confirmar e Ativar Conta**.
3. Se digitou o e-mail incorretamente, clique em **Corrigir e-mail**, informe o novo endereço e clique em **Atualizar e Reenviar**. Após a verificação concluída, a alteração de e-mail só pode ser solicitada pela Central de Suporte.
4. Se o código não chegar após o contador (padrão de 60 segundos), clique em **Não recebeu o código? Clique para reenviar**.

Enquanto a verificação estiver pendente, as demais páginas da Área do Candidato permanecem bloqueadas. Cada código tem validade padrão de 10 minutos e permite até 5 tentativas de validação.

<div class="areman-tela" data-guia="cand-verificar-email" data-guia-titulo="Verificação de E-mail (Código de 6 Dígitos)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/verificar-email.html" data-src="../../../telas/candidato/verificar-email.html" title="Tela Verificação de E-mail" style="height: 760px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Nenhum e-mail real é enviado.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Acesso ao Portal (Login)

1. Informe seu CPF (com ou sem pontuação) ou e-mail cadastrado no campo **CPF ou E-mail**.
2. Informe sua senha e clique em **Já tem login? Clique aqui**.
3. Opcionalmente, marque **Lembrar de mim neste dispositivo** quando estiver em equipamento pessoal.
4. Caso tenha esquecido sua senha, siga as orientações de [Recuperar senha](recuperar-senha.md).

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

## Dúvidas frequentes

??? question "Este CPF já está cadastrado no sistema"
    Já existe uma conta vinculada ao CPF informado. Volte à tela de login e entre com seu CPF/e-mail ou utilize [Recuperar senha](recuperar-senha.md).

??? question "Muitas tentativas de acesso"
    Após 5 tentativas incorretas de senha, o login é bloqueado temporariamente por 15 minutos por segurança. Aguarde o prazo ou redefina sua senha.

??? question "Posso alterar meu CPF ou e-mail depois de ativar a conta?"
    Não diretamente pelo perfil. Para preservar a validade jurídica das inscrições, alterações de CPF ou e-mail após a verificação exigem abertura de chamado na [Central de Suporte](../comunicacao/suporte-e-chamados.md) com validação de titularidade.

??? question "Por que o botão Criar cadastro permanece desabilitado ao preencher o Nome Completo?"
    O campo **Nome Completo** exige nome e sobrenome completos (pelo menos 2 palavras válidas e 5 letras), sem abreviações, letras isoladas, números, emojis ou caracteres especiais incompatíveis. O sistema converte automaticamente o texto para maiúsculas e exibe abaixo do campo o contador de palavras e caracteres, além da orientação permanente de conferência com o documento oficial de identificação.

## Veja também

- [Recuperar senha](recuperar-senha.md)
- [Meu Cadastro](meu-cadastro.md)
- [Solução de problemas: Acesso e cadastro](../solucao-de-problemas/acesso-e-cadastro.md)
