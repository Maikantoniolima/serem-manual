# Cloudflare CDN / Cache

<span class="badge-areman badge-areman--neutro">Administrador</span> <span class="badge-areman badge-areman--info">Configurações › Integrações</span> <span class="badge-areman badge-areman--alerta">Requer permissão de configurações</span>

A integração **Cloudflare CDN / Cache** gerencia a atualização e a invalidação seletiva do cache externo do **Portal Público** na rede da Cloudflare. Ela foi projetada para evitar que documentos revogados, editais retirados, publicações oficiais despublicadas ou páginas atualizadas permaneçam em cópias desatualizadas na CDN após alteração no AREMAN.

---

## 1. Visão geral

### Para que serve a integração

Quando o Portal Público opera atrás da Cloudflare, conteúdos públicos podem ser armazenados temporariamente nos servidores de borda (CDN) para acelerar o acesso. A integração nativa no AREMAN permite:

- **Invalidar automaticamente URLs específicas** após publicar, atualizar, retificar ou retirar conteúdos públicos (somente após a confirmação definitiva no banco de dados).
- **Acionar invalidação prioritária obrigatória** sempre que um edital, publicação oficial ou mídia anteriormente pública for retirada, revogada ou excluída.
- **Diagnosticar a conexão em 9 verificações independentes** sem disparar purgas silenciosas.
- **Executar limpezas manuais controladas** (URL específica, múltiplas URLs, prefixo ou hostname do AREMAN) com histórico auditável e reprocessamento em **Saúde do Sistema → Cache e Desempenho**.

### Cache interno do AREMAN × cache externo da Cloudflare

| Camada | Onde atua | O que acelera | Como é gerenciada |
|---|---|---|---|
| **Cache interno do AREMAN** | Servidor da aplicação (banco/aplicação) | Consultas do Portal Público, pré-cache do Portal do Candidato e configurações globais | Gerenciado em [Saúde do Sistema](saude-do-sistema.md) → **Cache e Desempenho** (Abas 1 a 6) |
| **Cache externo da Cloudflare (CDN)** | Servidores de borda da Cloudflare antes de chegar ao servidor do AREMAN | Entrega de arquivos estáticos e conteúdos públicos em tráfego externo | Configurado em **Integrações → Cloudflare CDN** e operado manualmente na **Aba 7 — Cache Cloudflare CDN** de **Cache e Desempenho** |

!!! tip "Independência total em relação ao Cloudflare R2"
    A integração **Cloudflare CDN / Cache** (invalidação de cache do Portal Público) é completamente independente da integração **Cloudflare R2** utilizada para [Armazenamento e Backup Externo](armazenamento-e-arquivos.md). Cada serviço possui credenciais próprias, escopo separado e pode ser ativado ou desativado sem afetar o outro.

---

## 2. Como acessar e ações do cartão

1. No menu lateral do Painel Administrativo, acesse **Administração → Configurações**.
2. Clique na aba **Integrações** no topo da tela.
3. Localize o cartão **Cloudflare CDN** (posicionado após **Google reCAPTCHA v3**).

No cartão são exibidos o plano configurado (ex.: `FREE`), o status dinâmico baseado no último diagnóstico salvo (sem disparar requisições externas ao abrir a tela), o resumo de **Zona / Hostname**, o estado da **Invalidação Automática**, a situação de **Credenciais / Diagnóstico** e três ações diretas:

| Ação no cartão | Comportamento |
|---|---|
| **Testar conexão** | Executa o diagnóstico de conexão, token, leitura da zona e cabeçalhos HTTP **sem disparar purga real**. |
| **Diagnóstico** | Abre o modal **Cloudflare CDN** diretamente na aba **Testar**, exibindo a matriz completa de 9 verificações independentes e a purga de teste explícita. |
| **Configurar** | Abre o modal **Cloudflare CDN** na aba **Conexão**, permitindo o fluxo assistido, a configuração manual avançada e o ajuste das demais abas. |

---

## 3. Interface demonstrativa e treinamento guiado

