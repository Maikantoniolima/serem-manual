# Prova Teórica

## Visão geral

O módulo **Prova Teórica** (`/admin/prova-teorica`) gerencia o lançamento e a retificação de notas da prova objetiva/teórica, a importação em lote via planilha, o upload individual ou em lote (ZIP) de cartões-resposta digitalizados, a publicação controlada para os candidatos e a exportação dos resultados.

## Como acessar

No menu lateral esquerdo, expanda **Etapas de Seleção → Prova Teórica** (requer `provas.view`, `avaliacoes.view` ou `processos.view`; edição exige `provas.update`/`provas.manage`; publicação exige `provas.publish`/`provas.manage`).

## Conhecendo a interface

<div class="areman-tela" data-guia="admin-prova-teorica" data-guia-titulo="Gestão da Prova Teórica (Resultados, Publicação e Auditoria)">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-prova-teorica.html" data-src="../../../telas/administrador/admin-prova-teorica.html" title="Módulo Prova Teórica" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

- **Botões do cabeçalho:** **Exportar Planilha**, **Importar Cartões** e **Importar Planilha**.
- **4 KPIs:** **Inscrições Elegíveis**, **Aprovados**, **Reprovados** e **Pendentes**.
- **3 Abas:**
  1. **Lançamentos e Resultados:** tabela de inscrições elegíveis com nota (`3 casas decimais`, ex.: `78,500`), situação (`PENDENTE`, `APROVADO`, `REPROVADO`), status do cartão-resposta e ações individuais.
  2. **Publicação para Candidatos:** controles independentes por edital para liberar notas/situação e liberar cartões-resposta.
  3. **Histórico de Alterações:** trilha de auditoria das operações de lançamento, retificação, importação e publicação da prova teórica.

## Elegibilidade das inscrições

Aparecem automaticamente na fila da Prova Teórica todas as inscrições ativas (`status` diferente de `Rascunho`, `Iniciada` ou `Cancelada`), finalizadas e com situação financeira regular (`Pago`, `Isento` ou `Dispensado`).

## 1. Lançamento individual e retificação de nota

1. Clique na ação de lançamento da inscrição desejada.
2. Informe a **Nota** (`0,000` até a `nota_maxima` configurada para o edital, padrão `100,000`, até 3 casas decimais) e a **Situação** (`Pendente`, `Aprovado` ou `Reprovado`). Quando a situação for `Aprovado` ou `Reprovado`, a nota é obrigatória.
3. **Retificação de resultado consolidado:** se o registro já estiver como `Aprovado` ou `Reprovado`, os campos abrem protegidos. Clique em **Confirmar Desbloqueio para Retificar** e preencha a **Justificativa obrigatória** (até 2.000 caracteres).
4. **Trava de integridade:** o sistema bloqueia reverter um candidato `Aprovado` para `Pendente` ou `Reprovado` caso já exista avaliação curricular atribuída em andamento ou concluída (`EM_ANDAMENTO`, `EM_ANALISE` ou `CONCLUIDA`).

## 2. Importação de notas em lote (CSV / TXT)

O assistente **Importar Planilha** opera em **3 etapas** (`1. Enviar Planilha` → `2. Revisão` → `3. Processamento`):

- **Formatos aceitos:** exclusivamente **`.csv`** e **`.txt`** (até **10 MB**), com separador `;` ou `,` autodetectado e UTF-8. **Não há suporte a `.xlsx` nesta importação.**
- **Colunas obrigatórias:** `inscricao_id`, `nota_prova`, `resultado_prova` (`APROVADO`, `REPROVADO` ou `PENDENTE`).
- **Coluna opcional validada:** `cpf` (quando preenchida, os 11 dígitos precisam coincidir exatamente com o CPF da inscrição).
- **Validações da prévia:** rejeita `inscricao_id` duplicado na planilha, inscrição inexistente/inelegível ou fora do processo/edital filtrado, nota fora do intervalo `0..nota_maxima` ou `APROVADO`/`REPROVADO` sem nota. Se houver qualquer linha com erro (`linhas_com_erro > 0`), o botão de aplicar fica bloqueado até corrigir o arquivo.
- **Retificação via planilha:** se a importação alterar resultados já consolidados, o sistema exige justificativa antes de processar. O token de prévia expira em 2 horas.

