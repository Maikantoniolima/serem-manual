# Apuração de Resultados

## Visão geral

O módulo **Apuração de Resultados** consolida as notas da **Prova Teórica**, da **Avaliação Curricular** e das **Bonificações deferidas**, aplica pesos, normalização de escalas, arredondamento, política de teto, regras de ausência curricular e critérios de desempate, organiza a classificação por Edital e Programa e controla todo o ciclo de **conferência**, **fechamento preliminar**, **fechamento definitivo**, **reabertura**, **histórico de versões** e **exportação oficial**.

> **Como acessar:** no menu lateral esquerdo, expanda **Etapas de Seleção → Apuração de Resultados**. As ações de criar, processar, conferir, fechar, reabrir, consultar histórico e exportar são liberadas conforme as permissões atribuídas ao seu perfil administrativo.

---

## 1. Tela principal, indicadores e os 8 estados reais

A tela principal apresenta **4 indicadores consolidados** no topo e **4 abas operacionais** (**Processos de Apuração**, **Notas Consolidadas**, **Classificação** e **Histórico**):

- **Total de Apurações:** quantidade total de apurações cadastradas no recorte filtrado.
- **Em Andamento:** apurações em rascunho, em processamento, processadas ou reabertas aguardando conferência/fechamento.
- **Fechadas:** apurações fechadas em caráter preliminar ou definitivo.
- **Desatualizadas:** apurações cujos dados de origem mudaram após o último processamento (exigem reprocessamento antes de conferir ou fechar).

<div class="areman-tela" data-guia="admin-apuracao-operacao" data-guia-titulo="Validação e Reabertura Formal de Apuração">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-apuracoes.html" data-src="../../../telas/administrador/admin-apuracoes.html" title="Apuração de Resultados — Aba Processos de Apuração" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo preenchido com dados fictícios (3 apurações em estados distintos).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Os 8 estados reais de uma apuração

| Situação exibida | O que significa | Ações permitidas |
|---|---|---|
| **Rascunho** | Configuração inicial salva, ainda sem processamento de notas. | Editar configuração, validar diagnóstico, processar. |
| **Em processamento** | Cálculo em execução no servidor em segundo plano (sair da tela não interrompe). | Acompanhar barra de progresso; recuperar processamento apenas se ficar retido. |
| **Processada** | Notas e classificação geradas na **Versão de Trabalho**, prontas para revisão. | Consultar notas/classificação, conferir, editar/reprocessar, exportar. |
| **Desatualizada** | Alguma fonte de origem mudou depois do cálculo (nota teórica, curricular, bonificação, recurso ou inscrição). | Reprocessar obrigatoriamente antes de conferir ou fechar. |
| **Fechada (Preliminar)** | Versão oficial preliminar congelada (ex.: para divulgação e abertura de recursos). | Exportar versão oficial, consultar histórico ou **Reabrir** com justificativa. |
| **Fechada (Definitiva)** | Versão oficial final congelada após zero pendências, zero recursos abertos e zero empates pendentes. | Exportar versão oficial, consultar histórico ou **Reabrir** excepcionalmente com justificativa. |
| **Reaberta** | Apuração anteriormente fechada que recebeu nova revisão controlada preservando a versão oficial anterior. | Editar, reprocessar, conferir novamente e realizar novo fechamento. |
| **Erro no processamento** | Falha ocorrida durante o cálculo; consulte o diagnóstico antes de reprocessar. | Consultar diagnóstico e reprocessar. |

---

## 2. Assistente completo de criação e edição (4 etapas)

Ao clicar em **Nova Apuração** (ou **Editar** em uma apuração aberta), o sistema abre o assistente estruturado em **4 etapas reais**:

<div class="areman-tela" data-guia="admin-apuracao-assistente" data-guia-titulo="Assistente de Apuração de Resultados (4 Etapas e Simulador)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-apuracao-nova.html" data-src="../../../telas/administrador/admin-apuracao-nova.html" title="Assistente de Apuração em 4 Etapas (Preenchido)" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo preenchido com dados fictícios. Navegue entre as 4 etapas e teste o Simulador de Cálculo.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Etapa 1 — Identificação e Fontes de Origem
1. Preencha o **Nome da apuração** e a **Descrição** (identificando claramente o certame e a fase).
2. Selecione o **Processo Seletivo**: o sistema carrega automaticamente os **Editais** disponíveis daquele processo.
3. Marque os **Editais** que entrarão no cálculo e, para cada edital com etapa curricular, vincule a **Fonte da Avaliação Curricular** correspondente.

