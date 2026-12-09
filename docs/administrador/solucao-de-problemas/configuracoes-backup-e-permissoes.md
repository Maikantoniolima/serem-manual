# Configurações, Backup e Permissões

### Um menu ou aba não aparece para o meu usuário

- **Causa:** o menu lateral e as abas internas do AREMAN são renderizados dinamicamente conforme o **perfil** (`ADMIN`, `OPERADOR`, `ANALISTA_RECURSOS`, `AVALIADOR`) e as **permissões RBAC** atribuídas à conta. Por exemplo, **Auditoria** é exclusiva de `ADMIN`, e abas financeiras/operacionais da **Inteligência Gerencial** exigem permissões analíticas específicas.
- **Como resolver:** solicite a um usuário `ADMIN` a revisão das permissões em [Configurações → Usuários e Permissões](../administracao/configuracoes.md).

### Sessão expirou rapidamente ou código 2FA não chegou

- **Sessão expirada:** o tempo de inatividade segue a política configurada em **Segurança e LGPD** (15, 30, 60 ou 120 minutos). Faça login novamente.
- **Código 2FA:** o envio utiliza **Reserva Prioritária** na fila de e-mails. Verifique a caixa de spam e, se persistir, peça a outro `ADMIN` para conferir o status dos provedores de e-mail em **Configurações → Integrações** e na aba **Falhas** de **E-mails e Campanhas**.

### Não consigo desativar ou excluir um usuário administrador

- **Causa:** trava de segurança do sistema. Você não pode desativar ou excluir a **própria conta**, nem desativar/excluir o **último administrador (`ADMIN`) ativo**.
- **Como resolver:** promova ou ative outra conta `ADMIN` antes de inativar a conta anterior.

### Backup Externo (Cloudflare R2 / Backblaze B2) está com status `ERRO_CONEXAO`

1. Acesse [Configurações → Armazenamento e Arquivos](../administracao/configuracoes.md).
2. Revise os parâmetros configurados do provedor externo e clique em **Testar Conexão** (se precisar interromper temporariamente enquanto valida o provedor, use **Pausar** e depois **Retomar**).
3. Assim que o status retornar para `TESTADO` / `ATIVO`, utilize **Reenfileirar Falhas** para reenviar os documentos que ficaram pendentes durante a indisponibilidade.
4. Lembre-se de que o Backup Externo protege **exclusivamente documentos e arquivos**; o **backup do banco de dados MySQL** ocorre automaticamente **durante o deploy/atualização** e rotinas do servidor.

### Alteração em processo publicado ou cronograma não refletiu no cache

- Acesse [Configurações → Saúde do Sistema](../administracao/configuracoes.md) → **Cache e Desempenho** e execute **Atualizar cache de cronograma**, **Reconstruir cache do processo** ou **Limpar entradas expiradas** conforme a alteração realizada.

### Não consigo excluir um Tipo de Documento

- **Causa:** o tipo de documento já está vinculado a algum edital, cota, critério curricular ou arquivo enviado por candidato.
- **Como resolver:** em [Tipos de Documentos](../administracao/tipos-de-documentos.md), altere o status do item para **`INATIVO`** em vez de excluí-lo. Isso impede novos vínculos preservando o histórico dos certames anteriores.
