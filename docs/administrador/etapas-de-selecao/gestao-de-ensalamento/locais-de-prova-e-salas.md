# Locais de Prova e Salas

O submódulo **Locais de Prova** mantém o **catálogo permanente e reutilizável** de escolas, universidades, centros de convenções ou prédios onde as provas serão aplicadas, junto com todas as suas salas físicas.

Uma vez cadastrado, o local pode ser utilizado em quantos processos seletivos e aplicações forem necessários, sem necessidade de recadastrar endereço ou salas a cada certame.

---

## 1. Como acessar e entender a listagem

No menu lateral esquerdo, acesse **Etapas de Seleção → Gestão de Ensalamento → Locais de Prova**.

### Indicadores do topo

A listagem exibe quatro indicadores consolidados:

- **Locais Cadastrados:** quantidade total de estabelecimentos no catálogo permanente (ativos e inativos).
- **Locais Ativos:** quantidade de locais habilitados para seleção em novas aplicações de ensalamento.
- **Salas Ativas:** total de salas físicas ativas disponíveis nos locais cadastrados.
- **Capacidade Física Total:** soma da capacidade estrutural máxima de todas as salas ativas.

!!! warning "Capacidade física não é meta de alocação"
    A **capacidade física** cadastrada neste catálogo representa o **limite máximo estrutural** comportado pela sala (número real de carteiras ou lugares físicos). A quantidade de candidatos que você deseja efetivamente alocar e eventuais vagas de reserva serão definidas posteriormente em cada aplicação de ensalamento (**Etapa 2 — Locais e Salas**).

### Filtros e pesquisa

1. Utilize **Pesquisar** para buscar por nome oficial, nome abreviado, logradouro ou bairro.
2. Filtre por **Município** e **Situação** (`Ativos` ou `Inativos`).
3. Clique em **Mais filtros** para filtrar também por **UF**.
4. Clique em **Filtrar** para atualizar a tabela (ou em **Limpar Filtros** para restaurar a visualização completa).

### Colunas e ações da listagem

Para cada local, a tabela apresenta **Local de Prova** (nome oficial e abreviado), **Município / UF**, **Endereço Resumido**, **Salas Ativas** (indicando também o total cadastrado caso haja salas inativas), **Capacidade Física**, **Situação** (`Ativo` ou `Inativo`) e os botões de ação:

- **Visualizar detalhes e salas** (ícone de olho): abre um resumo completo com endereço, ponto de referência, orientações de acesso, totais de salas acessíveis e de atendimento especial e a relação de todas as salas do local.
- **Editar local e gerenciar salas** (ícone de lápis — exige permissão de gestão de locais): abre o assistente de edição em 3 etapas.
- **Inativar / Reativar local de prova** (ícone de bloqueio / confirmação — exige permissão de gestão de locais): altera a disponibilidade do local para novas aplicações, preservando integralmente históricos anteriores.

### Interface demonstrativa — Locais de Prova e Cadastro em 3 Etapas {#demonstracao-locais}

<div class="areman-tela" data-guia="ens-locais" data-guia-titulo="Interface demonstrativa — Locais de Prova e Salas (Catálogo e Wizard em 3 Etapas)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-ensalamento-demo.html#locais" data-src="../../../../telas/administrador/admin-ensalamento-demo.html#locais" title="Locais de Prova e Salas — Demonstração Interativa" style="height: 820px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Teste filtros, visualização, cadastro em 3 etapas com CEP simulado, lote/individual e inativação.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

## 2. Como cadastrar um novo Local de Prova

Clique em **Novo Local de Prova** no topo direito da página. O assistente organiza o cadastro em **3 etapas**:

1. **Dados do Local** (identificação e endereço);
2. **Salas de Prova** (cadastro em lote ou individual + prévia editável);
3. **Revisão e Confirmação** (conferência final e gravação).

!!! tip "Salvamento automático de rascunho na aba"
    Durante o preenchimento das etapas, o navegador salva automaticamente um **rascunho local nesta aba**. Se você atualizar a página ou sair acidentalmente antes de concluir, ao retornar o sistema restaura os dados e as salas da prévia e exibe um aviso com a opção **Descartar rascunho**. A gravação definitiva no servidor ocorre somente ao confirmar na **Etapa 3**.

### Etapa 1 — Dados do Local

Preencha os campos de identificação e endereço:

