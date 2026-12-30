# Métricas e Rastreamento

## Visão geral

O cartão **Métricas e Rastreamento** em **Administração → Configurações → Integrações** centraliza a configuração das ferramentas opcionais de estatísticas de navegação e mensuração de campanhas do Portal Público, sempre condicionadas às preferências de cookies dos visitantes e às políticas de privacidade do sistema.

Ferramentas atualmente suportadas:

- **Google Analytics 4 (GA4)** — categoria **Cookies analíticos**
- **Google Tag Manager (GTM)** — container único (**Analíticos**, **Marketing** ou **Analíticos e marketing**)
- **Meta Pixel (Facebook e Instagram)** — categoria **Cookies de marketing**

!!! warning "Desativado por padrão e sujeito a pré-requisitos"
    A central nasce **desativada por padrão**. Antes de ativar qualquer ferramenta em produção, a instituição deve atualizar e aprovar a **Política de Privacidade**, configurar as propriedades externas com foco em privacidade e homologar o comportamento em navegador sob a Cloudflare em produção.

## Como acessar

No menu lateral esquerdo, acesse **Administração → Configurações → Aba 3 — Integrações → Métricas e Rastreamento** e clique em **Configurar**.

---

## 1. Controle geral e formas de integração

O modal **Métricas e Rastreamento** possui um **controle geral** (*Ativar métricas e rastreamento*) e **duas formas de integração mutuamente exclusivas** para evitar duplicação de tags, pageviews e eventos:

| Modo | Ferramentas permitidas | Comportamento |
|---|---|---|
| **Integração direta** | **Google Analytics 4** e **Meta Pixel** | Cada ferramenta é configurada individualmente e controlada de forma independente pela sua categoria de consentimento (*Analíticos* para GA4; *Marketing* para Meta Pixel). |
| **Google Tag Manager** | **Container GTM único** | Gerencia ferramentas externamente via container GTM. Impede o carregamento simultâneo das tags do modo direto. |

!!! tip "Preservação de identificadores"
    Desativar o controle geral ou alternar entre **Integração direta** e **Google Tag Manager** **preserva os identificadores já cadastrados** e o histórico de consentimentos, mas bloqueia imediatamente a inicialização das ferramentas pertencentes ao modo inativo.

---

## 2. Configuração por ferramenta

### Google Analytics 4 (GA4 — modo direto)

- **Identificador aceito:** `Measurement ID` no formato **`G-XXXXXXXXXX`** (rejeita trechos de HTML, scripts ou URLs).
- **Categoria exigida:** **Cookies analíticos**.
- **Consent Mode:** opera exclusivamente em **Google Consent Mode v2 — Basic Mode** (`ad_storage`, `ad_user_data` e `ad_personalization` permanecem negados por padrão).
- **Sanitização na origem:** URLs, referrers e títulos têm parâmetros de consulta (*query strings*), fragmentos (`#`) e padrões sensíveis removidos antes do envio.
- **Acesso ao painel externo:** [Google Analytics](https://analytics.google.com/).

### Meta Pixel (Facebook e Instagram — modo direto)

- **Identificador aceito:** `Pixel ID` exclusivamente numérico (10 a 20 dígitos).
- **Categoria exigida:** **Cookies de marketing** (o consentimento analítico **nunca** autoriza o Meta Pixel).
- **Restrições técnicas de privacidade:**
    - Integração exclusivamente via navegador (sem Conversions API, sem Advanced Matching, sem remarketing e sem captura automática de formulários).
    - Nenhum dado pessoal, de inscrição, de pagamento, documento ou informação de saúde é transmitido.
    - Escopo de páginas ainda mais restrito: atua somente em páginas institucionais de divulgação pública previamente avaliadas.
- **Acesso ao painel externo:** [Gerenciador de Eventos da Meta](https://business.facebook.com/events_manager2/).

### Google Tag Manager (GTM — modo GTM)

- **Identificador aceito:** `Container ID` no formato **`GTM-XXXXXXX`** (sem snippets completos, HTML ou `<iframe>` `noscript`).
- **Categorias de consentimento:** escolha explícita entre **Analíticos**, **Marketing** ou **Analíticos e marketing**.
    - O container será carregado somente após autorização das categorias de cookies selecionadas. Quando selecionadas ambas as categorias (**Analíticos e marketing**), o sistema exige autorização para ambas antes do carregamento. Para escolha independente por categoria, priorize o modo **Integração direta**.
- **Versionamento e governança externa:** o versionamento dos containers é gerenciado diretamente no próprio **Google Tag Manager** (não é necessário replicar versões no AREMAN). As tags configuradas no container devem respeitar as categorias de consentimento selecionadas, manter inventário revisado, evitar tags *Custom HTML* ou *Custom JavaScript* não revisadas e restringir permissões de publicação na conta externa do GTM. O sistema AREMAN não impede automaticamente alterações publicadas diretamente na conta do GTM.
- **Acesso ao painel externo:** [Google Tag Manager](https://tagmanager.google.com/).

---

## 3. Categorias de cookies, revogação e escopo permitido

### Categorias apresentadas ao visitante

- **Cookies essenciais:** sempre ativos para funcionamento, sessão, proteção CSRF e armazenamento da preferência.
- **Cookies analíticos:** opcionais (desativados por padrão); exibidos somente quando houver ferramenta analítica operacional.
- **Cookies de marketing:** opcionais (desativados por padrão); exibidos somente quando houver ferramenta de marketing operacional.

### Revogação de consentimento

O visitante pode alterar ou revogar qualquer categoria a qualquer momento pelo link **Preferências de cookies** no rodapé do Portal Público. A revogação interrompe imediatamente novos envios, limpa cookies controláveis (`_ga`, `_ga_*`, `_fbp`, `_fbc`), sincroniza a decisão entre abas e recarrega a página de forma controlada quando uma ferramenta já estava carregada. A revogação interrompe novos envios, mas não exclui automaticamente dados já transmitidos antes da revogação.

### Restrições rigorosas de monitoramento

As ferramentas atuam **exclusivamente em páginas públicas elegíveis para visitantes não autenticados**. **Nunca são carregadas em:**

- Login, cadastro, recuperação de senha, verificação de e-mail e autenticação em dois fatores.
- Portal do Candidato, Painel Administrativo, Portal do Avaliador de Banca e Portal do Avaliador de Recursos.
- Qualquer página pública acessada durante sessão autenticada.
- Verificação de autenticidade documental (`/autenticidade`), downloads privados, pagamentos, inscrições, documentos, resultados individualizados ou dados de saúde/cotas.

---

## 4. Orientações de homologação externa (GA4, GTM e Meta)

Antes da ativação em produção:

- **No GA4:** desativar Google Signals, personalização de anúncios, User-ID, medição entre domínios e eventos automáticos de formulários/pesquisa interna; ativar Data Redaction; definir retenção adequada e não vincular Google Ads.
- **No GTM:** manter inventário das tags, configurar controles de consentimento em cada tag conforme as categorias selecionadas, evitar Custom HTML/JS não revisados e restringir permissão de publicação na conta do Google Tag Manager.
- **No Meta Pixel:** validar aderência jurídica às políticas da Meta aplicáveis à área de saúde/seleção pública e manter Advanced Matching desativado.

---

## Veja também

- [Visão Geral das Integrações](integracoes.md)
- [LGPD e Privacidade — Cookies e privacidade](lgpd-e-privacidade.md)
- [Páginas Institucionais e Preferências de Cookies](../../portal/paginas-institucionais.md)
- [Segurança e LGPD](seguranca-e-lgpd.md)
- [Auditoria](auditoria.md)
