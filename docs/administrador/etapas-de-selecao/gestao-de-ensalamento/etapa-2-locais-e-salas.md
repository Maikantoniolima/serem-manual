# Etapa 2 — Locais e Salas

Na **Etapa 2**, você escolhe quais locais e salas do catálogo permanente participarão desta aplicação, define a capacidade operacional e eventuais reservas de cada sala, organiza a ordem de preenchimento e verifica conflitos de ocupação física.

---

## 1. Indicadores consolidados no topo

Cinco indicadores são recalculados instantaneamente à medida que você adiciona salas ou ajusta números:

- **Locais / Salas:** total de estabelecimentos e de salas selecionadas para esta aplicação (máximo de **150 salas** por aplicação).
- **Cap. Física:** soma da capacidade física original cadastrada no catálogo de Locais de Prova.
- **Cap. Operacional:** soma das vagas efetivamente disponibilizadas pela comissão para esta prova.
- **Vagas Reservadas:** soma das reservas operacionais separadas nas salas.
- **Cap. Automática:** total de vagas disponíveis para o motor de distribuição automática (`Cap. Operacional − Vagas Reservadas`).

---

## 2. Seleção a partir do Catálogo de Locais Ativos

Na coluna esquerda (**Catálogo de Locais Ativos**):

1. Caso ainda não existam locais com salas ativas cadastradas, a tela exibe um aviso discreto com atalho direto para **Locais de Prova**.
2. Use o campo **Filtrar local por nome ou município...** para encontrar rapidamente o estabelecimento desejado.
3. Clique sobre um local para carregar suas **salas ativas** sob demanda (cada sala mostra **Cap. física**, bloco, andar e as etiquetas **Acessível** e **Atend. Esp.**, quando configuradas no catálogo).
4. Escolha como adicionar:
   - Clique em **Adicionar** em cada sala desejada (o botão muda para **Selecionada**; clicar novamente remove a sala); ou
   - Clique em **+ Adicionar todas** para incluir de uma vez todas as salas ativas daquele local.

---

## 3. Configuração das Salas Selecionadas

Na coluna direita (**Salas Selecionadas para a Aplicação**), cada sala adicionada apresenta:

- **Ordem de preenchimento (`#1`, `#2`, `#3`...):** utilize as setas **Subir ordem** e **Descer ordem** para definir a sequência prioritária em que o motor preencherá as salas (por exemplo, colocar as salas do térreo ou do bloco principal primeiro).
- **Remover sala** (ícone de lixeira): retira a sala da aplicação (em rascunho).
- **Cap. Operacional:** quantidade total de lugares utilizados nesta prova. Deve ser no mínimo `1` e **nunca maior** que a **Cap. Física** cadastrada no catálogo.
- **Vagas Reservadas:** quantidade de lugares guardados como **reserva operacional** dentro da capacidade operacional (de `0` até o valor da Cap. Operacional).
- **Cap. Automática:** calculada automaticamente pelo sistema:

<div class="areman-formula" role="region" aria-label="Fórmula da Capacidade Automática">
  <span class="areman-formula__chip areman-formula__chip--result">Capacidade Automática</span>
  <span class="areman-formula__op">=</span>
  <span class="areman-formula__chip">Capacidade Operacional (≤ Física)</span>
  <span class="areman-formula__op">−</span>
  <span class="areman-formula__chip">Vagas Reservadas</span>
</div>

### Quando utilizar a Reserva Operacional

As **vagas reservadas** ficam protegidas contra ocupação pelo motor automático durante a simulação e a distribuição em lote, ficando disponíveis para **uso administrativo expresso** na Etapa 4 (por exemplo, para encaixe manual de última hora, decisão judicial ou necessidade emergencial de realocação de candidato com atendimento especial).

- **Exemplo:** uma sala com **Cap. Física = 40**, **Cap. Operacional = 36** e **Vagas Reservadas = 2** terá **Cap. Automática = 34**. O motor alocará no máximo 34 candidatos automaticamente nessa sala, preservando as 2 vagas reservadas para uso manual autorizado.

