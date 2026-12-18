# AGENTS.md — Governança Permanente do Manual AREMAN (`serem-manual`)

Este documento estabelece as regras permanentes para qualquer agente de IA ou colaborador que mantiver o repositório público **Manual AREMAN** (`serem-manual`), publicado em `https://manual.cermam.com.br/`.

---

## 1. Código real como fonte única de verdade

- O código-fonte atual e o comportamento efetivamente observado no sistema principal (`../novo`) são as fontes oficiais da documentação.
- Nunca utilizar regras do sistema legado como se estivessem presentes no sistema atual.
- **Nunca inventar** telas, menus, campos, botões, status, mensagens, validações, regras de negócio, permissões, prazos (SLAs) ou funcionalidades inexistentes.
- Quando uma funcionalidade não existir na Área do Candidato (ex.: tabela de classificação interna, notas por critério na Avaliação Curricular ou botão de encerrar chamado pelo candidato), documentar isso com transparência e clareza.
- Ao documentar fluxos do candidato, auditar também as ações administrativas correspondentes no sistema principal para confirmar impactos reais (alertas, notificações, e-mails, pendências e regras de homologação), mantendo sempre o texto na perspectiva do usuário final.
- Manter atualizadas as matrizes de controle fora de `docs/` (`gestao/matriz-homologacao-operacoes.md`, `gestao/matriz-auditoria-completude.md`, `gestao/matriz-cobertura-candidato.md`, `gestao/matriz-cobertura-avaliador.md`, `gestao/matriz-menu-administrador.md`, `gestao/matriz-cobertura-administrador.md`, `gestao/matriz-procedimentos-administrativos.md`, `gestao/matriz-menu-portal.md`, `gestao/matriz-cobertura-portal.md` e `gestao/matriz-conhecimento-suporte.md`) sempre que telas, perfis, permissões, fluxos excepcionais, validações, status, alertas, comunicações ou intervenções administrativas forem incluídas ou alteradas.
- **Preservação das regras validadas e separação do backlog técnico:** preservar integralmente todas as decisões funcionais validadas pelo responsável pelo projeto (incluindo os dois contextos do Modo Assistência, alteração de escolhas pelo candidato mediante janela administrativa, bloqueio de isenção com pagamento `PAGO`, duas modalidades de bonificação, checklist de 8 condições de homologação, visualização obrigatória e revisão pós-finalização curricular, Motor de Distribuição, efeitos de recursos no módulo de origem, fechamento da apuração independente da publicação, critérios de desempate sem automação integral, Backup Externo R2/B2 para documentos vs. MySQL no deploy, comunicações efetivamente existentes, consulta global de Editais/Ofertas e Etapa 8 Cronograma com JSON sem equivaler à duplicação de processo). Manter o **backlog técnico de defeitos e evoluções futuras estritamente separado** do manual público — nunca expor detalhes técnicos de defeitos internos neste repositório.

---

## 2. Regra inviolável de fidelidade visual

> **A interface real é a fonte única de verdade visual. Nenhuma tela existente poderá ser redesenhada, reinterpretada ou substituída por uma interface similar.**

- **Não** criar interfaces "inspiradas" no AREMAN nem reinterpretar layout, cores, tipografia, bordas ou componentes por aproximação.
- **Reaproveitar** os recursos visuais compilados do sistema principal após revisão de segurança: CSS compilado pelo Vite/Tailwind (`docs/assets/sistema/app.css`), fontes (`Inter`, `Outfit`), ícones (`Material Symbols Outlined`) e imagens institucionais oficiais.
- **Produzir cada tela** a partir do HTML efetivamente renderizado pelo Laravel com dados 100% fictícios, devidamente sanitizado e isolado em `<iframe>` (`docs/telas/<area>/<tela>.html`).
- **Remover quaisquer controles artificiais** dentro da tela reproduzida: não incluir botões "Simular erros" ou "Preencher exemplo", barras artificiais de etapas nem cabeçalhos de simulador no HTML da interface real.
- **Controles externos permitidos:** barra discreta **fora** do `<iframe>` contendo a legenda de ambiente demonstrativo (`Dados fictícios`) e os botões **Reiniciar** / **Recomeçar** e **Expandir**; nas demonstrações de procedimentos operacionais com treinamento guiado (`data-guia`), exibir barra discreta acima do `<iframe>` com nome da demonstração, selo **Dados fictícios**, alternância **Guiado / Explorar livre**, **Recomeçar** e **Expandir**.
- **Padrão de treinamento guiado (obrigatório para procedimentos operacionais):** toda demonstração de procedimento operacional sequencial deve reutilizar obrigatoriamente o motor compartilhado (`docs/assets/telas/treinamento-guiado.js`, `docs/assets/telas/treinamento-guiado.css` e os catálogos modulares `docs/assets/telas/roteiros-guiados.js`, `docs/assets/telas/roteiros-candidato.js`, `docs/assets/telas/roteiros-avaliador.js` e `docs/assets/telas/roteiros-portal.js`) acoplado via `data-guia` sobre as telas HTML existentes (sem duplicar arquivos HTML), abrindo por padrão em modo **Guiado**. O balão contextual deve seguir o padrão de navegação controlada pelo usuário: cabeçalho com indicador de passo, barra de progresso e botão de fechamento **X** (`aria-label="Sair do guia"`), corpo com rolagem interna (*Título*, *Instrução*, *Por quê?* e feedback de validação), ação auxiliar **Mostrar para mim** (que executa a ação real sem avançar automaticamente) e rodapé fixo com **Anterior** (navegação retroativa segura com restauração de estado) e **Próximo** / **Concluir** (habilitado somente após validação da ação obrigatória, ou imediatamente em passos de observação). O `<iframe>` deve ajustar sua altura dinamicamente ao conteúdo real (sem espaço branco excessivo abaixo do rodapé). Demonstrações puramente consultivas ou informativas permanecem em **Explorar livre**.
- **Validação visual obrigatória:** toda reprodução deve ser validada visualmente contra a aplicação real (desktop e mobile, temas claro e escuro). Caso uma tela real não possa ser acessada, não inventar interface substituta — registrar o impedimento.

