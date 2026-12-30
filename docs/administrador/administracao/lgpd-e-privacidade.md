# LGPD e Privacidade

## Visão geral

O módulo **LGPD e Privacidade** (`/admin/lgpd`) centraliza a consulta auditável dos **registros de aceite eletrônico** realizados pelos candidatos no autocadastro e a gestão das **preferências de cookies e privacidade** do Portal Público.

!!! info "Divisão de responsabilidades"
    A redação, a edição de rascunhos, a publicação e o histórico de versões dos **Termos de Uso** e da **Política de Privacidade** continuam gerenciados exclusivamente em [Gestão do Portal → Páginas e SEO](../portal-e-comunicacao/gestao-do-portal.md). O módulo LGPD atua exclusivamente na rastreabilidade dos aceites e na gestão de cookies.

## Como acessar

No menu lateral esquerdo, expanda **Administração → LGPD e Privacidade**.

O módulo é organizado em **duas abas**:

1. **Registros de aceite**
2. **Cookies e privacidade**

---

## Aba 1 — Registros de aceite

Permite localizar, inspecionar e emitir comprovantes individuais dos aceites eletrônicos registrados no cadastro de candidatos.

### Indicadores

A parte superior da aba apresenta indicadores consolidados da base de candidatos (contando pessoas distintas, não apenas eventos):

- **Total de candidatos cadastrados:** universo completo de cadastros ativos e excluídos logicamente.
- **Candidatos com aceite registrado:** candidatos com evidência vinculada.
- **Candidatos com aceite versionado:** cadastros realizados com vinculação formal às versões publicadas dos documentos institucionais.
- **Candidatos com aceite em cadastro:** registros históricos preservados a partir de cadastros anteriores à adoção do versionamento formal.
- **Candidatos sem aceite registrado:** cadastros sem evidência original de aceite (clicável para consulta em visão dedicada, sem criação de registros fictícios).

### Pesquisa, filtros e listagem

- Pesquise por **nome completo** ou **CPF** (com ou sem pontuação), filtre por **Tipo** (*Todos os tipos*, *Versionado* ou *Aceite em cadastro*) e **Situação** (*Registros de aceite* ou *Sem aceite original*).
- Clique em **Mais filtros** para filtrar por **período** (data inicial e final no fuso horário oficial de Manaus) e em **Colunas** para personalizar as colunas visíveis.
- A tabela segue o padrão de listagem administrativa com seletor **Por página** no cabeçalho e exibe **Candidato**, **CPF mascarado**, **Data e horário**, **Tipo de registro** e ações de **Visualizar** e **PDF**, ordenados do aceite mais recente para o mais antigo.

### Classificação dos registros

| Tipo | Significado |
|---|---|
| **Versionado** | Aceite registrado com identificação exata da declaração apresentada e das versões vigentes dos Termos de Uso e da Política de Privacidade (com integridade verificável por SHA-256). |
| **Aceite em cadastro** | Registro histórico oriundo de cadastros anteriores ao versionamento formal. Apresenta aviso claro informando que a versão exata dos documentos apresentados na época não foi vinculada eletronicamente, mantendo links diretos para consulta às páginas institucionais vigentes. |
| **Sem aceite registrado** | Candidato sem evidência original de aceite. O sistema não fabrica registros retroativos e não permite que administradores aceitem termos em nome do candidato. |

### Visualização individual e Comprovante em PDF

- Ao clicar em **Visualizar**, um modal carrega sob demanda os detalhes do registro (identificação do candidato, UUID único do aceite, data/horário em Manaus, origem, declaração apresentada e referências documentais somente leitura).
- Campos sensíveis adicionais (**CPF completo**, **endereço IP** e **User-Agent**) são exibidos apenas para operadores com a permissão específica `lgpd.view_sensitive`, com registro obrigatório na [Auditoria](auditoria.md).
- O botão **Emitir comprovante de aceite** gera sob demanda um documento em **PDF** (*Comprovante de Registro de Aceite Eletrônico*), contendo identificação institucional, dados do registro conforme permissões do operador, avisos legais (inclusive destaque específico para registros legados), data/horário de emissão e identificação do operador responsável.

