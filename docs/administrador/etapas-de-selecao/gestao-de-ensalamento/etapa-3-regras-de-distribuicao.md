# Etapa 3 — Regras de Distribuição

A **Etapa 3** define exatamente como o motor determinístico organizará os candidatos nas salas selecionadas. Compreender bem a interação entre **Ordenação**, **Agrupamento**, **Composição das Salas** e **Restrições Específicas por Sala** é o segredo para reproduzir com precisão o planejamento da comissão organizadora.

---

## 1. Prévia de Abrangência e Capacidade

No topo da etapa, o painel **Prévia de Abrangência e Capacidade** consulta os dados oficiais atualizados (sem expor dados pessoais) e exibe:

- **Elegíveis no Escopo:** quantidade atual de inscrições elegíveis no processo, editais e programas escolhidos na Etapa 1;
- **Cap. Automática Total:** soma das vagas automáticas das salas da Etapa 2;
- **Vagas Reservadas:** soma das reservas operacionais configuradas;
- **Saldo (Automática − Elegíveis):** indica em verde se há sobra de vagas ou em vermelho se há déficit, acompanhado de um aviso contextual de viabilidade.

Clique em **Atualizar prévia** sempre que novas homologações tiverem ocorrido durante a configuração.

---

## 2. Ordenação dos Candidatos

No campo **Ordenação dos Candidatos**, escolha a sequência em que os candidatos serão enfileirados e numerados dentro de cada sala:

| Opção | Comportamento |
|---|---|
| **Ordem Alfabética (A–Z)** | Ordena os candidatos de A a Z pelo nome de exibição, desconsiderando acentos e diferenças entre maiúsculas e minúsculas. |
| **Ordem Alfabética Inversa (Z–A)** | Ordena os candidatos de Z a A pelo nome de exibição. |
| **Número de Inscrição (Crescente)** | Ordena em ordem crescente pelo protocolo/identificador da inscrição. |

### Priorizar Nome Social

Quando a caixa **Priorizar Nome Social** estiver marcada (padrão institucional):

- O sistema utiliza o **Nome Social** informado no cadastro do candidato em lugar do nome civil para a ordenação alfabética, conferência, Cartão de Confirmação, listas de presença, listas de porta e planilhas;
- Quando o candidato não informou nome social, utiliza normalmente o nome completo.

### Critérios de desempate e determinismo

O motor de distribuição é **100% determinístico**: com os mesmos candidatos, salas, atendimentos especiais e regras, ele produzirá sempre exatamente a mesma alocação e a mesma ordem na sala. Em caso de nomes idênticos (homônimos), o desempate segue de forma fixa o protocolo e o identificador interno da inscrição.

---

## 3. Agrupamento e Composição das Salas

Esses dois campos trabalham juntos. Para evitar configurações contraditórias, a interface **condiciona automaticamente as opções de Composição das Salas ao Agrupamento escolhido**:

### Opções de Agrupamento

| Agrupamento | Efeito prático | Opções de Composição disponíveis |
|---|---|---|
| **Sem agrupamento** | Todos os candidatos entram em uma fila única na ordenação escolhida, independentemente de programa, instituição ou edital. | Apenas **Agrupamento sequencial (mistura permitida na sala)**. |
| **Por Programa** | Os candidatos são agrupados por especialidade/programa antes de serem distribuídos. | **Agrupamento sequencial (mistura permitida)** ou **Salas exclusivas por Programa**. |
| **Por Instituição (1ª preferência)** | Os candidatos são agrupados pela 1ª instituição de preferência escolhida na inscrição. | **Agrupamento sequencial (mistura permitida)** ou **Salas exclusivas por Instituição**. |
| **Por Edital** | Os candidatos são agrupados pelo edital de origem. | **Agrupamento sequencial (mistura permitida)** ou **Salas exclusivas por Edital**. |

### Diferença prática entre as Composições

