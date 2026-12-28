# Perguntas frequentes

Reunimos abaixo as 30 dúvidas operacionais mais comuns na gestão do ensalamento, com orientações práticas para diagnosticar e resolver cada situação.

!!! tip "Pratique diretamente nas interfaces demonstrativas interativas"
    Você pode testar os fluxos mencionados nas respostas abaixo em ambiente com dados fictícios (Modo Guiado ou Explorar livre):
    [Locais de Prova e Salas](locais-de-prova-e-salas.md#demonstracao-locais) ·
    [Dados e Modalidades (Etapa 1)](etapa-1-dados-da-aplicacao.md#demonstracao-etapa1) ·
    [Salas e Conflitos (Etapa 2)](etapa-2-locais-e-salas.md#demonstracao-etapa2) ·
    [Regras e Compartilhamento (Etapa 3)](etapa-3-regras-de-distribuicao.md#demonstracao-etapa3) ·
    [Atendimento Especial](atendimento-especializado.md#demonstracao-atendimento) ·
    [Simulação e Distribuição (Etapa 4)](etapa-4-simulacao-e-distribuicao.md#demonstracao-etapa4) ·
    [Validação e Publicação (Etapa 5)](etapa-5-revisao-e-publicacao.md#demonstracao-etapa5) ·
    [Cartão de Confirmação](cartao-de-confirmacao-de-prova.md#demonstracao-cartao-admin) ·
    [Relatórios](relatorios-e-exportacoes.md#demonstracao-relatorios) ·
    [Pós-Publicação](alteracoes-apos-a-publicacao.md#demonstracao-pos-publicacao) ·
    [Pendências e Bloqueios](situacoes-pendencias-e-bloqueios.md#demonstracao-pendencias) ·
    [Cenários Práticos A–F](exemplos-praticos.md#demonstracao-cenarios).

---

## Elegibilidade, conciliação e abrangência

### 1. Por que um candidato homologado não aparece no ensalamento?

Verifique quatro causas possíveis: (1) o **programa** do candidato não foi marcado na Etapa 1 (*Programas selecionados*); (2) o **edital** da inscrição não está vinculado à aplicação; (3) a inscrição possui **irregularidade financeira** (estorno, chargeback, análise pendente ou isenção ainda não deferida) ou **cancelamento efetivado**; ou (4) a inscrição ainda está em rascunho/não finalizada. Confira os critérios completos em [Situações, pendências e bloqueios](situacoes-pendencias-e-bloqueios.md).

### 2. Por que existem mais inscritos homologados do que candidatos alocados?

Compare **Elegíveis no Escopo** com **Alocados**. Se *Elegíveis* for menor que o relatório geral de *Homologadas*, existem programas/editais fora desta aplicação ou inscrições homologadas com pendência financeira/cancelamento. Se *Alocados* for menor que *Elegíveis*, abra a **Etapa 4 → Pendências** (ou **Relatórios → Elegíveis Não Alocados**) para ver quem ficou sem sala e o motivo exato.

### 3. Como conferir programas que ficaram fora da abrangência?

Abra a aplicação — em *Rascunho* ou em modo **Consulta** (somente leitura) diretamente na **Etapa 1 — Dados da Aplicação** mesmo após distribuída ou publicada — e confira a abrangência e a lista de programas selecionados (também é possível cruzar com *Relatórios → Ocupação das Salas*). Quando há mais de uma aplicação para o mesmo edital (ex.: Acesso Direto e Pré-requisito), verifique se a soma dos programas das duas aplicações cobre 100% do edital sem omissões nem duplicidades.

### 4. O que fazer quando uma oferta de vaga foi retirada por errata?

O ensalamento **não exclui automaticamente** uma inscrição cuja oferta foi retirada se ela permanecer com status `Homologada`. Acesse **Processos Seletivos → Inscrições** e tome a medida administrativa cabível: autorize **Alteração de Escolhas (Reescolha)** caso o candidato possa migrar de oferta, ou registre **Indeferimento** (com justificativa oficial citando a errata) ou **Cancelamento**. Assim a inscrição deixará imediatamente de entrar no ensalamento.

---

## Salas, capacidades e regras de distribuição

### 5. Por que uma sala permanece vazia após a simulação?

Normalmente ocorre por uma de quatro razões: (1) as salas anteriores na **ordem de preenchimento** da Etapa 2 já comportaram todos os candidatos; (2) a sala tem **Cap. Automática = 0** (toda a capacidade foi colocada em reserva operacional); (3) a sala está marcada como **Dedicar a Atendimento Especial** e não há candidatos especiais para ocupá-la; ou (4) a sala possui **restrições** na Etapa 3 para um programa/edital/instituição sem candidatos elegíveis.

### 6. Por que existem vagas livres, mas ainda há candidatos não alocados?

Ter capacidade total maior que o número de candidatos não garante alocação se houver incompatibilidade: por exemplo, vagas sobrando em salas restritas a outro programa, modo **Salas exclusivas** impedindo mistura, salas sem acessibilidade para candidatos com mobilidade reduzida, falta de **Sala individual** livre, ou vagas bloqueadas em **Reserva Operacional**. Abra **Etapa 4 → Pendências** para ver o motivo exato de cada candidato.

### 7. Como colocar dois ou mais programas na mesma sala?

Se a composição geral for **Agrupamento sequencial (mistura permitida)**, a mistura já ocorre naturalmente. Se a composição for **Salas exclusivas por Programa**, vá até **Restrições Específicas por Sala** na Etapa 3, localize a sala desejada e marque **todos os programas** que devem compartilhar aquela sala — marcar 2 ou mais programas autoriza explicitamente o compartilhamento controlado nessa sala.

### 8. Como reservar uma sala para atendimento especializado?

Primeiro, garanta em **Locais de Prova** que a sala possui **Acessível (mobilidade reduzida)** e/ou **Permite atendimento especial** marcados. Depois, na **Etapa 3** do ensalamento, marque **Dedicar a Atendimento Especial** nessa sala. Deixe os programas desmarcados caso deseje reunir candidatos especiais de diferentes programas nessa mesma sala (exceto casos de *Sala individual*, que sempre ocupam uma sala sozinhos).

---

## Atendimento especializado

### 9. Por que não aparecem solicitações de atendimento especializado no modal? E posso conceder tempo adicional mantendo o candidato em uma sala regular?

Confira os filtros no topo da aba **Solicitações das Inscrições** (clique em **Limpar**). Lembre também que o modal consulta apenas inscrições pertencentes ao **processo, editais e programas** desta aplicação e que solicitações registradas somente em cota PcD (sem pedido de atendimento diferenciado) **não** aparecem como atendimento especial. Para demandas excepcionais sem pedido na inscrição (ex.: canal externo ou decisão judicial), use a aba **Cadastros Operacionais → Registrar Atendimento Especial** (ou **Registrar Atendimentos em Lote**).

**Sobre tempo adicional em salas regulares:** **sim.** O tempo adicional isolado (de `1` a `180` minutos, sem acessibilidade física, mobilidade reduzida, sala individual, lactante ou outras necessidades específicas) **não exige** que a sala possua a opção *Permite atendimento especial* habilitada — o candidato pode permanecer na sua sala regular de origem, preservando todas as validações de elegibilidade, capacidade, restrições, conflito de horário e intervalo de preparo. Apenas necessidades específicas exigem sala habilitada e compatível.

---

## Simulação, distribuição e ajustes na Etapa 4

### 10. Como incluir candidatos homologados posteriormente?

Se a aplicação já estiver distribuída ou publicada, acesse a **Etapa 4**, incorpore eventual atendimento especial dos novos candidatos, escolha **Distribuição Complementar**, clique em **Simular Distribuição**, confira que os candidatos anteriores aparecem em **Preservados**, clique em **Confirmar e Executar** e, caso já exista versão oficial, conclua com **Publicação Complementar** na Etapa 5.

### 11. Qual a diferença entre Encaixe Auto e Distribuição Complementar?

- **Encaixe Auto:** aloca **um único candidato** específico diretamente na primeira sala compatível disponível, sem precisar rodar simulação completa.
- **Distribuição Complementar:** processa **em lote** todos os elegíveis pendentes de uma vez, seguindo integralmente as regras de ordenação e agrupamento da Etapa 3, com conferência prévia em simulação e preservação de quem já estava alocado.

### 12. Quando utilizar Encaixe Manual?

Use **Encaixe Manual** quando precisar escolher explicitamente a sala de destino de um candidato específico ou quando for necessário autorizar o **uso de uma vaga de Reserva Operacional** (que o motor automático não consome sozinho). Exige justificativa administrativa.

### 13. Quando utilizar Redistribuição Operacional?

Somente em situações excepcionais em que seja preciso **recalcular integralmente** toda a alocação operacional (por exemplo, reorganização completa antes de publicar ou antes de uma retificação ampla). A redistribuição exige permissão específica, justificativa obrigatória e preserva o histórico dos lotes anteriores. **Nunca** use Redistribuição apenas para incluir novos elegíveis — para isso existe a **Distribuição Complementar**.

### 14. A simulação grava alocações?

**Não.** A simulação é estritamente somente leitura. As alocações só são gravadas quando você clica em **Confirmar e Executar** dentro do prazo de validade da simulação (30 minutos, sem alterações no contexto).

### 15. Qual a diferença entre confirmar distribuição e publicar?

- **Confirmar e Executar (Etapa 4):** grava as alocações internamente (`Distribuído`). Nenhum candidato vê nada ainda.
- **Publicar Oficialmente (Etapa 5):** congela uma versão oficial imutável (`v1`), habilita as listas oficiais PDF/ZIP e permite ativar o Cartão de Confirmação de Prova.

### 16. Por que as etapas iniciais (1, 2 e 3) ficam protegidas contra edição após a distribuição? Posso consultá-las?

**Sim, você pode consultá-las integralmente.** Após o status `Distribuído` (bem como em `Publicado`, `Retificado`, `Suspenso` e `Cancelado`), o sistema bloqueia **alterações** nas etapas 1, 2 e 3 para preservar a integridade das alocações e versões oficiais, mas mantém as abas clicáveis em **modo somente leitura** (ícone de visualização + etiqueta **Consulta** e aviso *Consulta da configuração salva*). Assim, você consegue revisar dados da aplicação, locais, salas, capacidades, ordem de preenchimento, regras de distribuição e restrições por sala sem risco de modificar nada; os ajustes operacionais continuam sendo feitos nos fluxos auditados da **Etapa 4** e da **Etapa 5**.

---

## Publicação, retificação, cartões e validação

### 17. Como corrigir uma alocação após a publicação?

Faça a correção operacional na **Etapa 4** (por exemplo, **Transferir**, **Desalocar** ou atualizar **Atendimento especial pós-alocação**), depois acesse a **Etapa 5**, execute **Executar Validação Pré-Publicação** e emita uma **Retificação Oficial** com justificativa.

### 18. Qual a diferença entre Publicação Complementar e Retificação Oficial?

- **Publicação Complementar:** apenas **adiciona novos candidatos** sem modificar nenhum candidato já convocado anteriormente.
- **Retificação Oficial:** necessária sempre que houver **qualquer mudança em convocado anterior** (sala, remoção, atendimento especial/tempo adicional, horários ou orientações). Se você tentar usar *Publicação Complementar* havendo mudança em convocado anterior, o próprio sistema bloqueia e direciona para a *Retificação Oficial*.

### 19. É possível publicar o ensalamento sem liberar os cartões?

**Sim.** No modal de publicação, basta deixar desmarcada a opção *Liberar Cartão de Confirmação de Prova para download após a publicação*. A versão oficial (`v1`) será criada, permitindo gerar e conferir as listas oficiais, enquanto os cartões permanecem ocultos até você ativá-los ou agendá-los na Etapa 5.

### 20. Por que o candidato ainda não consegue baixar o Cartão de Confirmação?

Verifique os cinco pontos: (1) a aplicação está em `Publicado` ou `Retificado` (não `Distribuído`, `Suspenso` ou `Cancelado`); (2) o painel **Cartão de Confirmação de Prova** na Etapa 5 está marcado como liberado; (3) o **Início da Disponibilização** já foi atingido no horário oficial de Manaus e o **Encerramento** ainda não passou; (4) o candidato consta efetivamente na versão oficial vigente; e (5) a inscrição do candidato continua elegível (não sofreu indeferimento, cancelamento ou estorno posterior).

### 21. Como agendar a disponibilização dos cartões?

Na **Etapa 5**, no cartão **Cartão de Confirmação de Prova**, marque *Liberar download do Cartão de Confirmação de Prova na Área do Candidato*, informe a data e hora futuras em **Início da Disponibilização (America/Manaus)** (e opcionalmente o **Encerramento**) e clique em **Ativar disponibilização dos cartões**. O status mudará para **Disponibilização agendada** e liberará automaticamente no horário definido.

### 22. Como desativar os cartões já liberados?

No mesmo painel **Cartão de Confirmação de Prova** da Etapa 5, desmarque a caixa *Liberar download do Cartão de Confirmação de Prova na Área do Candidato*, informe opcionalmente a justificativa e clique em **Ativar disponibilização dos cartões** (ou, em caso de incidente cautelar na aplicação inteira, utilize **Suspender Aplicação**).

### 23. O que significa "Validação desatualizada — execute nova validação"?

Significa que houve alguma alteração operacional, de elegibilidade ou de governança após a última validação pré-publicação (como transferência de candidato, novo elegível, perda de elegibilidade, ajuste de atendimento especial ou suspensão). Basta clicar novamente em **Executar Validação Pré-Publicação**. *(Observação: concluir a publicação oficial ou ativar a janela dos cartões **não** deixa a validação desatualizada — nesse caso o painel exibe **Validação aprovada — publicação concluída**.)*

---

## Relatórios, fila e governança

### 24. Por que uma exportação está aguardando na fila?

Relatórios volumosos (como pacotes ZIP com várias salas ou planilhas extensas) são processados em segundo plano na fila para não travar a tela nem impactar os demais usuários do sistema. Pacotes ZIP com muitas salas são gerados em blocos contínuos até a compactação final.

### 25. Como acompanhar a geração dos relatórios?

A barra de acompanhamento no topo da página **Relatórios** e a aba **Exportações Recentes** mostram o nome específico do relatório, formato (`PDF`/`ZIP`/`XLSX`), fonte dos dados, etapa atual e percentual de progresso. Ao concluir, o botão **Baixar arquivo** aparece tanto na notificação flutuante quanto na barra superior e na aba **Exportações Recentes**.

### 26. Por que as Listas de Presença e de Porta exigem uma versão oficial?

Porque são documentos oficiais de aplicação presencial que devem refletir exatamente o local e a sala divulgados no Cartão de Confirmação do candidato. Exigir versão oficial vigente impede a impressão acidental de listas baseadas em rascunhos ou versões suspensas/canceladas.

### 27. Por que um arquivo exportado aparece como expirado?

Os arquivos gerados ficam armazenados em ambiente seguro pelo prazo operacional de **24 horas** (informado na coluna *Solicitado / Validade*). Após expirar, basta solicitar uma nova exportação na aba **Documentos e Exportações**.

### 28. Como interpretar divergências entre distribuição operacional e versão oficial?

O contador **Divergências (Distribuição × Publicação)** indica quantos candidatos possuem diferença entre a Etapa 4 e a versão oficial publicada (adicionados, removidos ou transferidos). Enquanto for maior que zero, significa que há ajustes na Etapa 4 que ainda não foram oficializados via **Publicação Complementar** ou **Retificação Oficial**.

### 29. Como consultar versões oficiais anteriores?

Na **Etapa 5 — Revisão e Publicação**, role até o bloco **Histórico Oficial de Versões e Eventos**. Todas as versões anteriores (`v1`, `v2`...) e eventos de governança permanecem listados permanentemente com data, responsável, total de convocados, situação, justificativa e identificador de integridade.

### 30. Como suspender, restabelecer ou cancelar uma aplicação?

Todos os controles ficam no topo da **Etapa 5 — Revisão e Publicação** (conforme as permissões do seu perfil), cada um com modal de confirmação e justificativa obrigatória de no mínimo 10 caracteres. Consulte o passo a passo e as consequências de cada ação em [Alterações após a publicação](alteracoes-apos-a-publicacao.md).

### 31. Como registrar atendimentos especializados deferidos fora do sistema após a publicação?

Na **Etapa 4**, acesse **Gerenciar Atendimento Especial → Cadastros Operacionais** (botões **Registrar Atendimento Especial** ou **Registrar Atendimentos em Lote**) ou clique no ícone de atendimento especial na aba **Candidatos**. Informe a origem (*Solicitação recebida por canal externo*, *Decisão administrativa posterior* ou *Decisão judicial*), necessidades e tempo adicional, e escolha se cada candidato permanecerá na sala atual (quando compatível) ou será transferido para uma sala dedicada/compatível. O registro aparece automaticamente na ficha administrativa da inscrição e fica aguardando **uma única Retificação Oficial consolidada** na Etapa 5.