### Etapa 2 — Regras de Cálculo e Simulador em Tempo Real
Esta etapa define exatamente como a nota final será calculada. Você pode configurar campo a campo ou usar o botão **Aplicar modelo de cálculo** (*Residência Médica — Edital 001/2027*), que preenche automaticamente pesos 90%/10%, escala 0 a 10, cálculo sem arredondamento com exibição em 2 casas, teto fixo 10,00, ausência curricular após o prazo, configuração marcada como provisória e os 6 critérios de desempate (sempre preservando *Precisão de classificação*, *Tratamento de excedentes na exibição* e *Data de referência de 60+ anos* sem definição arbitrária):

| Configuração na tela | Opções disponíveis e efeito prático |
|---|---|
| **Pesos das etapas** | Percentual da Prova Teórica (ex.: `90%`) e da Avaliação Curricular (ex.: `10%`). Com a exigência padrão ativa, a soma deve totalizar exatamente **100%** para avançar da Etapa 2 e processar. |
| **Normalização de escalas** | **Sem normalização (mesma escala)** · **Proporcional para 0 a 10** · **Proporcional para 0 a 100**. Converte escalas diferentes (ex.: teórica de 0 a 100 e curricular de 0 a 10) para uma base comum antes de aplicar os pesos. Escalas divergentes com `Sem normalização` bloqueiam o processamento. |
| **Momento do arredondamento** | **Apenas na nota final** · **Por etapa** (arredonda a parcela ponderada e a bonificação de cada fase) · **Sem arredondamento** (mantém precisão interna total de 8 casas decimais durante o cálculo e trunca a nota de classificação em 4 casas). |
| **Modo de arredondamento** | **Arredondamento padrão** (metade para cima: `≥ 5` sobe) · **Truncamento (descarta excedentes)**. |
| **Os 3 parâmetros de casas decimais e exibição** | **(1) Casas decimais intermediárias** (`0` a `4`, padrão `2` — só produz efeito quando o momento é *Por etapa*); **(2) Precisão da nota de classificação** (`0` a `6`, padrão `2` — define quantas casas ordenam o ranking e identificam empates); **(3) Casas decimais de exibição** (`0` a `4`, padrão `2`) combinada com **Tratamento das casas excedentes na exibição** (*Arredondamento padrão* ou *Truncamento*, padrão truncamento quando *Sem arredondamento*), que formata exclusivamente a exibição e exportações sem alterar a nota de classificação. |
| **Bonificações e travas entre fases** | Somente bonificações **Deferidas** entram no cálculo. Quando múltiplas bonificações concorrem na mesma inscrição, aplica-se a de maior percentual entre as não acumuláveis somada às acumuláveis. Para bonificações **não acumuláveis**, há **trava entre fases**: se já incidiu sobre etapa anterior, não volta a incidir sobre `Nota final`. O parâmetro individual **limitar à nota máxima da etapa** trava o total da fase ao peso máximo daquela etapa. |
| **Política de teto da nota final** | **Limitar à escala máxima** · **Teto fixo informado** (ex.: `10,00`) · **Permite ultrapassar escala com bônus** · **Não definido (pendente de edital)** *(impede o fechamento definitivo)*. Atua sobre a soma final após bonificações e registra o corte aplicado na memória de cálculo. |
| **Política de ausência curricular** | **Bloquear como pendência (padrão seguro)** · **Nota zero por ausência após o prazo — sem eliminação** (somente após o fim da janela curricular, sem documentos curriculares enviados e sem solicitação aberta) · **Usar nota consolidada quando concluída** · **Eliminar candidato sem envio curricular**. Envio parcial ou janela aberta **nunca** caracterizam ausência. |
| **Critérios de desempate** | Reordenáveis em prioridade: (1) **Idade igual ou superior a 60 anos**, (2) **Maior nota na Prova Teórica**, (3) **Maior nota por área de conhecimento**, (4) **Maior nota na Avaliação Curricular**, (5) **Maior idade**, (6) **Sorteio público (resolução manual pela comissão)**. Veja regras e limitações atuais na [Seção 5](#5-aba-classificacao-e-desempates). |
| **Confirmações normativas** | As caixas *Arredondamento confirmado pelo edital*, *Critérios de desempate confirmados* e *Manter como configuração provisória* não impedem simular, processar nem o fechamento **Preliminar**, mas são obrigatórias para liberar o **Fechamento Definitivo**. |
| **Simulador de cálculo** | Permite digitar uma nota teórica, uma nota curricular, um percentual e a forma de bonificação (`Por etapa` ou `Nota final`) para testar na hora o cálculo exato antes de salvar a apuração. |

### Etapa 3 — Diagnóstico de Pré-Validação (7 grupos em tempo real)
Antes de concluir, o sistema consulta as bases reais de origem e apresenta **6 cartões-resumo** (*Elegíveis*, *Prova Teórica*, *Currículo*, *Bonificações*, *Recursos / Efeitos*, *Regras Pendentes*), a classificação em **5 categorias** (*Validado*, *Aguardando conclusão*, *Requer avaliação*, *Inconsistente*, *Informativo*) e **7 grupos expansíveis**:

1. **Processo e Elegibilidade** (inscrições homologadas aptas nos editais selecionados);
2. **Prova Teórica** (notas publicadas, aprovados, reprovados e pendências);
3. **Avaliação Curricular** (fichas concluídas, solicitações em andamento e política de ausência);
4. **Compatibilidade das Notas e Escalas** (pesos totalizando 100% e normalização compatível);
5. **Bonificações** (deferidas, pendentes e indeferidas);
6. **Recursos** (recursos em tramitação, efeitos pendentes de aplicação e períodos recursais abertos com atalhos diretos);
7. **Regras Acadêmicas** (arredondamento, teto, desempates e confirmações exigidas pelo edital).

Ao final, o bloco **Resumo da Aptidão Operacional** separa claramente o que bloqueia apenas o fechamento oficial (como recursos abertos ou regras provisórias) do que libera ou bloqueia o **processamento provisório**, o **fechamento preliminar** e o **fechamento definitivo**.

### Etapa 4 — Revisão e Salvar
Apresenta o resumo completo das fontes, regras e alertas com botões para retornar a qualquer etapa anterior e escolher a ação final: **Salvar Rascunho**, **Salvar Apuração** ou **Salvar e Processar Apuração** (quando a opção *Processar imediatamente após salvar* está marcada).

---

## 3. Fórmulas e exemplos numéricos (conferidos com o motor de cálculo)

Todos os cálculos do AREMAN utilizam aritmética decimal exata (8 casas decimais internas), evitando distorções de arredondamento de computador. Notas ausentes nunca viram zero silenciosamente — só recebem zero quando uma regra explícita autoriza.

Considere o mesmo cenário demonstrativo usado nas telas desta página (**Pesos: 90% Teórica / 10% Curricular · Normalização: Proporcional para 0 a 10 · Arredondamento: Apenas na nota final, padrão, 2 casas · Teto fixo: `10,00`**):

### Exemplo 1 — Candidato com bonificação deferida (sem atingir o teto)
- **Candidato:** Mariana Souza Oliveira (`INS-2026-DEMO01`)
- **Origens:** Prova Teórica = `80,000` (de 100) · Avaliação Curricular = `8,50` (de 10) · Bonificação PRMGFC = `+10%` (**Deferida**)

| Etapa do cálculo | Operação | Resultado |
|---|---|---|
| 1. Teórica normalizada (0 a 10) | `(80,000 ÷ 100) × 10` | `8,0000` |
| 2. Curricular normalizada (0 a 10) | `(8,50 ÷ 10) × 10` | `8,5000` |
| 3. Teórica ponderada (90%) | `8,0000 × 0,90` | `7,2000` |
| 4. Curricular ponderada (10%) | `8,5000 × 0,10` | `0,8500` |
| 5. Nota sem bonificação | `7,2000 + 0,8500` | `8,0500` |
| 6. Bonificação (+10% na nota final) | `8,0500 × 0,10` | `+0,8050` |
| 7. Nota final bruta | `8,0500 + 0,8050` | `8,8550` |
| 8. Teto (`10,00`) e arredondamento final | `8,8550 ≤ 10,00` → arredonda para 2 casas | **`8,86`** (**Consolidada**) |

### Exemplo 2 — Candidato com nota limitada pelo teto (`10,00`)
- **Candidato:** Rafael Mendes Costa (`INS-2026-DEMO02`)
- **Origens:** Prova Teórica = `92,000` (de 100) · Avaliação Curricular = `9,50` (de 10) · Bonificação PRMGFC = `+10%` (**Deferida**)
- **Cálculo:** Teórica ponderada `9,2000 × 0,90 = 8,2800` + Curricular ponderada `9,5000 × 0,10 = 0,9500` = `9,2300` sem bônus. Com `+10%` (`+0,9230`), a nota bruta chega a **`10,1530`**. Como o teto fixo é **`10,00`**, o sistema registra o corte de teto e grava a nota final **`10,00`** (**Consolidada**).

### Exemplo 3 — Candidato sem bonificação
- **Origens:** Prova Teórica = `78,000` · Avaliação Curricular = `8,00` · Bonificação = nenhuma (ou **Pendente** / **Indeferida** — somente bonificação **Deferida** entra no cálculo).
- **Cálculo:** `(7,8000 × 0,90) + (8,0000 × 0,10) = 7,0200 + 0,8000` = **`7,82`**.

### Exemplo 4 — Candidato sem avaliação curricular
- **Candidato:** Camila Ferreira Lima (`INS-2026-DEMO03`) — Prova Teórica = `78,000`, Avaliação Curricular ainda não concluída.
- **Na política padrão (*Bloquear como pendência*):** a inscrição recebe situação **`Pendente`**, não entra na classificação definitiva e bloqueia o fechamento definitivo até regularização.
- **Na política *Nota zero por ausência após o prazo*:** somente depois de encerrado o prazo curricular, com zero documentos enviados e sem solicitação complementar aberta, o sistema atribui `0,00` à etapa curricular (`7,0200 + 0,0000 = 7,02`) sem eliminar o candidato.

### Exemplo 5 — Critério eliminatório descumprido
- Se um critério curricular ativo com regra eliminatória (condicionante) estiver ausente ou invalidado pela banca, o candidato é marcado como **`Eliminada`** independentemente da nota teórica.

### Exemplo 6 — Dois candidatos empatados na nota final
- Suponha Candidato A (`78,000` teórica, `8,00` curricular → **`7,82`**) e Candidato B (`77,000` teórica, `8,90` curricular → **`7,82`**).
- Aplicando a ordem de critérios de desempate: nenhum possui 60+ anos; no 2º critério (*Maior nota na Prova Teórica*), o Candidato A (`78,000`) fica à frente do Candidato B (`77,000`).
- **Importante:** o sistema **nunca** desempata por protocolo ou ID interno. Se todos os critérios automáticos empatarem (ou se houver critério dependente de sorteio público), ambos recebem a mesma posição com aviso de **empate pendente**, bloqueando o fechamento definitivo até resolução formal.

---

## 4. Aba Notas Consolidadas, Personalização de Colunas e Memória de Cálculo {#4-aba-notas-consolidadas-e-memoria-de-calculo}

A aba **Notas Consolidadas** carrega no seletor superior até as **100 apurações mais recentes** visíveis ao perfil e exibe a grade completa por inscrição com busca, filtros, ordenação por coluna, resumo recolhível das regras congeladas da versão e o botão **Memória de Cálculo** em cada linha.

### Personalizar colunas e presets visuais

Pelo botão **Personalizar Colunas**, você escolhe exatamente quais informações entram na tabela e nas exportações (PDF, CSV e XLSX):

- **2 modelos pré-definidos (presets):** **Resumido** (`8` colunas essenciais em *Notas Consolidadas*; `11` colunas em *Classificação*) e **Composição detalhada** (`21` colunas em *Notas Consolidadas*; `23` colunas em *Classificação*, detalhando notas normalizadas, pesos, parcelas ponderadas, bonificações por fase, subtotal, teto e nota final).
- **Até 29 colunas configuráveis** em 4 grupos (*Identificação*, *Prova Teórica*, *Avaliação Curricular* e *Resultado Consolidado*). Para operadores sem permissão de dados sensíveis (`candidatos.view`), o seletor exibe **27 colunas**, ocultando automaticamente *Sexo* e *Data de nascimento* em conformidade com a LGPD.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-apuracoes-notas.html" data-src="../../../telas/administrador/admin-apuracoes-notas.html" title="Apuração de Resultados — Aba Notas Consolidadas" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo preenchido com dados fictícios (clique em Memória de Cálculo para inspecionar o detalhamento).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Como usar a Memória de Cálculo para investigar divergências
Ao clicar em **Memória de Cálculo** na linha de um candidato, o modal apresenta:
1. Notas originais puxadas da Prova Teórica e da Avaliação Curricular;
2. Notas normalizadas, pesos aplicados e parcelas ponderadas;
3. Situação da bonificação, valor somado, nota bruta e eventual redução por teto;
4. Regra de arredondamento aplicada e pendências impeditivas;
5. Atalhos diretos para abrir a ficha da **Inscrição**, a **Prova Teórica** ou a **Avaliação Curricular** de origem.

---

## 5. Aba Classificação e Desempates

A aba **Classificação** organiza exclusivamente os candidatos **Consolidados** (aptos e com nota final calculada), agrupados por **Edital** e **Programa** (1ª opção), exibindo posição, nota final, critério de desempate aplicado (quando houve empate), destaque para **empates pendentes** e filtros rápidos entre **Consolidada**, **Pendente** e **Eliminada**.

### Regras reais de ordenação, desempate e limitações atuais

1. **Classificação olímpica:** empates em pontuação que não são resolvidos recebem a mesma posição e a colocação seguinte salta o número de empatados (ex.: `1º`, `1º`, `3º`). O sistema **jamais** usa protocolo ou ID interno para desempatar.
2. **Critérios com resolução automática (4 critérios):**
   - **Idade igual ou superior a 60 anos (`IDADE_60_MAIS`):** aplica preferência do Estatuto da Pessoa Idosa usando exclusivamente a **Data oficial de referência** informada na Etapa 2. Se a data oficial não estiver preenchida, o critério permanece sinalizado como regra pendente e o empate não é resolvido automaticamente.
   - **Maior nota na Prova Teórica:** compara o total da Prova Teórica.
   - **Maior nota na Avaliação Curricular:** compara o total da Avaliação Curricular.
   - **Maior idade:** compara a data de nascimento completa (candidato mais velho vence).
3. **Critérios sem resolução automática no sistema atual (`Empate Pendente`):**
   - **Maior nota por área de conhecimento:** o módulo de Prova Teórica armazena atualmente uma nota objetiva única por inscrição (sem desdobramento por grande área). Quando selecionado, mantém aviso de pendência normativa e bloqueia o **Fechamento Definitivo**.
   - **Sorteio público:** não existe sorteio automático nem formulário interno para registrar ordem de sorteio no módulo; empates que chegam a esse nível são sinalizados como **Empate Pendente** para deliberação e ata formal da comissão, impedindo o fechamento definitivo enquanto persistirem.
4. **Sem distribuição automática de vagas ou cotas:** a Apuração ordena os candidatos por Edital e Programa exibindo a modalidade de concorrência (*Ampla Concorrência* ou cota vinculada à inscrição), mas **não realiza alocação automática de vagas, reserva percentual ou remanejamento entre ampla concorrência e cotas**. Essa conferência de vagas e a eventual convocação são conduzidas administrativamente sobre a lista classificada exportada.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-apuracoes-classificacao.html" data-src="../../../telas/administrador/admin-apuracoes-classificacao.html" title="Apuração de Resultados — Aba Classificação" style="height: 840px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo preenchido com dados fictícios (Classificação por Edital e Programa).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

## 6. Aba Histórico, Versão de Trabalho × Versão Oficial

A aba **Histórico** (visível para perfis autorizados) preserva de forma imutável todas as versões geradas da apuração:

- **Versão de Trabalho:** é a última versão processada ou reaberta em que a equipe está conferindo notas e ajustando pendências (no exemplo abaixo, **`v3`**).
- **Versão Oficial:** é a última versão formalmente fechada (preliminar ou definitiva, no exemplo **`v2`**). Mesmo após uma reabertura, a versão oficial anterior permanece preservada e consultável no histórico com responsável, data/hora e justificativa.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-apuracoes-historico.html" data-src="../../../telas/administrador/admin-apuracoes-historico.html" title="Apuração de Resultados — Aba Histórico e Versões" style="height: 840px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo preenchido com dados fictícios (v1 Substituída, v2 Oficial Preliminar e v3 Trabalho).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

## 7. Processamento, Conferência, Fechamento e Reabertura

### 1. Processamento síncrono ou em segundo plano, hash SHA-256 e recuperação {#1-processamento-em-segundo-plano-e-recuperacao}
- **Execução síncrona ou em segundo plano:** o processamento (ou reprocessamento) em lotes de 200 inscrições executa imediatamente ou em segundo plano conforme o driver de fila configurado no ambiente (em fila assíncrona, aparece o painel em tempo real com barras de progresso, inscrições processadas e tempo restante estimado, e sair da tela não interrompe o cálculo).
- **Monitoramento de integridade por hash SHA-256 (6 componentes):** ao iniciar e concluir cada processamento, validar ou conferir, o sistema verifica uma assinatura SHA-256 combinando **6 frentes**: (1) Inscrições, datas de nascimento e instituições; (2) Resultados e escala da Prova Teórica; (3) Fichas, critérios, documentos, solicitações e janela da Avaliação Curricular; (4) Bonificações das inscrições; (5) Recursos e efeitos aplicados; e (6) Regras da apuração. Qualquer modificação em uma dessas frentes muda o status da apuração para **Desatualizada**, informando exatamente qual módulo foi alterado e invalidando a conferência anterior.
- **Recuperação de processamento retido:** se um processamento ficar travado em **Em processamento** (por queda do worker antes da conclusão), abra o **Diagnóstico da Apuração** (ou a Etapa 3) e utilize **Recuperar processamento pendente** — o botão só atua se não houver bloqueio ativo nem tarefa em execução real, liberando a apuração com registro em Auditoria para que possa ser reprocessada com segurança.

### 2. Conferência administrativa (obrigatória antes de fechar)
1. Revise as abas **Notas Consolidadas** e **Classificação** e valide amostras na **Memória de Cálculo**.
2. Clique em **Registrar Conferência** (observação opcional).
3. Se qualquer nota ou inscrição mudar depois da conferência, a apuração passa automaticamente para **Desatualizada**, invalidando a conferência anterior e exigindo novo processamento.

### 3. Fechamento Preliminar × Fechamento Definitivo

| Critério | Fechamento Preliminar | Fechamento Definitivo |
|---|---|---|
| **Conferência registrada na versão atual** | Obrigatória | Obrigatória |
| **Apuração não Desatualizada (SHA-256 íntegro)** | Obrigatória | Obrigatória |
| **Zero inconsistências impeditivas nos itens** | Obrigatória | Obrigatória |
| **Confirmações de regras acadêmicas na Etapa 2** | Não bloqueia (aceita provisórias) | **Obrigatória (0 regras pendentes)** |
| **Períodos recursais impactantes abertos** | Permitido | **Bloqueado** |
| **Empates pendentes sem resolução automática** | Permitido | **Bloqueado** |
| **Publicação automática no Portal Público** | **Não publica** | **Não publica** |
| **Resultado** | Gera Versão Oficial `Fechada (Preliminar)` | Gera Versão Oficial `Fechada (Definitiva)` |

### 4. Reabertura controlada
- Disponível apenas em apurações fechadas para perfis autorizados.
- Exige **justificativa obrigatória com no mínimo 10 caracteres** (e referência opcional do ato administrativo/recurso).
- Altera o status para **Reaberta**, mantém a versão oficial anterior intacta no histórico e libera novo processamento, nova conferência e novo fechamento.

!!! info "Fechar a apuração não é publicar"
    Processar, conferir, fechar e reabrir a apuração são operações **internas**: não enviam e-mail nem notificação ao candidato e não publicam resultado. A comunicação ao candidato ocorre apenas na **publicação oficial** (por exemplo, a publicação das notas da [Prova Teórica](prova-teorica.md)), e o e-mail correspondente é configurável e nasce desativado.

---

## 8. Exportação e Publicação Oficial no Portal Público

### Exportação de resultados (CSV, XLSX e PDF)
- **CSV e XLSX:** até **15.000 registros** (XLSX suporta múltiplas abas até **60 abas** por agrupamento — *Programa*, *Edital*, *Modalidade de cota* ou *Situação do resultado*).
- **PDF:** até **500 registros**, com as colunas e agrupamentos escolhidos.
- As exportações utilizam exclusivamente os dados congelados da versão selecionada (inclusive versões oficiais históricas), respeitando *Casas decimais de exibição* e neutralização contra injeção de fórmulas em planilhas.
- **Arquivos demonstrativos do cenário desta página (sem validade oficial):**
  - [Baixar Exportação em PDF (Demonstração)](../../assets/documentos-demo/exportacao-apuracao-2026-demo.pdf)
  - [Baixar Exportação em CSV (Demonstração)](../../assets/documentos-demo/exportacao-apuracao-2026-demo.csv)
  - [Baixar Exportação em XLSX (Demonstração)](../../assets/documentos-demo/exportacao-apuracao-2026-demo.xlsx)

### Publicação no Portal Público (operação independente do fechamento)
O fechamento da apuração **não publica automaticamente** o documento no Portal Público nem dispara e-mail aos candidatos. Para divulgar oficialmente:

1. Conclua o **Fechamento** (Preliminar ou Definitivo) na Apuração de Resultados.
2. Confira a **Versão Oficial** na aba **Histórico**.
3. **Exporte o arquivo PDF oficial** da apuração.
4. Acesse **Portal e Comunicação → [Publicações Oficiais](../portal-e-comunicacao/publicacoes-oficiais.md)**.
5. Clique em **Nova Publicação**, vincule o **Processo Seletivo**, selecione o tipo **Resultado**, anexe o PDF exportado e conclua o fluxo de revisão, aprovação e **Publicar**.
6. Confirme a exibição na página [Resultados do Portal Público](../../portal/resultados-e-classificacoes.md).

---

## 9. Problemas resolvidos neste módulo (Diagnóstico e Verificação)

| Problema identificado | Causa no sistema | Como diagnosticar e resolver | Verificação final |
|---|---|---|---|
| **Processo ou edital não aparece na Etapa 1** | Processo fora de escopo (`processos.own_only`), sem edital vinculado ou sem permissão `apuracoes.create` | Confirme em **Processos Seletivos → Gestão de Processos** os editais cadastrados e seu vínculo de gestão. | Processo e editais listados na Etapa 1. |
| **Escalas divergentes bloqueando o processamento** | Prova Teórica em escala `0..100` e Currículo em `0..10` com *Normalização = Sem normalização* | Abra **Editar → Etapa 2** e selecione **Proporcional para 0 a 10** (ou **0 a 100**). | Card *Compatibilidade das Notas e Escalas* fica `Validado`. |
| **Apuração marcada como `DESATUALIZADA`** | Alteração posterior em inscrição, Prova Teórica, Avaliação Curricular, bonificação, recurso ou regra | Clique em **Diagnóstico** para ver qual módulo mudou; clique em **Processar** (ou **Reabrir** se já fechada, reprocessar e fechar novamente). | Badge `DESATUALIZADA` desaparece e nova versão é gerada. |
| **Processamento preso em `Em processamento`** | Worker interrompido ou encerramento inesperado de conexão em segundo plano | Abra o **Diagnóstico da Apuração** e clique em **Recuperar processamento pendente**; em seguida acione **Processar** novamente. | Status volta para editável/processável sem perder histórico. |
| **Fechamento Definitivo bloqueado apesar de notas completas** | Regra ainda marcada como provisória, teto não definido, `IDADE_60_MAIS` sem data, período recursal aberto, `Área de conhecimento` ativa ou `Empate Pendente` | Verifique os grupos *Recursos* e *Regras Acadêmicas* no Diagnóstico e o banner na aba **Classificação**. | Se for pendência de regra, confirme na Etapa 2; se for empate por sorteio, feche em **Preliminar** e registre ata da comissão. |
| **Candidato aprovado não entra na classificação** | Inscrição não homologada, falta de nota teórica publicada, pendência na política de ausência curricular ou critério eliminatório `DESCLASSIFICAR` | Abra a **Memória de Cálculo** na aba **Notas Consolidadas** e siga os links diretos para o módulo de origem. | Item passa de `Pendente` para `Consolidada` após reprocessar. |

## Veja também

- [Procedimentos Operacionais — Apuração de Resultados](../solucao-de-problemas/procedimentos/apuracao-de-resultados.md)
- [Prova Teórica](prova-teorica.md) · [Avaliação Curricular](avaliacao-curricular.md) · [Recursos](recursos.md)
- [Portal Público: Resultados e Classificações](../../portal/resultados-e-classificacoes.md)
