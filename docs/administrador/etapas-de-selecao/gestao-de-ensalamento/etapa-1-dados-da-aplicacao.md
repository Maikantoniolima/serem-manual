# Etapa 1 — Dados da Aplicação

Na **Etapa 1** do assistente, você define o universo de inscrições abrangido pela aplicação (processo seletivo, editais e programas), a modalidade da prova, a data, o turno, os horários oficiais, o intervalo de preparo entre aplicações e as orientações que aparecerão no Cartão de Confirmação de Prova.

---

## 1. Identificação, Editais e Abrangência de Programas

| Campo | Obrigatório | Regras e efeitos operacionais |
|---|:---:|---|
| **Processo Seletivo** | Sim | Seleciona o certame vinculado. Carrega automaticamente os editais e o cronograma da Prova Teórica. **Não pode ser alterado após salvar o rascunho.** |
| **Nome da Aplicação** | Sim | Até 180 caracteres. Identifica claramente a prova para a equipe e para o candidato no Cartão de Confirmação (ex.: *Prova Teórica — Acesso Direto (Manhã)*). |
| **Modalidade da Prova** | Não | Até 120 caracteres. Campo livre configurável por aplicação (ex.: *Acesso Direto*, *Pré-requisito*, *Ano Adicional*, *Prova Objetiva Única*). Aparece na listagem, nos relatórios e na coluna **Modalidade da Prova** da Planilha Geral. |
| **Editais Abrangidos** | Sim | Selecione um ou mais editais do processo (com botão **Selecionar todos / Desmarcar todos**). Somente inscrições desses editais entram no universo elegível. |
| **Abrangência de Programas** | Sim | Define se a aplicação abrange **Todos os programas dos editais** ou apenas **Programas selecionados**. |

!!! warning "Modalidade da Prova não é Modalidade de Cota"
    O campo **Modalidade da Prova** descreve o tipo/caderno ou duração da prova aplicada (como *Acesso Direto* ou *Pré-requisito e Ano Adicional*). Ele **não corresponde** à modalidade de concorrência/cota do candidato (Ampla Concorrência, PcD, Pretos e Pardos etc.). A cota do candidato nunca é usada para segregar salas nem é exposta em listas ou planilhas de ensalamento.

### Como separar provas por modalidade e duração usando Programas Selecionados

Em muitos certames, o mesmo edital prevê provas diferentes no mesmo dia — por exemplo, programas de **Acesso Direto** com prova de **4 horas** (08h00 às 12h00) e programas de **Pré-requisito / Ano Adicional** com prova de **1 hora** (08h00 às 09h00).

Para separar corretamente esses candidatos:

1. Crie a primeira aplicação (ex.: *Prova Teórica — Acesso Direto*), selecione o edital e marque **Programas selecionados**.
2. Utilize o campo **Pesquisar programa por nome ou código** para localizar rapidamente as especialidades e marque todos os programas de Acesso Direto (há também o atalho **Selecionar todos / Selecionar filtrados**).
3. Configure os horários das **08h00 às 12h00** e informe **Modalidade da Prova:** `Acesso Direto`.
4. Crie uma segunda aplicação (ex.: *Prova Teórica — Pré-requisito e Ano Adicional*), selecione o mesmo edital, marque **Programas selecionados**, escolha apenas os programas de pré-requisito e ano adicional, informe **Modalidade da Prova:** `Pré-requisito e Ano Adicional` e configure os horários das **08h00 às 09h00**.
5. Na Etapa 2 de cada aplicação, utilize **salas distintas** para evitar conflito de ocupação física.

!!! danger "Seleção vazia nunca equivale a Todos os programas"
    Ao escolher **Programas selecionados**, é obrigatório marcar **pelo menos um programa válido** vinculado aos editais escolhidos. O sistema **nunca** interpreta uma seleção vazia como *"todos os programas"* — a tentativa de avançar ou salvar sem programas marcados é bloqueada.

---

## 2. Referência no Cronograma (Prova Teórica)

O bloco **Referência no Cronograma (Prova Teórica)** consulta automaticamente as etapas de Prova Teórica cadastradas no cronograma do processo seletivo, **sem modificar o cronograma oficial**:

1. No campo **Etapa do Cronograma (opcional)**, escolha a etapa correspondente ou mantenha **Sem vínculo automático (preenchimento manual)**.
2. Quando a etapa possuir datas sugeridas, o sistema exibe botões **Aplicar DD/MM/AAAA (HH:MM–HH:MM)** para pré-preencher automaticamente a data e os horários da prova.
3. **Divergência em relação ao cronograma:** se você alterar a **Data da Prova** para uma data diferente das previstas na etapa vinculada, o sistema exibe um alerta amarelo e solicita o preenchimento obrigatório da **Justificativa administrativa** (mínimo de **10 caracteres**, máximo de 1.000), registrada integralmente na auditoria.

---

## 3. Data, Turno, Horários e Parâmetros

!!! note "Fuso horário oficial"
    Todas as datas e horários do módulo — portões, início e término da prova, cálculos de conflito, tempo adicional e liberação de cartões — seguem estritamente o **Horário Oficial de Manaus (`America/Manaus`)**.

| Campo | Obrigatório | Regras e validações |
|---|:---:|---|
| **Data da Prova** | Sim | Data oficial de realização da prova (`DD/MM/AAAA`). |
| **Turno** | Sim | Opções: `Manhã`, `Tarde`, `Noite` ou `Integral`. |
| **Intervalo de Preparo (min)** | Sim | Tempo mínimo de intervalo exigido entre o término de uma aplicação (incluindo tempo adicional máximo) e o início de outra aplicação **na mesma sala física**. Padrão institucional: **30 minutos** (aceita de `0` a `480` minutos). |
| **Liberação Prevista do Cartão** | Não | Data e hora previstas para disponibilização do Cartão de Confirmação. **Atenção:** este campo é apenas uma previsão de janela — os cartões só ficam efetivamente visíveis ao candidato após a publicação oficial e a ativação explícita na **Etapa 5**. |
| **Abertura dos Portões** | Sim | Horário de abertura do acesso ao local de prova. Deve ser anterior ou igual ao fechamento dos portões. |
| **Fechamento dos Portões** | Sim | Horário limite de entrada dos candidatos. Deve ser posterior ou igual à abertura dos portões e anterior ou igual ao início da prova. |
| **Início da Prova** | Sim | Horário oficial de início da aplicação. Deve ser estritamente anterior ao término regular. |
| **Término da Prova** | Sim | Horário regular de encerramento da prova (sem tempo adicional). Candidatos com tempo adicional autorizado terão o horário individual calculado automaticamente a partir deste valor. |
| **Orientações Oficiais aos Candidatos** | Não | Até 5.000 caracteres. Texto institucional impresso no **Cartão de Confirmação de Prova** (ex.: documento oficial com foto, caneta esferográfica transparente, regras sobre celulares e chegada antecipada). |

### Validações de sequência de horários

O sistema valida automaticamente a coerência cronológica:

- `Abertura dos Portões` ≤ `Fechamento dos Portões` ≤ `Início da Prova` < `Término da Prova`.
- Sempre que você alterar **Data da Prova**, **Abertura dos Portões**, **Término da Prova** ou **Intervalo de Preparo** em um rascunho que já possui salas selecionadas na Etapa 2, o sistema sinaliza automaticamente que a **verificação de conflitos** precisa ser reexecutada antes de salvar.

!!! info "Consulta protegida (somente leitura) após distribuição ou publicação"
    Quando a aplicação sai do status **Rascunho** (*Distribuído*, *Publicado*, *Retificado*, *Suspenso* ou *Cancelado*) — ou quando o perfil possui apenas permissão de visualização — a aba **1. Dados da Aplicação** continua clicável com o ícone de visualização e a etiqueta **Consulta**. A tela exibe o aviso **Consulta da configuração salva**, preserva os dados históricos efetivamente salvos (inclusive pesquisa de programas selecionados e indicação de eventual divergência em relação à versão oficial vigente) e bloqueia qualquer alteração no navegador e no servidor.

## Próximo passo

## Interface demonstrativa — Etapa 1: Dados da Aplicação {#demonstracao-etapa1}

<div class="areman-tela" data-guia="ens-etapa1" data-guia-titulo="Interface demonstrativa — Etapa 1: Dados da Aplicação e Modalidades (4h × 1h)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-ensalamento-demo.html#etapa1" data-src="../../../../telas/administrador/admin-ensalamento-demo.html#etapa1" title="Etapa 1 — Dados da Aplicação (Demonstração Interativa)" style="height: 860px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Compare Acesso Direto (4h) e Pré-Requisito (1h), abrangência de programas, divergência de cronograma e horários.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

Clique em **Avançar** (ou na aba **2. Locais e Salas**) e siga para [Etapa 2 — Locais e Salas](etapa-2-locais-e-salas.md).