- **Agrupamento sequencial (mistura permitida na sala):** preenche cada sala na ordem configurada; ao terminar um grupo (ex.: fim dos candidatos de *Cardiologia*) e ainda havendo vagas naquela sala, o grupo seguinte (*Clínica Médica*) começa imediatamente nas carteiras restantes da mesma sala.
- **Salas exclusivas (por Programa, por Instituição ou por Edital):** cada sala recebe candidatos de **apenas um grupo**. Quando um grupo termina, a sala é fechada e o próximo grupo inicia em uma nova sala vazia.
  - **Divisão automática de grupos grandes:** se um programa tiver mais candidatos do que cabem em uma sala (por exemplo, 110 candidatos e salas de 40 lugares), o motor distribui o programa automaticamente em **múltiplas salas** (40 + 40 + 30).
  - **Compartilhamento controlado de programas menores:** mesmo com a composição em **Salas exclusivas por Programa**, você pode autorizar explicitamente que uma sala específica receba **dois ou mais programas selecionados** nas restrições daquela sala (veja a seção seguinte).

---

## 4. Restrições Específicas por Sala (Opcional)

Abaixo das regras gerais, o bloco **Restrições Específicas por Sala** lista todas as salas da Etapa 2 (com campo **Pesquisar sala, bloco, andar ou local...**).

Para simplificar a tela, os seletores de restrição de cada sala também se adaptam à **Composição das Salas**:

- Em **Agrupamento sequencial (mistura permitida):** exibe os três blocos (**Editais permitidos**, **Programas permitidos** e **Instituições — 1ª pref.**);
- Em **Salas exclusivas por Programa:** exibe apenas **Programas permitidos**;
- Em **Salas exclusivas por Instituição:** exibe apenas **Instituições (1ª pref.)**;
- Em **Salas exclusivas por Edital:** exibe apenas **Editais permitidos**.

Cada sala conta ainda com:

- **Resumo visual (chips removíveis):** abaixo do nome da sala aparecem etiquetas compactas mostrando tudo o que foi selecionado para ela, com botão `×` para remover rapidamente cada item;
- **Pesquisa interna** (quando há mais de 4 programas ou instituições) e atalhos **Marcar todos / Desmarcar todos** (ou **Marcar filtrados / Desmarcar filtrados**);
- **Dedicar a Atendimento Especial:** caixa habilitada somente para salas marcadas no catálogo como **Permite atendimento especial** ou **Acessível**.

### Como o motor interpreta as marcações em cada sala

| Situação na sala | Como o motor se comporta |
|---|---|
| **Nenhuma opção marcada** em uma categoria | A sala está **aberta (livre)** para qualquer item daquela categoria (respeitando a regra geral de composição). |
| **Apenas 1 opção marcada** (ex.: só *Pediatria*) | A sala aceita **exclusivamente** candidatos de *Pediatria*. Nenhum outro programa poderá ser alocado nela. |
| **2 ou mais opções marcadas** (ex.: *Dermatologia* e *Oftalmologia*) | A sala aceita apenas candidatos desses programas e **autoriza expressamente o compartilhamento controlado** entre eles, mesmo quando a composição geral for **Salas exclusivas por Programa**. |
| **Restrições em múltiplas categorias** (ex.: Edital 01 **e** Programa *Cirurgia Geral*) | O sistema aplica **interseção (E lógico)**: o candidato precisa atender simultaneamente a todas as categorias restringidas naquela sala. |
| **Dedicar a Atendimento Especial** marcada | A sala fica reservada prioritariamente/exclusivamente para candidatos com atendimento especializado operacional compatível, evitando ocupação por candidatos regulares. |

!!! info "Consulta protegida (somente leitura) das regras salvas"
    Em aplicações nos status *Distribuído*, *Publicado*, *Retificado*, *Suspenso* ou *Cancelado* (ou para operadores sem permissão de edição), a aba **3. Regras de Distribuição** permanece clicável em modo **Consulta**. Você pode conferir o resumo de capacidade salva, a ordenação, a priorização de nome social, o agrupamento, a composição das salas e todas as restrições por sala (editais, programas, instituições e atendimento especializado), mantendo a pesquisa ativa e ocultando o botão **Salvar configuração** e demais ações de alteração.

