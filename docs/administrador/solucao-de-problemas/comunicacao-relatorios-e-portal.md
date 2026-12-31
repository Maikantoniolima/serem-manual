# Comunicação, Relatórios e Portal

### E-mails na fila ficaram com status `FALHA`, `INCERTO` ou aviso de IP não autorizado

- **Status `FALHA`:** o provedor rejeitou ou não completou o envio antes do aceite. Confira o motivo nos detalhes, revise os provedores em [Configurações → Aba 3 — Integrações](../administracao/integracoes.md) e [SendPulse — Conexão, Bloqueios e Circuit Breaker](../administracao/provedores-de-email.md) (ou [SMTP Padrão](../administracao/smtp-padrao.md)) e, somente depois de corrigir a causa, acione **Retomar** na aba **Falhas e Incertos**.
- **IP do servidor não autorizado no SendPulse:** bloqueio estrutural com suspensão de **300 segundos** e **bloqueio de failover automático**. Regularize o IP autorizado no painel SendPulse (*SMTP Basic* / *API Restricted access*) e valide em **Testar Conexão** antes de processar a fila.
- **Status `INCERTO`:** timeout ou interrupção após início da transmissão. Por proteção antiduplicidade, o sistema **bloqueia reenvio automático, failover e o botão Retomar** — utilize **Atualizar eventos do provedor** e consulte o painel SendPulse antes de qualquer nova ação.
- Confira os **30 cenários completos de diagnóstico e os 8 checklists operacionais** em [Procedimentos — Comunicação](procedimentos/comunicacao.md).

### Alerta "Processamento temporariamente indisponível" e botões desabilitados na fila

- **Causa:** existe uma atualização estrutural pendente no banco de dados do módulo de comunicação.
- **Comportamento esperado:** os botões **Processar Fila**, **Enviar** individual e **Reprocessar** são bloqueados preventivamente tanto na interface quanto no servidor, enquanto consultas, filtros e visualização de detalhes continuam disponíveis. A normalização ocorre automaticamente assim que a equipe técnica concluir a atualização pendente do sistema.

### Candidato diz que não recebeu e-mail que aparece como `ACEITO`

- **Esclarecimento:** **`ACEITO`** significa que o provedor de envio recebeu e aceitou a mensagem para transmissão, mas não garante entrega na caixa de entrada. Consulte a coluna **Confirmação de Entrega** e os detalhes do envio (eventos via webhook/API SendPulse ou [monitoramento de entrega opcional do SMTP Padrão](../administracao/smtp-padrao.md#2-monitoramento-de-entrega-opcional), atualizáveis em **Atualizar eventos do provedor**), diferencie falhas de infraestrutura/limites do servidor de endereços inexistentes e oriente o candidato a verificar **Spam / Lixo Eletrônico / Promoções** e confirmar o e-mail cadastrado. Mesmo **Entrega confirmada** não comprova leitura humana nem presença na caixa de entrada principal.

### Campanha bloqueada por exceder 5.000 destinatários ou erro de divergência de audiência

- **Limite de 5.000:** segmente a campanha combinando **Processo Seletivo**, **Edital** ou **Status da Inscrição** para que cada lote fique dentro do limite de 5.000 destinatários (campanhas atuais não possuem filtro por Instituição ou Programa isolado).
- **Divergência (`audience_hash`):** entre a prévia e o disparo, o público ou a campanha mudou. Atualize a prévia da audiência na Etapa 2 e confirme o disparo novamente.

> **Cotas, Reserva Prioritária e Rastreamento:** caso ocorra acúmulo de campanhas enquanto códigos 2FA continuam saindo (ou travamento diário às 20h00 de Manaus / 00h00 UTC), consulte [Cotas e Reserva Prioritária](../administracao/cotas-e-reserva-prioritaria.md), [Webhook e Rastreamento](../administracao/webhook-e-rastreamento.md) e [Procedimentos — Comunicação](procedimentos/comunicacao.md).

### Relatório em PDF cortou ou recusou exportação / Exportação Consolidada do BI com menos abas / CPF saiu mascarado

- **Limite de 500 linhas em PDF na Central e Apuração:** por desempenho e legibilidade, a exportação em PDF suporta até **500 linhas**. Para volumes maiores (até **15.000 linhas**), exporte em **XLSX** ou **CSV** na [Central de Relatórios](../relatorios/central-de-relatorios.md).
- **Limite de 2.500 inscrições em Resultados por Item:** na matriz item por item ([Resultados e Classificação por Item](../relatorios/resultados-por-item.md)), o teto por exportação é de **2.500 registros por edital** — utilize os filtros de **Programa** ou **Situação** para recortes acima desse volume.
- **Exportação Consolidada na Inteligência Gerencial (PDF vs. XLSX/CSV):** o escopo **Consolidado** em **PDF** inclui todas as abas permitidas ao perfil (até 10 abas), enquanto em **XLSX** e **CSV** exporta o pacote das **5 abas principais** (*Visão Geral*, *Programas*, *Instituições*, *Financeiro* e *Cotas*). Para baixar as abas de *Perfil dos Candidatos*, *Conversão*, *Desempenho Acadêmico*, *Eficiência Operacional* ou *Comparativo Histórico* em planilha, selecione a aba desejada individualmente.
- **CPF mascarado:** a exibição do CPF completo exige permissão sensível específica concedida ao seu usuário em [Configurações → Usuários e Permissões](../administracao/configuracoes.md).

### Publicação Oficial retornou aviso de alteração concorrente (`lock_version`) ou não permite criar `RETIFICACAO`

- **Alteração concorrente:** outro administrador modificou o mesmo documento enquanto a tela estava aberta. Recarregue a página para ver o estado mais recente antes de repetir a ação.
- **Erro ao criar `RETIFICACAO`:** o tipo `RETIFICACAO` exige vínculo obrigatório a uma publicação oficial que já esteja no status **`PUBLICADO`**.