Explore o cartão **Cloudflare CDN** e o modal completo de **5 abas** no simulador interativo abaixo. Todas as operações — identificação assistida de zona, validação manual, matriz de políticas, diagnóstico em 9 verificações e purga de teste — rodam **100% localmente com dados fictícios**, sem nenhuma comunicação externa.

!!! tip "Dica no modo Explorar livre"
    No modo **Explorar livre**, além do domínio padrão `exemplo.com.br`, você pode experimentar comportamentos reais digitando no campo **Nome da zona Cloudflare**:

    - `sem-leitura.exemplo.br` — simula token sem permissão `Zone:Read` (abre automaticamente a **Configuração manual avançada**);
    - `ambigua.exemplo.br` — simula múltiplas zonas com o mesmo nome (o sistema não seleciona arbitrariamente);
    - `inativa.exemplo.br` — simula zona localizada porém ainda pendente de DNS;
    - `inexistente.exemplo.br` — simula zona não encontrada no escopo do token.

<div class="areman-tela" data-guia="admin-config-cloudflare" data-guia-titulo="Configuração Assistida e Diagnóstico — Cloudflare CDN">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-configuracoes.html?tab=integracoes" data-src="../../../telas/administrador/admin-configuracoes.html?tab=integracoes" title="Configurações do Sistema — Integrações — Cloudflare CDN (AREMAN)" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

## 4. Estrutura do modal (5 abas)

O cabeçalho fixo do modal exibe o título **Cloudflare CDN**, o selo de status consolidado, o plano configurado, a chave **Ligado / Desligado** e o botão de fechamento (`×`). O rodapé fixo sinaliza **Alterações não salvas** sempre que houver edições pendentes e oferece os botões **Cancelar** e **Salvar Configurações**.

| Aba | Finalidade |
|---|---|
| **1. Conexão** | Gerencia o **API Token (Bearer)**, a **Identificação da zona** (fluxo assistido com resultado recolhível), o **Hostname autorizado** e a **Configuração manual avançada** com guia visual do Zone ID. |
| **2. Cache** | Apresenta a matriz de políticas das **9 categorias de conteúdo**, separando política recomendada, aplicação no AREMAN e situação na Cloudflare. |
| **3. Automação** | Ativa/desativa a invalidação automática pós-commit, apresenta a regra obrigatória de revogação, permite selecionar os **6 grupos de eventos opcionais** e configura timeout e tentativas. |
| **4. Segurança** | Lista as **8 proteções estruturais permanentes** do AREMAN (somente leitura — não podem ser desativadas pela interface). |
| **5. Testar** | Separa o **Diagnóstico de Conexão, Token e Cabeçalhos (Sem Purga)** com 9 verificações independentes da **Purga de Teste Explícita** em URL controlada. |

---

## 5. Como criar o API Token na Cloudflare

O AREMAN utiliza exclusivamente um **API Token personalizado** com escopo mínimo restrito à zona desejada. **Nunca utilize a Global API Key.**