### Exportação (CSV e XLSX)

- Disponível para operadores com a permissão `lgpd.export`.
- Respeita integralmente os filtros ativos na tela.
- Utiliza **CPF mascarado por padrão** e **exclui IP e User-Agent** do arquivo exportado.
- Possui limite operacional seguro de **10.000 registros por exportação**; caso o filtro exceda esse limite, o sistema informa explicitamente ao operador (no aviso da tela e no próprio arquivo) para refinar o período ou os filtros.

---

## Aba 2 — Cookies e privacidade

A aba segue uma organização compacta voltada à consulta do histórico de manifestações e à configuração sob demanda do aviso de cookies do [Portal Público](../../portal/paginas-institucionais.md):

1. **Cabeçalho com botão Configurar** (visível apenas para operadores com permissão `lgpd.manage_cookies`).
2. **Indicadores de manifestações registradas** (não necessariamente visitantes únicos, pois uma mesma pessoa pode alterar ou revogar sua preferência): **Manifestações registradas**, **Autorizações**, **Rejeições** e **Revogações**.
3. **Barra de filtros padronizada** por **Tipo de manifestação** (`ACEITO`, `REJEITADO`, `ATUALIZADO`, `REVOGADO`), **Categoria autorizada** (*Analíticos*, *Marketing*, *Analíticos e marketing* ou *Somente essenciais*), **Período inicial**, **Período final** e seletor de **Colunas**.
4. **Tabela paginada de histórico** com colunas para **Cookies analíticos** e **Cookies de marketing** e seletor **Por página** no cabeçalho, preservando apenas metadados pseudonimizados de consentimento (sem CPF, nome, e-mail, IP bruto ou User-Agent).

!!! info "Ferramentas de métricas e rastreamento"
    A configuração e o status do Google Analytics 4, Google Tag Manager e Meta Pixel permanecem exclusivamente em [Configurações → Integrações → Métricas e Rastreamento](metricas-e-rastreamento.md).

### Modal Configurar (configurações de cookies e banner público)

Ao clicar em **Configurar** no cabeçalho da aba, um modal carregado sob demanda permite ajustar:

- **Aviso informativo para cenário exclusivamente essencial:** habilita ou desabilita o aviso público quando não houver ferramentas opcionais ativas.
- **Textos separados por cenário:** textos específicos para *somente cookies essenciais*, *analíticos*, *marketing* e *analíticos e marketing*, garantindo correspondência com as ferramentas efetivamente ativas.
- **Validade da preferência:** prazo em dias (entre 30 e 365 dias; padrão 180 dias) durante o qual a decisão do visitante permanece válida.
- **Versão atual do consentimento e invalidação controlada:** permite incrementar a versão mediante confirmação explícita quando houver mudança relevante nas finalidades, solicitando nova manifestação dos visitantes.
- **Pré-visualização em tempo real do banner:** permite alternar entre os 4 cenários diretamente no navegador (sem requisições ao servidor) para conferir o aviso com os botões **Rejeitar opcionais**, **Aceitar cookies** e **Gerenciar preferências**.

---

## Permissões necessárias

O módulo segue o princípio de **menor privilégio**:

| Permissão | Acesso concedido |
|---|---|
| `lgpd.view` | Consulta à aba **Registros de aceite**, visualização mascarada, emissão de comprovante PDF mascarado e leitura da aba **Cookies e privacidade**. |
| `lgpd.view_sensitive` | Exibição de CPF completo, IP e User-Agent no modal de detalhes e no comprovante PDF (exige `lgpd.view`). |
| `lgpd.export` | Exportação de registros em CSV e XLSX (exige `lgpd.view`). |
| `lgpd.manage_cookies` | Acesso e configuração da aba **Cookies e privacidade** (não concede acesso aos registros cadastrais de candidatos). |

## Veja também

- [Gestão do Portal — Páginas e Versionamento](../portal-e-comunicacao/gestao-do-portal.md)
- [Métricas e Rastreamento](metricas-e-rastreamento.md)
- [Usuários e Permissões](usuarios-e-permissoes.md)
- [Segurança e LGPD](seguranca-e-lgpd.md)
- [Auditoria](auditoria.md)
