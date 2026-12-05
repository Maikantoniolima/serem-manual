---
name: serem-manual
description: Skill de manutenção sincronizada do Manual AREMAN (repositório público serem-manual) com reprodução fiel das telas reais do sistema principal Laravel (novo). Aplicar sempre que telas da Área do Candidato, Portal Público, Administrador ou Avaliador forem criadas ou alteradas e precisarem ser refletidas na documentação.
---

# Skill `serem-manual` — Manutenção Fiel do Manual AREMAN

## Princípio inviolável

A interface real do sistema em `C:\xampp-new\htdocs\project\pessoal\serem\novo` é a **fonte única de verdade visual**. Nenhuma tela existente pode ser redesenhada, reinterpretada ou substituída por uma interface aproximada.

## Caminhos

- **Sistema principal (privado — somente leitura):** `C:\xampp-new\htdocs\project\pessoal\serem\novo`
- **Manual AREMAN (público — destino das edições):** `C:\xampp-new\htdocs\project\pessoal\serem\serem-manual`

## Procedimento obrigatório por tela

1. **Inspecionar a tela real:** localizar rota, controller, request, service e view Blade em `novo`.
2. **Capturar o HTML real renderizado com dados fictícios:** executar em ambiente local/teste isolado (transação revertida ou base de testes), nunca com dados reais.
3. **Capturar screenshot de referência** da tela real (desktop e mobile).
4. **Sanitizar o HTML e reaproveitar o CSS compilado oficial:**
   - Reutilizar `docs/assets/sistema/app.css` (após revisão de segurança) e imagens institucionais aprovadas.
   - Remover `_token`, `csrf-token`, dev loggers, reCAPTCHA, bundles JS privados, dados pessoais e URLs locais/reais.
   - Substituir apenas o comportamento de backend/rede via `docs/assets/telas/adaptador-tela.js` e Alpine local.
   - Não inserir nenhum controle artificial dentro da tela reproduzida.
5. **Integrar diretamente na página do manual:**
   - Incorporar via `<div class="areman-tela">` com `<iframe>` na seção correspondente, contendo apenas legenda demonstrativa + botões **Reiniciar** e **Expandir** fora da interface.
   - Não criar categorias independentes de tutoriais interativos.
   - Seguir o padrão visual sóbrio/compacto e tipografia definidos em `serem-manual/AGENTS.md`.
6. **Validar antes de entregar:**
   - Executar `scripts/validar_manual.py`, `mkdocs build --strict` e `node scripts/testar_simulador.mjs`.
   - Capturar screenshot da reprodução no mesmo viewport/tema e comparar visualmente com a tela original (desktop e mobile).
   - Não alterar o sistema principal nem executar `git commit`/`git push` sem autorização.