```csv
inscricao_id;cpf;nota_prova;resultado_prova
1001;12345678909;78.500;APROVADO
1002;11111111111;64.250;APROVADO
1003;00000000000;42.000;REPROVADO
```

> Modelo demonstrativo fictício para download: [modelo-importacao-prova-teorica-demo.csv](../../assets/documentos-demo/modelo-importacao-prova-teorica-demo.csv).

## 3. Cartões-Resposta (Upload individual e lote ZIP)

- **Upload individual (`Cartão-Resposta Escaneado`):** aceita `PDF`, `JPG`, `JPEG` ou `PNG` de até **10 MB**, com versionamento automático (`versao_atual = true`).
- **Importação em lote (`Importar Cartões` — 3 etapas: `1. Enviar ZIP` → `2. Revisão` → `3. Processamento`):**
  - Aceita arquivo **`.zip`** (até o limite do servidor, teto de 100 MB), validando extensão e tipo real de cada arquivo interno (`PDF`/`JPG`/`PNG`, até 10 MB por arquivo).
  - **Modos de vínculo pelo nome do arquivo:** `AUTO` (11 dígitos = CPF; 1 a 10 dígitos = ID do candidato), `CPF`, `CANDIDATO_ID` ou `INSCRICAO_ID`. O nome base do arquivo deve conter apenas dígitos (ignorando pontos, hífens e espaços em `CPF`/`AUTO`).
  - Arquivos duplicados ou candidatos com múltiplas inscrições sem filtro de edital são sinalizados na etapa de Revisão antes da aplicação.

## 4. Publicação para candidatos e exportação

Na aba **Publicação para Candidatos**, cada edital possui dois controles independentes:

1. **Publicar Notas e Situação / Recolher Divulgação:** controla a visibilidade da nota e situação na Área do Candidato ([Prova teórica e resultados](../../candidato/etapas/prova-teorica.md)) e habilita a etapa seguinte ([Avaliação Curricular](avaliacao-curricular.md)) para os `Aprovados`. **Aviso ao candidato:** ao publicar, o candidato recebe uma notificação no sino indicando que há resultado para consulta (sem nota) e, se o evento **Resultado Publicado** estiver ativado em *Configurações → E-mails e Notificações* (nasce desativado), também um e-mail neutro, enviado em segundo plano. Repetir a publicação não duplica o aviso; recolher e publicar novamente gera novo aviso. Ao recolher, os avisos do sino daquela publicação passam a constar como lidos (histórico preservado) e os e-mails ainda não entregues são cancelados. Lançar ou retificar notas não comunica o candidato. **Ação crítica:** ao recolher a divulgação das notas, o sistema recolhe automaticamente também os cartões-resposta.
2. **Liberar Cartões / Retirar Cartões:** libera a visualização/download do cartão-resposta digitalizado pelo candidato. **Pré-requisito:** as notas do edital precisam estar publicadas primeiro.

- **Exportar Planilha:** gera arquivo `.csv` UTF-8 (delimitador `;`) com `inscricao_id`, `protocolo`, `nome`, `cpf`, `processo`, `edital`, `programa`, `nota_prova`, `resultado_prova` e `cartao_resposta_anexado`.
- **Comunicação:** este módulo não envia e-mails automáticos ao candidato; todas as ações ficam registradas em auditoria.

## Veja também

- [Avaliação Curricular](avaliacao-curricular.md)
- [Apuração de Resultados](apuracao-de-resultados.md)
- [Área do Candidato: Prova teórica e resultados](../../candidato/etapas/prova-teorica.md)
