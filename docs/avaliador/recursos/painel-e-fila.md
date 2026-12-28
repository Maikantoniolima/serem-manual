# Painel e Fila de Recursos Recebidos

A tela **Recursos Administrativos** (`/admin/recursos/recebidos`) funciona ao mesmo tempo como o painel de indicadores e a fila de trabalho do **Avaliador de Recursos**. Ela lista exclusivamente os protocolos que possuem **atribuição ativa** para a sua conta.

## 1. Visão geral da tela com protocolos atribuídos

Quando a coordenação publica avisos internos direcionados ao portal **Recursos**, uma única **faixa superior de avisos** aparece acima de todo o cabeçalho e menu lateral (1 aviso por vez, com alternância `1/N` e botão `×`). Logo abaixo do cabeçalho, a página apresenta os 6 cartões de situação, a barra de filtros e a tabela de protocolos.

<div class="areman-tela" data-guia="aval-recursos-fila" data-guia-titulo="Fila de Recursos Atribuídos ao Analista">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/avaliador/recursos-fila.html" data-src="../../../telas/avaliador/recursos-fila.html" title="Tela Recursos Administrativos — Fila do Avaliador de Recursos" style="height: 920px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios exibindo os 6 indicadores, filtros avançados e protocolos em diferentes situações.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 2. Os 6 cartões indicadores (KPIs clicáveis)

Cada cartão contabiliza apenas os recursos atribuídos a você e funciona como **filtro rápido** ao ser clicado:

| Cartão | Subtítulo | O que representa |
|---|---|---|
| **Recebidos** | *Aguardando triagem* | Protocolos atribuídos cuja situação ainda está em `Recebido` |
| **Em triagem** | *Em conferência inicial* | Protocolos em conferência preliminar antes da análise de mérito |
| **Em análise** | *Com comissão avaliadora* | Protocolos em estudo ativo de parecer/decisão |
| **Aguard. comparec.** | *Convocação agendada* | Protocolos com convocação presencial em aberto (julgamento bloqueado até registrar comparecimento ou cancelar) |
| **Julgados** | *Decisão registrada* | Protocolos com decisão formal registrada, **ainda não visíveis ao candidato** |
| **Decisões publicadas** | *Visíveis ao candidato* | Protocolos já publicados oficialmente pela gestão (consulta somente leitura para o analista) |

## 3. Filtros, busca e paginação

### Filtros principais (sempre visíveis)

- **Pesquisar:** busca por **número do protocolo** (`REC-000001`), **nome do candidato**, **CPF** (a partir de 3 dígitos), **protocolo de inscrição** (`INS-2026-DEMO01`) ou **assunto**.
- **Processo seletivo:** filtra por um ou mais certames que possuam recursos atribuídos a você.
- **Situação:** filtra por uma ou mais situações simultaneamente.

### Filtros expandíveis (`Mais filtros`)

Clique em **Mais filtros** para exibir critérios adicionais: **Edital**, **Cadastro de recurso**, **Período**, **Categoria**, **Protocolado de** e **até** (datas). Utilize **Filtrar** para aplicar ou **Limpar Filtros** para voltar à listagem completa.

- **Paginação:** exibe até **15 protocolos por página**, ordenados do protocolo mais recente para o mais antigo.
- **O que não aparece para o Analista de Recursos:** diferentemente da gestão, não aparecem o filtro *Responsável*, a aba *Categorias*, caixas de seleção para publicação em lote nem o botão de atribuição na tabela.

## 4. Colunas da tabela e por que um recurso pode não aparecer

A tabela **Protocolos** apresenta 7 colunas: `Protocolo & Assunto`, `Candidato / Inscrição`, `Processo / Período`, `Categoria`, `Responsável`, `Situação` e `Ações` (botão **Analisar recurso**).

### Por que um recurso específico não aparece na minha lista?

1. **Não foi atribuído à sua conta:** você vê somente protocolos nos quais figura como **Relator** ou **Membro da banca** em atribuição ativa.
2. **Atribuição encerrada ou substituída:** se a gestão substituiu o relator ou encerrou sua atribuição, o protocolo sai imediatamente da sua fila.
3. **Filtro ativo:** verifique se algum cartão KPI ou filtro em **Mais filtros** está ocultando o protocolo e clique em **Limpar Filtros**.
4. **Sem prazo individual de análise:** os prazos de período cadastrados no sistema controlam apenas a janela de **envio pelo candidato**, não existindo um prazo automático que remova recursos da fila do analista.

### Estado vazio (nenhum recurso atribuído)

Quando não há protocolos atribuídos à sua conta, os 6 KPIs permanecem zerados e a área central exibe *"Nenhum recurso está atribuído a você no momento."* (veja em [Primeiro acesso e alertas](../primeiros-passos/primeiro-acesso-e-alertas.md)).

## 5. Pesquisa Global Contextual do Avaliador de Recursos (`Ctrl + K`)

Mesmo compartilhando a estrutura visual do cabeçalho administrativo, a barra **Buscar recursos atribuídos...** (`Ctrl + K` ou `⌘K` no macOS) opera em um contexto **estritamente isolado** para o perfil **Analista de Recursos**:

- **Funcionalidades locais:** permite saltar rapidamente para a fila geral ou para filtros prontos (*Recebidos*, *Em Triagem*, *Em Análise*, *Aguardando Comparecimento*, *Julgados*) e para o *Manual do Avaliador de Recursos*.
- **Registros pesquisáveis (`Recursos Atribuídos`):** localiza exclusivamente os protocolos recursais (ex.: `REC-000001`), assuntos, processos ou protocolos de inscrição (`INS-2026-DEMO01`) com **atribuição ativa** para a sua conta.
- **Limitações e segregação rigorosa:** o campo não acessa módulos administrativos (Configurações, Pagamentos, Candidatos, Auditoria), não exibe recursos atribuídos a outros analistas nem protocolos protegidos por impedimento de comissão, e não permite busca por CPF.
- **Atalhos de teclado:** `Ctrl + K` / `⌘K` para abrir, `↑`/`↓` para navegar, `Enter` para abrir e `Esc` para fechar. Experimente diretamente na barra superior da tela demonstrativa acima digitando `parecer` ou `REC-000001`.

## Veja também

- [Ficha do recurso e análise](ficha-e-analise.md)
- [Parecer técnico e decisão](parecer-e-decisao.md)
- [Solução de problemas: Recursos](../solucao-de-problemas/recursos.md)
