# Novidades

Registro de atualizações publicadas no Manual AREMAN.

## Atualização — Integração Cloudflare CDN / Cache

- Nova página dedicada [Cloudflare CDN / Cache](../administrador/administracao/cloudflare-cdn.md) em **Administrador → Administração → Configurações → Integrações**, documentando o fluxo assistido de identificação de zona, criação segura de API Token, configuração manual avançada com guia visual do **ID da Zona** (*Zone ID*), matriz de 9 políticas de cache, eventos de invalidação automática, regra obrigatória de revogação, 8 proteções estruturais permanentes, diagnóstico em 9 verificações independentes (sem purga silenciosa), purga de teste explícita e solução de problemas.
- Atualização da interface demonstrativa compartilhada de **Configurações → Integrações** com o **5º cartão (Cloudflare CDN)** e o modal interativo completo de **5 abas**, acompanhado de treinamento guiado dedicado (`admin-config-cloudflare`) e simulação 100% local com dados fictícios.
- Atualização das referências cruzadas em [Visão Geral das Integrações](../administrador/administracao/integracoes.md) (incluindo correção do título da interface demonstrativa), [Configurações — Visão Geral](../administrador/administracao/configuracoes.md), [Saúde do Sistema](../administrador/administracao/saude-do-sistema.md) (Aba 7 — *Cache Cloudflare CDN*), [Automações e Agendamentos](../administrador/administracao/automacoes-e-agendamentos.md), [Segurança e LGPD](../administrador/administracao/seguranca-e-lgpd.md), [Publicações Oficiais](../administrador/portal-e-comunicacao/publicacoes-oficiais.md) e [Gestão do Portal](../administrador/portal-e-comunicacao/gestao-do-portal.md).

## Atualização — Documentação Operacional Completa de Gestão de Ensalamento

- Reorganização integral da seção [Gestão de Ensalamento](../administrador/etapas-de-selecao/gestao-de-ensalamento/index.md) em **15 páginas temáticas dedicadas** (preservando o endereço principal `/administrador/etapas-de-selecao/gestao-de-ensalamento/`), cobrindo do cadastro de **Locais de Prova e Salas** até a **Publicação Oficial**, **Cartão de Confirmação de Prova**, **Relatórios e Exportações**, **Alterações após a Publicação**, **Situações, Pendências e Bloqueios**, **6 Exemplos Práticos completos** e **30 Perguntas Frequentes**.
- Detalhamento completo das regras reais de **abrangência por programas específicos**, **Modalidade da Prova** configurável por aplicação, **Composição das Salas** condicionada ao agrupamento (com 10 exemplos práticos na Etapa 3), **Atendimento Especializado** integrado às solicitações das inscrições (importação individual e em lote, acesso direto pela Etapa 4 e bloqueio preventivo), **Conferência da Simulação em 2 abas** e **Validação Pré-Publicação** diferenciando o estado **Validação aprovada — publicação concluída** de alterações operacionais posteriores.
- Padronização institucional dos **Relatórios Operacionais de Ensalamento** (nomenclatura acessível, identificação detalhada de exportações assíncronas desde o enfileiramento com formato, fonte e botão direto **Baixar arquivo** na conclusão), **Mapa de Ocupação das Salas** com composição por programa (17 colunas) e dicionário completo das **26 colunas** da **Planilha Geral de Ensalamento (XLSX)** com opção **Somente candidatos com convocação oficial válida**.
- Alinhamento da disponibilização independente do **Cartão de Confirmação de Prova (PDF)** (operação distinta da publicação oficial, com janela em `America/Manaus`) em [Minhas Inscrições](../candidato/inscricao/acompanhamento-e-comprovante.md), [Autenticidade de Documentos](../portal/autenticidade-de-documentos.md) e [Entenda os Status do Sistema](../administrador/status/entenda-os-status.md).
- Evolução visual e interativa de todo o módulo com **fluxogramas gráficos institucionais** (temas claro e escuro, navegáveis e responsivos, substituindo todos os diagramas ASCII) e **14 interfaces demonstrativas interativas** com **Modo Guiado**, **Explorar livre**, **Mostrar para mim**, **Recomeçar**, **Expandir** e motor local de simulação com dados 100% fictícios.

## Atualização — Avisos para avaliadores e relatores de recursos