---

## 3. Padrão visual, navegação e escrita institucional

- Visual institucional sóbrio, compacto, funcional e orientado à leitura (sem estética de landing page comercial, gradientes decorativos, banners gigantes, excesso de sombras, cards decorativos, badges promocionais ou emojis decorativos).
- Não exibir link de repositório GitHub, stars ou forks no cabeçalho.
- Manter busca em português, alternância entre temas claro e escuro e botão discreto para mostrar/ocultar o índice lateral.
- Escala tipográfica de referência (fonte `Inter`):
  - `H1`: 26px · `H2`: 20px · `H3`: 16px · Texto normal: 14px–15px
  - Menu superior e menu lateral: 13px · Índice lateral: 12px–13px · Legendas: 12px
- **Navegação superior padrão:** `Início`, `Candidato`, `Administrador`, `Avaliador`, `Portal Público` e `Novidades`.
- **Critério rigoroso de completude operacional (permanente):**
  - **Nunca** utilizar a quantidade de telas capturadas, a existência de iframes ou o sucesso do build como comprovação automática de cobertura funcional integral — a cobertura deve ser comprovada operação por operação em `gestao/matriz-homologacao-operacoes.md` e `gestao/matriz-auditoria-completude.md`.
  - Uma tela exclusivamente vazia **não** representa um módulo de gestão completo (demonstrar sempre o estado preenchido).
  - Todo assistente (wizard) deve demonstrar todas as suas etapas; toda tela com abas deve demonstrar as abas operacionais relevantes; toda regra de cálculo deve ter exemplos legíveis sem LaTeX cru (o MkDocs atual não renderiza `$...$`); toda ação crítica deve detalhar pré-requisitos e consequências; a linguagem deve usar os rótulos reais da interface, compreensíveis para usuários sem conhecimento de programação.
- **Alinhamento ao menu real do sistema:** a árvore lateral do manual deve acompanhar a nomenclatura, os grupos e a ordem efetivamente renderizados pelo sistema (preservando seções auxiliares como `Primeiros Passos`, `Serviços Complementares` e `Ajuda`, sem quebrar URLs já publicadas).
- **Hierarquia editorial obrigatória (`Módulo → Página → Aba → Funcionalidade`):** A documentação deve acompanhar a estrutura real do sistema. Itens principais do menu representam módulos ou páginas; grupos subordinados representam abas; páginas e seções internas representam funcionalidades. Novos conteúdos especializados não devem ser inseridos como itens soltos no menu lateral quando pertencem a uma página ou aba existente. Os títulos de navegação devem utilizar diretamente os nomes das funcionalidades, sem prefixos artificiais ou numeração de abas (como "Aba 1 —" ou "Aba Campanhas"), mantendo a palavra "aba" apenas nos textos explicativos quando necessária.
- **Estados normais e excepcionais:** toda funcionalidade deve documentar tanto o fluxo regular quanto os estados excepcionais e intervenções administrativas (sob a perspectiva do candidato).
- **Sincronização transversal obrigatória (Candidato e Avaliadores):**
  - Revisar a **Central de Pendências** sempre que um novo fluxo gerar ações ou itens para o candidato.
  - Em alterações que envolvam **Avaliador de Banca** (`AVALIADOR`) ou **Avaliador de Recursos** (`ANALISTA_RECURSOS`), revisar obrigatoriamente interface, permissões (`pode_decidir`, isolamento de rotas), critérios/validações, regras de reserva exclusiva (`lock`), status, alertas, comunicações/e-mails, intervenções administrativas e solução de problemas, mantendo a separação real entre os dois perfis.
  - Em alterações que envolvam o **Painel Administrativo** (`/administrador/`), manter o menu lateral estritamente sincronizado aos **8 grupos reais e 27 itens** de `admin-sidebar.blade.php`, atualizar `gestao/matriz-menu-administrador.md`, `gestao/matriz-cobertura-administrador.md` e `gestao/matriz-procedimentos-administrativos.md`, analisar **toda funcionalidade administrativa também sob a perspectiva dos problemas operacionais que ela permite resolver** (mantendo a área **Procedimentos Administrativos** sincronizada aos manuais do Candidato e do Avaliador), documentar apenas o comportamento efetivamente implementado (explicitando ausências como inexistência de duplicação de processo, baixa manual/estorno de pagamento ou importação `.xlsx` na Prova Teórica) e manter em nível estritamente operacional seguro os tópicos de Integrações, Automações, Backup Externo (R2/B2), Auditoria e Saúde do Sistema (sem credenciais, endpoints privados, buckets, caminhos de servidor ou comandos cron literais).
  - Em alterações que envolvam o **Portal Público** (`/portal/`), avaliar toda nova página pública, alteração de menu/rodapé, faixa de avisos, comunicados, regras de publicação, novos serviços públicos e comportamento responsivo mobile; manter `gestao/matriz-menu-portal.md` e `gestao/matriz-cobertura-portal.md` atualizadas, usar apenas HTML real capturado e arquivos demonstrativos funcionais sem dados reais de candidatos.
  - Avaliar impactos financeiros, documentais e acadêmicos sempre que um status for alterado.
  - Avaliar novos e-mails, mensagens internas e alertas do painel para inclusão em **E-mails e notificações** (Candidato), **Comunicações e intervenções** (Avaliador) e nas páginas correspondentes.
  - Manter documentação integrada para serviços públicos vinculados aos documentos do candidato (como **Autenticidade de documentos**).
