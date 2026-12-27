# Criar um Ensalamento

A tela principal de **Ensalamento** centraliza todas as aplicações de prova criadas nos processos seletivos sob sua responsabilidade, exibindo o andamento de cada aplicação e oferecendo atalhos diretos para configuração, distribuição, revisão/publicação, atendimento especializado e relatórios.

---

## 1. Como acessar a listagem de ensalamentos

No menu lateral esquerdo, acesse **Etapas de Seleção → Gestão de Ensalamento → Ensalamento**.

### Indicadores do topo

Quatro indicadores resumem o cenário atual no seu escopo autorizado:

- **Aplicações Cadastradas:** total de aplicações existentes (em qualquer situação).
- **Em Configuração:** aplicações em situação `Rascunho`, ainda editáveis nas Etapas 1 a 3.
- **Distribuídas:** aplicações com alocações operacionais gravadas (`Distribuído`), aguardando revisão e publicação oficial.
- **Publicadas:** aplicações com versão oficial divulgada (`Publicado` ou `Retificado`).

### Filtros e pesquisa

1. **Pesquisar:** busca pelo nome da aplicação (ex.: *Acesso Direto*).
2. **Processo seletivo:** filtra as aplicações de um processo específico e atualiza automaticamente as opções do filtro de **Edital**.
3. **Situação:** filtra por `Rascunho`, `Distribuído`, `Publicado`, `Retificado`, `Suspenso` ou `Cancelado`.
4. **Mais filtros:** expande os filtros opcionais de **Edital**, **Data inicial** e **Data final** da prova.
5. Clique em **Filtrar** para consultar os resultados (ou **Limpar Filtros** para redefinir).

### Colunas da tabela

Para cada aplicação listada, você visualiza:

- **Aplicação / Processo:** nome da aplicação, processo seletivo e, quando preenchida, a etiqueta da **Modalidade da Prova**;
- **Editais:** números dos editais abrangidos (exibe os 3 primeiros e um contador `+N` quando houver mais);
- **Data e Turno:** data da prova, turno e janela de início–término;
- **Locais / Salas:** quantidade de locais distintos e total de salas vinculadas;
- **Cap. / Res.:** soma da capacidade operacional total e total de vagas reservadas;
- **Alocados:** quantidade atual de candidatos com alocação operacional vigente;
- **Situação:** badge com o status oficial da aplicação;
- **Ações:** botões contextuais descritos abaixo.

### Interface demonstrativa — Listagem Administrativa de Ensalamentos {#demonstracao-listagem}

<div class="areman-tela" data-guia="ens-listagem" data-guia-titulo="Interface demonstrativa — Listagem de Ensalamentos e Ações por Situação">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-ensalamento-demo.html#listagem" data-src="../../../../telas/administrador/admin-ensalamento-demo.html#listagem" title="Listagem de Ensalamentos — Demonstração Interativa" style="height: 820px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Explore indicadores, filtros, ações permitidas conforme o status e criação de novo ensalamento.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

## 2. Ações disponíveis em cada aplicação

Os ícones na coluna **Ações** variam conforme a situação da aplicação e suas permissões:

| Botão / Ícone | Quando aparece | Permissão necessária | O que faz |
|---|---|---|---|
| **Visualizar** *(olho)* | Sempre | Visualizar ensalamento | Abre modal com resumo completo de capacidades, horários, regras de distribuição e tabela de salas vinculadas. |
| **Distribuição e conferência — Etapa 4** *(grupos)* | Em todas as situações, **exceto `Cancelado`** | Visualizar ensalamento *(ações de mutação exigem permissão de distribuição)* | Abre diretamente a **Etapa 4** para simular, distribuir, conferir salas/candidatos e realizar ajustes pontuais. |
| **Revisão e publicação oficial — Etapa 5** *(selo verificado)* | Sempre | Visualizar ensalamento *(ações oficiais exigem permissão específica)* | Abre diretamente a **Etapa 5** para validação pré-publicação, publicação, retificação, governança, cartões e histórico oficial. |
| **Relatórios operacionais** *(gráfico)* | Sempre | Visualizar ensalamento *(downloads exigem permissão de exportação)* | Abre a central de **Relatórios Operacionais** (listas de presença/porta, Planilha Geral, ocupação, pendências e exportações recentes). |
| **Atendimento especial operacional** *(acessibilidade)* | Sempre | Visualizar ensalamento *(incorporar/cadastrar exige edição)* | Abre o modal **Atendimento Especial Operacional** com as solicitações das inscrições e os cadastros operacionais da aplicação. |
| **Editar configuração** *(lápis)* | Somente em **`Rascunho`** | Editar ensalamento | Abre o assistente nas **Etapas 1, 2 e 3** para ajustar dados, salas ou regras antes da primeira distribuição. |
| **Cancelar rascunho** *(círculo com X)* | Somente em **`Rascunho`** | Editar ensalamento | Cancela um rascunho ainda não distribuído nem publicado, mediante confirmação em modal, liberando imediatamente quaisquer reservas de sala daquele rascunho. |

!!! note "Por que Editar e Cancelar rascunho somem após a distribuição?"
    A partir do momento em que a aplicação sai de `Rascunho` (ao executar a primeira distribuição), as **Etapas 1, 2 e 3 são bloqueadas** para edição direta a fim de proteger a consistência das alocações já geradas. Ajustes posteriores seguem os fluxos controlados da **Etapa 4** (encaixes, transferências, redistribuição) e da **Etapa 5** (retificação, suspensão ou cancelamento oficial).

---

## 3. Como criar uma nova aplicação de ensalamento

1. Clique em **Novo Ensalamento** no topo direito da listagem (ou no estado vazio da tabela).
2. O assistente abrirá com a barra superior de **5 abas**:
   - **1. Dados da Aplicação** *(ativa na criação)*;
   - **2. Locais e Salas** *(ativa na criação)*;
   - **3. Regras de Distribuição** *(ativa na criação)*;
   - **4. Simulação e Distribuição** *(habilitada após salvar a configuração)*;
   - **5. Revisão e Publicação** *(habilitada após salvar a configuração)*.
3. Preencha sequencialmente as Etapas 1, 2 e 3.
4. Na **Etapa 3**, clique em **Salvar Configuração** para gravar o rascunho no servidor e habilitar as Etapas 4 e 5.

!!! tip "Preservação de rascunho na aba"
    Assim como em **Locais de Prova**, o assistente de ensalamento salva automaticamente um **rascunho local na aba do navegador** enquanto você navega entre as Etapas 1, 2 e 3. Caso a página seja atualizada antes de clicar em **Salvar Configuração**, o sistema restaura os dados preenchidos e as salas selecionadas, permitindo continuar de onde parou ou clicar em **Descartar rascunho**.

## Próximo passo

Siga para o preenchimento detalhado da [Etapa 1 — Dados da Aplicação](etapa-1-dados-da-aplicacao.md).
