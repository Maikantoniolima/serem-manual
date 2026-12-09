# Comunicação, Relatórios e Portal

### E-mails na fila ficaram com status `FALHA` ou `INCERTO`

- **Status `FALHA`:** o provedor rejeitou ou não completou o envio. Verifique a saúde dos provedores em [Configurações → Integrações](../administracao/configuracoes.md) e, depois de normalizado, use **Reenviar Falhas** na aba **Falhas** de [E-mails e Campanhas](../portal-e-comunicacao/emails-e-campanhas.md).
- **Status `INCERTO`:** a conexão foi interrompida após a transmissão antes de receber confirmação do provedor. Por segurança contra envio duplicado, o sistema **nunca reenvia `INCERTO` automaticamente** — verifique com o provedor/destinatário se a mensagem chegou antes de reenviar manualmente.

### Candidato diz que não recebeu e-mail que aparece como `ACEITO`

- **Esclarecimento:** **`ACEITO`** significa que o provedor de envio recebeu e aceitou a mensagem para entrega, mas não garante entrega na caixa de entrada. Oriente o candidato a verificar **Spam / Lixo Eletrônico / Promoções** e conferir se o e-mail cadastrado na ficha está correto.

### Campanha bloqueada por exceder 5.000 destinatários ou erro de divergência de audiência

- **Limite de 5.000:** segmente a campanha por **Edital**, **Programa** ou **Status** para que cada lote fique dentro do limite de 5.000 destinatários.
- **Divergência (`audience_hash`):** entre a prévia e o disparo, o público ou a campanha mudou. Atualize a prévia da audiência e confirme o disparo novamente.

### Relatório em PDF cortou ou recusou exportação / Exportação Consolidada do BI com menos abas / CPF saiu mascarado

- **Limite de 500 linhas em PDF na Central e Apuração:** por desempenho e legibilidade, a exportação em PDF suporta até **500 linhas**. Para volumes maiores (até **15.000 linhas**), exporte em **XLSX** ou **CSV** na [Central de Relatórios](../relatorios/central-de-relatorios.md).
- **Limite de 2.500 inscrições em Resultados por Item:** na matriz item por item ([Resultados e Classificação por Item](../relatorios/resultados-por-item.md)), o teto por exportação é de **2.500 registros por edital** — utilize os filtros de **Programa** ou **Situação** para recortes acima desse volume.
- **Exportação Consolidada na Inteligência Gerencial (PDF vs. XLSX/CSV):** o escopo **Consolidado** em **PDF** inclui todas as abas permitidas ao perfil (até 10 abas), enquanto em **XLSX** e **CSV** exporta o pacote das **5 abas principais** (*Visão Geral*, *Programas*, *Instituições*, *Financeiro* e *Cotas*). Para baixar as abas de *Perfil dos Candidatos*, *Conversão*, *Desempenho Acadêmico*, *Eficiência Operacional* ou *Comparativo Histórico* em planilha, selecione a aba desejada individualmente.
- **CPF mascarado:** a exibição do CPF completo exige permissão sensível específica concedida ao seu usuário em [Configurações → Usuários e Permissões](../administracao/configuracoes.md).

### Publicação Oficial retornou aviso de alteração concorrente (`lock_version`) ou não permite criar `RETIFICACAO`

- **Alteração concorrente:** outro administrador modificou o mesmo documento enquanto a tela estava aberta. Recarregue a página para ver o estado mais recente antes de repetir a ação.
- **Erro ao criar `RETIFICACAO`:** o tipo `RETIFICACAO` exige vínculo obrigatório a uma publicação oficial que já esteja no status **`PUBLICADO`**.
