# Avaliação Curricular

## Visão geral

O módulo **Avaliação Curricular** (`/admin/avaliacoes`) gerencia todo o ciclo administrativo da análise curricular: criação dos processos curriculares e critérios pontuáveis por edital, acompanhamento das entregas dos candidatos aprovados na Prova Teórica, distribuição manual ou automatizada para a banca avaliadora, acompanhamento de solicitações de comprovação complementar e intervenção administrativa na ficha (incluindo **Forçar Desbloqueio** e **Revisão Pós-Finalização**).

## Como acessar

No menu lateral esquerdo, expanda **Etapas de Seleção → Avaliação Curricular**.

## Conhecendo a interface (4 abas)

<div class="areman-tela" data-guia="admin-avaliacao-distribuicao" data-guia-titulo="Avaliação Curricular e Motor de Distribuição">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-avaliacoes.html" data-src="../../../telas/administrador/admin-avaliacoes.html" title="Módulo Administrativo de Avaliação Curricular" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

1. **Processos Curriculares:** listagem e manutenção das avaliações curriculares configuradas por processo seletivo.
2. **Gestão das Avaliações:** acompanhamento de todos os candidatos aprovados na Prova Teórica (KPIs: `Habilitados na Prova`, `Com Algum Envio`, `Sem Documentos` e `Avaliações Concluídas`), status de entrega (`NAO_ENVIADO`, `PARCIAL`, `ENVIADO`), status da análise (`AGUARDANDO`, `EM_ANALISE`, `AGUARDANDO_COMPROVACAO`, `CONCLUIDA`) e botão **Abrir Ficha**.
3. **Distribuição de Avaliadores:** KPIs (`Inscrições Elegíveis`, `Atribuídas`, `Sem Avaliador`, `Avaliadores Ativos`), carga individual por avaliador (`Total`, `Pend.`, `Concl.`), atribuição manual, ação **Liberar Lock** e acesso ao **Motor de Distribuição**.
4. **Solicitações de Comprovação:** fila centralizada de todas as comprovações complementares abertas pela banca ou coordenação (`Aguardando candidato` ou `Respondida`) com link direto **Ver Ficha**.

## 1. Criar processo curricular e critérios por edital

O assistente de criação/edição (`/admin/avaliacoes/novo`) possui **2 etapas**:

- **Etapa 1 — Dados Gerais e Período:** nome, processo seletivo vinculado, edital (opcional), data/hora de início e encerramento do envio, status (`RASCUNHO`, `ATIVO`, `PUBLICADO`, `ENCERRADO`) e descrição. A exclusão de um processo curricular é bloqueada se já existirem submissões registradas.
- **Etapa 2 — Itens Curriculares por Edital:** cadastro de cada critério com:
  - **Código** (único por processo curricular + edital, ex.: `1.1`, `2.1`), **Descrição**, **Ordem**, **Tipo de Documento esperado** (opcional — habilita o botão **Confirmar aproveitamento** na Área do Candidato) e **Orientações documentais**;
  - **Natureza:** `PONTUAVEL`, `ELIMINATORIO` (nota máxima fixada em `0,00`) ou `MISTO`;
  - **Regra de bloqueio:** `NENHUM`, `ZERAR_DEMAIS_PONTOS` (**Condicionante**) ou `DESCLASSIFICAR` (**Eliminatório**);
  - **Nota máxima** (`0,01` a `1.000,00` nos itens pontuáveis).

!!! warning "Alteração de critérios quando já existem documentos ou notas"
    Critérios que já receberam comprovantes ou avaliações **não podem** mudar de edital nem ter sua nota máxima reduzida abaixo da maior nota já atribuída. Ao tentar excluir um critério com uso, o sistema realiza **desativação lógica** (`ativo = false`), preservando a trilha histórica.

## 2. Distribuição manual e Motor de Distribuição

### Atribuição manual

- Permite vincular uma inscrição aprovada na Prova Teórica a um avaliador ativo (`AVALIADOR`).
- Bloqueada se houver reserva exclusiva (`lock`) ativa na ficha.
- Ao trocar o avaliador, a atribuição anterior é marcada como `REVOGADA` (preservando notas já lançadas); o prazo padrão atribuído é de 7 dias após o fim do período curricular.
- **Avisos ao avaliador:**
    - Quem **recebe** a ficha vê no sino o contador de fichas pendentes atualizado na hora.
    - Também pode receber o e-mail **Atribuição Curricular Manual ao Avaliador**, que **nasce desativado** e só é enviado se a coordenação ativá-lo em [Configurações → E-mails e Notificações](../administracao/configuracoes.md). O e-mail informa processo e prazo, sem dados do candidato.
    - Quem **perde** a ficha (troca ou remoção do avaliador) recebe apenas uma notificação no sino, que aponta para a lista **Minhas Avaliações**, nunca para a ficha revogada.
    - Reenviar a atribuição ao mesmo avaliador não gera novo aviso.

### Motor de Distribuição (modal em 4 etapas)

O motor opera em **4 etapas** (`1. Configuração` → `2. Simulação` → `3. Confirmação` → `4. Resultado`) e suporta **3 modos**:

| Modo | Comportamento | Regras de segurança |
|---|---|---|
| **Inicial (`INICIAL`)** | Equilibra a quantidade alocada na rodada entre os avaliadores selecionados (desempate por menor carga pendente atual). | Seleciona apenas inscrições aprovadas na prova com pelo menos 1 documento curricular ativo, sem atribuição ativa, não concluídas, sem lock e sem solicitação aberta. |
| **Complementar (`COMPLEMENTAR`)** | Equilibra a carga total (`pendentes atuais + novas alocações`) respeitando a capacidade máxima configurada. | Mesmo critério de elegibilidade; administradores não podem ser selecionados como destino. |
| **Redistribuição (`REDISTRIBUICAO`)** | Transfere fichas pendentes ainda não iniciadas de um avaliador de origem para outros avaliadores. | Exige **motivo** (mín. 5 caracteres); pula automaticamente fichas concluídas, já iniciadas (`EM_ANALISE`), com itens já avaliados, com lock ativo ou com comprovação pendente. |

- Ao confirmar, gera lote `MD-YYYYMMDD-XXXXXX` e dispara e-mail automático de carga atribuída ao avaliador (`AvaliadorCargaDistribuidaMail`), com envio imediato ou enfileiramento automático.
- O Motor envia **um único e-mail consolidado por avaliador** e não usa o e-mail de atribuição manual, mesmo que este esteja ativo.
- Na **Redistribuição**, o avaliador de origem recebe **uma única notificação no sino** com a quantidade de fichas transferidas, sem identificar quem passou a responder por elas.

## 3. Intervenções administrativas na Ficha Curricular

A ficha administrativa (`/admin/avaliacoes/inscricoes/{id}`) compartilha o mesmo workspace visual da banca (visualizador PDF.js protegido com marca d'água, pontuação em 2 casas decimais, pareceres e histórico imutável — ver [Manual do Avaliador de Banca](../../avaliador/banca/avaliacao-curricular.md)), acrescido das seguintes regras operacionais e recursos exclusivos da administração:

1. **Regra de visualização obrigatória de comprovantes para a banca avaliadora:** para **avaliadores de banca**, o sistema exige a abertura de cada comprovante ativo do item no visualizador interno antes de validar, invalidar, atribuir nota, salvar rascunho ou finalizar a ficha. Esse controle é individual por avaliador e por arquivo enviado: se o candidato enviar uma nova versão após solicitação complementar ou reabertura, o avaliador precisa abrir a nova versão. **Não existe botão administrativo para dispensar essa exigência ao avaliador** (garantia de rastreabilidade da leitura).
2. **Atuação direta do administrador na ficha:** quando um operador com perfil administrativo atua diretamente na ficha curricular, a interface não aplica o bloqueio de visualização exigido dos avaliadores externos, permitindo intervenções formais imediatas.
3. **Forçar Desbloqueio (`Forçar Desbloqueio`):** quando a ficha está sob reserva exclusiva de um avaliador (lease de 15 minutos renovado a cada 60s), apenas o administrador visualiza o campo de **justificativa obrigatória** (mín. 5 caracteres) e o botão **Forçar Desbloqueio**, registrando evento `WARNING` na auditoria (`AVALIACAO_CURRICULAR_LOCK_LIBERADO`). Se a reserva ainda estava válida, o avaliador que a detinha recebe uma notificação no sino informando que a reserva foi encerrada pela coordenação (sem e-mail e sem o texto da justificativa). Reservas já expiradas, liberações feitas pelo próprio avaliador e o fim normal da avaliação não geram aviso.
4. **Revisão Pós-Finalização:** enquanto o avaliador fica bloqueado após finalizar (`CONCLUIDA`), a coordenação administrativa pode revisar a decisão ou pontuação de um critério informando justificativa técnica obrigatória. A ação incrementa a versão da decisão, recalcula a `nota_total_consolidada` e grava um registro imutável (`REVISAO_POS_FINALIZACAO`) no **Histórico Imutável da Ficha**. A revisão é feita pela própria coordenação e não devolve a ficha ao avaliador; por isso, não gera notificação ao avaliador nem ao candidato. A nota só chega ao candidato pela publicação oficial dos resultados.

## Impactos no Candidato e no Avaliador

- **Candidato:** abertura da janela libera envios, confirmações de aproveitamento e o **Resumo dos Documentos Encaminhados** ([Avaliação Curricular do Candidato](../../candidato/etapas/avaliacao-curricular.md)). Solicitar comprovação complementar envia notificação no sino e e-mail de prioridade alta ao candidato.
- **Avaliador de Banca:** novas atribuições aparecem imediatamente em **Painel Geral** e **Minhas Avaliações**; distribuições via Motor enviam e-mail de carga atribuída; atribuições manuais podem enviar e-mail se o gatilho estiver ativo; revogações, redistribuições e desbloqueios administrativos geram notificação no sino de quem perdeu a ficha ou a reserva.

## Interface demonstrativa — Assistente de Criação de Avaliação Curricular

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-avaliacao-criar.html" data-src="../../../telas/administrador/admin-avaliacao-criar.html" title="Assistente de Criação de Avaliação Curricular" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Veja também

- [Resultados e Classificação por Item](../relatorios/resultados-por-item.md)
- [Apuração de Resultados](apuracao-de-resultados.md)
- [Manual do Avaliador de Banca — Avaliação Curricular](../../avaliador/banca/avaliacao-curricular.md)
