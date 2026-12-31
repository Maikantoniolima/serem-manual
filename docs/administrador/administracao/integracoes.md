# Visão Geral das Integrações

A **Aba 3 — Integrações** de **Administração → Configurações** centraliza os serviços externos configuráveis pelo Painel Administrativo, gravando todas as credenciais sensíveis (tokens, client secrets, senhas SMTP e chaves privadas) com criptografia autenticada no MySQL.

## Conhecendo a interface (Aba Integrações)

<div class="areman-tela" data-guia="admin-config-integracoes" data-guia-titulo="Configurações do Sistema — Integrações">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-configuracoes.html?tab=integracoes" data-src="../../../telas/administrador/admin-configuracoes.html?tab=integracoes" title="Aba 3 — Integrações" style="height: 860px;"></iframe>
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

## 1. Os 6 Cartões Configuráveis da Aba Integrações

Na interface real de **Configurações → Integrações**, esta aba exibe **6 cartões principais**, cada um documentado em sua própria página no menu lateral:

| Cartão na Aba 3 | Finalidade | Página Dedicada no Manual |
|---|---|---|
| **PagBank / PagSeguro** | Liquidação de taxas de inscrição via PIX dinâmico, Boleto (Checkout Hosted ou emissão direta) e Cartão de Crédito, com Sandbox e Produção | [PagBank / PagSeguro](pagbank.md) |
| **SendPulse** | Provedor de envio transacional e campanhas em modo **API REST OAuth2** ou **SMTP Relay**, com cotas, janela móvel, Reserva Prioritária, Circuit Breaker e webhook | [Configuração e Conexão](provedores-de-email.md) · [Cotas e Reserva](cotas-e-reserva-prioritaria.md) · [Webhook](webhook-e-rastreamento.md) |
| **SMTP Padrão** | Servidor SMTP institucional independente utilizável como principal alternativo ou secundário em failover, com **Monitoramento de entrega** opcional via servidor cPanel/Exim local (sem rastreamento de abertura/cliques) | [SMTP Padrão](smtp-padrao.md) |
| **Google reCAPTCHA v3** | Proteção antiautomação invisível baseada em pontuação (*score*) no login e autocadastro | [Google reCAPTCHA v3](recaptcha.md) |
| **Cloudflare CDN** | Gerenciamento automatizado do cache externo do Portal Público, configuração assistida de zona, diagnóstico em 9 verificações e invalidação seletiva de documentos, editais e publicações oficiais | [Cloudflare CDN / Cache](cloudflare-cdn.md) |
| **Métricas e Rastreamento** | Central de ferramentas de estatísticas e mensuração de campanhas (**Google Analytics 4**, **Google Tag Manager** e **Meta Pixel**) exclusiva do Portal Público elegível, condicionada às preferências de cookies (desativada por padrão até homologação) | [Métricas e Rastreamento](metricas-e-rastreamento.md) |

!!! tip "Preservação e remoção segura de credenciais"
    Ao salvar qualquer cartão ou modal da aba **Integrações**, deixar um campo secreto/senha **em branco preserva a credencial já cadastrada** no banco. Para apagar chaves antigas, utilize explicitamente os botões de remoção (*Remover credencial* no SendPulse, *Remover senha* no SMTP Padrão, *Remover* nos tokens do PagBank ou *Remover* no API Token da Cloudflare CDN).

---

## 2. Outras Integrações do Sistema (Fora da Aba 3)

Serviços externos que pertencem a outra aba de Configurações ou operam como APIs públicas sem necessidade de credencial não possuem cartão próprio na Aba 3:

| Serviço / Integração | Localização Real no Sistema | Observação |
|---|---|---|
| **Cloudflare R2** e **Backblaze B2** | **Aba 8 — Armazenamento e Arquivos** (`Backup Externo de Documentos`) | Configurados com credenciais S3 criptografadas na página dedicada [Aba 8 — Armazenamento e Arquivos](armazenamento-e-arquivos.md) *(independente da integração Cloudflare CDN / Cache)* |
| **ViaCEP** | API pública sem configuração administrativa | Utilizada para preenchimento automático de endereço por CEP no autocadastro; disponibilidade verificável na [Aba 9 — Saúde do Sistema](saude-do-sistema.md) |
| **BrasilAPI** | API pública sem configuração administrativa | Utilizada como consulta pública auxiliar na gestão de instituições *(sem cartão de configuração em Integrações)* |

---

## Veja também

- [PagBank / PagSeguro](pagbank.md)
- [SendPulse — Configuração e Conexão](provedores-de-email.md)
- [SendPulse — Cotas, Janela de 60 Min e Reserva Prioritária](cotas-e-reserva-prioritaria.md)
- [SendPulse — Webhook e Rastreamento](webhook-e-rastreamento.md)
- [SMTP Padrão](smtp-padrao.md)
- [Google reCAPTCHA v3](recaptcha.md)
- [Cloudflare CDN / Cache](cloudflare-cdn.md)
- [Métricas e Rastreamento](metricas-e-rastreamento.md)
- [Configurações — Visão Geral](configuracoes.md)
