# Avaliação por Parecer Geral (Modo Alternativo) <span class="doc-tag doc-tag--cond">Condicional</span>

Na configuração atual do sistema, a distribuição operacional da **Banca Examinadora** é voltada à [Avaliação Curricular](avaliacao-curricular.md) (ficha estruturada item por item). Contudo, caso a sua conta receba uma atribuição de banca que **não** esteja vinculada a um processo curricular estruturado (como modalidades de **Cota**, **Documental de Banca** ou **Recurso de Banca**), a tela da avaliação exibe automaticamente o formulário consolidado de **Nota Global e Parecer da Banca**.

## 1. Estrutura da tela no modo alternativo

A página é dividida em dois blocos lado a lado:

1. **Anexos do Escopo da Avaliação (esquerda):** lista apenas os documentos atuais (`versao_atual = 1`) pertencentes ao escopo autorizado para aquela atribuição. Cada arquivo exibe o selo **Visualização obrigatória** até ser aberto pelo botão **Visualizar Anexo** (que abre o documento em nova aba com controle de segurança e registro em auditoria), quando o selo passa para **Visualizado**.
2. **Registro de Notas e Parecer da Banca (direita):** formulário de lançamento composto por:
   - **Nota Global:** campo numérico opcional (`>= 0`, passo `0,01`, respeitando a nota máxima quando definida);
   - **Resultado do Parecer (obrigatório):** selecione entre `Favorável`, `Parcialmente Favorável`, `Desfavorável` ou `Concluído`;
   - **Parecer Técnico Fundamentado (obrigatório ao submeter):** texto livre com limite de até **10.000 caracteres**.

## 2. Visualização obrigatória, Salvar Rascunho × Submeter Parecer

- **Visualização obrigatória dos anexos:** quando existem documentos no escopo da atribuição, somente o avaliador que visualizar **todos os anexos listados** consegue salvar rascunho ou submeter pontuação e parecer. Enquanto houver qualquer arquivo sem visualização pela sua conta, o sistema exibe o aviso *"Visualize todos os anexos do escopo desta avaliação para liberar a pontuação e o parecer."* e mantém os botões **Salvar Rascunho** e **Submeter Parecer** bloqueados (com validação também garantida no servidor).
- **Salvar Rascunho:** grava a nota e o texto digitado mantendo a atribuição em `EM_ANALISE` e o registro em `RASCUNHO` (permite retomar e editar posteriormente).
- **Submeter Parecer:** exige o preenchimento obrigatório do **Parecer Técnico Fundamentado**, conclui a atribuição (`CONCLUIDA`), marca o registro como `SUBMETIDA` em [Notas e Pareceres](notas-e-pareceres.md) e **bloqueia edições posteriores** pelo avaliador.

## 3. Regras de segurança e limites

- A escrita neste modo também exige a **reserva exclusiva (lock)** ativa sobre a inscrição.
- O avaliador visualiza somente os documentos liberados no escopo da atribuição — documentos de outras etapas ou versões substituídas permanecem inacessíveis.
- Na gestão administrativa atual, recursos administrativos dos candidatos são conduzidos pelo módulo dedicado de [Avaliador de Recursos](../recursos/index.md), e não por este modo alternativo.

## Veja também

- [Avaliação Curricular (ficha completa)](avaliacao-curricular.md)
- [Notas e Pareceres](notas-e-pareceres.md)
