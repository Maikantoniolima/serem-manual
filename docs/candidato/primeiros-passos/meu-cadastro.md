# Meu Cadastro

A tela **Meu Cadastro** reúne suas informações pessoais, endereço residencial e formação acadêmica em três abas. O perfil precisa atingir 100% de preenchimento para avançar na etapa de conferência cadastral da inscrição.

## Como preencher e salvar

1. No menu lateral, clique em **Meu Cadastro**.
2. Observe o indicador **Completude do Perfil** no topo da tela e preencha os campos obrigatórios de cada aba:
   - **Dados Pessoais** (35% da completude): clique em **Salvar Dados Pessoais**.
   - **Endereço Residencial** (35% da completude): informe o CEP para preencher automaticamente logradouro, bairro, cidade e estado, informe o número e clique em **Salvar Endereço**.
   - **Formação e CRM** (30% da completude): informe nível de formação, curso, instituição e ano de conclusão e clique em **Salvar Formação e CRM**.

<div class="areman-tela" data-guia="cand-meu-cadastro" data-guia-titulo="Completar e Atualizar Meu Cadastro (3 Abas)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/meu-cadastro.html" data-src="../../../telas/candidato/meu-cadastro.html" title="Tela Meu Cadastro" style="height: 820px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Para testar a consulta de CEP, informe 69000-000 ou 69057-000.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Campos exigidos para atingir 100%

| Aba | Campos obrigatórios para completar o perfil | Campos opcionais |
|---|---|---|
| Dados Pessoais | Nome Completo, CPF (protegido), RG, Órgão Emissor, Data de Nascimento, Sexo, Estado Civil, Nome da Mãe (ou opção "Mãe não declarada no registro civil de nascimento") e Telefone Celular / WhatsApp | Nome Social, Nome do Pai, Naturalidade |
| Endereço Residencial | CEP, Logradouro, Número (ou S/N), Bairro, Cidade e UF / Estado | Complemento, País (padrão Brasil) |
| Formação e CRM | Nível de Formação, Curso de Graduação, Instituição de Ensino Superior Formadora e Ano de Conclusão | Número do CRM, UF do CRM, Link do Currículo Lattes |

## Foto de perfil (avatar opcional)

No cartão superior de **Meu Cadastro**, o avatar principal (**88 × 88 px**) com ícone de câmera sobreposto é totalmente clicável e abre um **modal único** de gerenciamento da sua foto de perfil. A inclusão é **opcional** — caso não envie uma fotografia, o sistema exibe automaticamente o avatar com as suas iniciais.

- **Etapa 1 — Seleção (*Foto de perfil*):** clique no avatar para abrir o modal, selecione uma imagem clicando em **Selecionar foto** ou **arrastando e soltando** o arquivo na área indicada. Quando já houver fotografia cadastrada, o modal exibe sua pré-visualização atual e a ação discreta **Remover foto**.
- **Formatos aceitos e limite:** **JPG, JPEG, PNG ou WebP** estáticos com tamanho original de até **5 MB** (dimensão máxima de 8.000 px por lado e até 24 megapixels). Imagens animadas (GIF, APNG, WebP animado) e SVG não são aceitas.
- **Etapa 2 — Editor (*Editar foto de perfil*):** ao selecionar um arquivo válido, o próprio modal avança automaticamente para o enquadramento, permitindo **arrastar** (mouse ou toque), ajustar o **zoom** (controle deslizante, botões `+`/`-` ou pinça), **girar 90° à esquerda ou à direita**, **restaurar enquadramento** e conferir a pré-visualização em tempo real. Use **Voltar** para escolher outra imagem, **Cancelar** para descartar ou **Salvar foto** para enviar.
- **Preservação de proporção e otimização:** imagens em retrato, paisagem ou quadradas são recortadas proporcionalmente em **1:1** e otimizadas automaticamente em **WebP estático de 512 × 512 pixels** (até 100 KB), sem distorção e com remoção de metadados EXIF/GPS.
- **Substituição e remoção:** clique no avatar novamente para escolher uma nova imagem ou selecione **Remover foto** e confirme em **Confirmar remoção** dentro do mesmo modal para excluir a fotografia e retornar imediatamente às iniciais — atualizando o cabeçalho, o menu do usuário e a tela sem recarregar a página.
- **Caráter não documental:** a foto de perfil serve exclusivamente à personalização da conta, **não substitui** documentos oficiais de identificação exigidos em edital e não aparece em resultados públicos, cartões de convocação ou listas de presença.
- **Mensagens de erro comuns:** *Formato de imagem não permitido*, *A imagem selecionada excede o limite de 5 MB*, *Não foi possível processar esta imagem. Selecione outra fotografia.*

