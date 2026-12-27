# Relatórios e Exportações

A página **Relatórios Operacionais de Ensalamento** reúne todas as consultas em tela e exportações de arquivos (PDF, ZIP e planilhas Excel) necessários para conferência administrativa, aplicação presencial da prova e integração operacional com equipes ou sistemas externos.

Você acessa esta tela pelo ícone de relatório na listagem de **Ensalamento** ou pelo botão **Relatórios** no topo da **Etapa 5**.

!!! note "Permissões de consulta e exportação"
    Usuários com permissão apenas de visualização podem consultar indicadores, abas e tabelas em tela, mas os botões de geração e download de arquivos PDF, ZIP e Excel exigem permissão de **exportação de ensalamento**.

---

## 1. Indicadores e Filtros de Escopo

### Cinco indicadores no topo

1. **Locais / Salas:** total de locais e salas configurados na aplicação;
2. **Alocados Operacionais:** candidatos atualmente alocados na Etapa 4 (e salas utilizadas);
3. **Convocados Oficiais:** candidatos congelados na versão oficial publicada vigente (exibe `Versão vN` ou `Não publicado`);
4. **Elegíveis Não Alocados:** candidatos elegíveis ainda sem sala (e total de elegíveis no escopo);
5. **Divergências (Distribuição × Publicação):** quantidade de diferenças entre a distribuição operacional atual e a versão oficial publicada (`Alinhado` quando zero; `Requer publicação/retificação` quando maior que zero).

### Filtros de Escopo para Consultas e Exportações

Todos os cinco filtros abaixo aplicam-se tanto às consultas em tela (abas *Ocupação das Salas* e *Elegíveis Não Alocados*) quanto aos arquivos exportados:

- **Local de Prova** (filtra automaticamente as opções do seletor de Sala);
- **Sala** (selecionar uma sala específica permite gerar PDF individual nas listas presenciais);
- **Edital**;
- **Programa / Área**;
- **Instituição (1ª Pref.)**.

Clique em **Limpar filtros** para voltar a considerar toda a aplicação.

### Interface demonstrativa — Relatórios Operacionais e Exportações {#demonstracao-relatorios}

<div class="areman-tela" data-guia="ens-relatorios" data-guia-titulo="Interface demonstrativa — Relatórios Operacionais de Ensalamento (4 Abas e Exportação)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../../telas/administrador/admin-ensalamento-demo.html#relatorios" data-src="../../../../telas/administrador/admin-ensalamento-demo.html#relatorios" title="Relatórios Operacionais de Ensalamento — Demonstração Interativa" style="height: 860px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Solicite Lista de Presença, Lista de Porta e Planilha Geral, consulte Ocupação das Salas e Exportações Recentes.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

## 2. Lista de Presença por Sala (`VERSÃO OFICIAL VIGENTE` — PDF / ZIP)

**Finalidade:** lista oficial dos candidatos de cada sala, destinada à assinatura e ao controle de presença no dia da prova.

- **Fonte obrigatória:** exige que a aplicação possua **versão oficial publicada vigente** (`Publicado` ou `Retificado`). Se estiver em rascunho, distribuída, suspensa ou cancelada, a geração permanece bloqueada com explicação em tela.
- **Formato gerado:**
  - **1 sala selecionada no filtro:** gera um **PDF individual** daquela sala (download direto para volumes leves, ou via fila para salas muito grandes);
  - **Todas as salas (sem filtro de sala):** gera um **pacote ZIP** contendo um PDF separado para cada sala com candidatos convocados (processado em segundo plano na fila).
- **Opção de privacidade:** caixa **Incluir CPF mascarado (`***.XXX.XXX-**`)** — marcada por padrão; pode ser desmarcada se a comissão preferir omitir a coluna de CPF.
- **Conteúdo do PDF:** cabeçalho institucional, versão oficial (`vN`), processo, editais, aplicação, local, sala/bloco/andar, data/turno/horários, tabela ordenada dos candidatos com `#` (ordem), **Nome do Candidato** (priorizando nome social), **Inscrição** (protocolo), **CPF** (mascarado, se habilitado), espaço de **Assinatura** e campo **Pres. / Aus.** (`[ ] P  [ ] A`), além do rodapé com código de integridade e total listado.
- **Segurança em tempo real:** candidatos que perderam elegibilidade após a publicação são automaticamente omitidos da lista presencial (com contagem informada no rodapé).