!!! info "Como o motor decide onde colocar cada candidato (sem promessa irreal)"
    O motor não executa uma busca exaustiva infinita de otimização combinatória global. Ele atua de forma **determinística e priorizada**:
    1. Aloca primeiro candidatos com **atendimento especializado** (começando pelos casos mais restritivos, como **Sala Individual**, depois mobilidade/acessibilidade e lactante);
    2. Em seguida, processa os grupos e candidatos na ordem configurada, priorizando salas com restrições compatíveis mais específicas antes de salas genéricas e tentando realocações controladas limitadas quando uma sala enche;
    3. Caso alguma restrição impeça o encaixe dentro dessas regras, o candidato é listado claramente em **Pendências** com o motivo exato, para ajuste de regras ou encaixe manual na Etapa 4.

## Interface demonstrativa — Etapa 3: Regras de Distribuição e Restrições {#demonstracao-etapa3}

<div class="areman-tela" data-guia="ens-etapa3" data-guia-titulo="Interface demonstrativa — Etapa 3: Regras de Distribuição, Composição e Restrições por Sala">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-ensalamento-demo.html#etapa3" data-src="../../../../telas/administrador/admin-ensalamento-demo.html#etapa3" title="Etapa 3 — Regras de Distribuição (Demonstração Interativa)" style="height: 880px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios executando o motor local. Teste agrupamentos, composição condicionada, compartilhamento controlado e bloqueios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

## 5. Dez exemplos práticos de configuração (dados fictícios)

### Exemplo 1 — Um programa grande distribuído entre várias salas

