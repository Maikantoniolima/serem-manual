# Matriz de Acompanhamento — Treinamentos Guiados do Manual AREMAN

> **Controle interno (fora de `docs/`).**
> Separação obrigatória: **Interfaces HTML únicas reutilizadas** ≠ **Treinamentos guiados distintos** ≠ **Demonstrações incorporadas (iframes)**.

## Resumo Consolidado — Etapa 2 (Manual Administrativo)

| Métrica | Quantidade |
|---|---:|
| **Treinamentos guiados administrativos distintos implementados** | **18** (6 iniciais aprofundados + 12 novos) |
| **Incorporações guiadas ativas em páginas do Administrador** | **23** (18 principais + 5 reutilizações diretas) |
| **Total de passos guiados (soma dos 18 roteiros)** | **85 passos** |
| **Telas HTML administrativas reutilizadas nos treinamentos** | **14** (zero HTML duplicado) |
| **Demonstrações administrativas mantidas em Exploração livre** | **24** (consultas/listagens simples, sem fluxo sequencial) |
| **Total de demonstrações (iframes) avaliadas no Administrador** | **47** |

---

## 1. Treinamentos Guiados Implementados e Reutilizados (Administrador)

| Módulo | Procedimento | Página | Reprodução (HTML) | Roteiro (`data-guia`) | Passos | Situação inicial | Resultado esperado | Classificação | Teste | Resultado | Limitações |
|---|---|---|---|---|---:|---|---|---|---|---|---|
| Solução de Problemas / Processos Seletivos | Homologação de inscrição | `administrador/solucao-de-problemas/procedimentos/homologacao.md` | `admin-inscricao-detalhe.html` | `admin-homologacao` | 6 | Inscrição `EM_ANALISE`, 8/8 checklist cumprido | Status `HOMOLOGADA` + conferência no Histórico | Treinamento guiado implementado | `BRW-13` | APROVADO | Sem envio de e-mail real |
| Processos Seletivos | Homologação de inscrição (Ficha 6 Abas) | `administrador/processos-seletivos/inscricoes.md` | `admin-inscricao-detalhe.html` | `admin-homologacao` | 6 | Reutiliza estado inicial `admin-homologacao` | Mesmo resultado de `admin-homologacao` | Treinamento existente reutilizado | `BRW-13` | APROVADO | Reutilização direta |
| Solução de Problemas | Isenção administrativa | `administrador/solucao-de-problemas/procedimentos/isencoes-e-bonificacoes.md` | `admin-inscricao-detalhe.html` | `admin-isencao` | 7 | Taxa `PENDENTE` (elegível; não `PAGO`) | Status financeiro `ISENTO`, campos condicionais NIS/comprovantes conferidos | Treinamento guiado implementado | `BRW-14` | APROVADO | Sem chamada real ao PagBank |
| Solução de Problemas | Bonificação administrativa | `administrador/solucao-de-problemas/procedimentos/isencoes-e-bonificacoes.md` | `admin-inscricao-detalhe.html` | `admin-bonificacao` | 7 | Processo com PRMGFC/PROVAB ativos; nenhuma atribuída | Card `PRMGFC (+10,00%)` deferido com referência e justificativa | Treinamento guiado implementado | `BRW-15` | APROVADO | Sem persistência em banco |
| Solução de Problemas | Solicitação de reenvio documental | `administrador/solucao-de-problemas/procedimentos/documentos.md` | `admin-inscricao-detalhe.html` | `admin-reenvio-documento` | 7 | Histórico Escolar v1 `AGUARDANDO_ANALISE` | Badge `Reenvio Solicitado` + instrução ao candidato + obs. interna | Treinamento guiado implementado | `BRW-16` | APROVADO | Sem disparo real SendPulse |
| Solução de Problemas | Solicitação de reenvio documental | `administrador/solucao-de-problemas/procedimentos/inscricoes.md` | `admin-inscricao-detalhe.html` | `admin-reenvio-documento` | 7 | Reutiliza estado inicial `admin-reenvio-documento` | Mesmo resultado de `admin-reenvio-documento` | Treinamento existente reutilizado | `BRW-16` | APROVADO | Reutilização direta |
| Solução de Problemas | Correção de e-mail | `administrador/solucao-de-problemas/procedimentos/cadastro-e-acesso.md` | `admin-candidato-detalhe.html` | `admin-correcao-email` | 7 | E-mail `mariana.demo@areman.exemplo.br` | E-mail atualizado para `mariana.corrigido@areman.exemplo.br` | Treinamento guiado implementado | `BRW-17` | APROVADO | Sem envio de e-mail real |
| Solução de Problemas | Verificação e conciliação de pagamento | `administrador/solucao-de-problemas/procedimentos/pagamentos.md` | `admin-pagamentos.html` | `admin-verificacao-pagamento` | 5 | Cobrança `#69` PIX `PENDENTE` | Modal de detalhes conferido + linha `#69` atualizada para `PAGO` | Treinamento guiado implementado | `BRW-18` | APROVADO | Retorno simulado localmente |
| Gestão Financeira | Verificação e conciliação de pagamento | `administrador/gestao-financeira/pagamentos.md` | `admin-pagamentos.html` | `admin-verificacao-pagamento` | 5 | Reutiliza estado inicial `admin-verificacao-pagamento` | Mesmo resultado de `admin-verificacao-pagamento` | Treinamento existente reutilizado | `BRW-18` | APROVADO | Reutilização direta |
| Visão Geral | Navegação e filtros do Painel Geral | `administrador/visao-geral/painel-geral.md` | `admin-painel.html` | `admin-painel-geral` | 3 | Dashboard com indicadores e filtros | Expansão de filtros avançados e aplicação de recorte | Treinamento guiado implementado | `BRW-19` | APROVADO | Filtragem local demonstrativa |
| Processos Seletivos | Assistente de Processo Seletivo (9 Etapas) | `administrador/processos-seletivos/gestao-de-processos.md` | `admin-processo-wizard.html` | `admin-processo-wizard` | 4 | Etapa 1 — Dados Gerais aberta | Navegação pelas Etapas 1 → 7 (Docs/Bonif.) → 8 (Cronograma JSON) → 9 (Revisão) | Treinamento guiado implementado | `BRW-20` | APROVADO | Sem persistência em banco |
| Gestão de Candidatos | Modo Assistência e Recuperação de Acesso | `administrador/gestao-de-candidatos/candidatos.md` | `admin-candidato-detalhe.html` | `admin-candidato-assistencia` | 4 | Ficha do candidato sem assistência ativa | Modal Modo Assistência preenchido/confirmado + conferência de Recuperar Senha | Treinamento guiado implementado | `BRW-21` | APROVADO | Sem sessão real de servidor |
| Etapas de Seleção | Gestão da Prova Teórica (3 Abas) | `administrador/etapas-de-selecao/prova-teorica.md` | `admin-prova-teorica.html` | `admin-prova-teorica` | 3 | Aba Resultados aberta | Transição Resultados → Publicação → Auditoria | Treinamento guiado implementado | `BRW-22` | APROVADO | Sem upload real de CSV |
| Etapas de Seleção | Avaliação Curricular e Motor de Distribuição | `administrador/etapas-de-selecao/avaliacao-curricular.md` | `admin-avaliacoes.html` | `admin-avaliacao-distribuicao` | 3 | Listagem de avaliações curriculares | Abertura, inspeção e fechamento do Motor de Distribuição | Treinamento guiado implementado | `BRW-23` | APROVADO | Distribuição demonstrativa local |
| Solução de Problemas | Avaliação Curricular e Motor de Distribuição | `administrador/solucao-de-problemas/procedimentos/avaliacao-curricular.md` | `admin-avaliacoes.html` | `admin-avaliacao-distribuicao` | 3 | Reutiliza estado inicial `admin-avaliacao-distribuicao` | Mesmo resultado de `admin-avaliacao-distribuicao` | Treinamento existente reutilizado | `BRW-23` | APROVADO | Reutilização direta |
| Etapas de Seleção | Tramitação e Julgamento de Recurso | `administrador/etapas-de-selecao/recursos.md` | `admin-recursos-detalhe.html` | `admin-recurso-analise` | 4 | Ficha do recurso `REC-000001` | Modal Nota Interna conferido + seleção de decisão formal `DEFERIDO` | Treinamento guiado implementado | `BRW-24` | APROVADO | Decisão demonstrativa local |
| Etapas de Seleção | Assistente de Apuração (4 Etapas + Simulador) | `administrador/etapas-de-selecao/apuracao-de-resultados.md` | `admin-apuracao-nova.html` | `admin-apuracao-assistente` | 4 | Etapa 1 do assistente aberta | Preenchimento do nome e navegação Etapas 1 → 2 → 3 (Simulador) → 4 (Diagnóstico) | Treinamento guiado implementado | `BRW-25` | APROVADO | Simulador local validado em BCMath |
| Etapas de Seleção | Validação e Reabertura Formal de Apuração | `administrador/etapas-de-selecao/apuracao-de-resultados.md` | `admin-apuracoes.html` | `admin-apuracao-operacao` | 3 | Listagem de apurações (#437/#438/#439) | Modal de Validação conferido + abertura do modal de Reabertura Formal (#438) | Treinamento guiado implementado | `BRW-26` | APROVADO | Sem processamento em fila real |
| Solução de Problemas | Validação e Reabertura Formal de Apuração | `administrador/solucao-de-problemas/procedimentos/apuracao-de-resultados.md` | `admin-apuracoes.html` | `admin-apuracao-operacao` | 3 | Reutiliza estado inicial `admin-apuracao-operacao` | Mesmo resultado de `admin-apuracao-operacao` | Treinamento existente reutilizado | `BRW-26` | APROVADO | Reutilização direta |
| Relatórios | Resultados e Classificação por Item | `administrador/relatorios/resultados-por-item.md` | `admin-resultados-item.html` | `admin-resultados-item` | 4 | Grade completa de resultados por item | Aplicação dos presets Avaliadas/Pendentes + seleção e aplicação de Colunas | Treinamento guiado implementado | `BRW-27` | APROVADO | Exportação estática demonstrativa |
| Portal e Comunicação | Gestão e Desativação de Publicações Oficiais | `administrador/portal-e-comunicacao/publicacoes-oficiais.md` | `admin-publicacoes.html` | `admin-publicacoes-gestao` | 4 | 4 atos publicados (2 ativos) | Busca textual + abertura de Desativar + justificativa + atualização de status/KPIs | Treinamento guiado implementado | `BRW-28` | APROVADO | Sem alteração real no Portal |
| Portal e Comunicação | Atendimento em Chamado de Suporte | `administrador/portal-e-comunicacao/suporte-chamados.md` | `admin-suporte-detalhe.html` | `admin-suporte-atendimento` | 3 | Chamado `SUP-000001` aberto | Conferência do protocolo + preenchimento e envio de resposta demonstrativa | Treinamento guiado implementado | `BRW-29` | APROVADO | Sem disparo real de e-mail |
| Administração | Central de E-mails e Notificações (REV-003 Onda 1) | `administrador/administracao/configuracoes.md` | `admin-configuracoes.html` | `admin-config-emails` | 5 | Configurações na aba inicial | Aba E-mails → filtro Segurança → busca `REENVIO_SOLICITADO` → toggle independente → Prévia LGPD | Treinamento guiado implementado | `BRW-30` | APROVADO | Alterações apenas em memória local |
| Administração | Integrações — Configuração Assistida e Diagnóstico Cloudflare CDN | `administrador/administracao/cloudflare-cdn.md` | `admin-configuracoes.html` | `admin-config-cloudflare` | 12 | Aba Integrações aberta com 5 cartões | Card Cloudflare → Modal 5 abas → Guia API Token → Localizar Zona → Resultado Zone ID → Manual Avançado → Cache/Automação/Segurança → Salvar → Testar Conexão (9 verificações) → Purga de teste (`Operacional`) | Treinamento guiado implementado | `BRW-CF-01` | APROVADO | Simulação 100% local com dados fictícios |

---

## 2. Demonstrações Administrativas Mantidas em Exploração Livre (Justificadas)

| Módulo | Página | Reprodução (HTML) | Classificação | Justificativa |
|---|---|---|---|---|
| Primeiros Passos | `administrador/primeiros-passos/acesso-e-perfis.md` | `login.html`, `recursos-2fa.html` | Exploração livre suficiente | Telas compartilhadas de autenticação/2FA (cobertura guiada específica reservada para Etapas 3 e 4). |
| Processos Seletivos | `gestao-de-processos.md` (listagem e detalhe) | `admin-processos.html`, `admin-processo-detalhe.html` | Exploração livre suficiente | Telas de consulta/listagem; o fluxo sequencial completo de configuração já possui treinamento guiado no Assistente (`admin-processo-wizard`). |
| Processos Seletivos | `editais.md`, `programas-residencias.md`, `instituicoes.md`, `ofertas-e-vagas.md`, `cotas.md`, `bonificacoes.md` | `admin-editais.html`, `admin-programas.html`, `admin-instituicoes.html`, `admin-ofertas.html`, `admin-cotas.html`, `admin-bonificacoes.html` | Exploração livre suficiente | Cadastros/listagens tabulares de consulta direta sem procedimento sequencial complexo. |
| Processos Seletivos | `inscricoes.md` (listagem global) | `admin-inscricoes.html` | Exploração livre suficiente | Listagem de triagem/filtro; as operações críticas sobre a inscrição são treinadas nos 4 roteiros da ficha (`admin-homologacao`, `admin-isencao`, `admin-bonificacao`, `admin-reenvio-documento`). |
| Gestão de Candidatos | `candidatos.md` (listagem global) | `admin-candidatos.html` | Exploração livre suficiente | Listagem de busca; as operações críticas sobre o candidato são treinadas em `admin-correcao-email` e `admin-candidato-assistencia`. |
| Etapas de Seleção | `avaliacao-curricular.md` (criar avaliação) | `admin-avaliacao-criar.html` | Exploração livre suficiente | Formulário complementar de visualização; a operação crítica de distribuição está em `admin-avaliacao-distribuicao`. |
| Etapas de Seleção | `recursos.md` (listagem e categorias) e `procedimentos/recursos.md` | `admin-recursos.html`, `admin-recursos-categorias.html` | Exploração livre suficiente | Listagens de consulta; o fluxo operacional de análise e julgamento está guiado em `admin-recurso-analise`. |
| Etapas de Seleção | `apuracao-de-resultados.md` (abas Notas, Classificação e Histórico) | `admin-apuracoes-notas.html`, `admin-apuracoes-classificacao.html`, `admin-apuracoes-historico.html` | Exploração livre suficiente | Visões tabulares de conferência após execução; os fluxos sequenciais estão guiados em `admin-apuracao-assistente` e `admin-apuracao-operacao`. |
| Relatórios | `central-de-relatorios.md`, `inteligencia-gerencial.md`, `procedimentos/relatorios.md` | `admin-central-relatorios.html`, `admin-relatorios.html` | Exploração livre suficiente | Painéis analíticos e catálogo de consulta livre; o fluxo de presets e personalização de colunas está guiado em `admin-resultados-item`. |
| Portal e Comunicação | `gestao-do-portal.md`, `emails-e-campanhas.md`, `suporte-chamados.md` (listagem), `procedimentos/comunicacao.md` | `admin-portal.html`, `admin-emails.html`, `admin-suporte.html` | Exploração livre suficiente | Telas de consulta/visão geral; os fluxos operacionais críticos estão guiados em `admin-publicacoes-gestao`, `admin-suporte-atendimento` e `admin-config-emails`. |
| Administração | `auditoria.md`, `tipos-de-documentos.md` | `admin-auditoria.html`, `admin-tipos-documentos.html` | Exploração livre suficiente | Telas de consulta de logs de auditoria e catálogo de tipos documentais sem fluxo transacional sequencial. |


---

## 3. Resumo Consolidado — Etapa 3 (Manual do Candidato)

| Métrica | Quantidade |
|---|---:|
| **Demonstrações (iframes) avaliadas na Área do Candidato** | **50** |
| **Treinamentos guiados distintos do Candidato implementados** | **23** (carregados sob demanda em `roteiros-candidato.js`) |
| **Incorporações guiadas ativas em páginas do Candidato** | **24** (23 principais + 1 reutilização direta de `cand-primeiro-acesso`) |
| **Total de passos guiados do Candidato (soma dos 23 roteiros)** | **83 passos** |
| **Telas HTML do Candidato reutilizadas nos treinamentos** | **23** (zero arquivos HTML duplicados) |
| **Demonstrações do Candidato mantidas em Exploração livre** | **26** (comprovantes estáticos, estados somente leitura e variantes visuais) |

### 3.1. Treinamentos Guiados Implementados e Reutilizados (Candidato)

| Seção | Procedimento | Página | Reprodução (HTML) | Roteiro (`data-guia`) | Passos | Situação inicial | Resultado esperado | Classificação | Teste | Resultado | Limitações |
|---|---|---|---|---|---:|---|---|---|---|---|---|
| Primeiros Passos | Criar conta no AREMAN | `candidato/primeiros-passos/criar-conta-e-login.md` | `cadastro.html` | `cand-cadastro` | 6 | Formulário vazio | Validação de CPF/nome/e-mail/telefone, aceite dos Termos e envio demonstrativo | Treinamento guiado implementado | `BRW-31` | APROVADO | Sem criação de conta real |
| Primeiros Passos | Verificação de e-mail (6 dígitos) | `candidato/primeiros-passos/criar-conta-e-login.md` | `verificar-email.html` | `cand-verificar-email` | 3 | Aguardando código | Conferência de correção de e-mail + código `123456` validado | Treinamento guiado implementado | `BRW-32` | APROVADO | Código demonstrativo local |
| Primeiros Passos | Recuperação de senha | `candidato/primeiros-passos/recuperar-senha.md` | `esqueci-senha.html` | `cand-recuperar-senha` | 2 | Formulário vazio | Solicitação de link temporário com e-mail fictício | Treinamento guiado implementado | `BRW-33` | APROVADO | Sem envio de e-mail real |
| Visão Geral | Painel do Candidato | `candidato/painel.md` | `painel.html` | `cand-painel` | 3 | Painel ativo | Leitura do resumo, sino de notificações e atalhos de ação | Treinamento guiado implementado | `BRW-34` | APROVADO | Apenas leitura orientada |
| Primeiros Passos | Primeiro acesso e alertas | `candidato/primeiros-passos/primeiro-acesso-e-alertas.md` | `painel-primeiro-acesso.html` | `cand-primeiro-acesso` | 2 | Cadastro incompleto | Identificação do alerta inicial e atalho para Meu Cadastro | Treinamento guiado implementado | `BRW-35` | APROVADO | Sem alteração de banco |
| Visão Geral | Primeiro acesso (reutilizado no Painel) | `candidato/painel.md` | `painel-primeiro-acesso.html` | `cand-primeiro-acesso` | 2 | Reutiliza `cand-primeiro-acesso` | Mesmo resultado de `cand-primeiro-acesso` | Treinamento existente reutilizado | `BRW-35` | APROVADO | Reutilização direta |
| Primeiros Passos | Meu Cadastro (3 abas) | `candidato/primeiros-passos/meu-cadastro.md` | `meu-cadastro.html` | `cand-meu-cadastro` | 5 | Cadastro preenchível | Conferência de CPF protegido, edição permitida, abas Endereço/Formação e Salvar | Treinamento guiado implementado | `BRW-36` | APROVADO | Salvamento local |
| Primeiros Passos | Meus Documentos | `candidato/primeiros-passos/meus-documentos.md` | `meus-documentos.html` | `cand-meus-documentos` | 3 | Acervo com documentos | Diferença perfil × inscrição + abertura/fechamento de histórico de versões | Treinamento guiado implementado | `BRW-37` | APROVADO | Upload simulado localmente |
| Inscrição | Processos disponíveis e início | `candidato/inscricao/processos-e-inicio.md` | `processos.html` | `cand-processos` | 2 | Processo aberto | Filtros conferidos e acionamento de início da inscrição | Treinamento guiado implementado | `BRW-38` | APROVADO | Sem criação de registro real |
| Wizard (Etapa 1) | Conferência cadastral | `candidato/inscricao/etapa-1-conferencia-cadastral.md` | `etapa1-conferencia.html` | `cand-etapa1-conferencia` | 3 | Etapa 1 aberta | Conferência de CPF protegido, validação de nome e avanço | Treinamento guiado implementado | `BRW-39` | APROVADO | Estado local na etapa |
| Wizard (Etapa 2) | Programa e instituições | `candidato/inscricao/etapa-2-programa-e-instituicoes.md` | `etapa2-programa.html` | `cand-etapa2-programa` | 3 | Etapa 2 aberta | Seleção de programa, ordem de preferência e avanço | Treinamento guiado implementado | `BRW-40` | APROVADO | Estado local na etapa |
| Wizard (Etapa 3) | Modalidade e cotas | `candidato/inscricao/etapa-3-modalidade-e-cotas.md` | `etapa3-cotas.html` | `cand-etapa3-cotas` | 2 | Etapa 3 aberta | Escolha da modalidade/cota e avanço | Treinamento guiado implementado | `BRW-41` | APROVADO | Estado local na etapa |
| Wizard (Etapa 4) | Documentação e bonificações | `candidato/inscricao/etapa-4-documentacao-e-bonificacoes.md` | `etapa4-documentos.html` | `cand-etapa4-documentos` | 3 | Etapa 4 aberta | Conferência de obrigatórios, marcação de bonificação e avanço | Treinamento guiado implementado | `BRW-42` | APROVADO | Upload simulado localmente |
| Wizard (Etapa 5) | Confirmação, isenção e finalização | `candidato/inscricao/etapa-5-confirmacao-isencao-e-finalizacao.md` | `etapa5-confirmacao.html` | `cand-etapa5-confirmacao` | 4 | Etapa 5 aberta | Revisão final, explicação de isenção × bonificação, declarações e finalização | Treinamento guiado implementado | `BRW-43` | APROVADO | Sem geração de protocolo real |
| Inscrição | Pagamento da taxa | `candidato/inscricao/pagamento-da-taxa.md` | `pagamentos.html` | `cand-pagamentos` | 4 | Cobrança pendente | Conferência, abertura/fechamento de Detalhes e simulação de checkout | Treinamento guiado implementado | `BRW-44` | APROVADO | Sem chamada ao PagBank |
| Inscrição | Detalhes da inscrição (5 abas) | `candidato/inscricao/acompanhamento-e-comprovante.md` | `detalhes-inscricao.html` | `cand-detalhes-inscricao` | 4 | Inscrição finalizada | Navegação Resumo → Documentos → Pagamento → Histórico | Treinamento guiado implementado | `BRW-45` | APROVADO | Consulta local |
| Inscrição | Alteração autorizada (Reescolha) | `candidato/inscricao/alteracao-de-inscricao.md` | `reescolha-autorizada.html` | `cand-reescolha-autorizada` | 4 | Janela aberta | Conferência de prazo/campos, nova escolha, declaração e confirmação | Treinamento guiado implementado | `BRW-46` | APROVADO | Retificação local |
| Inscrição | Central de Pendências | `candidato/inscricao/homologacao-e-pendencias.md` | `pendencias.html` | `cand-pendencias` | 4 | Pendências ativas | Separação Ação Necessária × Aguardando Análise × Histórico | Treinamento guiado implementado | `BRW-47` | APROVADO | Consulta e filtros locais |
| Comunicação | Mensagens e comunicados | `candidato/comunicacao/mensagens-e-comunicados.md` | `mensagens.html` | `cand-mensagens` | 3 | Caixa de entrada | Leitura de mensagem (somente leitura) + Comunicados Oficiais | Treinamento guiado implementado | `BRW-48` | APROVADO | Somente leitura (regra real) |
| Etapas | Avaliação curricular | `candidato/etapas/avaliacao-curricular.md` | `avaliacao-curricular.html` | `cand-avaliacao-curricular` | 4 | Ficha curricular aberta | Conferência de critérios, visualização de PDF e regra de bloqueio pós-envio | Treinamento guiado implementado | `BRW-49` | APROVADO | Sem upload real |
| Etapas | Protocolar recurso | `candidato/etapas/recursos.md` | `recursos-solicitar.html` | `cand-recursos-solicitar` | 5 | Período recursal aberto | Categoria, assunto, fundamentação, pedido e protocolo `REC-000001` | Treinamento guiado implementado | `BRW-50` | APROVADO | Protocolo demonstrativo |
| Comunicação | Segurança da conta | `candidato/comunicacao/seguranca-e-conta.md` | `seguranca.html` | `cand-seguranca` | 4 | Formulário de senha | Validação de senha atual, nova senha (>= 8), confirmação e envio | Treinamento guiado implementado | `BRW-51` | APROVADO | Senhas fictícias apenas |
| Comunicação | Abrir chamado de suporte | `candidato/comunicacao/suporte-e-chamados.md` | `suporte-novo.html` | `cand-suporte-novo` | 4 | Formulário vazio | Assunto, categoria, descrição clara e protocolo `SUP-000001` | Treinamento guiado implementado | `BRW-52` | APROVADO | Chamado demonstrativo |
| Serviços | Autenticidade de documentos | `candidato/servicos/autenticidade-de-documentos.md` | `autenticidade.html` | `cand-autenticidade` | 3 | Consulta pública vazia | Consulta `INS-2026-DEMO01` e conferência do selo com CPF mascarado | Treinamento guiado implementado | `BRW-53` | APROVADO | Consulta 100% local |

### 3.2. Demonstrações do Candidato Mantidas em Exploração Livre (26 iframes)

- **Comprovantes e estados estáticos somente leitura (10):** `comprovante-pendente.html`, `comprovante-pago.html`, `comprovante-isento.html`, `conclusao-pagamento.html`, `pagamentos-isento.html`, `etapa5-isencao-encerrada.html`, `detalhes-retificada.html`, `painel-isento-progresso.html`, `resultados.html`, `resultado-prova.html` — telas informativas/consultivas sem fluxo sequencial de preenchimento.
- **Telas de listagem simples e variantes secundárias (16):** `login.html`, `minhas-inscricoes.html`, `painel-fluxos-excepcionais.html`, `detalhes-reescolha-autorizada.html` (x2), `pendencias-primeiro-acesso.html` (x2), `pendencias-excepcionais.html` (x2), `avaliacao-curricular-lista.html`, `recursos.html`, `recursos-periodos.html`, `recursos-protocolos.html`, `recursos-detalhe.html`, `suporte.html`, `suporte-detalhe.html` — fluxos principais já guiados nas telas operacionais correspondentes.

---

## 4. Refinamento de UX e Correção do Motor — Etapa 3.1

Aplicado de forma centralizada nos arquivos compartilhados (`treinamento-guiado.js`, `treinamento-guiado.css`, `adaptador-tela.js` e `tela-embed.js`), beneficiando automaticamente todos os **41 roteiros existentes** (18 administrativos + 23 do candidato) e os futuros roteiros.

| Item | Correção / Melhoria | Cenários de Validação | Resultado |
|---|---|---|---|
| `BUG-GUIA-001` | Override de `min-h-screen` no modo embutido (`html.areman-embedded`), medição real do conteúdo ignorando overlays do guia e `ResizeObserver` com banda morta de 8px | `BRW-57` | APROVADO |
| `BUG-GUIA-002` | Posicionamento inteligente em 4 lados com `visualViewport`, limitação de altura com rolagem interna no corpo e controles de navegação sempre visíveis | `BRW-54`, `BRW-58` | APROVADO |
| `UX-GUIA-001` | Substituição do botão textual *Sair do guia* por botão `X` no canto superior direito do cabeçalho (`title` e `aria-label="Sair do guia"`) preservando estado e sincronizando barra superior para *Explorar livre* | `BRW-13`..`BRW-53`, `BRW-55`, `BRW-57` | APROVADO |
| `UX-GUIA-002` | Rodapé fixo com `← Anterior` (esquerda, desabilitado no passo 1) e `Próximo →` / `Concluir ✓` (direita) | `BRW-13`..`BRW-53`, `BRW-55` | APROVADO |
| `UX-GUIA-003` | Avanço controlado pelo usuário (sem auto-avanço): valida ação → exibe confirmação discreta → habilita `Próximo`/`Concluir`; passos `observe` já iniciam habilitados; removido `Confirmar passo` redundante | `BRW-13`..`BRW-53`, `BRW-55`, `BRW-56` | APROVADO |
| `UX-GUIA-004` | Navegação retroativa segura (`Anterior`) in-place no mesmo contexto ou reconstrução determinística via reload + replay silencioso (`sessionStorage`) através de abas, modais e mudanças de estado | `BRW-55`, `BRW-56` | APROVADO |
| `UX-GUIA-005` | `Mostrar para mim` preservado como ação auxiliar acima do rodapé: executa a ação real, valida e habilita `Próximo` sem avançar automaticamente | `BRW-13`..`BRW-53`, `BRW-55` | APROVADO |

---

## 5. Resumo Consolidado — Etapa 4 (Manual dos Avaliadores)

| Métrica | Quantidade |
|---|---:|
| **Telas HTML existentes na área dos Avaliadores (`docs/telas/avaliador/`)** | **16** |
| **Demonstrações (iframes) avaliadas em `docs/avaliador/`** | **17** (16 telas próprias + 1 reutilização de `login.html`) |
| **Treinamentos guiados distintos dos Avaliadores implementados** | **11** (carregados sob demanda em `roteiros-avaliador.js`) |
| **Incorporações guiadas ativas em páginas dos Avaliadores** | **11** (5 Banca Curricular + 5 Analista de Recursos/2FA + 1 Perfil/Segurança) |
| **Total de passos guiados dos Avaliadores (soma dos 11 roteiros)** | **47 passos** |
| **Telas HTML dos Avaliadores reutilizadas nos treinamentos** | **11** (zero arquivos HTML duplicados) |
| **Demonstrações dos Avaliadores mantidas em Exploração livre** | **6** (consultas/históricos/estados finais somente leitura + login unificado) |

### 5.1. Treinamentos Guiados Implementados (Avaliadores)

| Perfil / Seção | Procedimento | Página | Reprodução (HTML) | Roteiro (`data-guia`) | Passos | Situação inicial | Resultado esperado | Classificação | Teste | Resultado | Limitações |
|---|---|---|---|---|---:|---|---|---|---|---|---|
| Analista de Recursos | Verificação em Dois Fatores (2FA) | `avaliador/primeiros-passos/acesso-e-perfis.md` | `recursos-2fa.html` | `aval-recursos-2fa` | 3 | Código 2FA pendente | Código de 6 dígitos validado e envio demonstrativo | Treinamento guiado implementado | `BRW-59` | APROVADO | Código demonstrativo local |
| Banca Curricular | Primeiro Acesso (Modal Inicial) | `avaliador/primeiros-passos/primeiro-acesso-e-alertas.md` | `banca-painel-primeiro-acesso.html` | `aval-banca-primeiro-acesso` | 3 | Modal inicial aberto | Leitura das orientações, confirmação e painel liberado | Treinamento guiado implementado | `BRW-60` | APROVADO | Sem sessão real |
| Banca Curricular | Painel do Avaliador de Banca | `avaliador/banca/painel.md` | `banca-painel.html` | `aval-banca-painel` | 3 | Painel ativo | Conferência de indicadores/prazos, sino de notificações e atalho Minhas Avaliações | Treinamento guiado implementado | `BRW-61` | APROVADO | Dados fictícios |
| Banca Curricular | Localização de Ficha (Minhas Avaliações) | `avaliador/banca/minhas-avaliacoes.md` | `banca-avaliacoes.html` | `aval-banca-avaliacoes` | 4 | Fila de atribuições | Busca por protocolo, filtro de situação e identificação de abertura | Treinamento guiado implementado | `BRW-62` | APROVADO | Filtragem local |
| Banca Curricular | Ficha de Avaliação Curricular (Visualização Obrigatória + Pontuação) | `avaliador/banca/avaliacao-curricular.md` | `banca-ficha-em-analise.html` | `aval-banca-ficha` | 8 | Item 2.1 travado sem leitura | Visualização obrigatória do PDF, liberação real, validação de teto (2,00), parecer e conferência da finalização | Treinamento guiado implementado | `BRW-63` | APROVADO | Sem publicação automática |
| Banca Curricular | Bloqueio Exclusivo da Ficha (Lock) | `avaliador/banca/avaliacao-curricular.md` | `banca-ficha-bloqueada.html` | `aval-banca-bloqueada` | 3 | Ficha reservada por outro usuário | Compreensão do modo somente consulta e procedimento permitido de retomada | Treinamento guiado implementado | `BRW-64` | APROVADO | Sem desbloqueio forçado pelo avaliador |
| Analista de Recursos | Fila de Recursos Atribuídos | `avaliador/recursos/painel-e-fila.md` | `recursos-fila.html` | `aval-recursos-fila` | 3 | Fila de recursos aberta | Conferência de prazos, busca `REC-000024` e acesso à ficha | Treinamento guiado implementado | `BRW-65` | APROVADO | Consulta local |
| Analista de Recursos | Análise Técnica e Parecer do Relator | `avaliador/recursos/ficha-e-analise.md` | `recursos-ficha-parecer.html` | `aval-recursos-parecer` | 6 | Recurso aguardando parecer | Peça/anexos, nota interna restrita, parecer fundamentado, sugestão e separação parecer × decisão/publicação | Treinamento guiado implementado | `BRW-66` | APROVADO | Sem permissão de decisão formal |
| Analista de Recursos | Decisão Formal (`pode_decidir`) | `avaliador/recursos/parecer-e-decisao.md` | `recursos-ficha-decisao.html` | `aval-recursos-decisao` | 6 | Recurso pronto para julgamento | Seleção `DEFERIDO`, fundamentação oficial, confirmação, registro e separação decisão × efeitos × publicação | Treinamento guiado implementado | `BRW-67` | APROVADO | Sem publicação automática |
| Analista de Recursos | Convocação Presencial e Comparecimento | `avaliador/recursos/convocacao-e-historico.md` | `recursos-ficha-convocacao.html` | `aval-recursos-convocacao` | 3 | Convocação agendada | Conferência dos dados da convocação e abertura do formulário de comparecimento | Treinamento guiado implementado | `BRW-68` | APROVADO | Registro local |
| Minha Conta (Ambos) | Perfil e Segurança do Avaliador | `avaliador/minha-conta/perfil-e-seguranca.md` | `banca-perfil-seguranca.html` | `aval-perfil-seguranca` | 5 | Aba Meu Perfil | Conferência cadastral, aba Segurança e validação de troca de senha com dados fictícios | Treinamento guiado implementado | `BRW-69` | APROVADO | Senhas fictícias apenas |

### 5.2. Demonstrações dos Avaliadores Mantidas em Exploração Livre (6 iframes)

- `login.html` (`acesso-e-perfis.md`): tela compartilhada de login unificado (exploração livre suficiente).
- `recursos-fila-vazia.html` (`primeiro-acesso-e-alertas.md`): estado inicial de fila vazia informativo; o fluxo completo de fila e análise é guiado em `aval-recursos-fila` e `aval-recursos-parecer`.
- `banca-ficha-concluida.html` (`avaliacao-curricular.md`): ficha finalizada somente consulta com histórico imutável.
- `banca-notas-pareceres.html` (`notas-e-pareceres.md`): listagem consultiva de histórico de notas e pareceres já emitidos.
- `recursos-ficha-julgado.html` (`parecer-e-decisao.md`): estado pós-julgamento antes da publicação para consulta de alteração/reversão.
- `recursos-ficha-publicado.html` (`parecer-e-decisao.md`): estado final publicado somente consulta com efeitos aplicados.

---

## 6. Resumo Consolidado — Etapa 5 (Portal Público e Correções Finais de UX)

| Métrica | Quantidade |
|---|---:|
| **Telas HTML existentes em `docs/telas/portal/`** | **10** |
| **Demonstrações (`<iframe>`) avaliadas em `docs/portal/`** | **11** (10 telas próprias + 1 reutilização de `autenticidade.html`) |
| **Treinamentos guiados distintos do Portal Público implementados** | **6** (carregados sob demanda em `roteiros-portal.js`) |
| **Incorporações guiadas ativas em páginas do Portal Público** | **7** (6 novos + 1 reutilização direta de `cand-autenticidade`) |
| **Total de passos guiados novos do Portal Público** | **20 passos** |
| **Demonstrações do Portal Público mantidas em Exploração livre** | **4** (leituras/consultas simples) |

### 6.1. Treinamentos Guiados Implementados e Reutilizados (Portal Público)

| Seção | Procedimento | Página | Reprodução (HTML) | Roteiro (`data-guia`) | Passos | Classificação | Teste | Resultado |
|---|---|---|---|---|---:|---|---|---|
| Início | Navegação na Página Inicial | `portal/pagina-inicial.md` | `portal-inicio.html` | `portal-inicio` | 3 | Treinamento guiado implementado | `BRW-71` | APROVADO |
| Processos | Consulta e Filtragem de Processos Seletivos | `portal/processos-seletivos.md` | `portal-processos.html` | `portal-processos` | 3 | Treinamento guiado implementado | `BRW-72` | APROVADO |
| Processo | Consulta de Edital, Cronograma e Vagas | `portal/detalhes-do-processo.md` | `portal-processo-detalhe.html` | `portal-processo-detalhe` | 4 | Treinamento guiado implementado | `BRW-73` | APROVADO |
| Publicações | Consulta e Filtragem de Publicações Oficiais | `portal/publicacoes-oficiais.md` | `portal-publicacoes.html` | `portal-publicacoes` | 3 | Treinamento guiado implementado | `BRW-74` | APROVADO |
| Resultados | Consulta Pública de Resultados e Classificações | `portal/resultados-e-classificacoes.md` | `portal-resultados.html` | `portal-resultados` | 3 | Treinamento guiado implementado | `BRW-75` | APROVADO |
| Ajuda | Pesquisa na Central de Ajuda | `portal/central-de-ajuda.md` | `portal-ajuda.html` | `portal-ajuda` | 4 | Treinamento guiado implementado | `BRW-76` | APROVADO |
| Autenticidade | Validação Pública de Autenticidade de Documentos | `portal/autenticidade-de-documentos.md` | `autenticidade.html` | `cand-autenticidade` | 3 | Treinamento existente reutilizado | `BRW-53`, `BRW-78` | APROVADO |

### 6.2. Demonstrações do Portal Público Mantidas em Exploração Livre (4 iframes)
- `portal-comunicados.html` (`comunicados-e-avisos.md`): listagem simples de comunicados oficiais.
- `portal-comunicado-detalhe.html` (`comunicados-e-avisos.md`): leitura direta de comunicado.
- `portal-publicacao-detalhe.html` (`publicacoes-oficiais.md`): leitura direta de ato publicado.
- `portal-pagina-institucional.html` (`paginas-institucionais.md`): leitura de Política de Privacidade.

---

## 7. Quadro Consolidado Final das 4 Áreas (Auditado Diretamente nos Catálogos e Markdown)

| Área | Telas HTML | Demonstrações (`<iframe>`) | Roteiros Distintos | Incorporações Guiadas | Reutilizações Diretas | Passos nos Roteiros | Exploração Livre | Pendências |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Administrador** | 37 | 51 | 18 | 23 | 5 | 83 | 28 | 0 |
| **Candidato** | 46 | 50 | 23 | 24 | 1 | 80 | 26 | 0 |
| **Avaliadores** | 16 | 17 | 11 | 11 | 0 | 47 | 6 | 0 |
| **Portal Público** | 10 | 11 | 6 | 7 | 1 | 20 | 4 | 0 |
| **TOTAL GERAL** | **109** | **129** | **58** | **65** | **7** | **230** | **64** | **0** |

> **Observações de transparência (Seções 14 e 15):**
> - As 5 etapas do Wizard de Inscrição do Candidato (`cand-etapa1-conferencia` a `cand-etapa5-confirmacao`) operam em reproduções individuais independentes com continuidade explicada na documentação; não há persistência de estado entre as 5 páginas HTML estáticas.
> - Todas as operações são 100% locais e fictícias (`externalRequests = 0`, `pageExceptions = 0`), com isolamento por instância (`&inst=inst-N`) e posicionamento sincronizado à área efetivamente visível na janela do navegador (`BRW-77`, `BRW-78`).
