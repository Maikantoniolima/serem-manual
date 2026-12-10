---
name: serem-manual
description: Skill permanente de manutenção sincronizada do Manual AREMAN (repositório público serem-manual, publicado em https://manual.cermam.com.br/) com reprodução fiel das telas reais do sistema principal Laravel (novo). Aplicar sempre que funcionalidades, fluxos, status ou telas da Área do Candidato, Portal Público, Administrador ou Avaliador forem criadas ou alteradas.
---

# Skill `serem-manual` — Manutenção Fiel do Manual AREMAN

## Princípios invioláveis

1. **Código atual como fonte de verdade:** nunca inventar telas, campos, botões, status, mensagens, prazos ou regras de negócio.
2. **Fidelidade visual absoluta:** a interface real do sistema em `C:\xampp-new\htdocs\project\pessoal\serem\novo` é a fonte única de verdade visual. Nenhuma tela existente pode ser redesenhada ou reinterpretada.
3. **Repositório público seguro (LGPD):** zero dados reais, zero tokens/CSRF/reCAPTCHA, zero chamadas reais de rede nas telas estáticas, zero artefatos internos dentro de `docs/`.

## Caminhos e endereço oficial

- **Sistema principal (privado — somente leitura):** `C:\xampp-new\htdocs\project\pessoal\serem\novo`
- **Manual AREMAN (público — destino das edições):** `C:\xampp-new\htdocs\project\pessoal\serem\serem-manual`
- **Domínio institucional:** `https://manual.cermam.com.br/`
- **Matrizes técnicas de controle (fora de `docs/`):** `gestao/matriz-homologacao-operacoes.md`, `gestao/matriz-auditoria-completude.md`, `gestao/matriz-cobertura-candidato.md`, `gestao/matriz-cobertura-avaliador.md`, `gestao/matriz-menu-administrador.md`, `gestao/matriz-cobertura-administrador.md`, `gestao/matriz-procedimentos-administrativos.md`, `gestao/matriz-menu-portal.md`, `gestao/matriz-cobertura-portal.md` e `gestao/matriz-conhecimento-suporte.md`
- **Fronteira com backlog técnico:** manter o backlog técnico de defeitos/evoluções estritamente fora do repositório público do manual e preservar todas as decisões funcionais já validadas pelo responsável pelo projeto.

## Procedimento obrigatório por alteração ou nova tela

1. **Auditar o código real em `novo`:** localizar rota, controller, request, service, model e view Blade — incluindo ações administrativas que gerem alertas, pendências, notificações, e-mails ou liberações excepcionais para o candidato. Confirmar exatamente o que existe e o que não existe.
2. **Capturar o HTML real renderizado com dados 100% fictícios:** executar em transação revertida sobre a base de testes (`serem_test`), jamais contra produção e jamais com dados pessoais reais.
3. **Sanitizar e reaproveitar o CSS oficial:**
   - Reutilizar `docs/assets/sistema/app.css` e imagens institucionais aprovadas.
   - Remover `_token`, `csrf-token`, dev loggers, reCAPTCHA, bundles JS privados, modal de créditos com nomes pessoais, URLs `localhost`/`127.0.0.1` e endereços IP locais (substituir por IP RFC 5737 `203.0.113.10`).
   - Substituir apenas interações de rede/formulário por respostas locais via `docs/assets/telas/adaptador-tela.js` e Alpine local.
   - Não inserir controles artificiais dentro da tela reproduzida.
4. **Integrar ao conteúdo, menu real, autoatendimento e glossário:**
   - Preservar o alinhamento do menu lateral à estrutura real do sistema (Área do Candidato, Área do Avaliador — separando **Avaliador de Banca** e **Avaliador de Recursos** — e **Painel Administrativo** seguindo os 8 grupos reais e 27 itens de `admin-sidebar.blade.php`) sem quebrar URLs existentes.
   - No **Painel Administrativo**, manter em nível operacional seguro (sem credenciais, segredos, buckets, endpoints privados, caminhos de disco ou comandos cron literais) os tópicos de Integrações, Backup Externo (R2/B2), Automações, Auditoria e Saúde do Sistema.
   - Incorporar via `<div class="areman-tela">` com `<iframe>`. Para demonstrações de procedimentos operacionais sequenciais, acoplar obrigatoriamente o motor compartilhado de treinamento guiado (`data-guia="<id>"` + `data-guia-titulo="..."`, registrado nos catálogos `docs/assets/telas/roteiros-guiados.js`, `roteiros-candidato.js`, `roteiros-avaliador.js` e `roteiros-portal.js` e executado por `docs/assets/telas/treinamento-guiado.js`/`treinamento-guiado.css`), reutilizando a mesma tela HTML sem duplicação, com barra superior discreta (**Guiado**, **Explorar livre**, **Recomeçar**, **Expandir**). Todos os roteiros devem respeitar o padrão de navegação controlada pelo usuário: fechamento pelo botão **X** no canto superior direito do balão, ação auxiliar **Mostrar para mim** (executa a ação real e valida sem avanço automático), rodapé fixo com **Anterior** (restauração segura de estado) e **Próximo** / **Concluir**, e ajuste dinâmico de altura do `<iframe>` sem espaço branco excessivo abaixo do rodapé. Demonstrações puramente consultivas permanecem em modo livre.
   - Revisar **Central de Pendências** (Candidato), **Reserva Exclusiva / Critérios / Decisão Condicional / Intervenções Administrativas** (Avaliadores), **E-mails e notificações / Comunicações**, **Solução de Problemas** (5 blocos padronizados), **Entenda os status do sistema** e serviços públicos vinculados sempre que houver mudanças de interface, permissões, validações, critérios operacionais, status, alertas ou comunicações.
   - Atualizar as matrizes de cobertura em `gestao/`.
   - Usar apenas caminhos relativos (compatíveis com `https://manual.cermam.com.br/`).
5. **Validar antes de encerrar (4 validadores obrigatórios):**
   - Executar obrigatoriamente os quatro validadores oficiais:
     1. `.venv\Scripts\python.exe scripts\validar_manual.py`
     2. `.venv\Scripts\mkdocs.exe build --strict`
     3. `node scripts\testar_simulador.mjs`
     4. `node scripts\testar_navegador.mjs`
   - **Testes de navegador específicos:** adicionar ou atualizar cenários dedicados em `scripts/testar_navegador.mjs` sempre que houver nova funcionalidade ou alteração relevante em interfaces reproduzidas.
   - **Paridade da Apuração de Resultados:** sempre que as regras de cálculo de `ApuracaoCalculadoraService` forem alteradas em `novo`, atualizar e revalidar os cenários de paridade PHP BCMath × simulador demonstrativo (`adaptador-tela.js` e `scripts/testar_simulador.mjs`).
   - **Critério de completude:** nunca usar a quantidade de telas ou o sucesso do build como comprovação automática de cobertura funcional integral; atualizar `gestao/matriz-homologacao-operacoes.md` e `gestao/matriz-auditoria-completude.md` por operação.
   - Validar visualmente desktop e mobile (e temas claro/escuro) com capturas limpas comparadas às telas reais.
   - Confirmar que `novo` permanece sem alterações (`git status --short` vazio) e não executar `git commit`/`git push` sem autorização expressa.
