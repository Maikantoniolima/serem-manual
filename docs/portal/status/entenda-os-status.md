# Entenda os Status do Portal Público

Este glossário apresenta exclusivamente os **status, badges e mensagens exibidos publicamente** ao visitante no Portal Público (sem incluir status administrativos internos).

---

## 1. Situação dos Processos Seletivos (`/` e `/processos`)

| Badge exibida | Aparência oficial | Significado | Ação disponível |
|---|---|---|---|
| **Inscrições abertas** | Verde (`#e8f5ef` / `#1d7a5c`) com ponto verde e borda destaque | Janela oficial de inscrições ativa no horário de Manaus. | Consultar edital e clicar em **Inscreva-se aqui** (`/login`). |
| **Inscrições em breve** | Azul (`#e7f1f9` / `#2a7fb8`) | Processo publicado com data futura de abertura. | Ler edital e cronograma para preparar a documentação. |
| **Inscrições encerradas** | Vermelho suave (`#fdecec` / `#a52323`) | Prazo de novas inscrições encerrado; certame segue em execução. | Candidatos inscritos clicam em **Acessar Inscrição** e acompanham publicações/resultados. |
| **Em andamento** | Âmbar (`#fdf3e2` / `#9a5d00`) | Processo com etapas seletivas em curso (provas, avaliações, recursos). | Acompanhar cronograma, publicações oficiais e resultados. |
| **Finalizado** | Cinza (`#eef0f3` / `#6b7480`) | Processo seletivo concluído. | Consulta histórica de editais, publicações e resultados finais. |

---

## 2. Etapas do Cronograma Oficial (`/processos/{id}`)

| Badge exibida | Aparência oficial | Significado |
|---|---|---|
| **Em andamento** | Verde (`emerald`) | Etapa aberta neste momento no horário de Manaus. |
| **Em breve** | Azul (`sky`) | Etapa futura ainda não iniciada. |
| **Aguardando próxima abertura** | Âmbar (`amber`) | Etapa composta por datas específicas que possui nova janela programada. |
| **Encerrada** | Cinza (`gray`) | Prazo da etapa já finalizado. |
| **A definir** | Cinza neutro | Data oficial ainda não publicada pela comissão. |

---

## 3. Faixa de Avisos no Topo

| Prioridade | Cor da faixa | Significado |
|---|---|---|
| **Urgente** | Vermelho (`#c62828`) com rótulo `Urgente` | Aviso crítico imediato (ex.: retificação urgente, prazo final iminente). |
| **Importante** | Amarelo-âmbar (`#f5b93a`) com rótulo `Importante` | Alerta relevante de prazo, cronograma ou orientação prioritária. |
| **Normal** | Verde-lima (`#a6c544`) sem rótulo | Informativo geral do portal. |

---

## 4. Autenticidade de Documentos (`/autenticidade`)

| Resultado | Aparência | Significado |
|---|---|---|
| **DOCUMENTO OFICIAL AUTÊNTICO E VÁLIDO** | Cartão verde | Chave SHA-256 e/ou protocolo confirmados no registro oficial (com dados do titular mascarados pela LGPD). |
| **Documento Não Localizado ou Chave Inválida** | Cartão vermelho | Chave inexistente, mal formatada ou divergente do protocolo informado. |