1. Acesse a página oficial de criação de tokens: [Gerar API Token na Cloudflare](https://dash.cloudflare.com/profile/api-tokens){ target="_blank" rel="noopener noreferrer" }.
2. Clique em **Criar Token** (*Create Token*) e escolha **Criar token personalizado** (*Create Custom Token*).
3. Informe o nome sugerido: `AREMAN — Cloudflare CDN`.
4. Em **Permissões** (*Permissions*), adicione as permissões conforme a tabela abaixo:

| Categoria | Permissão | Nível de acesso | Uso no AREMAN |
|---|---|---|---|
| **Zone** | **Cache Purge** | **Purge** | **Obrigatória** para executar purgas automáticas, purgas manuais e purga de teste. |
| **Zone** | **Zone** | **Read** | **Recomendada** para permitir a identificação assistida da zona (Zone ID, Account ID, plano e status). |

5. Em **Recursos da Zona** (*Zone Resources*), selecione **Incluir → Zona específica** e escolha exclusivamente o domínio desejado (por exemplo, `exemplo.com.br`).
6. Confirme a criação do token e copie o segredo gerado — a Cloudflare exibe esse valor **apenas uma vez**.
7. Retorne ao modal **Cloudflare CDN** no AREMAN, cole o token na seção **1. Token de acesso (Bearer)** e prossiga para a identificação da zona.

!!! info "Referência oficial"
    Para detalhes atualizados da interface da Cloudflare, consulte a [documentação oficial de criação de API Tokens](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/){ target="_blank" rel="noopener noreferrer" }.

!!! note "Visualização segura do token"
    - Enquanto você digita ou cola um token **novo**, o botão de olho permite exibir ou ocultar o valor para conferência antes de salvar.
    - Depois de salvo, o token permanece criptografado no banco de dados e **nunca volta a ser exibido em claro** — a interface apresenta apenas a máscara (ex.: `••••••••••••demo`) e os botões **Substituir** e **Remover**.

---

## 6. Fluxo assistido de configuração (recomendado)

O fluxo assistido é a forma mais rápida e segura de configurar a integração, pois elimina erros de digitação do Zone ID e evita a confusão com o Account ID.

### Passo a passo

1. **Informe o API Token** na seção **1. Token de acesso (Bearer)** (ou utilize o token já salvo). Se precisar de orientação rápida sem sair do modal, expanda **Como configurar o API Token**.
2. **Informe o Nome da zona Cloudflare** na seção **2. Identificação da zona** — apenas o domínio principal cadastrado na Cloudflare (ex.: `exemplo.com.br`), sem `https://`, portas ou caminhos. Quando disponível, você também pode clicar em **Usar sugestão do portal**.
3. Clique em **Validar token e localizar zona**.
4. Se o token possuir permissão `Zone:Read` e localizar uma única zona correspondente, o bloco **Resultado da identificação** (dentro da Seção 2) se expande automaticamente exibindo:
   - **Zona**, **Zone ID** (somente leitura com selo *Identificado automaticamente* e botão **Copiar**), **Account ID**, **Plano Cloudflare**, **Status da zona**, **Validade do token**, **Permissão de leitura**, **Permissão de purga** e o link contextual **Abrir zona na Cloudflare**.
5. **Confira o Hostname autorizado** na seção **3. Hostname autorizado** (ex.: `inscricao.exemplo.com.br` ou o próprio domínio da zona). Ele deve corresponder à zona ou ser um subdomínio válido dela.
6. Clique em **Salvar Configurações**.
7. Acesse a aba **Testar**, execute **Testar Conexão** e, em seguida, execute **Executar purga de teste** para comprovar a permissão `Cache Purge`.
8. Quando todas as verificações estiverem aprovadas, ative a chave **Ligado** no cabeçalho do modal e salve novamente.

### Diferença entre os identificadores

| Campo | O que representa | Exemplo fictício | Quem restringe |
|---|---|---|---|
| **API Token** | Credencial Bearer de acesso restrito à API da Cloudflare | `••••••••••••demo` | Escopo definido na Cloudflare (zona específica) |
| **Zone ID (ID da Zona)** | Identificador hexadecimal de 32 caracteres da zona DNS/CDN | `00001111222233334444555566667777` | Gerado pela Cloudflare (preenchido pelo fluxo assistido) |
| **Account ID (ID da conta)** | Identificador hexadecimal de 32 caracteres da conta Cloudflare | `aaaa1111bbbb2222cccc3333dddd4444` | Opcional — **nunca** deve ser inserido no campo Zone ID |
| **Nome da zona** | Domínio raiz cadastrado na Cloudflare | `exemplo.com.br` | Domínio raiz da zona na Cloudflare |
| **Hostname autorizado** | Endereço exato do Portal Público gerenciado pelo AREMAN | `inscricao.exemplo.com.br` | Restrição aplicada pelo próprio AREMAN em todas as purgas |

!!! warning "Escopo do token na Cloudflare × restrição de hostname no AREMAN"
    Na Cloudflare, o API Token atua no nível da **zona** (domínio raiz). A restrição para que purgas alcancem exclusivamente o **Hostname autorizado** (por exemplo, apenas `inscricao.exemplo.com.br`, sem afetar outros sites ou portais na mesma zona) é garantida internamente pelo AREMAN.

---

## 7. Configuração manual avançada e como localizar o Zone ID

Se o API Token possuir **apenas** a permissão `Cache Purge` (sem `Zone:Read`), ou se você preferir preencher os identificadores manualmente, expanda a seção **Configuração manual avançada** no final da aba **Conexão**.

Quando uma tentativa de localização assistida detecta ausência de `Zone:Read`, o AREMAN expande essa seção automaticamente para orientar o preenchimento manual de **Zone ID**, **Account ID (opcional)** e **Plano Cloudflare**.

### Onde encontrar o Zone ID na Cloudflare

Caminho direto no painel da Cloudflare:

> **Cloudflare → Selecionar domínio → Visão geral (*Overview*) → Seção API (coluna lateral direita) → ID da Zona (*Zone ID*)**

1. Acesse o [painel da Cloudflare](https://dash.cloudflare.com/){ target="_blank" rel="noopener noreferrer" }.
2. Selecione o domínio correspondente ao portal.
3. Na página **Visão geral** (*Overview*), role até encontrar o bloco **API** na coluna lateral direita.
4. Copie exclusivamente o valor de **ID da Zona** (*Zone ID*).
5. **Não** copie o valor de **ID da conta** (*Account ID*). Caso o mesmo valor de Account ID seja informado no campo Zone ID, o AREMAN bloqueia o salvamento com aviso específico.

<div style="border: 1px solid var(--md-default-fg-color--lightest); border-radius: 12px; padding: 1rem 1.15rem; margin: 1rem 0; background: var(--md-code-bg-color);">
  <div style="font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; opacity: 0.75; margin-bottom: 0.75rem;">
    Bloco API no painel Cloudflare (exemplo ilustrativo)
  </div>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 0.75rem;">
    <div style="border: 1px solid #34d399; border-radius: 10px; padding: 0.75rem; background: rgba(16, 185, 129, 0.08);">
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; margin-bottom: 0.4rem;">
        <strong>ID da Zona (Zone ID)</strong>
        <span style="font-size: 0.7rem; font-weight: 700; padding: 0.15rem 0.5rem; border-radius: 999px; background: rgba(16, 185, 129, 0.18); color: #065f46;">✓ Identificador correto</span>
      </div>
      <code style="display: block; padding: 0.35rem 0.5rem; border-radius: 6px; font-size: 0.78rem;">00001111222233334444555566667777</code>
    </div>
    <div style="border: 1px solid #fb7185; border-radius: 10px; padding: 0.75rem; background: rgba(244, 63, 94, 0.08);">
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; margin-bottom: 0.4rem;">
        <strong>ID da conta (Account ID)</strong>
        <span style="font-size: 0.7rem; font-weight: 700; padding: 0.15rem 0.5rem; border-radius: 999px; background: rgba(244, 63, 94, 0.18); color: #9f1239;">✕ Não usar como Zone ID</span>
      </div>
      <code style="display: block; padding: 0.35rem 0.5rem; border-radius: 6px; font-size: 0.78rem;">aaaa1111bbbb2222cccc3333dddd4444</code>
    </div>
  </div>
</div>

Consulte também a documentação oficial da Cloudflare sobre [como localizar Account ID e Zone ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/){ target="_blank" rel="noopener noreferrer" }.

---

## 8. Diagnóstico e testes (aba Testar)

A aba **Testar** divide a validação em **duas etapas separadas**, evitando purgas inesperadas durante conferências rotineiras:

### 8.1. Diagnóstico de Conexão, Token e Cabeçalhos (Sem Purga)

O botão **Testar Conexão** avalia **9 verificações independentes**, exibindo estado e diagnóstico individual para cada item:

| # | Verificação | O que verifica |
|---|---|---|
| 1 | **Credencial configurada** | Confirma se existe API Token salvo e descriptografável no banco. |
| 2 | **Validade do token** | Verifica se o API Token está ativo (não expirado, não revogado e não inválido). |
| 3 | **Conectividade API** | Confirma comunicação HTTPS/TLS com a API oficial da Cloudflare e registra a latência em ms. |
| 4 | **Permissão de leitura (Zone:Read)** | Indica se o token consegue consultar metadados da zona (opcional no modo manual). |
| 5 | **Identificação da zona** | Confirma correspondência entre o nome da zona e o Zone ID informado. |
| 6 | **Status da zona** | Verifica se a zona está ativa na Cloudflare (ou pendente/inativa). |
| 7 | **Autorização de purga (Cache Purge)** | Permanece como **Não testado** até a execução da purga de teste explícita. |
| 8 | **Hostname autorizado** | Valida localmente que o hostname pertence à zona configurada. |
| 9 | **Cabeçalhos HTTP (Portal Público)** | Inspeciona passivamente a resposta HTTP do hostname autorizado (ex.: `CF-Cache-Status`). |

### 8.2. Purga de Teste Explícita (Comprovação de Permissão Cache Purge)

Para comprovar definitivamente que o API Token possui permissão de limpeza de cache:

1. Informe um caminho público de baixo impacto (padrão: `/sitemap.xml`).
2. Clique em **Executar purga de teste** e confirme a solicitação.
3. O sistema envia uma purga seletiva exclusivamente para `https://<hostname-autorizado><caminho>` — **nunca** utiliza `purge_everything`.
4. Se aprovada, a verificação **Autorização de purga (Cache Purge)** muda para **Autorizado** e o status consolidado avança para **Operacional** (quando a chave estiver ligada).

### 8.3. Status consolidados e invalidação automática de diagnóstico

| Status | Significado |
|---|---|
| **Não configurado** | Faltam credenciais ou identificadores mínimos (API Token, zona, Zone ID ou hostname). |
| **Inativo** | Credenciais completas salvas, mas a chave da integração está **Desligada**. |
| **Aguardando validação** | Parâmetros de conexão foram salvos ou alterados após o último diagnóstico (diagnóstico anterior invalidado). |
| **Validação parcial** | Token, conectividade e/ou zona validados, mas a **Purga de Teste Explícita** ainda não comprovou a permissão `Cache Purge` (ou falta `Zone:Read` no modo manual). |
| **Operacional** | Integração ligada, diagnóstico atualizado e permissão `Cache Purge` comprovada. |
| **Atenção** | Há ressalva operacional (ex.: zona pendente/inativa ou falha pontual em cabeçalhos). |
| **Falha** | Token inválido/revogado, falha de autenticação (HTTP 401/403), erro de comunicação ou erro de descriptografia. |

!!! note "Invalidação automática ao alterar parâmetros"
    Sempre que você modificar token, zona, Zone ID, Account ID ou hostname e salvar, o AREMAN invalida automaticamente o diagnóstico anterior (marcando as verificações como **Desatualizado**) para nunca apresentar um resultado antigo como se fosse válido para a nova configuração.

---

## 9. Políticas de cache do Portal Público (aba Cache)

A aba **Cache** exibe a matriz oficial das **9 categorias de conteúdo**, distinguindo **o que é recomendado**, **o que já é aplicado pelo AREMAN** e **o que requer conferência na Cloudflare**:

| Categoria | Política recomendada / TTL | Comportamento no AREMAN | Atenção na Cloudflare |
|---|---|---|---|
| **Assets Vite (CSS/JS com hash)** | Cache longo imutável (`1 ano`) | Aplicada via cabeçalhos estáticos; novo hash a cada build | Cache estático padrão da Cloudflare |
| **Fontes estáticas (WOFF2/TTF)** | Cache longo imutável (`1 ano`) | Aplicada via cabeçalhos estáticos | Cache estático padrão da Cloudflare |
| **Banners e Imagens Públicas** | Cache controlado com revalidação (`5 min + ETag`) | Aplicada no stream público; purga seletiva ao alterar/excluir | Conferir status via diagnóstico |
| **Páginas Institucionais, Home e Processos** | Cache interno seletivo (`60s–120s`); bypass de HTML autenticado | Aplicada no cache interno + `no-store` para autenticados | Não cachear HTML com sessão/CSRF |
| **Comunicados, Avisos e Cronogramas** | `no-store` no detalhe / `60s` na listagem interna | Aplicada pelo AREMAN + purga seletiva automática | Conferir Cache Rules na Cloudflare |
| **Editais** | **Bypass estrito (`0s`, `no-store`)** | Bloqueio imediato na origem + purga obrigatória na revogação | Reforçar Bypass nas Cache Rules |
| **Publicações Oficiais e Anexos** | **Bypass estrito (`0s`, `no-store`)** | Bloqueio na origem + purga prioritária + verificação 404 | Reforçar Bypass nas Cache Rules |
| **Arquivos Revogáveis (PDFs em mídias públicas)** | **Bypass estrito (`0s`, `no-store`)** | Bloqueio na origem + purga obrigatória | Conferir Cache Rules manualmente |
| **Áreas Autenticadas, Login, Pagamentos e Webhooks** | **Proibição absoluta (`0s`, `private, no-store`)** | Aplicada globalmente pelo AREMAN | **Nunca** incluir em regras *Cache Everything* |

!!! warning "Cache Rules na Cloudflare não são alteradas automaticamente"
    Esta versão do AREMAN **não** cria nem modifica *Cache Rules* dentro da sua conta Cloudflare. A matriz serve como guia operacional para conferência e alinhamento entre o AREMAN e o painel da Cloudflare.

---

## 10. Invalidação automática (aba Automação)

Quando a integração está **Ligada** e a opção **Invalidação automática orientada a eventos públicos** está ativa, o AREMAN enfileira purgas seletivas por URL somente após a gravação definitiva no banco de dados e as processa em segundo plano pela fila institucional (sem travar o salvamento da tela administrativa).

### Regra obrigatória de segurança (não desativável)

Sempre que um **edital**, uma **publicação oficial** ou uma **mídia anteriormente pública** for retirada, revogada, despublicada ou excluída:

1. A origem no AREMAN **bloqueia o acesso imediatamente** (passa a retornar erro de não encontrado/indisponível).
2. Se a integração Cloudflare CDN estiver ativa, o sistema dispara **purga prioritária obrigatória** das URLs afetadas — **mesmo que os eventos opcionais abaixo estejam desmarcados**.

### Eventos públicos opcionais configuráveis

| Grupo de eventos | O que invalida automaticamente |
|---|---|
| **Publicação e alteração de editais** | Páginas de processos e endereços públicos de editais publicados ou alterados. |
| **Publicações oficiais, retificações e resultados** | Listagem, página de detalhe e páginas relacionadas ao publicar ou retificar atos oficiais. |
| **Comunicados e avisos do portal** | Home, listagem e páginas de comunicados ou avisos públicos. |
| **Páginas institucionais e FAQs** | Páginas institucionais, central de ajuda e sitemap público. |
| **Banners e mídias públicas** | Home e endpoints públicos de mídia ao atualizar ou substituir arquivos públicos. |
| **Processos seletivos e cronogramas** | Listagem e páginas públicas de processos ao atualizar status, ofertas ou cronogramas. |

Também é possível ajustar o **Timeout da API Cloudflare** (entre `3` e `30` segundos) e o **Máximo de tentativas em falhas transitórias** (entre `1` e `5`).

---

## 11. Limpeza manual de cache e histórico (Saúde do Sistema)

As operações manuais de limpeza de cache da Cloudflare ficam centralizadas em **[Saúde do Sistema](saude-do-sistema.md) → Cache e Desempenho → Aba 7: Cache Cloudflare CDN**.

Nessa aba o administrador encontra:

- **4 indicadores em tempo real:** *Status da Integração*, *Purga Automática*, *Operações (Pendentes / Processadas)* e *Operações com Falha*.
- **Limpar URL Específica ou Múltiplas URLs:** informe uma URL pública por linha (sempre pertencente ao hostname autorizado) e clique em **Limpar URL(s)**.
- **Limpar por Prefixo:** informe um caminho inicial (ex.: `/publicacoes` ou `/processos`) e clique em **Limpar prefixo**.
- **Sincronizar cache:** atualiza o conjunto principal de páginas públicas sincronizadas do portal.
- **Limpar cache do AREMAN (por hostname):** invalida todo o cache do hostname autorizado mediante **confirmação explícita**, sem jamais executar `purge_everything` na zona inteira.
- **Histórico de Operações Cloudflare CDN:** registra data/hora (fuso `America/Manaus`), tipo/origem/prioridade, entidade/responsável, itens/tentativas, status (`Aceita`, `Verificada`, `Pendente`, `Processando`, `Aguardando tentativa`, `Falha transitória`, `Falha definitiva`) e botão **Reprocessar** para operações elegíveis com falha.

---

## 12. Segurança, limites e boas práticas

A aba **Segurança** do modal consolida as **8 proteções estruturais permanentes** aplicadas pelo AREMAN:

1. **Bloqueio de cache privado:** áreas autenticadas (Painel Admin, Área do Candidato, Avaliador), login, pagamentos, webhooks e documentos revogáveis emitem `Cache-Control: private, no-store` e `CDN-Cache-Control: no-store`.
2. **Restrição ao hostname autorizado:** toda purga valida protocolo HTTPS, hostname exato, porta e caminho antes do envio.
3. **Credenciais cifradas no banco:** o API Token é armazenado criptografado no MySQL e excluído de caches genéricos, logs e auditoria em texto aberto.
4. **Proibição de purga global (`purge_everything`):** bloqueada por projeto para proteger outros sites ou serviços hospedados na mesma zona Cloudflare.
5. **Revogação imediata na origem:** mesmo que a API da Cloudflare esteja temporariamente indisponível, o AREMAN já bloqueia o documento na origem imediatamente.
6. **Preservação de histórico e SHA-256:** documentos históricos nunca são apagados fisicamente por motivo de cache; versões e códigos de autenticidade são mantidos intactos.
7. **Proteção anti-SSRF:** consultas de diagnóstico usam exclusivamente o endpoint oficial da Cloudflare com TLS ativo e bloqueio de endereços internos.
8. **Governança RBAC e auditoria:** apenas administradores autorizados alteram configurações ou acionam purgas manuais, com registro em [Auditoria](auditoria.md).

!!! warning "Limite natural da web: arquivos já baixados no dispositivo do usuário"
    Invalidar o cache na Cloudflare e retirar o documento do AREMAN impede imediatamente novos acessos e downloads públicos. Contudo, nenhuma integração CDN consegue apagar cópias em PDF que um usuário já tenha baixado e salvo localmente no próprio computador ou celular antes da retirada.

---

## 13. Solução de problemas

### 1. Diagnóstico acusa token válido, mas erro HTTP 401 (`Authentication Error`) ou falha na autorização de purga

- **Causa provável:** o Zone ID informado não pertence ao escopo do API Token (por exemplo, foi inserido o Account ID no lugar do Zone ID) ou o token não recebeu a permissão `Zone → Cache Purge → Purge`.
- **Como resolver:** confira o Zone ID na seção **Identificação da zona** (ou no bloco **API** da Visão geral do domínio na Cloudflare), verifique se o token possui `Cache Purge: Purge` incluído para essa zona específica, salve e execute novamente **Testar Conexão** seguido de **Executar purga de teste**.

### 2. Erro ao salvar: "O valor informado no campo Zone ID corresponde ao Account ID"

- **Causa provável:** o identificador copiado na Cloudflare foi o **ID da conta** (*Account ID*) em vez do **ID da Zona** (*Zone ID*).
- **Como resolver:** utilize o fluxo assistido (**Validar token e localizar zona**) ou, no modo manual, abra a página **Visão geral** do domínio na Cloudflare e copie exclusivamente o campo **ID da Zona** conforme o guia da [Seção 7](#7-configuracao-manual-avancada-e-como-localizar-o-zone-id).

### 3. Token sem permissão `Zone:Read` ao clicar em "Validar token e localizar zona"

- **Causa provável:** o API Token foi criado apenas com `Cache Purge`, sem `Zone → Zone → Read`.
- **Como resolver:** você tem duas opções válidas: (a) editar o token na Cloudflare adicionando `Zone → Zone → Read` para usar a identificação automática; ou (b) informar o **Zone ID** e o **Plano** diretamente na seção **Configuração manual avançada** (que se abre automaticamente), salvar e validar com **Executar purga de teste**.

### 4. Zona não encontrada no escopo do token

- **Causa provável:** domínio digitado com subdomínio, `https://`, erro de grafia, ou `Zone Resources` do token restrito a outra zona.
- **Como resolver:** informe apenas o domínio raiz cadastrado na Cloudflare (ex.: `exemplo.com.br`) e confira se esse domínio está incluído em *Zone Resources* do API Token.

### 5. Múltiplas zonas encontradas para o mesmo nome (ambiguidade)

- **Causa provável:** o token tem acesso a mais de uma zona com o mesmo nome em contas diferentes; por segurança, o AREMAN não escolhe nenhuma automaticamente.
- **Como resolver:** restrinja o API Token a uma única zona na Cloudflare ou copie o **Zone ID** exato da zona desejada na **Configuração manual avançada**.

### 6. Zona inativa ou pendente na Cloudflare

- **Causa provável:** a zona ainda aguarda delegação/propagação de servidores DNS na Cloudflare.
- **Como resolver:** conclua a ativação do DNS na Cloudflare até que o status da zona passe para **Ativa** (*Active*) e repita o diagnóstico.

### 7. Erro de validação do Hostname autorizado

- **Causa provável:** o hostname informado não pertence à zona configurada ou contém protocolo/caminho (ex.: `https://inscricao.exemplo.com.br/`).
- **Como resolver:** informe apenas o nome do host (ex.: `inscricao.exemplo.com.br` para a zona `exemplo.com.br`), sem `https://` nem barras.

### 8. Limite de requisições atingido (`HTTP 429 — Rate Limited`)

- **Causa provável:** excedido o limite do plano Cloudflare (no plano Free: `5 req/min` com lotes de até `30 URLs`).
- **Como resolver:** aguarde alguns segundos antes de repetir o diagnóstico manual. Para operações automáticas, o AREMAN agenda novas tentativas automaticamente respeitando o limite configurado; falhas remanescentes podem ser reprocessadas em **Saúde do Sistema → Cache e Desempenho → Aba 7**.

### 9. Diagnóstico aparece como "Desatualizado" após salvar

- **Causa provável:** comportamento esperado de segurança — algum parâmetro de conexão (token, zona, Zone ID, Account ID ou hostname) foi modificado após o último teste.
- **Como resolver:** abra a aba **Testar**, clique em **Testar Conexão** e execute **Executar purga de teste** para validar a configuração atual.

### 10. Erro de descriptografia do API Token ("Chave incompatível")

- **Causa provável:** a chave criptográfica do ambiente foi alterada após o token ter sido salvo.
- **Como resolver:** na seção **1. Token de acesso (Bearer)**, clique em **Substituir** (ou **Remover**), informe um API Token válido, salve e execute o diagnóstico novamente.

---

## Veja também

- [Visão Geral das Integrações](integracoes.md)
- [Saúde do Sistema (Cache e Desempenho — Aba 7 Cloudflare CDN)](saude-do-sistema.md)
- [Automações e Agendamentos](automacoes-e-agendamentos.md)
- [Segurança e LGPD](seguranca-e-lgpd.md)
- [Publicações Oficiais](../portal-e-comunicacao/publicacoes-oficiais.md)
- [Gestão do Portal](../portal-e-comunicacao/gestao-do-portal.md)
- [Armazenamento e Arquivos (Backup Externo R2/B2)](armazenamento-e-arquivos.md)