- **Sem seção independente de tutoriais:** texto instrucional e interface interativa coexistem na mesma página.
- **Autoatendimento e status:** manter atualizadas as seções **Solução de problemas** (estrutura padronizada: Problema, Possíveis causas, O que fazer, Quando procurar o suporte, Veja também) e **Entenda os status do sistema** (com cores e rótulos idênticos aos reais).
- Linguagem direta em português do Brasil, usando os nomes exatos dos botões/menus/mensagens, sinalizando itens condicionais com `<span class="doc-tag doc-tag--cond">Condicional</span>`, evitando excesso de negrito e jargões técnicos voltados ao usuário final.

---

## 4. Segurança, privacidade e LGPD (repositório público)

É **expressamente proibido** publicar neste repositório:

- Código PHP privado, arquivos Blade completos com lógica interna ou bundles JS privados do Laravel sem revisão.
- Tokens CSRF (`_token`, `csrf-token`), chaves de reCAPTCHA, sessões reais, credenciais, `.env`, dumps SQL, logs ou créditos/nomes pessoais da equipe.
- Dados reais de candidatos, avaliadores, administradores ou equipe (usar apenas dados 100% fictícios: CPF `123.456.789-09`, e-mail `@areman.exemplo.br`, CEP `69000-000`, IP RFC 5737 `203.0.113.10`, protocolo `INS-2026-DEMO01`, recurso `REC-000001`, chamado `SUP-000001`).
- Documentos reais, URLs assinadas, endereços internos (`localhost`, `127.0.0.1`) ou chamadas reais de rede (`fetch`, `XMLHttpRequest`, APIs externas) dentro das telas reproduzidas.
- Documentos técnicos internos, matrizes de cobertura ou capturas de comparação visual dentro de `docs/` (manter fora de `docs/`, ex.: `gestao/`).

---

## 5. Domínio, fronteira entre repositórios e validação obrigatória

- **Sistema principal (privado):** `../novo` — somente leitura durante tarefas de documentação (nunca alterar código, banco de produção ou workflow de deploy do sistema principal sem autorização).
- **Domínio institucional:** `https://manual.cermam.com.br/` (`site_url` em `mkdocs.yml`). Utilizar exclusivamente caminhos relativos em `docs/` e não manter links absolutos apontando para `/serem-manual/`.
- Antes de encerrar qualquer alteração documental, executar obrigatoriamente os **quatro validadores oficiais**:
  ```powershell
  .venv\Scripts\python.exe scripts\validar_manual.py
  .venv\Scripts\mkdocs.exe build --strict
  node scripts\testar_simulador.mjs
  node scripts\testar_navegador.mjs
  ```
- **Testes de navegador específicos:** toda nova funcionalidade ou alteração relevante nas interfaces reproduzidas deverá receber cenários de teste dedicados em `scripts/testar_navegador.mjs` (validando interações reais, estados, downloads, responsividade, zero chamadas ao backend real e zero erros de console).
- **Paridade matemática da Apuração de Resultados:** sempre que houver alteração nas regras de cálculo da Apuração de Resultados em `../novo` (`ApuracaoCalculadoraService`), atualizar obrigatoriamente o simulador local (`docs/assets/telas/adaptador-tela.js`) e os cenários de paridade PHP BCMath em `scripts/testar_simulador.mjs`.
- Nunca executar `git commit` ou `git push` sem autorização expressa do usuário.