## Padronização e validação de nomes pessoais

Os campos **Nome Completo**, **Nome Social**, **Nome da Mãe** e **Nome do Pai** passam por padronização automática para letras maiúsculas durante a digitação, colagem e salvamento (preservando acentos, cedilha, hífens, apóstrofos e partículas legítimas, e removendo espaços duplicados):

- **Nome Completo (obrigatório):** deve reproduzir o nome civil completo conforme documento oficial de identificação, com pelo menos 2 palavras válidas e 5 letras, sem abreviações, letras isoladas, números, emojis ou caracteres especiais incompatíveis. Nomes compostos ligados por hífen (como `ANA-MARIA`) contam como uma única palavra e ainda exigem sobrenome.
- **Nome Social (opcional):** pode permanecer vazio ou conter uma única palavra quando preenchido, respeitando a padronização em maiúsculas e sem números ou símbolos incompatíveis.
- **Nome da Mãe e Nome do Pai:** quando preenchidos, exigem pelo menos 2 palavras válidas e 5 letras, sem abreviações, números ou emojis. O campo **Nome do Pai** permanece opcional e a opção **Mãe não declarada no registro civil de nascimento** continua disponível quando aplicável.
- **Contadores e bloqueio preventivo:** abaixo de cada campo são exibidos o contador de palavras e de caracteres e o indicador de validação em tempo real. Enquanto houver inconsistência no preenchimento, o botão **Salvar Dados Pessoais** permanece desabilitado.
- **Regularização cadastral:** caso um cadastro anterior apresente nome completo irregular, o topo de **Meu Cadastro** e do [Painel](../painel.md) exibe aviso de regularização cadastral direcionando o foco diretamente ao campo **Nome Completo**.

## Observações importantes

- Candidatos concluintes que ainda não possuem CRM podem deixar os campos de registro profissional em branco sem impedir os 100% do cadastro.
- Caso o CEP não seja localizado automaticamente, os campos de endereço podem ser preenchidos manualmente.

## Alteração de e-mail e CPF (campos protegidos)

Em **Meu Cadastro**, o campo **CPF** aparece bloqueado com o selo **Protegido** e o campo **E-mail** não é editável. Essa proteção existe para garantir a validade jurídica das suas inscrições e dos comprovantes emitidos.

- **Se você ainda está na tela inicial de verificação de e-mail** (antes de validar o código de 6 dígitos): utilize o botão **Corrigir e-mail** na própria tela de verificação (veja [Criar conta, verificação e login](criar-conta-e-login.md)).
- **Se sua conta já está ativa e precisa corrigir e-mail ou CPF:** abra um chamado na [Central de Suporte](../comunicacao/suporte-e-chamados.md#como-solicitar-alteracao-de-e-mail-ou-cpf) com validação de titularidade — **não crie uma segunda conta**.
- **Se você perdeu acesso ao e-mail cadastrado:** veja as orientações específicas em [Solução de problemas: Acesso e cadastro](../solucao-de-problemas/acesso-e-cadastro.md#nao-tenho-mais-acesso-ao-e-mail-cadastrado).

## Dúvidas frequentes

??? question "Por que o percentual continua abaixo de 100% após salvar?"
    Cada aba possui seu próprio botão de salvar e seu indicador de status. Verifique qual aba ainda exibe pendência e confira se RG, Órgão Emissor, Estado Civil, Endereço ou Instituição Formadora estão vazios.

## Próximo passo

- [Meus Documentos](meus-documentos.md)