- **Cenário:** *Clínica Médica* possui 105 candidatos; há 3 salas (`Sala 101`, `Sala 102`, `Sala 103`) com capacidade automática de 40 cada.
- **Configuração:** Agrupamento = `Por Programa`, Composição = `Salas exclusivas por Programa`, sem restrições manuais.
- **Resultado:** `Sala 101` recebe 40 candidatos (#1 a #40), `Sala 102` recebe 40 (#41 a #80) e `Sala 103` recebe 25 (#81 a #105). As 15 vagas restantes da `Sala 103` ficam livres sem misturar outro programa.

### Exemplo 2 — Sala exclusiva de determinado programa

- **Cenário:** a comissão definiu no mapa físico que a `Sala 105` receberá exclusivamente *Anestesiologia* (28 candidatos).
- **Configuração:** na `Sala 105`, marque apenas `Anestesiologia` em **Programas permitidos**.
- **Resultado:** somente candidatos de *Anestesiologia* entram na `Sala 105`.

### Exemplo 3 — Sala compartilhada entre dois programas

- **Cenário:** Composição = `Salas exclusivas por Programa`, mas *Dermatologia* (14 candidatos) e *Oftalmologia* (12 candidatos) devem ficar juntos na `Sala 108` (capacidade automática 30) para economizar salas.
- **Configuração:** na `Sala 108`, marque **ambos** (`Dermatologia` e `Oftalmologia`) em **Programas permitidos**.
- **Resultado:** a `Sala 108` recebe os 26 candidatos dos dois programas, enquanto as demais salas continuam exclusivas por programa.

### Exemplo 4 — Sala compartilhada entre cinco programas pequenos

- **Cenário:** cinco especialidades pequenas (*Genética Médica* = 4, *Medicina Nuclear* = 5, *Patologia* = 6, *Radioterapia* = 5, *Medicina Legal* = 7; total = 27) compartilham a `Sala 112` (capacidade automática 30).
- **Configuração:** em `Salas exclusivas por Programa`, marque exatamente os 5 programas na `Sala 112`.
- **Resultado:** todos os 27 candidatos ficam organizados na `Sala 112`, deixando as salas maiores livres para os programas populosos.

### Exemplo 5 — Sala dedicada ao atendimento especializado

- **Cenário:** 4 candidatos com tempo adicional (+60 min) e 2 com mobilidade reduzida, de diferentes programas, devem realizar a prova juntos na `Sala Térreo 01` (acessível, permite atendimento especial, capacidade 15) para não atrasar o encerramento das salas regulares.
- **Configuração:** na `Sala Térreo 01`, marque **Dedicar a Atendimento Especial** e **não** restrinja programas (deixe programas desmarcados para receber atendimentos de qualquer especialidade).
- **Resultado:** os 6 candidatos com atendimento especial compatível são alocados na `Sala Térreo 01` (e nenhum candidato regular ocupa suas vagas).

### Exemplo 6 — Capacidade suficiente, mas distribuição inviável por restrições

- **Cenário:** existem 60 candidatos (*Pediatria* = 40, *Ortopedia* = 20) e 2 salas de 35 vagas cada (capacidade total 70 > 60). Porém, o operador restringiu `Sala 101` apenas para *Pediatria* e `Sala 102` apenas para *Ortopedia*.
- **Resultado:** 35 candidatos de *Pediatria* entram na `Sala 101` e 20 de *Ortopedia* entram na `Sala 102`. Sobram 15 vagas na `Sala 102`, mas **5 candidatos de Pediatria ficam em Pendências** porque a `Sala 102` está bloqueada para outros programas.
- **Solução:** remover a restrição exclusiva da `Sala 102` (ou adicionar uma 3ª sala / liberar compartilhamento).

### Exemplo 7 — Distribuição sem agrupamento

- **Cenário:** prova objetiva única para todos os programas, onde a comissão deseja uma lista alfabética corrida de A a Z ocupando todas as salas do prédio sem sobras intermediárias.
- **Configuração:** Ordenação = `Ordem Alfabética (A–Z)`, Agrupamento = `Sem agrupamento`, Composição = `Agrupamento sequencial (mistura permitida)`.
- **Resultado:** candidatos são preenchidos sequencialmente sala a sala até o limite automático de cada uma.

### Exemplo 8 — Distribuição por instituição de primeira preferência

- **Cenário:** a comissão deseja agrupar candidatos pela 1ª instituição de preferência informada na inscrição (ex.: *Hospital Universitário Modelo* separado de *Fundação Hospitalar Norte*).
- **Configuração:** Agrupamento = `Por Instituição (1ª preferência)`, Composição = `Salas exclusivas por Instituição` (ou sequencial).
- **Resultado:** candidatos com a mesma 1ª preferência são agrupados nas mesmas salas. *(Se alguma inscrição não possuir instituição de 1ª preferência vinculada, o motor sinaliza a ausência em Pendências.)*

### Exemplo 9 — Distribuição por edital

- **Cenário:** uma mesma aplicação reúne dois editais (*Edital 01/2027* e *Edital 02/2027*), mas cada edital deve ficar em salas separadas.
- **Configuração:** Agrupamento = `Por Edital`, Composição = `Salas exclusivas por Edital`.
- **Resultado:** cada sala contém candidatos de apenas um dos editais.

### Exemplo 10 — Utilização de reservas operacionais

- **Cenário:** 100 candidatos elegíveis; 3 salas com capacidade operacional 36 e reserva operacional 2 cada (`Cap. Automática = 34 × 3 = 102`).
- **Resultado:** o motor distribui os 100 candidatos (34 + 34 + 32) preservando intactas as 6 vagas de reserva (2 em cada sala) para imprevistos ou encaixes manuais autorizados na Etapa 4.

---

## 6. Salvar Configuração

Ao concluir as Etapas 1, 2 e 3, clique em **Salvar Configuração** no rodapé da Etapa 3. O rascunho é gravado no servidor e as abas **4. Simulação e Distribuição** e **5. Revisão e Publicação** passam a ficar disponíveis.

## Próximo passo

Antes de simular e distribuir, trate as solicitações em [Atendimento Especializado](atendimento-especializado.md).
