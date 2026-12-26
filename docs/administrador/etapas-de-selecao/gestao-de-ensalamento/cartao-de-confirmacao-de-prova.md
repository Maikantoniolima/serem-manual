# Cartão de Confirmação de Prova

O **Cartão de Confirmação de Prova** é o documento individual em PDF disponibilizado ao candidato na Área do Candidato que informa oficialmente **onde, quando e em que sala** ele realizará a prova.

!!! warning "Não confunda os documentos"
    - **Comprovante Oficial de Inscrição:** comprova que a inscrição foi registrada e mostra dados da escolha e situação financeira.
    - **Cartão de Confirmação de Prova:** emitido somente após o ensalamento oficial publicado, informa local, endereço, bloco, andar, sala, horários e orientações da prova.
    - **Cartão-resposta (folha de respostas):** não é gerado pelo módulo Gestão de Ensalamento.

---

## 1. O que consta no Cartão de Confirmação de Prova (PDF)

O documento em formato A4 é gerado a partir do registro congelado da **versão oficial vigente** e contém:

1. **Cabeçalho institucional** com sigla/órgão, selo *Documento Oficial* e indicação da **Versão** (`VERSÃO 1`, `VERSÃO 2`...);
2. **Identificação do certame:** processo seletivo, edital e nome da aplicação;
3. **Identificação do candidato:**
   - **Nome de Exibição** (priorizando o nome social, quando informado e configurado);
   - **Protocolo de Inscrição**;
   - **Programa de Residência** e, quando houver, **Instituição de Referência (1ª Preferência)**;
   - **CPF (Mascarado — LGPD)** (ex.: `***.456.789-**`);
4. **Data e Horários Oficiais** *(Horário Oficial de Manaus — America/Manaus)*:
   - **Data da Prova** e **Turno**;
   - **Abertura dos Portões**, **Fechamento dos Portões**, **Início da Prova** e **Término Previsto** *(já refletindo o **término individual** quando houver tempo adicional autorizado em atendimento especial)*;
5. **Local e Sala de Aplicação da Prova:**
   - **Local de Prova** e **Sala Designada**;
   - **Endereço Completo** (logradouro, número, complemento, bairro, município/UF e CEP);
   - **Bloco**, **Andar**, **Ponto de Referência** e **Orientações de Acesso ao Local** (quando preenchidos no catálogo);
6. **Orientações Oficiais da Aplicação:** texto oficial cadastrado na Etapa 1 e, quando aplicável, informações operacionais estritamente necessárias da alocação (por exemplo, indicação de tempo adicional autorizado — sem jamais exibir CID ou dados clínicos);
7. **Controle Documental e Verificação de Autenticidade:**
   - **Código de Autenticidade** único daquela convocação/versão;
   - Endereço do **Autenticador Público de Documentos**;
   - Versão oficial, tipo do evento, data da publicação oficial e data/hora de emissão do PDF.

> Quando uma mesma inscrição for convocada para mais de uma aplicação publicada vigente (por exemplo, prova em dois turnos ou dias distintos), o PDF reúne cada aplicação em sua respectiva página numerada (*Aplicação 1 de 2*, *Aplicação 2 de 2*).

---

## 2. Como ativar, agendar ou desativar a disponibilização (Etapa 5)

Na **Etapa 5 — Revisão e Publicação**, o painel **Cartão de Confirmação de Prova** (à direita da Validação Pré-Publicação) exibe a situação atual dos cartões e as datas configuradas.

!!! important "Publicação e disponibilização são operações distintas"
    Publicar o ensalamento (`v1`) **não libera automaticamente** os cartões caso você não marque essa opção no modal de publicação. A disponibilização pode ser ativada, agendada ou desativada a qualquer momento enquanto houver uma versão oficial publicada vigente.

### Controles administrativos disponíveis

Quando a aplicação possuir versão oficial publicada vigente e você tiver permissão de publicação:

1. Marque ou desmarque **Liberar download do Cartão de Confirmação de Prova na Área do Candidato**.
2. Informe **Início da Disponibilização (America/Manaus)**:
   - Se deixado em branco ao ativar, a liberação começa **imediatamente**;
   - Se informada data/hora futura, a disponibilização fica **agendada** e libera automaticamente naquele instante exato.
