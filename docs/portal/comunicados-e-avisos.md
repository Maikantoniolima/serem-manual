# Comunicados e Avisos

## Visão geral

O Portal Público utiliza dois mecanismos complementares para manter visitantes e candidatos informados sobre alterações de cronograma, orientações gerais e avisos prioritários:

1. **Faixa de Avisos no topo do portal** (`aviso-ticker`): exibida acima do cabeçalho em todas as páginas públicas sempre que existir ao menos um aviso vigente direcionado ao público.
2. **Página de Comunicados** (`/comunicados` e `/comunicados/{slug}`): repositório completo de notas e orientações institucionais publicadas pela equipe de gestão.

---

## 1. Faixa única de avisos no topo

A faixa superior é renderizada automaticamente quando há avisos ativos (`PUBLICADO` com público-alvo `PUBLICO`) cadastrados em [Gestão do Portal → Avisos](../administrador/portal-e-comunicacao/gestao-do-portal.md):

- **Exibição:** apresenta **1 aviso por vez** em rolagem horizontal suave, alternando automaticamente a cada **12 segundos** quando há mais de um aviso ativo.
- **Prioridades e aparência real:**
  - **`Urgente`:** fundo vermelho (`#c62828`) com texto branco e rótulo `Urgente`.
  - **`Importante`:** fundo amarelo-âmbar (`#f5b93a`) com texto escuro e rótulo `Importante`.
  - **`Normal`:** fundo verde-lima (`#a6c544`) com texto escuro (sem rótulo de alerta).
- **Comportamento no Portal Público:** diferentemente dos painéis autenticados (onde o usuário pode fechar a faixa na sessão), no Portal Público a faixa permanece fixa enquanto o aviso estiver vigente (`dismissible = false`). Quando nenhum aviso público está ativo, a faixa não aparece.

---

## 2. Comunicados Oficiais (`/comunicados`)

No menu principal, clique em **Comunicados** para consultar todas as notas publicadas, ordenadas da mais recente para a mais antiga.

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../telas/portal/portal-comunicados.html" data-src="../../telas/portal/portal-comunicados.html" title="Listagem de Comunicados Oficiais" style="height: 760px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

Ao clicar em um comunicado, abre a página de leitura completa (`/comunicados/{slug}`):

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../telas/portal/portal-comunicado-detalhe.html" data-src="../../telas/portal/portal-comunicado-detalhe.html" title="Leitura de Comunicado Oficial" style="height: 740px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Veja também

- [Página Inicial do Portal Público](pagina-inicial.md)
- [Publicações Oficiais](publicacoes-oficiais.md)
- [Manual Administrativo: Gestão do Portal](../administrador/portal-e-comunicacao/gestao-do-portal.md)
