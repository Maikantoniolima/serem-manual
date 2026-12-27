# Exemplos práticos

Os seis cenários abaixo demonstram, passo a passo e com dados **100% fictícios**, como conduzir situações reais da operação de ensalamento no AREMAN do início ao fim.

---

## Interface demonstrativa — Simulador dos 6 Cenários Práticos (A–F) {#demonstracao-cenarios}

<div class="areman-tela" data-guia="ens-cenarios" data-guia-titulo="Interface demonstrativa — Simulador Interativo dos Cenários Práticos (A a F)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-ensalamento-demo.html#cenarios" data-src="../../../../telas/administrador/admin-ensalamento-demo.html#cenarios" title="Exemplos Práticos de Ensalamento — Demonstração Interativa" style="height: 800px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios reutilizando o motor local. Alterne entre os cenários A a F para visualizar salas, composição por programa e horários.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

## Cenário A — Processo com aplicação única (do zero até os cartões)

**Contexto:** *Processo Seletivo Modelo 2027*, Edital `01/2027`, 120 candidatos elegíveis, prova única no domingo `10/01/2027`, das `08:00` às `12:00`, em um único estabelecimento (*Centro Educacional Amazonas Norte*).

1. **Cadastrar o local e as salas (**Locais de Prova**):**
   - Clique em **Novo Local de Prova**, preencha nome oficial, CEP `69000-000` (usando **Buscar**), número, bairro, município `Manaus`, UF `AM` e orientações de acesso.
   - Na Etapa 2 do local, use **Cadastro em Lote** para gerar `4` salas (`Sala 101` a `Sala 104`), cap. padrão `40`, bloco `A`, andar `Térreo`, marcando **Acessível** e **Permite atendimento especial** na `Sala 101`. Confirme na Etapa 3.
2. **Criar o ensalamento (**Ensalamento → Novo Ensalamento**):**
   - **Etapa 1:** selecione o processo, nome `Prova Teórica Única — Edital 01/2027`, modalidade `Prova Objetiva`, marque o Edital `01/2027`, mantenha **Todos os programas dos editais**, vincule o cronograma, confira portões `07:00`–`07:45`, prova `08:00`–`12:00`, intervalo `30 min` e preencha as orientações oficiais.
   - **Etapa 2:** adicione as 4 salas (`Cap. Operacional = 35`, `Vagas Reservadas = 2`, `Cap. Automática = 33` em cada; total automático = `132 > 120`). Clique em **Verificar conflitos**.
   - **Etapa 3:** confira a prévia (`120 elegíveis`, saldo `+12`), escolha `Ordem Alfabética (A–Z)`, **Priorizar Nome Social**, `Sem agrupamento`, clique em **Salvar Configuração**.
3. **Atendimento Especializado:** abra **Gerenciar Atendimento Especial** na Etapa 4, confira se há solicitações deferidas e clique em **Importar Atendimentos Deferidos**, se houver.
4. **Simular e distribuir (**Etapa 4**):** clique em **Simular Distribuição** (modo `Distribuição Inicial`), clique em **Conferir Simulação (Salas e Candidatos)**, verifique a ocupação das 4 salas e clique em **Confirmar e Executar**.
5. **Publicar e liberar cartões (**Etapa 5**):** clique em **Executar Validação Pré-Publicação** (aguarde `Validação aprovada para publicação integral`), clique em **Publicar Oficialmente** (gerando `v1`) e, na seção **Cartão de Confirmação de Prova**, agende o **Início da Disponibilização** e clique em **Ativar disponibilização dos cartões**.

---

## Cenário B — Processo com múltiplas modalidades simultâneas (4h e 1h)

**Contexto:** mesmo processo e mesmo Edital `01/2027`, no dia `10/01/2027` pela manhã, porém com **duas durações de prova**:

- **Acesso Direto** (18 programas, 950 candidatos): prova das **`08:00` às `12:00`** (salas `101` a `130` do Bloco A);
- **Pré-requisito e Ano Adicional** (12 programas, 180 candidatos): prova das **`08:00` às `09:00`** (salas `201` a `206` do Bloco B).

