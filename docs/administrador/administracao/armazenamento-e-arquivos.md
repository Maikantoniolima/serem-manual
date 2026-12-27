# Armazenamento e Arquivos

A **Aba 8 — Armazenamento e Arquivos** de **Administração → Configurações** reúne o monitoramento do disco oficial da aplicação no servidor (**Armazenamento no Servidor / cPanel**) e o módulo completo de **Backup Externo de Documentos** com suporte aos provedores **Cloudflare R2** e **Backblaze B2**.

## Como acessar

No menu lateral esquerdo, expanda **Administração → Configurações → Aba 8 — Armazenamento e Arquivos**. *(A reprodução estática `admin-configuracoes.html` contempla diretamente as abas Gerais, Integrações, E-mails e Segurança; esta página descreve todos os cartões e controles reais da Aba 8 sem inventar interface paralela).*

---

## 1. Armazenamento no Servidor / cPanel (Oficial e Principal)

O primeiro cartão exibe a saúde do armazenamento primário da aplicação:

- **Capacidade e uso:** barra percentual exibindo espaço utilizado, espaço total, volume livre e quantidade total de documentos armazenados.
- **Estado de gravação:** indica se o diretório privado está **`Gravável`** ou **`Somente Leitura`** (além da badge geral *Operacional*).
- **Separação entre discos:**
  - **Disco Privado (Documentos Confidenciais):** guarda laudos médicos, certidões de heteroidentificação, diplomas e documentos comprobatórios com acesso restrito autenticado e verificação por hash SHA-256.
  - **Disco Público (Publicações Oficiais):** armazena editais de abertura, cadernos de prova, gabaritos e atos públicos disponíveis para download direto pelos candidatos.

---

## 2. Backup Externo de Documentos (Cloudflare R2 e Backblaze B2)

O segundo cartão da Aba 8 gerencia a cópia de segurança dos documentos em nuvem compatível com S3, mantendo sempre os arquivos originais no servidor principal. Os dois provedores são exibidos lado a lado para configuração individual e compartilhando uma única política de sincronização, histórico e restauração:

### 2.1. Cloudflare R2

Campos do modal **Configurar Cloudflare R2**:

- **`Account ID (Cloudflare)`:** ao preencher, sugere automaticamente o endpoint HTTPS padrão da conta no R2.
- **`Nome do Bucket`** *(letras, números, hifens e pontos)* e **`Região`** (normalmente `auto`).
- **`Endpoint S3 (HTTPS)`:** URL base HTTPS do provedor, sem incluir o nome do bucket ao final.
- **`Prefixo de Armazenamento` (opcional):** pasta lógica para organizar os objetos dentro do bucket.
- **`Access Key ID`** e **`Secret Access Key`:** geradas em *Cloudflare → R2 → Manage R2 API Tokens* (leitura e gravação no bucket); **deixar o campo secreto em branco preserva a chave já gravada no banco**.
- **`Utilizar Path-Style Endpoint (Recomendado)`:** envia o bucket no caminho da URL para evitar falhas de certificado HTTPS quando o nome do bucket possui pontos.

!!! note "Cloudflare R2 (Backup) × Cloudflare CDN (Cache)"
    O **Cloudflare R2** configurado nesta aba cuida exclusivamente do backup externo de documentos e é totalmente independente da integração [Cloudflare CDN / Cache](cloudflare-cdn.md), configurada na Aba 3 (*Integrações*) para invalidação do cache do Portal Público.

### 2.2. Backblaze B2

Campos do modal **Configurar Backblaze B2**:

- **`Nome do Bucket`** e **`Região`** *(ex.: `us-east-005`, conforme indicado em Backblaze B2 → Buckets → Endpoint)*.
- **`Endpoint S3 (HTTPS)`:** URL base HTTPS compatível com S3 da região do bucket.
- **`Prefixo de Armazenamento` (opcional):** organização lógica dentro do bucket.
- **`Application Key ID`** e **`Application Key (Secreta)`:** geradas em *Backblaze → App Keys* com acesso restrito ao bucket de backup; **deixar em branco preserva a chave atual**.
- **`Utilizar Path-Style Endpoint (Recomendado)`:** opção avançada recomendada para compatibilidade HTTPS S3.

### 2.3. Status do Provedor de Backup Externo

| Status | Significado |
|---|---|
| `NAO_CONFIGURADO` | Nenhum parâmetro salvo ainda para o provedor. |
| `CONFIGURADO` | Parâmetros gravados, aguardando teste de conexão. |
| `TESTADO` | Conectividade validada com sucesso, pronto para ativação. |
| `ATIVO` | Backup externo ativo e operando conforme a política de carga. |
| `PAUSADO` | Envio automático temporariamente pausado por decisão administrativa. |
| `ERRO_CONEXAO` | Falha recente de comunicação externa; verifique credenciais, bucket e endpoint e refaça o teste. |

---

## 3. Controle de Carga, Execução e Restauração Isolada

- **Modo Econômico — Recomendado (`2 arq. / 20 MB`):** controla o impacto no servidor permitindo configurar **Frequência (`5` a `1440` min)**, **Máximo de arquivos por lote (`1` a `5`)**, **Máximo de MB por lote (`5` a `50`)** e janela horária (**Início janela** / **Fim janela**).
- **Ciclo do provedor:** botões **Configurar**, **Testar conexão**, **Ativar**, **Pausar**, **Retomar** e **Desativar** (preservando o histórico de objetos já enviados).
- **Ações operacionais:** **Executar backup agora**, **Iniciar proteção dos documentos existentes** *(quando houver documentos locais ainda não catalogados)*, **Verificar integridade**, **Ver histórico**, **Ver falhas** e **Reenfileirar falhas**.
- **Restauração Isolada:** permite buscar e restaurar/baixar um documento específico a partir do backup externo mediante **justificativa obrigatória** (mínimo de **5 caracteres**), com registro integral na [Auditoria](auditoria.md).

!!! warning "Escopo do Backup Externo vs. Backup do Banco MySQL"
    O Backup Externo gerenciado na Aba 8 protege **exclusivamente os documentos e arquivos** do sistema (comprovantes, PDFs e anexos). O **backup do banco de dados MySQL** é realizado automaticamente pela infraestrutura durante o processo de deploy/atualização e nas rotinas programadas do servidor — ambos são complementares e indispensáveis.

---

## Veja também

- [Configurações — Visão Geral](configuracoes.md)
- [Aba 7 — Automações e Agendamentos](automacoes-e-agendamentos.md)
- [Solução de problemas — Configurações, Backup e Permissões](../solucao-de-problemas/configuracoes-backup-e-permissoes.md)
- [Auditoria](auditoria.md)