---

## 3. Lista de Porta por Sala (`DOCUMENTO OFICIAL` — PDF / ZIP)

**Finalidade:** relação nominal dos candidatos destinada à identificação e afixação na porta de cada sala de prova.

- **Fonte obrigatória:** exige **versão oficial publicada vigente**.
- **Proteção de dados (LGPD):** exibe em destaque o nome da sala, bloco, andar, local, aplicação, data, turno/horários e uma tabela enxuta contendo **exclusivamente** `#` (ordem), **Nome do Candidato** (priorizando nome social) e **Inscrição** (protocolo). **Não** contém CPF (nem mascarado), assinatura, contatos, cota nem indicação de atendimento especializado.
- **Formato gerado:** **PDF individual** (ao filtrar 1 sala) ou **pacote ZIP** (todas as salas).

---

## 4. Planilha Geral de Ensalamento (`PLANILHA EXCEL` — 26 colunas)

**Finalidade:** planilha Excel (`.xlsx`) completa para conferência administrativa e entrega à equipe ou ao responsável por sistema externo (por exemplo, produção de provas ou cartões-resposta).

### Opções antes de exportar

- **Fonte de Dados:**
  - **Versão Oficial Publicada** *(disponível quando houver versão publicada)*: usa os dados congelados do snapshot oficial vigente;
  - **Distribuição Operacional Atual:** usa o estado operacional atual da Etapa 4 (útil para conferência pré-publicação).
- **Somente candidatos com convocação oficial válida** <span class="doc-tag doc-tag--cond">Condicional</span> *(exibida quando a fonte for **Versão Oficial Publicada**)*: filtra automaticamente apenas candidatos convocados na versão vigente que **permanecem elegíveis** no momento da geração — opção recomendada para envio à operação externa.
- **CPF mascarado:** respeita a opção de inclusão de CPF mascarado. Por segurança e LGPD, a planilha **nunca** inclui nome civil separado, CPF completo, cota nem dados clínicos.

### Dicionário completo das 26 colunas da Planilha Geral

