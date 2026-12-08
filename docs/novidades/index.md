# Novidades

Registro de atualizações publicadas no Manual AREMAN.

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