3. Informe **Encerramento (opcional)**:
   - Se deixado em branco, os cartões permanecem disponíveis sem prazo de término;
   - Se preenchido, deve ser estritamente posterior ao início.
4. Preencha **Observação / Justificativa (opcional, auditada)** registrando o motivo do ajuste.
5. Clique em **Ativar disponibilização dos cartões**.

> **Regra de horário:** todas as janelas respeitam o fuso oficial **`America/Manaus`**, com **início inclusivo** (disponível a partir do minuto exato informado) e **término exclusivo** (encerra no minuto exato do término).

---

## 3. Os oito cenários de disponibilização e bloqueio

| # | Cenário | Situação exibida no painel | O candidato consegue baixar? |
|---:|---|---|:---:|
| 1 | Ensalamento publicado, mas cartões desativados | **Cartões não liberados** | **Não** — o botão não aparece na Área do Candidato. |
| 2 | Cartões ativados com **Início da Disponibilização** no futuro | **Disponibilização agendada** | **Não** — liberado automaticamente quando atingir a data/hora de início. |
| 3 | Cartões ativados e dentro da janela (ou sem encerramento definido) | **Cartões liberados** | **Sim** — download imediato na Área do Candidato para convocados elegíveis. |
| 4 | Janela atingiu a data/hora de **Encerramento** | **Janela encerrada** | **Não** — download bloqueado, mas a autenticidade pública continua confirmando que a convocação permanece vigente. |
| 5 | Aplicação **Suspensa** cautelarmente | **Bloqueado (aplicação suspensa)** | **Não** — bloqueio imediato até restabelecimento autorizado. |
| 6 | Aplicação **Cancelada** oficialmente | **Bloqueado (aplicação cancelada)** | **Não** — bloqueio definitivo. |
| 7 | Candidato específico **perdeu elegibilidade** (cancelamento, indeferimento ou irregularidade financeira) | Individual por candidato | **Não** — o download desse candidato é bloqueado imediatamente, sem afetar os demais. |
| 8 | **Publicação Complementar** ou **Retificação Oficial** concluída | Conforme configuração vigente | **Sim** (se cartões ativos na janela) — o candidato passa a baixar automaticamente o PDF da **nova versão oficial** (em caso de retificação, a versão anterior passa a constar como substituída na autenticidade). |

---

## 4. Como o candidato acessa o Cartão (Área do Candidato)

O caminho oficial na Área do Candidato é:

**Área do Candidato → Minhas Inscrições → Cartão de Confirmação de Prova**

O botão fica visível e funcional quando **todas** as condições abaixo são verdadeiras ao mesmo tempo:

1. A aplicação possui versão oficial publicada vigente (`Publicado` ou `Retificado`);
2. A disponibilização dos cartões foi ativada pela coordenação e está dentro da janela configurada (horário de Manaus);
3. A inscrição do candidato consta na versão oficial vigente **e** permanece elegível no momento do acesso.

!!! tip "Geração sob demanda — sem geração manual em massa"
    O administrador **não precisa** gerar manualmente os PDFs de todos os candidatos. Cada Cartão de Confirmação é gerado **sob demanda** no momento em que o candidato solicita o download, com proteção de acesso privado (cada candidato só pode baixar o cartão da própria inscrição) e registro em auditoria.

---

## 5. Verificação pública de autenticidade

Qualquer pessoa, fiscal ou instituição conferente pode verificar a autenticidade de um Cartão de Confirmação de Prova sem login pelo [Autenticador Público de Documentos](../../../portal/autenticidade-de-documentos.md), informando o **Código de Autenticidade** impresso no rodapé do PDF (com ou sem hífens) e/ou o **Protocolo de Inscrição**:

- **Convocação vigente:** confirma autenticidade, versão oficial atual, local, sala, data e horários (com nome e CPF mascarados conforme LGPD), mesmo que a janela de download já tenha encerrado;
- **Versão substituída por retificação:** informa que o documento é historicamente autêntico, porém foi **substituído por uma versão mais recente**, orientando a apresentar o cartão atualizado;
- **Aplicação suspensa, cancelada ou candidato sem validade atual:** sinaliza claramente que o documento perdeu validade operacional atual.

## Próximo passo

Conheça todas as planilhas e listas operacionais em [Relatórios e Exportações](relatorios-e-exportacoes.md).
