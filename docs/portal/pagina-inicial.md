# Página Inicial do Portal Público

## Visão geral

A **Página Inicial** (`/`) concentra os principais destaques do portal em uma sequência clara: **Faixa de Avisos** (quando ativa), **Cabeçalho com menu principal**, **Banner Principal**, **Processos Seletivos com filtros rápidos**, **Publicações Oficiais recentes**, **Comunicados** e **Rodapé institucional**.

## Conhecendo a interface real

<div class="areman-tela" data-guia="portal-inicio" data-guia-titulo="Navegação na Página Inicial do Portal Público">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../telas/portal/portal-inicio.html" data-src="../../telas/portal/portal-inicio.html" title="Página Inicial do Portal Público" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (reprodução da interface real do Portal Público).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Componentes reais da Página Inicial

1. **Faixa de Avisos (condicional):** aparece acima do cabeçalho somente quando existe ao menos um aviso `PUBLICADO` com público `PUBLICO` vigente. Exibe 1 aviso por vez com rotação automática a cada 12 segundos ([detalhes em Comunicados e Avisos](comunicados-e-avisos.md)).
2. **Cabeçalho fixo (`sticky`):** logotipo institucional à esquerda, 6 links de navegação no centro (`Início`, `Processos seletivos`, `Publicações Oficiais`, `Resultados`, `Comunicados`, `Central de ajuda`) e botão **Entrar** (ou **Meu painel**) à direita.
3. **Banner Principal (`Hero Banner`):** exibe os banners ativos configurados em Gestão do Portal (ou a apresentação institucional padrão quando nenhum banner promocional está ativo).
4. **Seção Processos seletivos:**
   - **5 abas de filtro com contadores em tempo real:** `Todos`, `Inscrições abertas`, `Em breve`, `Em andamento` e `Finalizados`.
   - **Campo de busca:** pesquisa por nome ou código do edital/processo.
   - **Cards de processo:** mostram código/ano, badge colorida de situação, título, descrição resumida, datas de inscrição, valor da taxa (ou *Inscrição gratuita*) e botões de consulta/inscrição. Cards com **Inscrições abertas** recebem destaque visual em borda verde-lima.
   - **Estado vazio:** quando nenhum processo atende ao filtro ou não há certames publicados, o portal exibe mensagem informativa clara em vez de uma grade quebrada.
5. **Publicações Oficiais recentes e Comunicados ativos:** exibem automaticamente os atos mais recentes divulgados pela equipe administrativa; se não houver comunicados ativos no momento, a seção não exibe itens desatualizados.
6. **Rodapé institucional:** dividido em 3 colunas (**Navegação**, **Atendimento** com **Verificar Autenticidade** e **Área do candidato** com **Meu painel**, **Criar conta** e **Recuperar senha**), seguido da faixa de direitos e links para **Política de privacidade** e **Termos de uso**.

## Impacto das ações administrativas na Página Inicial

- Publicar ou encerrar um processo seletivo em [Gestão de Processos](../administrador/processos-seletivos/gestao-de-processos.md) atualiza automaticamente os contadores e a aba correspondente na Página Inicial.
- Alterar prazos de inscrição muda imediatamente a badge do card (`Em breve` → `Inscrições abertas` → `Inscrições encerradas`).
- Ativar/pausar banners, avisos ou comunicados em [Gestão do Portal](../administrador/portal-e-comunicacao/gestao-do-portal.md) reflete diretamente na visibilidade destes blocos.

## Veja também

- [Processos Seletivos](processos-seletivos.md)
- [Comunicados e Avisos](comunicados-e-avisos.md)
- [Entenda os Status do Portal Público](status/entenda-os-status.md)
