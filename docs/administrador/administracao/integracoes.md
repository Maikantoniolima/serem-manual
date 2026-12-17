# Aba 3 — Integrações (Visão Geral, PagBank e reCAPTCHA)

A **Aba 3 — Integrações** de **Administração → Configurações** centraliza o gerenciamento das integrações externas configuráveis pelo painel administrativo, com armazenamento criptografado no banco de dados para todas as credenciais sensíveis (tokens, client secrets, senhas SMTP e chaves privadas).

## Conhecendo a interface (Aba Integrações)

<div class="areman-tela" data-guia="admin-config-integracoes" data-guia-titulo="Provedores de E-mail, Limites, Reserva e Webhook (Integrações)">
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

## 1. Os 4 Cartões Oficiais da Aba Integrações

Na interface real de **Configurações → Integrações**, esta aba exibe exatamente **4 cartões principais**:

| Cartão na Aba 3 | Finalidade | Testes e Controles | Documentação Específica |
|---|---|---|---|
| **PagBank / PagSeguro** | Liquidação de taxas de inscrição via PIX dinâmico, Boleto e Cartão (Checkout Redirecionado) | *Testar Conexão*, seleção Sandbox/Produção, atalho para Pagamentos | Seção 2 abaixo e [Pagamentos](../gestao-financeira/pagamentos.md) |
| **SendPulse** | Envio transacional e de campanhas via API REST OAuth2 ou SMTP Relay com cotas e Reserva Prioritária | Modal em 5 abas (*Conexão*, *Remetente*, *Limites*, *Webhook*, *Testar envio*), *Ajustar Limites*, *Sincronizar limites*, *Remover credencial* | [SendPulse — Conexão](provedores-de-email.md), [Cotas e Reserva](cotas-e-reserva-prioritaria.md), [Webhook](webhook-e-rastreamento.md) |
| **SMTP Padrão** | Servidor SMTP institucional independente (principal alternativo ou secundário em failover) | Modal próprio (*Host*, *Porta*, *Criptografia*, *Usuário*, *Senha*, *Identidade*), *Testar Conexão*, *Enviar Teste*, *Remover senha* | [SMTP Padrão](smtp-padrao.md) |
| **Google reCAPTCHA v3** | Proteção invisível baseada em score contra automações em login, recuperação de senha e autocadastro | *Testar Conexão* e modal de configuração | Seção 3 abaixo |

!!! tip "Preservação e remoção segura de credenciais"
    Ao salvar qualquer cartão ou modal da aba **Integrações**, deixar um campo secreto/senha **em branco preserva a credencial já cadastrada** no banco. Para apagar chaves antigas, utilize explicitamente **Remover credencial** (no SendPulse: API, SMTP ou Tudo) ou **Remover senha** (no SMTP Padrão).

---

## 2. PagBank / PagSeguro

O cartão **PagBank / PagSeguro** controla a integração financeira utilizada na emissão e conciliação automática de cobranças:

- **Ambiente Ativo:** alterna entre **Sandbox (Testes)** e **Produção Oficial**, exibindo indicadores separados de presença de token para cada ambiente.
- **Indicador de Chave Incompatível (`CHAVE_INCOMPATIVEL`):** alerta caso o token salvo não possa ser descriptografado após eventual alteração de chave de criptografia do servidor.
- **Testar Conexão:** valida o token do ambiente ativo sem gerar cobranças reais para candidatos.
- **Atalho operacional:** o botão **Pagamentos** direciona à gestão financeira de cobranças e conciliação descrita em [Pagamentos](../gestao-financeira/pagamentos.md).

---

## 3. Google reCAPTCHA v3

O cartão **Google reCAPTCHA v3** gerencia a proteção antiautomação invisível aplicada a formulários públicos de entrada (login, autocadastro e fluxos públicos de acesso):

- **Campos principais:** alternador de ativação, **Chave de Site** (pública), **Chave Secreta** (criptografada no MySQL; campo em branco preserva a existente), **Score Mínimo** (padrão `0.5`) e domínios/hosts permitidos vinculados ao domínio oficial do portal.
- **Testar Conexão:** verifica a configuração cadastrada e a disponibilidade da validação antes de ativar em produção.

---

## 4. Outras Integrações do Sistema (Fora da Aba 3)

O AREMAN integra ainda serviços externos que pertencem a outras abas de **Configurações** ou atuam como APIs públicas sem necessidade de credencial:

| Serviço / Integração | Localização Real no Sistema | Observação |
|---|---|---|
| **Cloudflare R2** e **Backblaze B2** | **Aba 8 — Armazenamento e Arquivos** (`Backup Externo de Documentos`) | Gerenciados com credenciais criptografadas na seção de backup de documentos em [Configurações — Aba 8](configuracoes.md#aba-8-armazenamento-e-arquivos) |
| **ViaCEP** | API pública sem configuração administrativa | Utilizado para preenchimento automático de logradouro/endereço por CEP no autocadastro; conectividade verificável na **Aba 9 — Saúde do Sistema** |
| **BrasilAPI** | API pública sem configuração administrativa | Utilizado como fonte pública auxiliar na gestão de instituições |

---

## Veja também

- [SendPulse — Conexão, Bloqueios e Circuit Breaker](provedores-de-email.md)
- [SendPulse — Cotas, Janela de 60 Min e Reserva Prioritária](cotas-e-reserva-prioritaria.md)
- [SendPulse — Webhook e Rastreamento](webhook-e-rastreamento.md)
- [SMTP Padrão](smtp-padrao.md)
- [Configurações — Visão Geral (9 Abas)](configuracoes.md)
