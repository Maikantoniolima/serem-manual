# Procedimentos Administrativos (Base Operacional)

Esta seção transforma a **Solução de Problemas** do Painel Administrativo em uma base de conhecimento operacional passo a passo, ensinando a equipe a resolver situações reais desde a abertura do chamado até a verificação na auditoria.

> **Importante:** a documentação principal de cada módulo continua nos menus originais do Painel Administrativo. Os procedimentos abaixo mostram **como combinar os módulos na prática** para atender solicitações de candidatos, avaliadores e da própria coordenação.

## Catálogo de procedimentos por assunto

1. [Cadastro e acesso](cadastro-e-acesso.md) — alteração de e-mail, correção de CPF, perda de acesso ao e-mail, recuperação de senha, bloqueios e correções cadastrais.
2. [Inscrições](inscricoes.md) — alteração de programa/instituição/preferência/cota, reescolha excepcional, retirada de oferta, rascunho e reavaliação.
3. [Documentos](documentos.md) — documento ilegível/incorreto, recusa vs reenvio solicitado, reversão de análise, versões e atualização no perfil.
4. [Isenções e bonificações](isencoes-e-bonificacoes.md) — atribuição administrativa de isenção (20 etapas) e vinculação administrativa de bonificação (comprovação, aprovação e reflexo na nota).
5. [Pagamentos](pagamentos.md) — verificação de pagamento não reconhecido (14 etapas), conciliação individual, Motor de Compensação, anomalias e limites legais (sem baixa manual ou estorno).
6. [Homologação](homologacao.md) — checklist real de 8 verificações, desbloqueio de impedimentos e diferença entre finalização, regularidade, homologação e aprovação.
7. [Avaliação curricular](avaliacao-curricular.md) — habilitação, envio após prazo, ficha finalizada por engano, distribuição, Forçar Desbloqueio e Revisão Pós-Finalização.
8. [Avaliadores](avaliadores.md) — acesso, atribuições, visualização de documentos, bloqueio de lançamento, substituição de avaliador e recursos não visíveis.
9. [Recursos](recursos.md) — abertura, atribuição, diferença entre parecer, decisão, efeitos e publicação, retificação e heteroidentificação.
10. [Apuração de resultados](apuracao-de-resultados.md) — divergência de notas, alerta SHA-256 `DESATUALIZADA`, desempates, reprocessamento e reabertura formal.
11. [Comunicação](comunicacao.md) — e-mail não recebido, fila `FALHA` vs `INCERTO`, envio vs entrega vs abertura vs leitura e campanhas.
12. [Relatórios](relatorios.md) — diferenças de contagem entre relatórios e painel, limites de exportação (500 PDF / 15.000 XLSX/CSV) e snapshots analíticos.
13. [Suporte, Configurações e Segurança](suporte-e-configuracoes.md) — fluxo completo de atendimento em 17 etapas, modelos sugeridos de resposta, Backup Externo (R2/B2), RBAC e Auditoria.

---

## Fluxo padrão de atendimento de suporte (17 etapas)

O módulo [Suporte (Chamados)](../../portal-e-comunicacao/suporte-chamados.md) possui **6 categorias oficiais** (`Cadastro`, `Inscrição`, `Documentos`, `Pagamento`, `Acesso`, `Outro`), assunto em texto livre (até 255 caracteres), anexos até 3 arquivos por mensagem (máx. 2 MB cada em `PDF`, `JPG`, `JPEG`, `PNG`, `WebP`) e **não possui respostas rápidas cadastradas no sistema** — os modelos deste manual são **sugestões editoriais de apoio** à equipe.

1. **Identificar novo chamado** na fila (`ABERTO` / `EM_TRIAGEM`, priorizando `atrasados` e `URGENTE`/`ALTA`).
2. **Consultar a categoria** (`Cadastro`, `Inscrição`, `Documentos`, `Pagamento`, `Acesso` ou `Outro`).
3. **Ler o assunto e a descrição** completa da solicitação.
4. **Identificar o candidato ou avaliador** (CPF, e-mail e nome completo).
5. **Consultar a inscrição vinculada** (quando aplicável) pelos atalhos da lateral do chamado.
6. **Conferir os anexos enviados** pelo solicitante (comprovantes, documentos de identidade, prints).
7. **Registrar nota interna** (oculta ao candidato) caso precise alinhar com outro setor ou comissão.
8. **Solicitar informações adicionais** (resposta pública muda status automaticamente para `AGUARDANDO_CANDIDATO`) se faltarem dados ou documentos.
9. **Analisar a regra do edital e do sistema** (prazo, status atual, permissões e bloqueios).
10. **Acessar o módulo administrativo responsável** (Candidatos, Inscrições, Pagamentos, Avaliação Curricular, Recursos, Apuração etc.).
11. **Executar a operação autorizada** com justificativa clara registrada nos campos oficiais.
12. **Verificar o resultado** na tela do módulo (novo status, pendência gerada, e-mail enfileirado).
13. **Registrar a resposta pública ao candidato** com orientação objetiva sobre o que foi feito e eventuais próximos passos.
14. **Atualizar a situação do chamado** (`AGUARDANDO_CANDIDATO`, `RESOLVIDO` ou `ENCERRADO`).
15. **Encerrar o atendimento** somente quando a ação estiver concluída e comunicada.
16. **Reabrir quando necessário** (transição obrigatória via status `REABERTO` para chamados `RESOLVIDO`/`ENCERRADO`).
17. **Consultar histórico e Auditoria** para garantir rastreabilidade integral.

> **Regra importante:** o módulo de Suporte **não substitui o módulo de Recursos Administrativos**. Contestações formais de gabarito, nota, isenção ou homologação devem ser protocoladas pelo candidato em **Recursos** dentro do prazo do edital.