- A central de [E-mails e Notificações](../administrador/administracao/configuracoes.md) ganhou dois eventos, ambos **desativados** até que a coordenação os ative: **Atribuição Curricular Manual ao Avaliador** e **Recurso — Relator Atribuído**. A demonstração passa a exibir **42 eventos**.
- O avaliador de banca passa a receber notificação no sino quando perde uma ficha (troca ou remoção do avaliador), quando fichas são redistribuídas pelo Motor (um único aviso com a quantidade) e quando a coordenação força o desbloqueio de uma reserva de edição ainda válida. Veja [Comunicações e intervenções](../avaliador/mensagens/comunicacoes-e-intervencoes.md).
- O analista de recursos passa a ver no sino os recursos atribuídos a ele e as atribuições encerradas ou substituídas pela coordenação, sem o motivo informado. Veja [Recursos](../administrador/etapas-de-selecao/recursos.md).
- A revisão pós-finalização feita pela coordenação continua registrada apenas no histórico da ficha, sem aviso ao avaliador nem ao candidato. Veja [Avaliação Curricular](../administrador/etapas-de-selecao/avaliacao-curricular.md).

## Atualização — Central de E-mails e Notificações completa

- A demonstração da aba **E-mails e Notificações** em [Configurações](../administrador/administracao/configuracoes.md) passou a exibir todos os **40 eventos** reais das 9 categorias, incluindo **Bonificação Indeferida**, **Bonificação — Reenvio de Documento**, as convocações de recurso (**Convocação para Comparecimento**, **Convocação Reagendada** e **Convocação Cancelada**) e os comunicados de **Recebimento Suspenso** e **Recebimento Retomado** de recursos. O item demonstrativo *Homologação Aprovada*, que não corresponde a um evento do sistema, foi removido.

## Versão 2.1 — Homologação Funcional em Navegador Real e Fechamento das Lacunas Restantes

- **Três reproduções preenchidas e interativas:** população com dados fictícios coerentes e interatividade local de **Publicações Oficiais** (`admin-publicacoes.html`, com 4 atos, busca, PDFs reais, modal `Desativar` atualizando status/KPIs e procedimento completo pós-fechamento da Apuração), **Resultados e Classificação por Item** (`admin-resultados-item.html`, com 3 candidatos demonstrando `—`, `0,00` e `Pendente`, 4 presets funcionais, modal de colunas e arquivos demonstrativos `.xlsx` e `.pdf`) e **Central de Ajuda** (`portal-ajuda.html`, com 8 FAQs em 4 categorias, filtro/busca, expansão `<details>` e responsividade mobile).
- **Cronograma JSON (Etapa 8):** documentação explícita de **Duplicar fase**, **Exportar JSON** e **Importar JSON** (`adicionar`/`substituir`, até 100 fases), esclarecimento de que não equivale a duplicar o processo seletivo e disponibilização de arquivo demonstrativo compatível (`cronograma-processo-2026-demo.json`) em [Gestão de Processos](../administrador/processos-seletivos/gestao-de-processos.md).
- **Paridade matemática PHP BCMath e suíte Chrome Headless:** validação de 13/13 cenários do simulador de Apuração contra o motor PHP real (`ApuracaoCalculadoraService`), correção de inicialização/scripts locais em `admin-apuracao-nova.html`, `admin-configuracoes.html` e `admin-relatorios.html`, e execução de homologação automatizada em Google Chrome Headless com zero chamadas externas e zero erros de console.

## Versão 2.0 — Consolidação Integral do Manual Administrativo e Simulador Interativo

