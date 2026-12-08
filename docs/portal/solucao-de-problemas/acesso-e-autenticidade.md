# Acesso, Cadastro e Autenticidade de Documentos

### Meu CPF ou e-mail já está cadastrado ao tentar criar conta
- **Causa:** já existe uma conta ativa no sistema vinculada a esse CPF ou e-mail (mesmo de processos seletivos anteriores).
- **Como resolver:** não crie outra conta. Acesse a tela de entrada (`/login`) clicando em **Entrar** e use **Recuperar senha** (`/esqueci-senha`) para redefinir o acesso. Veja [Acesso e cadastro (Candidato)](../../candidato/solucao-de-problemas/acesso-e-cadastro.md).

### Esqueci minha senha ou não recebi o e-mail de confirmação
- **Como resolver:** verifique as pastas **Spam**, **Lixo Eletrônico** e **Promoções** do seu e-mail. Se tiver acesso ao e-mail, utilize **Recuperar senha** (`/esqueci-senha`) ou reenvie o código de 6 dígitos na tela de verificação.
- **Se perdeu acesso ao e-mail cadastrado:** caso lembre a senha, entre usando **CPF + senha** e abra um chamado de suporte solicitando a alteração do e-mail. Caso tenha esquecido a senha **e** perdido o e-mail, utilize o canal oficial de atendimento divulgado no **Edital do processo seletivo**.

### A Chave de Autenticação Digital dá "Documento Não Localizado" ou "Chave Inválida"
- **Possíveis causas:**
  1. Erro de digitação na chave de 32 caracteres (ex.: trocar `0` por `O`).
  2. Você está tentando validar o código *Autenticação Eletrônica* de 24 caracteres do **Comprovante de Pagamento em PDF** — esse código **não** é consultável em `/autenticidade` (apenas **Comprovante Oficial de Inscrição** e **Protocolo de Recurso** possuem chave SHA-256 consultável).
  3. O protocolo informado não corresponde à chave digitada.
- **Como resolver:** copie e cole a chave diretamente do rodapé do PDF (o campo aceita com ou sem hífens) ou teste informando apenas o número do protocolo (`INS-...` ou `REC-...`) em [Autenticidade de Documentos](../autenticidade-de-documentos.md).

### Atingi o limite de consultas no Autenticador
- **Causa:** por proteção contra abuso, o autenticador limita a **30 consultas por minuto por IP**.
- **Como resolver:** aguarde 1 minuto antes de realizar nova consulta.