| # | Nome da coluna | Significado | Formato | Exemplo fictício | Origem da informação | Quando pode estar vazia / `—` |
|---:|---|---|---|---|---|---|
| 1 | **Processo Seletivo** | Nome do certame | Texto | `PSURM Modelo 2027` | Cadastro do processo | Nunca |
| 2 | **Edital** | Número do edital da inscrição | Texto | `01/2027` | Edital da inscrição | Nunca |
| 3 | **Aplicação** | Nome da aplicação de ensalamento | Texto | `Prova Teórica — Acesso Direto` | Etapa 1 | Nunca |
| 4 | **Modalidade da Prova** | Modalidade configurada na aplicação | Texto | `Acesso Direto` | Etapa 1 | Quando não preenchida na Etapa 1 (`—`) |
| 5 | **Data da Prova** | Data oficial de aplicação | `DD/MM/AAAA` | `10/01/2027` | Etapa 1 / Snapshot | Nunca |
| 6 | **Turno** | Turno oficial da aplicação | Texto | `Manhã` | Etapa 1 / Snapshot | Nunca |
| 7 | **Abertura dos Portões** | Horário de abertura dos portões | `HH:MM` | `07:00` | Etapa 1 / Snapshot | Nunca |
| 8 | **Fechamento dos Portões** | Horário limite de entrada | `HH:MM` | `07:45` | Etapa 1 / Snapshot | Nunca |
| 9 | **Início da Prova** | Horário oficial de início | `HH:MM` | `08:00` | Etapa 1 / Snapshot | Nunca |
| 10 | **Término Regular** | Horário regular de encerramento | `HH:MM` | `12:00` | Etapa 1 / Snapshot | Nunca |
| 11 | **Tempo Adicional (min)** | Minutos extras autorizados em atendimento especial | Inteiro (`0`–`180`) | `60` | Atendimento Especial / Snapshot | `0` quando não houver tempo adicional |
| 12 | **Término Individual** | Horário final aplicável ao candidato | `HH:MM` | `13:00` | Calculado (`Término Regular + Tempo Adicional`) | Nunca |
| 13 | **Número de Inscrição** | Protocolo da inscrição (zeros à esquerda preservados) | Texto | `INS-2027-DEMO01` | Inscrição / Snapshot | Nunca |
| 14 | **Nome de Exibição** | Nome social (se priorizado e informado) ou nome completo | Texto | `ANA CLARA SOUZA` | Candidato / Snapshot | Nunca |
| 15 | **CPF Mascarado** | CPF parcialmente oculto (LGPD) ou `Omitido` | Texto | `***.456.789-**` | Candidato / Snapshot | `Omitido` se desmarcada a opção |
| 16 | **Programa** | Especialidade/programa da inscrição | Texto | `Clínica Médica` | Inscrição / Snapshot | Nunca |
| 17 | **Instituição de Referência** | 1ª instituição de preferência da inscrição | Texto | `Hospital Universitário Modelo` | Preferência #1 da inscrição | Quando a inscrição não possuir preferência registrada (`—`) |
| 18 | **Local de Prova** | Nome oficial do estabelecimento | Texto | `Centro Educacional Amazonas Norte` | Catálogo / Snapshot | Nunca |
| 19 | **Sala** | Identificação da sala designada | Texto | `Sala 101` | Catálogo / Snapshot | Nunca |
| 20 | **Bloco** | Bloco físico da sala | Texto | `Bloco A` | Catálogo / Snapshot | Quando não cadastrado na sala (`—`) |
| 21 | **Andar** | Andar físico da sala | Texto | `1º Andar` | Catálogo / Snapshot | Quando não cadastrado na sala (`—`) |
| 22 | **Ordem na Sala** | Posição sequencial do candidato na sala | Inteiro | `12` | Alocação / Snapshot | Nunca |
| 23 | **Situação da Alocação** | Estado operacional da alocação do candidato | Texto | `Alocado Vigente` | Etapa 4 | Na fonte oficial, indica situação operacional correlata |
| 24 | **Situação da Convocação Oficial** | Situação na versão oficial publicada | Texto | `Convocado Vigente` | Versão Oficial / Elegibilidade | `Não publicado` se ainda não houver versão oficial |
| 25 | **Versão Oficial** | Versão de referência (`v1`, `v2`...) | Texto | `v1` | Versão Oficial | `Não publicada` se sem versão oficial |
| 26 | **Uso de Reserva Operacional** | Indica se a vaga utilizou reserva operacional da sala | `Sim` / `Não` | `Não` | Alocação | Nunca |

---

## 5. Relatório de Ocupação das Salas (`DISTRIBUIÇÃO × PUBLICAÇÃO` — Tela + Excel)

**Finalidade:** consolidar o mapa de ensalamento por local, bloco, andar e sala, comparando a **distribuição operacional** com a **versão oficial publicada** sem duplicar candidatos coincidentes, incluindo a **Composição por Programa**.

### Consulta em tela (Aba *Ocupação das Salas*)

Exibe tabela paginada com: **Local / Bloco / Andar / Sala**, **Cap. Física**, **Cap. Op.**, **Reserva**, **Aloc. Op.**, **Conv. Oficial**, **Ocup. Efetiva**, **Vagas Disp.**, **Diverg.** e **Composição por Programa** (mostrando separadamente `Op.:` operacional e `Ofic.:` oficial).

### As 17 colunas da exportação Excel (`Ocupacao Salas`)

1. **Aplicação** · 2. **Local de Prova** · 3. **Sala** · 4. **Bloco** · 5. **Andar** · 6. **Capacidade Física** · 7. **Capacidade Operacional** · 8. **Reserva Configurada** · 9. **Alocados Operacionais** · 10. **Convocados Oficiais** · 11. **Ocupação Efetiva** *(união sem dupla contagem entre alocados operacionais e convocados oficiais)* · 12. **Vagas Disponíveis** · 13. **Reserva Utilizada** · 14. **Divergências Operacional vs Oficial** · 15. **Composição Operacional por Programa** *(ex.: `Clínica Médica (28); Pediatria (12)`)* · 16. **Composição Oficial por Programa** · 17. **Versão Oficial**.

