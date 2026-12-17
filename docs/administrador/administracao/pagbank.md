# PagBank / PagSeguro (Aba 3 — Integrações)

O cartão **PagBank / PagSeguro** dentro de **Configurações → Aba 3 — Integrações** controla o gateway oficial de pagamentos do AREMAN em modo **Checkout Redirecionado (*Hosted Checkout*)**, responsável por processar taxas de inscrição via **PIX dinâmico**, **Boleto** e **Cartão de Crédito**.

Para explorar o cartão e a demonstração interativa da aba **Integrações**, acesse [Visão Geral das Integrações](integracoes.md).

---

## 1. Indicadores e Controles do Cartão PagBank

- **Status operacional dinâmico:** exibe **`Operacional`** (ativo e com credenciais válidas para o ambiente selecionado), **`Pendente`** (ativo sem token configurado), **`Desativado`** ou **`Chave Incompatível`** (`CHAVE_INCOMPATIVEL`, quando uma mudança de chave de criptografia no servidor impedir a leitura do token salvo e exigir novo salvamento).
- **Resumo rápido:** mostra o **Ambiente Ativo** (`Sandbox (Testes)` ou `Produção Oficial`) e o status independente da presença de tokens para Sandbox e Produção.
- **Testar Conexão:** valida imediatamente as credenciais do ambiente ativo sem gerar cobranças reais para candidatos.
- **Pagamentos:** atalho direto para o módulo financeiro descritivo em [Pagamentos](../gestao-financeira/pagamentos.md).
- **Configurar:** abre o modal completo com **4 abas internas** (*Conexão*, *Boleto*, *Endereços* e *Testar*).

---

## 2. Abas do Modal Configurar PagBank

### 2.1. Aba 1 — Conexão

- **Ativar integração (*Ligado / Desligado*):** chave no cabeçalho do modal para habilitar ou suspender o gateway.
- **Ambiente ativo:** seleção exclusiva entre **`Sandbox (testes)`** (cobranças simuladas sem movimentação financeira) e **`Produção`** (cobranças reais das inscrições).
- **Tokens de acesso (Bearer):** campos independentes para **Token Sandbox** e **Token Produção**, armazenados de forma criptografada no MySQL (nunca voltam a ser exibidos após salvos):
  - Deixar o campo fechado preserva o token já configurado;
  - Clique em **Substituir** para colar um novo token ou **Remover** (com confirmação) para apagar o token do ambiente desejado.

### 2.2. Aba 2 — Boleto

- **Vencimento padrão do boleto:** escolha entre **`D+1`** (`1 dia corrido`), **`D+2`** (`2 dias corridos` — padrão) ou **`D+3`** (`3 dias corridos`) para novos processos seletivos.
- **Regra fixa de prazo:** o boleto nunca recebe vencimento posterior ao prazo final de pagamento definido no cronograma do processo. Cada certame pode ajustar seu prazo individualmente durante o cadastro.
- **Emissão direta de boletos (API de Pedidos — Avançado):** opção para emitir boletos com data de vencimento exata (`due_date`) via API de Pedidos sem passar pela etapa de seleção do checkout do PagBank *(PIX e cartão permanecem no Checkout Hosted)*. O sistema exige atenção redobrada antes de ligar esse modo em **Produção**, recomendando homologação prévia no **Sandbox**.

### 2.3. Aba 3 — Endereços

Exibe as duas URLs pré-determinadas pelo domínio oficial do AREMAN em modo somente leitura com botão **Copiar** (não editáveis manualmente para evitar divergências de retorno):

- **Webhook (notificações de pagamento):** endereço pelo qual o PagBank notifica confirmações e alterações de cobrança.
- **URL de retorno:** endereço para onde o candidato é redirecionado ao concluir o pagamento no PagBank.

!!! warning "Domínio oficial antes da Produção"
    Antes de ativar o ambiente de **Produção**, confirme que o sistema opera no domínio público oficial com HTTPS ativo para que notificações de webhook e URLs de retorno funcionem sem bloqueio.

### 2.4. Aba 4 — Testar

Executa teste controlado de comunicação e autenticação com a API do PagBank para o ambiente selecionado (Sandbox ou Produção) e apresenta o diagnóstico diretamente no modal antes de salvar ou concluir a operação.

---

## Veja também

- [Aba 3 — Visão Geral das Integrações](integracoes.md)
- [Pagamentos e Conciliação](../gestao-financeira/pagamentos.md)
- [Solução de problemas — Financeiro e Isenções](../solucao-de-problemas/financeiro-e-isencoes.md)