!!! info "Consulta protegida (somente leitura) em etapas bloqueadas para edição"
    Após a distribuição ou publicação (ou para usuários somente leitura), a aba **2. Locais e Salas** permanece acessível em modo **Consulta** (somente leitura). O catálogo de adição de novas salas e os botões de reordenação, remoção e verificação de conflitos ficam ocultos, dando espaço ao resumo de **Locais Vinculados**, à pesquisa por local/sala/bloco/andar e à visualização integral de blocos, andares, capacidades física, operacional, reservada e automática e da ordem de preenchimento salva (sinalizando caso alguma sala ou local tenha sido inativado posteriormente no catálogo).

## Interface demonstrativa — Etapa 2: Locais, Salas e Conflitos {#demonstracao-etapa2}

<div class="areman-tela" data-guia="ens-etapa2" data-guia-titulo="Interface demonstrativa — Etapa 2: Seleção de Salas, Capacidades e Conflitos">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-ensalamento-demo.html#etapa2" data-src="../../../../telas/administrador/admin-ensalamento-demo.html#etapa2" title="Etapa 2 — Locais e Salas (Demonstração Interativa)" style="height: 840px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Adicione ou remova salas, ajuste ordem, capacidade operacional, reservas e teste o detector de conflitos.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

## 4. Verificação de Conflitos de Sala

Clique em **Verificar conflitos** (ou deixe o sistema verificar automaticamente ao salvar) para conferir se alguma sala selecionada está ocupada por outra aplicação de prova no mesmo período.

### Como o conflito é calculado

Para cada sala física, o sistema considera:

1. A janela completa da aplicação: desde a **Abertura dos Portões** até o **Término da Prova** somado ao **maior tempo adicional autorizado** entre os candidatos daquela sala;
2. O **Intervalo de Preparo** configurado entre duas aplicações consecutivas na mesma sala (considerando o maior intervalo exigido entre as duas aplicações);
3. Todas as aplicações **não canceladas** (em rascunho, distribuídas, publicadas, retificadas ou suspensas), inclusive de **outros processos seletivos** no mesmo dia.

!!! danger "Conflito crítico bloqueia a gravação"
    Se uma sala apresentar conflito de ocupação física, ela é destacada em vermelho com o detalhamento da aplicação conflitante, horário e intervalo efetivo. Quando o conflito envolver uma aplicação de outro processo fora do escopo do seu perfil, o sistema protege a confidencialidade informando apenas que a sala está indisponível naquela data/horário. **Conflitos críticos impedem a gravação da configuração** até que você remova a sala conflitante ou ajuste data/horários/intervalo na Etapa 1.

---

## 5. Por que ter capacidade total suficiente não garante distribuição viável

Mesmo quando a soma da **Cap. Automática** é maior que o número de candidatos elegíveis, a distribuição pode gerar pendências se houver incompatibilidades operacionais, tais como:

- **Atendimento especializado sem sala compatível:** existem candidatos com mobilidade reduzida, acessibilidade física, lactante ou sala individual, mas nenhuma sala selecionada possui a característica correspondente (`Acessível` ou `Atend. Esp.`), ou faltam salas individuais livres;
- **Restrições restritivas na Etapa 3:** salas restritas a determinados programas/editais/instituições deixam outros grupos sem vagas compatíveis;
- **Exclusividade de sala:** em modo exclusivo (por exemplo, uma sala por programa), vagas sobrando na sala do Programa A não podem receber candidatos do Programa B;
- **Reservas excessivas:** vagas colocadas em **Reserva Operacional** reduzem a **Cap. Automática** disponível para a distribuição em lote.

## Próximo passo

Siga para [Etapa 3 — Regras de Distribuição](etapa-3-regras-de-distribuicao.md) para definir ordenação, agrupamento, composição das salas e restrições específicas.