---

## 6. Elegíveis Não Alocados e Pendências (`INSCRIÇÕES ELEGÍVEIS` — Tela + Excel)

**Finalidade:** identificar candidatos elegíveis que ainda não possuem sala ou apresentam discrepâncias frente à versão oficial.

Na aba **Elegíveis Não Alocados**, utilize o seletor de situação para alternar entre as quatro categorias:

| Situação | O que indica | Como proceder |
|---|---|---|
| **Elegíveis sem alocação operacional** | Inscrição elegível ainda sem sala na Etapa 4. | Execute **Distribuição Complementar** ou **Encaixe Auto/Manual** na Etapa 4. |
| **Alocados sem convocação oficial** | Candidato já possui sala na Etapa 4, mas ainda não consta na versão oficial publicada. | Execute **Publicação Inicial** ou **Publicação Complementar** na Etapa 5. |
| **Divergentes (exige retificação)** | A sala operacional atual difere da sala publicada na versão vigente. | Confira a movimentação na Etapa 4 e emita **Retificação Oficial** na Etapa 5. |
| **Vaga liberada administrativamente** | Candidato elegível cuja alocação foi liberada anteriormente e aguarda novo encaixe. | Realize **Encaixe Auto/Manual** ou **Distribuição Complementar** na Etapa 4. |

### As 8 colunas da exportação Excel (`Elegiveis Nao Alocados`)

1. **Número de Inscrição** · 2. **Nome de Exibição** · 3. **Edital** · 4. **Programa** · 5. **Instituição de Referência** · 6. **Situação de Alocação** · 7. **Código Operacional** · 8. **Motivo / Origem**.

---

## 7. Acompanhamento e Aba *Exportações Recentes*

Para preservar o desempenho do sistema, arquivos leves (como PDF de uma única sala ou planilhas pequenas) iniciam o download imediatamente, enquanto pacotes maiores (como ZIP de várias salas ou planilhas extensas) são gerados **em segundo plano na fila**:

- **Identificação clara desde a solicitação:** tanto na barra de acompanhamento no topo quanto na aba **Exportações Recentes**, o sistema exibe imediatamente o **nome específico do relatório** (por exemplo, *Lista de Presença por Sala*), o **formato** (`PDF`, `ZIP` ou `XLSX`), a **fonte dos dados** (`Versão oficial publicada · v1` ou `Operacional atual`), o **status** (`Na fila`, `Processando`, `Concluído`, `Falhou`, `Desatualizado` ou `Cancelado`), a **descrição amigável da etapa atual** e o **progresso real** (`X / Y (NN%)`).
- **Continuação segura em lotes:** em pacotes ZIP com muitas salas, o sistema processa as salas em blocos sucessivos (*"Processando salas (X de Y concluída(s)) — continuando geração em segundo plano"*) até compactar o arquivo final, sem travar a página.
- **Cancelamento na fila:** enquanto o status estiver **Na fila**, você pode clicar em **Cancelar na fila**.
- **Notificação de conclusão com download direto:** ao concluir a geração, a notificação flutuante no canto superior direito e a barra superior exibem o botão **Baixar arquivo** diretamente, utilizando o mesmo download seguro com verificação automática de integridade.
- **Prazo de disponibilidade (24 horas):** os arquivos gerados permanecem disponíveis para download na aba **Exportações Recentes** por até **24 horas** (com data e hora de expiração exibidas na tabela). Após esse prazo, o arquivo aparece como expirado — basta solicitar uma nova exportação.
- **Exportação desatualizada:** se a aplicação for modificada ou perder consistência durante a geração de um relatório, a operação é marcada como **Desatualizado** para evitar a entrega de documento inconsistente — basta solicitar novamente após concluir os ajustes.

## Próximo passo

Veja como lidar com inclusões, correções e incidentes após divulgar o ensalamento em [Alterações após a publicação](alteracoes-apos-a-publicacao.md).
