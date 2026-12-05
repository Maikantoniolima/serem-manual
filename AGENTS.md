# AGENTS.md — Governança de Manutenção do Manual AREMAN (`serem-manual`)

Este documento estabelece as regras permanentes para qualquer agente de IA ou colaborador que mantiver o repositório público **Manual AREMAN** (`serem-manual`).

---

## 1. Regra fundamental de fidelidade visual

> **A interface real é a fonte única de verdade visual. Nenhuma tela existente poderá ser redesenhada, reinterpretada ou substituída por uma interface similar.**

- **Não** criar interfaces "inspiradas" no AREMAN nem reinterpretar layout, cores, tipografia, bordas ou componentes por aproximação.
- **Reaproveitar** os recursos visuais compilados do sistema principal após revisão de segurança: CSS compilado pelo Vite/Tailwind (`docs/assets/sistema/app.css`), fontes (`Inter`, `Outfit`), ícones (`Material Symbols Outlined`) e imagens institucionais oficiais.
- **Produzir cada tela** a partir do HTML efetivamente renderizado pelo Laravel com dados 100% fictícios, devidamente sanitizado e isolado em `<iframe>` (`docs/telas/<area>/<tela>.html`).
- **Remover quaisquer controles artificiais** dentro da tela reproduzida: não incluir seletores de modo guiado/livre, seletores de cenários, botões "Simular erros" ou "Preencher exemplo", barras artificiais de etapas nem cabeçalhos de simulador.
- **Controles externos permitidos:** exclusivamente uma barra discreta **fora** do `<iframe>` contendo a legenda de ambiente demonstrativo e os botões **Reiniciar** e **Expandir**.
- **Validação visual obrigatória:** toda reprodução deve ser validada visualmente contra a aplicação real (mesmas dimensões de viewport, mesmo tema e estado equivalente, em desktop e mobile). Caso uma tela real não possa ser acessada, não inventar interface substituta — registrar o impedimento.

---

## 2. Padrão visual e estrutural do manual

- Visual institucional sóbrio, compacto, funcional e orientado à leitura (evitar estética de landing page comercial, gradientes decorativos, banners gigantes, excesso de sombras, bordas exageradamente arredondadas, cards decorativos, badges promocionais e emojis decorativos).
- Não exibir link de repositório GitHub, stars ou forks no cabeçalho.
- Manter busca e alternância entre temas claro e escuro.
- Escala tipográfica de referência (fonte `Inter`):
  - `H1`: 26px · `H2`: 20px · `H3`: 16px · Texto normal: 14px–15px
  - Menu superior e menu lateral: 13px · Índice lateral: 12px–13px · Legendas: 12px
- **Navegação superior padrão:** `Início`, `Candidato`, `Administrador`, `Avaliador`, `Portal Público` e `Novidades`.
- **Sem seção independente de tutoriais:** toda documentação deve integrar texto instrucional e interface interativa na mesma página, posicionando a tela reproduzida diretamente na seção correspondente. Perguntas frequentes devem ficar integradas às respectivas páginas e áreas.

---

## 3. Conteúdo textual

- Linguagem direta, objetiva e orientada ao usuário final em português do Brasil.
- Utilizar exatamente os nomes reais dos botões, menus, abas, campos e mensagens exibidos pelo sistema.
- Sinalizar funcionalidades condicionais ao processo seletivo ou edital com `<span class="doc-tag doc-tag--cond">Condicional</span>`.
- Evitar introduções longas, repetições, excesso de negrito e jargões técnicos voltados ao usuário final (não explicar `sessionStorage`, JavaScript, Alpine ou arquitetura interna do manual nas páginas de uso).
- Nunca inventar regras de negócio, campos, etapas ou status.

---

## 4. Segurança, privacidade e LGPD (repositório público)

É **expressamente proibido** publicar neste repositório:

- Código PHP privado, arquivos Blade completos com lógica interna ou bundles JS privados do Laravel sem revisão.
- Tokens CSRF (`_token`, `csrf-token`), chaves de reCAPTCHA, sessões reais, credenciais, `.env`, dumps SQL ou logs.
- Dados reais de candidatos, avaliadores, administradores ou equipe (usar apenas dados fictícios: CPF `123.456.789-09`, e-mail `@areman.exemplo.br`, CEP `69000-000`, protocolo `INS-2026-DEMO01`).
- Documentos reais, URLs assinadas ou endereços internos (`localhost`, `127.0.0.1`).
- Chamadas reais de rede (`fetch`, `XMLHttpRequest`, APIs externas ou envio de formulários ao backend) dentro das telas reproduzidas.

---

## 5. Fronteira entre repositórios e validação obrigatória

- **Sistema principal (privado):** `../novo` — somente leitura durante tarefas de documentação (nunca alterar código ou deploy do sistema principal sem autorização).
- **Compatibilidade GitHub Pages:** usar exclusivamente caminhos relativos compatíveis com o subdiretório `/serem-manual/`.
- Antes de encerrar qualquer alteração, executar obrigatoriamente:
  ```powershell
  .venv\Scripts\python.exe scripts\validar_manual.py
  .venv\Scripts\mkdocs.exe build --strict
  node scripts\testar_simulador.mjs
  ```
- Comparar capturas da tela original e da reprodução no manual em desktop e mobile.
- Nunca executar `git commit` ou `git push` sem autorização expressa.
