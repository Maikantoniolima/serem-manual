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
3. **Banner Principal (`Hero Banner`):** acompanha dinamicamente todo o ciclo de vida do processo vinculado (ou exibe a apresentação institucional padrão quando nenhum banner promocional está ativo). Quando as inscrições encerram mas o certame continua em execução, o banner alterna automaticamente para **EM ANDAMENTO**, destacando a **Situação atual** (fase vigente ou acompanhamento contextual, como *Aguardando aplicação da prova teórica*), a **Próxima etapa** cronológica com data e horário (`Horário de Manaus`), a ação principal **Acompanhar minha inscrição** e, de forma secundária e discreta, a data de encerramento das inscrições.
4. **Seção Processos seletivos:**
   - **5 abas de filtro com contadores em tempo real:** `Todos`, `Inscrições abertas`, `Em breve`, `Em andamento` e `Finalizados`.
   - **Campo de busca:** pesquisa por nome ou código do edital/processo.
   - **Cards de processo:** mostram código/ano, badge colorida de situação (`Inscrições abertas` em verde com borda verde-lima, `Inscrições em breve` em azul, `Em andamento` em âmbar após o encerramento das inscrições e `Finalizado` em cinza), título, resumo, fase vigente ou acompanhamento contextual, próxima etapa cronológica em `Horário de Manaus`, informação discreta de encerramento das inscrições e botões de ação coerentes com o momento do certame (**Inscreva-se**, **Acompanhar minha inscrição**, **Ver detalhes do processo** e, quando houver resultado acadêmico/final publicado, **Consultar resultados**).
   - **Estado vazio:** quando nenhum processo atende ao filtro ou não há certames publicados, o portal exibe mensagem informativa clara em vez de uma grade quebrada.
5. **Publicações Oficiais recentes e Comunicados ativos:** exibem automaticamente os atos mais recentes divulgados pela equipe administrativa; se não houver comunicados ativos no momento, a seção não exibe itens desatualizados.
6. **Rodapé institucional:** dividido em 3 colunas (**Navegação**, **Atendimento** com **Verificar Autenticidade** e **Área do candidato** com **Meu painel**, **Criar conta** e **Recuperar senha**), seguido da faixa de direitos e links para **Política de privacidade** e **Termos de uso**.

## Impacto das ações administrativas na Página Inicial

- Publicar ou encerrar um processo seletivo em [Gestão de Processos](../administrador/processos-seletivos/gestao-de-processos.md) atualiza automaticamente os contadores e a aba correspondente na Página Inicial.
- Alterar prazos de inscrição ou fases do cronograma atualiza automaticamente o banner, os contadores e a badge do card (`Inscrições em breve` → `Inscrições abertas` → `Em andamento` → `Finalizado`), mantendo o encerramento das inscrições como detalhe secundário enquanto houver etapas em execução ou futuras.
- Ativar/pausar banners, avisos ou comunicados em [Gestão do Portal](../administrador/portal-e-comunicacao/gestao-do-portal.md) reflete diretamente na visibilidade destes blocos.

## Veja também

- [Processos Seletivos](processos-seletivos.md)
- [Comunicados e Avisos](comunicados-e-avisos.md)
- [Entenda os Status do Portal Público](status/entenda-os-status.md)