- **Apuração de Resultados (revisão aprofundada):** detalhamento completo dos **3 parâmetros independentes de casas decimais** e tratamento de excedentes, travas de bonificação entre fases, **7 grupos expansíveis do Diagnóstico**, **6 componentes do hash SHA-256**, catálogo de **29 colunas configuráveis** (27 sem permissão de dados sensíveis) e presets (*Resumido* e *Composição detalhada*), **classificação olímpica**, esclarecimento das regras reais de desempate (`MAIOR_NOTA_AREA_CONHECIMENTO` e `SORTEIO_PUBLICO` permanecem em *Empate Pendente* para ata da comissão; ausência de alocação automática de vagas/cotas), recuperação de processamento retido e atualização do simulador interativo local (`Simular cálculo`, `Diagnóstico` e memória de cálculo em [Apuração de Resultados](../administrador/etapas-de-selecao/apuracao-de-resultados.md)).
- **Avaliação Curricular e Visualização Obrigatória:** alinhamento administrativo da trava de visualização individual de comprovantes pela banca (sem dispensa administrativa) e sincronização interativa da ficha de análise da banca (`Visualização obrigatória` → `Visualizado`) em [Avaliação Curricular](../administrador/etapas-de-selecao/avaliacao-curricular.md).
- **Modo Assistência, Comunicações, Configurações e Inteligência Gerencial:** diferenciação explícita entre os **dois contextos do Modo Assistência** ([Candidatos](../administrador/gestao-de-candidatos/candidatos.md#modo-de-assistencia-ao-candidato) e [Suporte](../administrador/portal-e-comunicacao/suporte-chamados.md)), atualização factual da matriz de e-mails automáticos × operações apenas no painel em [E-mails e Campanhas](../administrador/portal-e-comunicacao/emails-e-campanhas.md), escopo do **Backup Externo (R2/B2 para documentos) vs. backup MySQL no deploy**, controles de **Cache e Desempenho** em [Configurações](../administrador/administracao/configuracoes.md), e escopo de exportação Consolidada / LGPD em [Inteligência Gerencial](../administrador/relatorios/inteligencia-gerencial.md) e [Resultados por Item](../administrador/relatorios/resultados-por-item.md).

## Versão 1.9 — Visualização obrigatória na Banca e detalhamento de fluxos administrativos

- **Manual do Avaliador:** documentação da regra de **visualização obrigatória de documentos antes de pontuar ou emitir parecer** (tanto na [Avaliação Curricular](../avaliador/banca/avaliacao-curricular.md) quanto na [Avaliação por Parecer Geral](../avaliador/banca/avaliacao-geral.md)), incluindo os selos **Visualização obrigatória** → **Visualizado**, a validação individual por usuário autenticado no servidor e novo diagnóstico em [Solução de Problemas — Banca e Avaliação Curricular](../avaliador/solucao-de-problemas/banca-e-avaliacao-curricular.md).
- **Manual Administrativo — Inscrições:** detalhamento operacional dos fluxos de **Atribuir Isenção** (`Isentar Inscrição`, Aba 4 — Pagamento), **Atribuir Bonificação** (`Atribuir Bonificação`, Aba 3 — Documentos, modos *Aguardar comprovação* e *Liberar pontuação agora*), **Solicitar Reenvio de documentação inadequada** e explicação institucional sobre **por que o administrador libera um período de alteração de escolhas em vez de trocar diretamente curso, programa, instituições ou cota** ([Inscrições](../administrador/processos-seletivos/inscricoes.md) e Procedimentos Administrativos).
- **Manual Administrativo — Ficha do Candidato:** detalhamento do **Modo Assistência** (quadro explícito do que o administrador pode e não pode fazer), **Bloquear / Inativar / Reativar Conta** (com diferenciação clara frente à ação **Excluir Inscrição do Candidato** na Aba 6) e **Recuperar Senha** (link seguro de uso único válido por 30 minutos sem exibição de senha em tela) em [Candidatos](../administrador/gestao-de-candidatos/candidatos.md).

## Versão 1.8 — Conclusão integral do Manual do Portal Público

- Publicação completa do **Manual do Portal Público** (`/portal/`), concluindo todas as áreas principais do Manual AREMAN (**Candidato**, **Administrador**, **Avaliador de Banca e Recursos** e **Portal Público**).
- Organização fiel à navegação real do portal (`Início`, `Processos seletivos`, `Publicações Oficiais`, `Resultados`, `Comunicados`, `Central de ajuda`, `Autenticidade de Documentos` e `Páginas Institucionais`), acrescida de **Primeiros Passos** (incluindo guia de **Navegação pelo Celular**), **Solução de Problemas** (3 temas) e **Entenda os Status do Portal Público**.
- Captura e sanitização de **10 telas reais renderizadas pelo Laravel** em `docs/telas/portal/` (somadas à tela de Autenticidade reaproveitada) e criação de **3 PDFs demonstrativos sem validade oficial** (`edital-01-2026-demo.pdf`, `retificacao-01-edital-2026-demo.pdf` e `resultado-preliminar-2026-demo.pdf`).

## Versão 1.7 — Conclusão integral do Manual Administrativo

- Publicação completa do **Manual Administrativo** (`/administrador/`) respeitando rigorosamente a hierarquia, nomenclatura e ordem dos **8 grupos reais e 27 itens** do menu lateral do Painel Administrativo (`Visão Geral`, `Processos Seletivos`, `Gestão de Candidatos`, `Etapas de Seleção`, `Gestão Financeira`, `Relatórios`, `Portal e Comunicação` e `Administração`), acrescido das seções educacionais de **Primeiros Passos**, **Solução de Problemas** (5 temas) e **Entenda os status do sistema**.
- Captura e sanitização de **34 telas reais renderizadas pelo Laravel** em `docs/telas/administrador/` (cobrindo painel, processos, wizard de 9 etapas, detalhes do processo, editais, programas, instituições, ofertas e vagas, cotas, bonificações, inscrições e ficha com 6 abas, candidatos e ficha com 8 abas, prova teórica, avaliação curricular e assistente de criação, recursos, categorias e ficha individual de recurso, apuração de resultados e wizard de 4 etapas, pagamentos, inteligência gerencial, central de relatórios, resultados por item, gestão do portal, publicações oficiais, e-mails e campanhas, suporte e atendimento de chamado, auditoria, configurações em 9 abas e tipos de documentos), além de modelo CSV demonstrativo para importação de notas da Prova Teórica.
- Criação da base completa de **Procedimentos Administrativos** em `Solução de Problemas` (14 temas operacionais, fluxo de atendimento de suporte em 17 etapas, atribuição administrativa de isenção em 20 etapas, verificação de pagamento em 14 etapas, modelos sugeridos de resposta diferenciados dos templates oficiais e cruzamento com os manuais do Candidato e do Avaliador).
- Documentação detalhada de regras críticas do sistema: assistente em 9 etapas e checklist de 10 itens de Processos Seletivos, checklist de 8 itens de homologação, Modo de Assistência auditado, Prova Teórica (CSV/TXT e ZIP de cartões), Motor de Distribuição e Revisão Pós-Finalização na Avaliação Curricular, banca ímpar (≥ 3) de heteroidentificação em Recursos, fórmulas precisas (BCMath) e alerta SHA-256 (`DESATUALIZADA`) em Apuração de Resultados, Pagamentos PagBank (Motor de Compensação e ausência de baixa manual/estorno), Inteligência Gerencial (10 abas) e 33 presets da Central de Relatórios, Gestão do Portal, Publicações Oficiais (`lock_version`), E-mails e Campanhas (matriz de eventos, failover e Reserva Prioritária), Suporte, Auditoria somente leitura e Configurações em 9 abas (incluindo Backup Externo R2/B2 e Saúde do Sistema em nível operacional seguro).

## Versão 1.6 — Conclusão integral da Área do Avaliador (Banca e Recursos)

- Publicação completa do manual da **Área do Avaliador** (`/avaliador/`) contemplando separadamente os dois perfis reais do sistema: **Avaliador de Banca** (`AVALIADOR`) e **Avaliador de Recursos** (`ANALISTA_RECURSOS`).
- Captura e sanitização de **16 telas reais interativas** em `docs/telas/avaliador/`, cobrindo primeiro acesso com modal inicial, painel, fila de avaliações, ficha curricular em análise (com visualizador protegido e validação local de pontuação), ficha em modo somente consulta (lock), ficha concluída com histórico imutável, notas e pareceres, perfil/segurança, verificação 2FA, fila de recursos e fichas de parecer, decisão formal, convocação presencial, recurso julgado e decisão publicada com efeitos.
- Inclusão da página de **Comunicações, E-mails e Intervenções Administrativas** (com exemplos sanitizados dos e-mails reais), **Suporte e Canais de Atendimento**, **Central de Solução de Problemas** (4 temas) e **Entenda os Status do Sistema** (9 domínios).

## Versão 1.5 — Faixa superior de avisos, banner de primeiro acesso e menu de ajuda (`?`)

- Atualização das telas interativas e orientações da Área do Candidato com a nova **faixa superior de avisos** posicionada acima de todo o cabeçalho e menu lateral (exibindo sempre 1 aviso por vez, com alternância automática/manual `1/N` e botão `×` para fechar, sem duplicação em **Mensagens**).
- Documentação e reprodução real do banner de boas-vindas **"Primeira vez por aqui?"** no primeiro acesso ao Painel, com acesso direto ao **Manual do candidato** (`Abrir guia do candidato ↗`) e opção de dispensa.
- Atualização do ícone de ajuda **`?`** na barra superior em todas as telas da Área do Candidato com a caixa de acesso rápido (**Manual do candidato** e **Falar com o suporte**), alinhada aos novos cartões da **Central de ajuda** no Portal Público.
- Inclusão do alerta **Comprovação de Isenção Solicitada** no inventário de Alertas Importantes do Painel.

## Versão 1.4 — Alinhamento ao menu real, Autenticidade e E-mails

- Reorganização do menu da Área do Candidato acompanhando a ordem e nomenclatura real do sistema (`Primeiros Passos`, `Visão Geral`, `Meus Dados`, `Acompanhamento`, `Minha Conta`, `Serviços Complementares` e `Ajuda`), preservando todas as URLs existentes.
- Criação da página dedicada do **Painel** (primeiro acesso, inscrição ativa, linha do tempo de 5 etapas e inventário dos 7 alertas reais).
- Ampliação completa de **Pendências** (19 tipos reais, 4 abas e ciclo de vida), **Meus Documentos** (8 tipos reais de perfil e regra de substituição sem impacto retroativo), **Pagamentos** (monitoramento PagBank, transição pendente → isento e alerta de prazo de isenção encerrado) e **Minhas Inscrições** (Comprovante Oficial sanitizado nos 3 estados financeiros).
- Publicação do **Autenticador de Documentos** (no Portal Público e na Área do Candidato) e do inventário completo de **E-mails e Notificações** com exemplos institucionais sanitizados.

## Versão 1.3 — Fluxos excepcionais, primeiro acesso e regularizações

- Inclusão do guia **Primeiro acesso e alertas do painel** detalhando todos os alertas iniciais (12% de completude), bloqueios reais e regularização.
- Inclusão da seção **Alteração de inscrição** cobrindo solicitação e execução de alterações de programa, instituição, ordem de preferência e cota via Reescolha Excepcional, com telas dos estados autorizado, bloqueado e retificado.
- Complementação de **Isenção realizada administrativamente**, **Bonificação realizada administrativamente** (com Declaração Complementar) e **Alteração de CPF/e-mail** (incluindo perda de acesso ao e-mail).
- Organização do menu lateral em formato de acordeão e ampliação da **Solução de Problemas** e de **Entenda os status do sistema**.

## Versão 1.2 — Conclusão integral da Área do Candidato

- Publicação completa da documentação e das reproduções reais de todos os módulos da Área do Candidato: Painel Principal, Verificação de E-mail, Recuperar Senha, Central de Pagamentos, Homologação e Pendências, Prova Teórica e Resultados, Avaliação Curricular, Recursos Administrativos, Mensagens e Comunicados, Suporte e Chamados e Segurança da Conta.
- Criação da seção **Solução de problemas** dividida em 8 temas de autoatendimento com diagnóstico padronizado.
- Criação da referência **Entenda os status do sistema** cobrindo todos os domínios da Área do Candidato com as cores e rótulos oficiais.
- Atualização do endereço institucional do manual para `https://manual.cermam.com.br/`.

## Versão 1.1 — Refinamento visual e reprodução fiel das telas

- Adoção de visual institucional sóbrio e compacto, com tipografia ajustada para leitura e índice lateral recolhível.
- Reorganização do menu superior para acesso direto por área do sistema, integrando as telas interativas diretamente nas respectivas páginas de orientação.
- Substituição de simulações aproximadas por reproduções isoladas das interfaces reais do sistema com dados fictícios.

## Versão 1.0 — Publicação inicial da Área do Candidato

- Documentação dos primeiros passos do candidato (criação de conta, verificação de e-mail, cadastro e documentos) e da jornada de inscrição em cinco etapas, pagamento da taxa, acompanhamento e comprovante.
- Estruturação inicial das áreas Portal Público, Administrador e Avaliador.