| Campo | Obrigatório | Limite / Formato | Finalidade |
|---|:---:|---|---|
| **Nome oficial do local** | Sim | Até 200 caracteres | Nome completo do estabelecimento exibido no Cartão de Confirmação e nas listas oficiais. |
| **Nome abreviado** | Não | Até 80 caracteres | Sigla ou nome curto auxiliar para facilitar identificação em listagens e filtros. |
| **Situação** | Sim | `Ativo` / `Inativo` | Define se o local fica imediatamente disponível para seleção no ensalamento. |
| **CEP** | Sim | `00000-000` (8 dígitos) | Aciona a consulta automática de endereço ao digitar ou ao clicar em **Buscar**. |
| **Logradouro** | Sim | Até 200 caracteres | Rua, avenida ou travessa do estabelecimento. |
| **Número** | Sim | Até 30 caracteres | Número predial (informe `S/N` quando não houver). |
| **Complemento** | Não | Até 120 caracteres | Campus, conjunto, bloco principal ou complemento do endereço. |
| **Bairro** | Sim | Até 120 caracteres | Bairro do estabelecimento. |
| **Município** | Sim | Até 120 caracteres | Cidade onde o local está situado. |
| **UF** | Sim | 2 letras maiúsculas | Sigla do estado (ex.: `AM`). |
| **Ponto de referência** | Não | Até 255 caracteres | Referência geográfica exibida ao candidato no Cartão de Confirmação. |
| **Orientações de acesso** | Não | Até 2.000 caracteres | Informações sobre portões de entrada, acesso de transporte ou estacionamento exibidas ao candidato. |
| **Informações complementares (uso operacional interno)** | Não | Até 2.000 caracteres | Anotações internas da equipe (contatos prediais, observações de logística). **Não** são exibidas no Cartão de Confirmação do candidato. |

#### Consulta automática de CEP e tratamento de falhas

- Ao informar os 8 dígitos do **CEP** ou clicar em **Buscar**, o sistema consulta automaticamente o serviço de CEP (com contingência secundária caso o primeiro serviço esteja indisponível) e preenche **Logradouro**, **Bairro**, **Município** e **UF**.
- Se o CEP não for encontrado ou houver instabilidade externa, o sistema exibe um aviso discreto abaixo do campo e **libera normalmente a digitação ou correção manual** de todos os campos de endereço — a falha na consulta de CEP nunca bloqueia o cadastro.

Após conferir os dados, clique em **Avançar para Salas**.

---

## 3. Etapa 2 — Cadastro de Salas de Prova

No topo da etapa, quatro indicadores são atualizados em tempo real conforme você monta a lista: **Salas Ativas na Prévia**, **Capacidade Física Total**, **Salas Acessíveis** e **Atendimento Especial**.

Você pode combinar livremente os dois modos de inclusão:

### A) Cadastro em Lote

Ideal para gerar rapidamente várias salas sequenciais (por exemplo, `Sala 101` a `Sala 120`):

| Campo | Finalidade |
|---|---|
| **Quantidade** | Quantidade de salas a gerar neste lote (máximo de **150 salas** por operação). |
| **Cap. padrão** | Capacidade física inicial atribuída a cada sala gerada (de `1` até `5.000`). |
| **Prefixo** | Texto inicial do nome da sala (ex.: `Sala`, `Sala A-`, `Lab`). |
| **Nº inicial** | Primeiro número da sequência (de `1` a `9.999`). |
| **Bloco padrão** | Bloco atribuído a todo o lote (opcional, até 60 caracteres). |
| **Andar padrão** | Andar atribuído a todo o lote (opcional, até 40 caracteres, ex.: `Térreo`, `1º Andar`). |
| **Acessível (mobilidade reduzida)** | Marca todas as salas geradas como fisicamente acessíveis (térreo, rampa ou elevador). |
| **Permite atendimento especial** | Habilita as salas geradas para receber candidatos com atendimento especializado (incluindo dedicação exclusiva, lactante ou sala individual). |

Clique em **Gerar salas na prévia** para incluir as salas na tabela abaixo. Você pode repetir o gerador em lote várias vezes no mesmo local (por exemplo, um lote para o 1º andar e outro lote para o 2º andar).

### B) Cadastro Individual

Ideal para espaços com nomes próprios ou capacidades fora do padrão (ex.: *Auditório Principal*, *Sala de Apoio Térreo*):

