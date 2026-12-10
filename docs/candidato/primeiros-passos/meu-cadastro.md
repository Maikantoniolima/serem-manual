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