**Como configurar sem conflitos:**

1. Crie a **Aplicação 1** (*Prova Teórica — Acesso Direto*):
   - **Etapa 1:** **Modalidade da Prova** = `Acesso Direto`; marque **Programas selecionados** e selecione apenas os 18 programas de Acesso Direto; horários `08:00`–`12:00`.
   - **Etapa 2:** vincule somente as salas `101` a `130` (Bloco A).
   - **Etapa 3:** salve a configuração, incorpore os atendimentos especiais desse universo e distribua/publique.
2. Crie a **Aplicação 2** (*Prova Teórica — Pré-requisito e Ano Adicional*):
   - **Etapa 1:** **Modalidade da Prova** = `Pré-requisito e Ano Adicional`; marque **Programas selecionados** e selecione os 12 programas restantes; horários `08:00`–`09:00`.
   - **Etapa 2:** vincule somente as salas `201` a `206` (Bloco B). Ao clicar em **Verificar conflitos**, nenhuma sala entra em choque com a Aplicação 1.
   - **Etapa 3 a 5:** distribua e publique de forma independente.

> **Dica de conferência:** some os **Elegíveis no Escopo** das duas aplicações (`950 + 180 = 1.130`) e confira se o total coincide com o total de inscrições homologadas regulares do edital (veja o Cenário F).

---

## Cenário C — Reproduzindo um mapa planejado por especialidade

**Contexto:** a comissão planejou o mapa físico de 240 candidatos em 7 salas do *Campus Central Modelo*:

- *Clínica Médica* (110 candidatos): ocupar 3 salas (`Sala 101`, `Sala 102`, `Sala 103`, cap. operacional `40` cada);
- *Pediatria* (48 candidatos): ocupar 2 salas (`Sala 104` e `Sala 105`, cap. operacional `30` cada);
- *Dermatologia* (14), *Oftalmologia* (12), *Otorrinolaringologia* (10), *Patologia* (8) e *Genética Médica* (10) = 54 candidatos pequenos: dividir entre `Sala 106` (cap. `35`) e `Sala 107` (cap. `30`);
- 6 candidatos com **Atendimento Especializado** (4 com tempo adicional `+60 min` e 2 com mobilidade reduzida, de diferentes programas) concentrados na `Sala Térreo 01` (acessível, permite atendimento especial, cap. `15`).

**Como configurar na Etapa 3:**

1. Defina **Agrupamento** = `Por Programa` e **Composição das Salas** = `Salas exclusivas por Programa`.
2. Na `Sala Térreo 01`, marque **Dedicar a Atendimento Especial** e deixe **Programas permitidos** vazio (para aceitar atendimentos de qualquer especialidade).
3. Nas salas `101`, `102` e `103`, marque apenas `Clínica Médica` (ou deixe sem restrição, pois o modo exclusivo já divide *Clínica Médica* em 3 salas).
4. Na `Sala 106`, marque `Dermatologia`, `Oftalmologia` e `Otorrinolaringologia` (36 candidatos ou ajuste para caber nos 35 — por exemplo, `Dermatologia` + `Oftalmologia` + `Patologia` = 34 ≤ 35).
5. Na `Sala 107`, marque `Otorrinolaringologia` e `Genética Médica` (20 ≤ 30).
6. Na Etapa 4, clique em **Simular Distribuição** → **Conferir Simulação (Salas e Candidatos)** e verifique na aba **Resumo por Sala** a coluna **Composição por Programa** e o **Término Máximo** (`13:00` apenas na `Sala Térreo 01`, `12:00` nas demais).

---

## Cenário D — Homologação tardia após publicação inicial (`v1`)

**Contexto:** a aplicação já está `Publicado` (`v1`, 120 candidatos). Dois dias depois, 3 candidatos têm recursos de inscrição deferidos e passam a `Homologada` com pagamento regular.