1. Alterne para a aba **Cadastro Individual**.
2. Informe **Identificação da sala** (obrigatório, até 80 caracteres), **Cap. física** (obrigatório, `1` a `5.000`), **Bloco**, **Andar** e marque, se aplicável, **Acessível (mobilidade reduzida)** e **Permite atendimento especial**.
3. Clique em **Adicionar sala**.

### Prévia editável, ordenação e remoção

Todas as salas adicionadas aparecem na tabela **Prévia das Salas**, com cabeçalho fixo para facilitar a rolagem de listas grandes:

- **Ordenação por coluna:** clique nos cabeçalhos (*Identificação*, *Cap. Física*, *Bloco*, *Andar*, *Acessível*, *Atend. Esp.* ou *Situação*) para ordenar a tabela e conferir rapidamente divergências.
- **Edição direta na tabela:** altere nome, capacidade física, bloco, andar, caixas de acessibilidade/atendimento especial ou alterne a situação (`Ativa` / `Inativa`) diretamente em cada linha.
- **Remoção:** salas **recém-adicionadas** (ainda não salvas) podem ser removidas pelo ícone de lixeira. Salas **já gravadas no sistema** exibem seu número identificador (`#ID`) e **não são excluídas fisicamente** — para deixá-las fora de uso futuro, clique na situação para alterná-las para **Inativa**.
- **Validações instantâneas:** nomes duplicados dentro do mesmo local, identificações vazias ou capacidades fora do intervalo (`1` a `5.000`) são sinalizados automaticamente no quadro de avisos antes de avançar.

### Exemplo prático: numeração descontínua, capacidades diferentes e múltiplos andares

Suponha um prédio com 10 salas no térreo (`101` a `110`, exceto a `104` que é secretaria), sendo a `101` acessível para atendimento especial (capacidade 15) e as demais com capacidade 40, além de 5 salas no 2º andar (`201` a `205`) com capacidade 35 e um Auditório (capacidade 80):

1. No **Cadastro em Lote**, gere **10 salas** com prefixo `Sala`, nº inicial `101`, cap. padrão `40`, bloco `A`, andar `Térreo`, marque **Acessível** e clique em **Gerar salas na prévia**.
2. Na tabela de prévia, remova a linha `Sala 104` (ícone de lixeira).
3. Na linha `Sala 101`, altere a **Cap. Física** para `15` e marque **Atend. Esp.**.
4. Volte ao **Cadastro em Lote**, gere **5 salas** com prefixo `Sala`, nº inicial `201`, cap. padrão `35`, bloco `A`, andar `2º Andar` (desmarcando *Acessível*, se não houver elevador) e clique em **Gerar salas na prévia**.
5. Alterne para **Cadastro Individual**, preencha `Auditório Principal`, cap. física `80`, bloco `Central`, andar `Térreo`, marque **Acessível** e clique em **Adicionar sala**.
6. Clique em **Avançar para Revisão**.

---

## 4. Etapa 3 — Revisão e Confirmação

Confira o resumo cadastral, os totais de capacidade física e a relação completa de salas. Clique em **Confirmar e Salvar Local** (ou **Salvar Alterações**, no modo edição). Todo o local e suas salas são gravados juntos; em caso de qualquer erro de validação, nenhuma alteração parcial é aplicada.

---

## 5. Manutenção, inativação e preservação histórica

- **Editar local ou salas existentes:** acesse o local pelo ícone de lápis na listagem. Os identificadores das salas já gravadas são preservados automaticamente.
- **Alteração de capacidade física:** reduzir a capacidade física de uma sala no catálogo não apaga ensalamentos já publicados, mas pode gerar incompatibilidade em aplicações em rascunho ou novas validações caso a capacidade operacional configurada na aplicação fique superior à nova capacidade física.
- **Inativação e reativação:** locais ou salas **inativos** deixam de aparecer para novas aplicações, mas **permanecem íntegros** em aplicações históricas e versões oficiais já publicadas. Caso uma sala vinculada a uma aplicação ainda não publicada seja inativada no catálogo, o motor sinalizará pendência/bloqueio até que a equipe substitua a sala ou a reative.
- **Limites do cadastro:** máximo de **150 salas** por operação de gravação e capacidade física entre **1 e 5.000** lugares por sala.

## Próximo passo

Com os locais e salas cadastrados, siga para [Criar um Ensalamento](criar-um-ensalamento.md).
