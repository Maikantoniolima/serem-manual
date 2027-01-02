# PagBank / PagSeguro

O cartão **PagBank / PagSeguro** dentro de **Configurações → Aba 3 — Integrações** controla o gateway oficial de pagamentos do AREMAN em modo **Checkout Redirecionado (*Hosted Checkout*)**, responsável por processar taxas de inscrição via **PIX dinâmico**, **Boleto** e **Cartão de Crédito**.

Para explorar o cartão e a demonstração interativa da aba **Integrações**, acesse [Visão Geral das Integrações](integracoes.md).

---

## 1. Indicadores e Controles do Cartão PagBank

- **Status operacional dinâmico:** exibe **`Operacional`** (ativo e com credenciais válidas para o ambiente selecionado), **`Pendente`** (ativo sem token configurado), **`Desativado`** ou **`Chave Incompatível`** (`CHAVE_INCOMPATIVEL`, quando uma mudança de chave de criptografia no servidor impedir a leitura do token salvo e exigir novo salvamento).
- **Resumo rápido:** mostra o **Ambiente Ativo** (`Sandbox (Testes)` ou `Produção Oficial`), o status independente da presença de tokens para Sandbox e Produção e o estado da política de **Estornos via API** (desabilitada por padrão em produção).
- **Testar Conexão:** valida imediatamente as credenciais do ambiente ativo sem gerar cobranças reais para candidatos.
- **Pagamentos:** atalho direto para o módulo financeiro descritivo em [Pagamentos](../gestao-financeira/pagamentos.md).
- **Configurar:** abre o modal completo com **5 abas internas** (*Conexão*, *Boleto*, *Endereços*, *Estornos e Reembolsos* e *Testar*).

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

### 2.4. Aba 4 — Estornos e Reembolsos

Centraliza a governança administrativa da integração de estornos via API PagBank, mantendo **Sandbox** e **Produção** estritamente separados:

- **Isolamento entre Sandbox e Produção:** habilitar estornos via API em **Sandbox** não ativa movimentações em **Produção**. Ao alternar o ambiente do gateway para Produção, a política de Produção permanece **desabilitada por padrão** até homologação específica e habilitação explícita.
- **Continuidade do estorno manual:** mesmo quando a API de estornos estiver desabilitada, o registro de **estorno manual** permanece disponível em [Pagamentos](../gestao-financeira/pagamentos.md) para usuários autorizados.
- **Segunda alçada (segregação de funções):** quando habilitada para o ambiente, exige que solicitações de estorno (tanto via API quanto confirmações manuais) passem pela aprovação formal de um segundo operador autorizado distinto antes da execução/confirmação, com bloqueio de autoaprovação e imutabilidade dos parâmetros autorizados.
- **Modalidades e situação de homologação:**
  - **PIX:** suportado para estorno integral ou parcial (prazo documentado de até 90 dias, retorno à conta de origem);
  - **Cartão de Crédito:** suportado para estorno integral ou parcial (prazo documentado de até 350 dias, crédito na fatura do titular);
  - **Boleto Bancário:** mantido bloqueado como **`Não homologado`** até homologação específica; a simples seleção em interface não permite habilitar operações reais de boleto na API — utilize o fluxo de estorno manual autorizado.
- **Verificação segura de conectividade (somente leitura):** o botão **Testar conectividade** realiza apenas consulta de autenticação de credenciais (sem jamais acionar `POST /charges/{charge_id}/cancel` ou gerar movimentação financeira) e **não declara nenhuma modalidade homologada** isoladamente.
- **Última autorização registrada e Histórico de autorizações:** a aba exibe de forma compacta o responsável, data/horário (`America/Manaus`), ambiente, alteração realizada e justificativa da política vigente (com expansão sob demanda para justificativas extensas), além do botão **Histórico de autorizações**, que consulta sob demanda a trilha imutável de auditoria com paginação e filtro por ambiente (sem jamais expor senhas ou tokens).
- **Formulário condicional de autorização crítica e descarte de alterações:** a caixa de reautenticação, justificativa obrigatória e confirmação explícita permanece **oculta** enquanto não houver modificações pendentes na política selecionada, sendo exibida automaticamente apenas quando o administrador altera algum parâmetro crítico (habilitação da API, 2ª alçada ou modalidades). Caso desista ou reverta os campos para o valor vigente, o botão **Descartar alterações** restaura a política persistida sem gravar nada no banco. Ao aplicar a política, o resumo é atualizado, a senha é limpa e o formulário é recolhido automaticamente.
- **Independência entre Política de Estornos e Configurações Gerais:** o botão **Aplicar Política de Estornos** persiste exclusivamente as regras críticas de estorno do ambiente selecionado (com bloqueio contra gravações redundantes sem alteração efetiva e controle de concorrência), enquanto **Salvar Configurações** (no rodapé) salva apenas as abas gerais (*Conexão*, *Boleto* e *Endereços*) sem jamais contornar a reautenticação exigida para estornos. O rodapé diferencia claramente alterações pendentes em configurações gerais das alterações pendentes na política de estornos, e a troca entre Sandbox e Produção com edições pendentes exige confirmação de descarte.
- **Permissão e segurança para alterações críticas:** exige a permissão granular **`pagamentos.estornos.configurar_api`** (usuários sem essa permissão visualizam a aba e o histórico em modo somente leitura), além de **reautenticação por senha**, **justificativa obrigatória** e **confirmação explícita**, gravando integralmente usuário, data/horário, ambiente, estado anterior, estado posterior, campos modificados e justificativa na [Auditoria](auditoria.md).

!!! warning "API de estornos desabilitada por padrão em Produção"
    A habilitação de estornos via API em Produção permanece condicionada à conclusão prévia da homologação controlada em **Sandbox** e à autorização administrativa formal.

### 2.5. Aba 5 — Testar

Executa teste controlado de comunicação e autenticação com a API do PagBank para o ambiente selecionado (Sandbox ou Produção) e apresenta o diagnóstico diretamente no modal antes de salvar ou concluir a operação.

---

## Veja também

- [Aba 3 — Visão Geral das Integrações](integracoes.md)
- [Pagamentos e Conciliação](../gestao-financeira/pagamentos.md)
- [Solução de problemas — Financeiro e Isenções](../solucao-de-problemas/financeiro-e-isencoes.md)