1. Acesse a aplicação na **Etapa 4**. Os indicadores mostrarão `123 elegíveis`, `120 alocados`, `3 elegíveis não alocados`.
2. Confira no painel de **Atendimento Especial** se algum dos 3 novos elegíveis possui atendimento especial deferido e incorpore-o.
3. No seletor **Modo de Distribuição**, escolha **Distribuição Complementar** (que preserva integralmente os 120 candidatos da `v1`).
4. Clique em **Simular Distribuição**, confira na aba **Resumo por Sala** que `Preservados = 120` e `Propostos = 3`, e clique em **Confirmar e Executar**.
5. Vá para a **Etapa 5**, clique em **Executar Validação Pré-Publicação** (aguarde aprovação).
6. Clique em **Publicação Complementar**, verifique no comparativo `Adicionados = 3`, `Removidos = 0`, `Transferidos = 0`, informe a justificativa (*"Inclusão complementar de 3 candidatos homologados por recurso"*), confirme e solicite.
7. Concluída a `v2`, os 3 novos candidatos passam a ver o **Cartão de Confirmação de Prova** imediatamente (se os cartões estiverem liberados), sem alterar o cartão dos 120 anteriores.

---

## Cenário E — Alteração após publicação (transferência e Retificação Oficial)

**Contexto:** após a publicação da `v1`, o candidato fictício *Bruno Henrique Costa* (`INS-2027-DEMO14`), alocado na `Sala 202` (2º andar sem elevador), apresentou necessidade superveniente de **mobilidade reduzida** deferida pela comissão.

1. Na **Etapa 4 → Candidatos**, localize `INS-2027-DEMO14` e abra a ação de **Atendimento especial pós-alocação**.
2. Marque **Mobilidade reduzida** e **Transferir automaticamente se incompatível** (ou transfira manualmente via botão **Transferir** para a `Sala Térreo 01`, acessível, usando reserva operacional se necessário), registrando a justificativa administrativa (sem diagnóstico clínico).
3. Na **Etapa 5**, o indicador mostra `Divergências: 1`. Clique em **Executar Validação Pré-Publicação**.
4. Clique em **Retificar Publicação Oficial**, confira no comparativo `Transferidos = 1` e `Atend. Especial = 1`, informe a justificativa (*"Retificação por transferência para sala acessível devido a atendimento especial deferido"*) e confirme.
5. Concluída a nova versão (`v2`, status `Retificado`), *Bruno Henrique Costa* baixa o cartão atualizado já indicando a `Sala Térreo 01`, e o código do cartão antigo passa a constar como substituído na verificação de autenticidade.

---

## Cenário F — Conciliação de candidatos antes da publicação

**Contexto:** o relatório geral de Inscrições indica **1.150 inscrições homologadas** no Edital `01/2027`, mas a soma das suas aplicações de ensalamento mostra **1.142 elegíveis**. Como encontrar exatamente os 8 candidatos de diferença sem alterar dados indevidamente?

1. **Verifique a abrangência de programas:** confirme se **todos** os programas do Edital `01/2027` foram incluídos em alguma das aplicações (nenhum programa ficou de fora das caixas de seleção da Etapa 1).
2. **Verifique pendências financeiras pós-homologação:** na listagem de Inscrições ou em Relatórios, filtre por `Homologada` + pagamentos estornados, em disputa ou com cancelamento efetivado (esses casos deixam de ser elegíveis no ensalamento).
3. **Verifique a aba *Elegíveis Não Alocados* em Relatórios:** confira se há elegíveis sem sala ou com vaga liberada aguardando encaixe.
4. **Compare alocados × convocados:** na página de **Relatórios** da aplicação, confirme que `Alocados Operacionais = Convocados Oficiais` e `Divergências (Distribuição × Publicação) = 0`.
5. **Regularize na origem, nunca improvisando:** se encontrar uma inscrição de oferta retirada que ainda está `Homologada`, trate-a formalmente em **Inscrições** (indeferimento fundamentado, cancelamento ou reescolha autorizada).

## Próximo passo

Consulte respostas rápidas para dúvidas frequentes em [Perguntas frequentes](perguntas-frequentes.md).
