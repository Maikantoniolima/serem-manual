# Avaliações, Recursos e Resultados

### Erro ao importar planilha de notas da Prova Teórica

- **Arquivo `.xlsx` recusado:** a importação de notas da [Prova Teórica](../etapas-de-selecao/prova-teorica.md) aceita **exclusivamente `.csv` ou `.txt`** (UTF-8, até 10 MB). Salve sua planilha como CSV (`;` ou `,`) antes de enviar.
- **Botão de aplicar bloqueado na Revisão:** basta **uma única linha com erro** (`linhas_com_erro > 0`) — como `inscricao_id` duplicado, CPF divergente, nota acima da `nota_maxima` ou `APROVADO`/`REPROVADO` sem nota — para bloquear o lote inteiro. Corrija as linhas indicadas e reenvie o arquivo.

### Não consigo alterar um candidato `APROVADO` na Prova Teórica para `REPROVADO` ou `PENDENTE`

- **Causa:** trava de integridade do sistema. Já existe uma avaliação curricular atribuída a esse candidato em andamento, em análise ou concluída (`EM_ANDAMENTO`, `EM_ANALISE` ou `CONCLUIDA`).
- **Como resolver:** verifique o registro no módulo [Avaliação Curricular](../etapas-de-selecao/avaliacao-curricular.md) antes de qualquer retificação da etapa anterior.

### Avaliador finalizou a Avaliação Curricular por engano e precisa corrigir

- **Como resolver:** acesse [Avaliação Curricular](../etapas-de-selecao/avaliacao-curricular.md), localize a ficha da inscrição e utilize **Revisão Pós-Finalização** (ou **Forçar Desbloqueio**, caso a avaliação esteja presa em edição por outro avaliador) registrando a justificativa obrigatória.

### Não consigo adicionar um membro na Banca de Heteroidentificação ou publicar o resultado

- **Causa:** a banca de heteroidentificação no módulo [Recursos](../etapas-de-selecao/recursos.md) exige **número ímpar de membros com no mínimo 3 integrantes** e verifica **declaração de impedimento/suspeição**.
- **Como resolver:** substitua eventual membro impedido e garanta composição ímpar válida (3, 5, ...) antes de consolidar o parecer.

### A Apuração de Resultados aparece com o alerta `DESATUALIZADA`

- **Causa:** o sistema calcula uma assinatura criptográfica (**SHA-256**) sobre 6 frentes de entrada (inscrições/datas de nascimento/instituições, notas teóricas, avaliação curricular, bonificações, recursos e regras da apuração). Se qualquer dado for alterado depois do cálculo, a apuração é marcada automaticamente como **`DESATUALIZADA`**.
- **Como resolver:** execute um novo processamento de cálculo em [Apuração de Resultados](../etapas-de-selecao/apuracao-de-resultados.md) antes de conferir ou fechar. Se a apuração já estiver fechada e precisar ser recalculada por força de recurso ou retificação, utilize a ação formal de **Reabertura** com justificativa obrigatória.

### Processamento preso em `Em processamento` ou Fechamento Definitivo bloqueado

- **Processamento travado:** abra o botão **Diagnóstico** da apuração e execute **Recuperar processamento pendente** (atua apenas quando não há tarefa realmente ativa na fila).
- **Fechamento Definitivo bloqueado:** verifique no Diagnóstico se há regras ainda provisórias, `Política de teto = Não definido`, `Idade ≥ 60 anos` sem data oficial de referência, critério `Área de conhecimento` selecionado, período recursal impactante aberto ou `Empate Pendente` (inclusive quando depender de `Sorteio público`, que exige deliberação e ata manual da comissão). Para divulgar listas ainda sujeitas a recursos ou sorteio, utilize **Fechamento Preliminar**.
