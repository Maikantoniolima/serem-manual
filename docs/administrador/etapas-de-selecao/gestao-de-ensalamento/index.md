# Gestão de Ensalamento

<p class="doc-lead">
  O módulo <strong>Gestão de Ensalamento</strong> organiza toda a logística de alocação de candidatos para provas presenciais: do cadastro permanente dos estabelecimentos e salas físicas até a distribuição determinística, atendimento especializado, publicação oficial versionada, disponibilização do Cartão de Confirmação de Prova e geração dos relatórios operacionais.
</p>

## Onde acessar no Painel Administrativo

No menu lateral esquerdo, expanda **Etapas de Seleção → Gestão de Ensalamento** e escolha o submódulo desejado:

- **Locais de Prova:** catálogo permanente e reutilizável de escolas, universidades, prédios e suas salas físicas.
- **Ensalamento:** criação e gestão de cada aplicação de prova, organizada em um assistente de **5 etapas**, além do acesso ao **Atendimento Especializado** e aos **Relatórios Operacionais**.

!!! note "Acesso condicionado ao perfil"
    A visualização dos menus e a habilitação de botões como criar, distribuir, redistribuir, publicar, retificar, suspender, cancelar ou exportar dependem das permissões atribuídas ao seu perfil administrativo e do escopo de processos seletivos sob sua responsabilidade. Consulte [Visão geral e conceitos](visao-geral-e-conceitos.md#permissoes-e-responsabilidades-por-perfil).

---

## Mapa completo da documentação do módulo

Utilize o guia abaixo conforme a atividade que você precisa realizar:

| # | Guia | O que você encontra nesta página |
|---:|---|---|
| 1 | [Visão geral e conceitos](visao-geral-e-conceitos.md) | Finalidade do módulo, conceitos fundamentais, fluxo completo de ponta a ponta, múltiplas aplicações simultâneas e matriz de permissões por perfil. |
| 2 | [Locais de Prova e Salas](locais-de-prova-e-salas.md) | Cadastro permanente de estabelecimentos, consulta de CEP, geração individual e em lote de salas, edição, inativação e limites físicos. |
| 3 | [Criar um Ensalamento](criar-um-ensalamento.md) | Listagem principal, indicadores, filtros, ações por situação da aplicação e como iniciar uma nova aplicação de prova. |
| 4 | [Etapa 1 — Dados da Aplicação](etapa-1-dados-da-aplicacao.md) | Processo, editais, abrangência de programas, modalidade da prova, integração com cronograma, horários no fuso de Manaus e orientações oficiais. |
| 5 | [Etapa 2 — Locais e Salas](etapa-2-locais-e-salas.md) | Seleção de salas ativas, capacidade operacional, reserva operacional, capacidade automática, ordem de preenchimento e verificação de conflitos. |
| 6 | [Etapa 3 — Regras de Distribuição](etapa-3-regras-de-distribuicao.md) | Ordenação, priorização de nome social, agrupamento, composição condicionada das salas, restrições específicas, compartilhamento controlado e 10 exemplos práticos. |
| 7 | [Atendimento Especializado](atendimento-especializado.md) | Integração com solicitações das inscrições e recursos, incorporação individual e em lote, registros manuais, tempo adicional, incompatibilidades e proteção LGPD. |
| 8 | [Etapa 4 — Simulação e Distribuição](etapa-4-simulacao-e-distribuicao.md) | Modos Inicial, Complementar e Redistribuição, conferência da simulação em 2 abas, efetivação, abas da central e operações individuais (encaixe, transferência e desalocação). |
| 9 | [Etapa 5 — Revisão e Publicação](etapa-5-revisao-e-publicacao.md) | Validação pré-publicação e seus estados, publicação inicial, publicação parcial excepcional, versionamento imutável e histórico oficial. |
| 10 | [Cartão de Confirmação de Prova](cartao-de-confirmacao-de-prova.md) | Conteúdo do PDF, ativação e agendamento da disponibilização, cenários de bloqueio, acesso na Área do Candidato e verificação pública de autenticidade. |
| 11 | [Relatórios e Exportações](relatorios-e-exportacoes.md) | Listas de Presença e Porta (PDF/ZIP), Planilha Geral (26 colunas detalhadas), Mapa de Ocupação (17 colunas), Não Alocados (8 colunas) e Exportações Recentes. |
| 12 | [Alterações após a publicação](alteracoes-apos-a-publicacao.md) | Publicação Complementar, Retificação Oficial, Suspensão Cautelar, Restabelecimento e Cancelamento Definitivo — quando usar cada ação e seus impactos. |
| 13 | [Situações, pendências e bloqueios](situacoes-pendencias-e-bloqueios.md) | Critérios reais de elegibilidade, situação financeira, ofertas indisponíveis, status da aplicação, transições permitidas e solução de bloqueios. |
| 14 | [Exemplos práticos](exemplos-praticos.md) | Seis cenários completos de ponta a ponta com dados fictícios: aplicação única, múltiplas modalidades, mapa por especialidade, homologação tardia, retificação e conciliação. |
| 15 | [Perguntas frequentes](perguntas-frequentes.md) | Trinta dúvidas reais da operação cotidiana com orientações objetivas de diagnóstico e resolução. |

---

## Limites de escopo do módulo

!!! info "O que faz e o que não faz parte da Gestão de Ensalamento"
    A **Gestão de Ensalamento** cobre toda a organização de locais, salas, alocação de candidatos, atendimento especializado operacional, publicação oficial, Cartão de Confirmação de Prova e exportação de documentos e planilhas de apoio.

    **Não** fazem parte do módulo:

    - Geração ou correção de **cartão-resposta** (folha de respostas óptica);
    - Cadastro, gestão ou distribuição de **fiscais de sala**;
    - Controle eletrônico de frequência no dia da prova;
    - Integração direta automática com sistemas externos de aplicação ou correção.

    Quando a instituição utilizar sistema externo para produção de provas ou cartões-resposta, utilize a **Planilha Geral de Ensalamento (Excel)** (com a opção **Somente candidatos com convocação oficial válida**) e o **Relatório de Ocupação das Salas**, descritos em [Relatórios e Exportações](relatorios-e-exportacoes.md).

## Veja também

- [Prova Teórica](../prova-teorica.md)
- [Entenda os status do sistema](../../status/entenda-os-status.md)
- [Área do Candidato: Minhas Inscrições e Cartão de Confirmação](../../../candidato/inscricao/acompanhamento-e-comprovante.md)
- [Portal Público: Autenticidade de Documentos](../../../portal/autenticidade-de-documentos.md)
