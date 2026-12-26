# Matriz de Correspondência dos Menus — Painel Administrativo (Manual AREMAN)

Fonte única de verdade auditada: `C:\xampp-new\htdocs\project\pessoal\serem\novo\resources\views\layouts\partials\admin-sidebar.blade.php` e `admin-topbar.blade.php`.

> **Decisão de rota preservada:** o repositório `serem-manual` já possuía a seção e a rota `administrador/` (`https://manual.cermam.com.br/administrador/`) configuradas em `mkdocs.yml`, `docs/index.md` e `scripts/validar_manual.py`. Conforme diretriz do projeto, a convenção existente `administrador/` foi preservada integralmente para não quebrar URLs nem referências já publicadas.

## 1. Elementos de Cabeçalho, Ação Primária e Rodapé da Sidebar

| Área da Interface | Elemento Real | Ordem | Permissão / Condição | Página do Manual | Cobertura |
|---|---|---|---|---|---|
| Ação primária (topo da sidebar) | **Novo Processo** (`+`) | 0 | `create Processo` (`processos.create`) | `administrador/processos-seletivos/gestao-de-processos.md` | Documentado |
| Barra superior (topbar) | **Buscar no painel...** | Topbar 1 | Autenticado no shell admin | `administrador/primeiros-passos/navegacao-e-seguranca.md` | Documentado |
| Barra superior (topbar) | **Notificações** (Sino — Suporte) | Topbar 2 | Autenticado (oculto `Marcar todas lidas` para `ANALISTA_RECURSOS`) | `administrador/primeiros-passos/navegacao-e-seguranca.md` | Documentado |
| Barra superior (topbar) | **Ajuda** (`?`) | Topbar 3 | Autenticado (`public.help` ou Manual do Avaliador para `ANALISTA_RECURSOS`) | `administrador/primeiros-passos/navegacao-e-seguranca.md` | Documentado |
| Barra superior (topbar) | **Perfil do Usuário** (`Meu Perfil`, `Segurança`, `Sair`) | Topbar 4 | Autenticado (`Meu Perfil`/`Segurança` ocultos para `ANALISTA_RECURSOS`) | `administrador/primeiros-passos/navegacao-e-seguranca.md` | Documentado |
| Banner global condicional | **Modo de Assistência Ativo** | Topo do `<main>` | Sessão `admin_assistencia_candidato` ativa (`candidatos.assist`) | `administrador/gestao-de-candidatos/candidatos.md` | Documentado |
| Faixa superior condicional | **Avisos Internos** (`aviso-ticker`) | Acima da topbar | Avisos publicados para o portal admin | `administrador/portal-e-comunicacao/gestao-do-portal.md` | Documentado |
| Rodapé da sidebar | **Suporte** | Rodapé 1 | `manage Chamado` ou `suporte.view` | `administrador/portal-e-comunicacao/suporte-chamados.md` | Documentado |
| Rodapé da sidebar | **Ir para site** | Rodapé 2 | Autenticado (abre Portal Público em nova aba) | `administrador/primeiros-passos/navegacao-e-seguranca.md` | Documentado |
| Rodapé da sidebar | **Sair** | Rodapé 3 | Autenticado (`POST /logout`) | `administrador/primeiros-passos/navegacao-e-seguranca.md` | Documentado |

---

## 2. Correspondência Completa dos 8 Grupos, 31 Links Diretos e 27 Módulos do Menu Lateral

> **Nota quantitativa:** os 8 grupos contêm **31 links diretos** na barra lateral (sendo 9 em *Relatórios*: *Inteligência Gerencial*, *Central de Relatórios*, 6 categorias temáticas da Central agrupadas conceitualmente como 1 módulo de categorias, e *Resultados e Classificação por Item*, totalizando 27 itens/módulos funcionais equivalentes).

| Grupo Original | Módulo Original | Submenu Original | Ordem | Permissão / Condição Real | Página do Manual | Cobertura |
|---|---|---|---|---|---|---|
| **Visão Geral** | Painel Geral | — | 1.1 | Autenticado no Painel Admin (exceto `ANALISTA_RECURSOS`, que é redirecionado para Recursos Recebidos) | `administrador/visao-geral/painel-geral.md` | Documentado |
| **Processos Seletivos** | Processos Seletivos | Gestão de Processos | 2.1 | `viewAny Processo` (`processos.view`) | `administrador/processos-seletivos/gestao-de-processos.md` | Documentado |
| **Processos Seletivos** | Processos Seletivos | Editais | 2.2 | `viewAny Processo` (`processos.view`) | `administrador/processos-seletivos/editais.md` | Documentado |
| **Processos Seletivos** | Processos Seletivos | Programas / Residências | 2.3 | `viewAny Processo` (`processos.view`) | `administrador/processos-seletivos/programas-residencias.md` | Documentado |
| **Processos Seletivos** | Processos Seletivos | Instituições | 2.4 | `viewAny Processo` (`processos.view`) | `administrador/processos-seletivos/instituicoes.md` | Documentado |
| **Processos Seletivos** | Processos Seletivos | Ofertas e Vagas | 2.5 | `viewAny Processo` (`processos.view`) | `administrador/processos-seletivos/ofertas-e-vagas.md` | Documentado |
| **Processos Seletivos** | Processos Seletivos | Cotas | 2.6 | `viewAny Cota` (`cotas.view`) | `administrador/processos-seletivos/cotas.md` | Documentado |
| **Processos Seletivos** | Processos Seletivos | Bonificações | 2.7 | `viewAny Bonificacao` (`bonificacoes.view`) | `administrador/processos-seletivos/bonificacoes.md` | Documentado |
| **Processos Seletivos** | Processos Seletivos | Inscrições | 2.8 | `viewAny Processo` (`processos.view` / `inscricoes.view`) | `administrador/processos-seletivos/inscricoes.md` | Documentado |
| **Gestão de Candidatos** | Candidatos | — | 3.1 | `ADMIN` / SuperAdmin / `candidatos.view` / `processos.view` | `administrador/gestao-de-candidatos/candidatos.md` | Documentado |
| **Etapas de Seleção** | Etapas de Seleção | Gestão de Ensalamento → Ensalamento | 4.1 | `ensalamento.view` | `administrador/etapas-de-selecao/gestao-de-ensalamento/index.md` (+ 15 páginas temáticas) | Documentado |
| **Etapas de Seleção** | Etapas de Seleção | Gestão de Ensalamento → Locais de Prova | 4.2 | `locais_prova.view` | `administrador/etapas-de-selecao/gestao-de-ensalamento/locais-de-prova-e-salas.md` | Documentado |
| **Etapas de Seleção** | Etapas de Seleção | Prova Teórica | 4.3 | `avaliacoes.view` / `provas.view` / `apuracoes.view` / `processos.view` | `administrador/etapas-de-selecao/prova-teorica.md` | Documentado |
| **Etapas de Seleção** | Etapas de Seleção | Avaliação Curricular | 4.4 | `avaliacoes.view` / `provas.view` / `apuracoes.view` / `processos.view` | `administrador/etapas-de-selecao/avaliacao-curricular.md` | Documentado |
| **Etapas de Seleção** | Etapas de Seleção | Recursos | 4.5 | `avaliacoes.view` / `provas.view` / `apuracoes.view` / `processos.view` (e `recursos.analisar` no modo restrito) | `administrador/etapas-de-selecao/recursos.md` | Documentado |
| **Etapas de Seleção** | Etapas de Seleção | Apuração de Resultados | 4.6 | `ADMIN` / SuperAdmin / `apuracoes.view` | `administrador/etapas-de-selecao/apuracao-de-resultados.md` | Documentado |
| **Gestão Financeira** | Pagamentos | — | 5.1 | `ADMIN` / SuperAdmin / `pagamentos.view` / `financeiro.view` | `administrador/gestao-financeira/pagamentos.md` | Documentado |
| **Relatórios** | Relatórios | Inteligência Gerencial | 6.1 | `ADMIN` / SuperAdmin / `analytics.view` (condicional) | `administrador/relatorios/inteligencia-gerencial.md` | Documentado |
| **Relatórios** | Relatórios | Central de Relatórios | 6.2 | `ADMIN` / SuperAdmin / `relatorios.view` / `analytics.view` / `auditoria.view` | `administrador/relatorios/central-de-relatorios.md` | Documentado |
| **Relatórios** | Relatórios | Inscrições e Candidatos | 6.3 | Mesma visibilidade de Relatórios | `administrador/relatorios/categorias-de-relatorios.md#1-inscricoes-e-candidatos` | Documentado |
| **Relatórios** | Relatórios | Financeiro e Isenções | 6.4 | Mesma visibilidade de Relatórios | `administrador/relatorios/categorias-de-relatorios.md#2-financeiro-e-isencoes` | Documentado |
| **Relatórios** | Relatórios | Documentos | 6.5 | Mesma visibilidade de Relatórios | `administrador/relatorios/categorias-de-relatorios.md#3-documentos` | Documentado |
| **Relatórios** | Relatórios | Avaliações e Notas | 6.6 | Mesma visibilidade de Relatórios | `administrador/relatorios/categorias-de-relatorios.md#4-avaliacoes-e-notas` | Documentado |
| **Relatórios** | Relatórios | Resultados e Classificação | 6.7 | Mesma visibilidade de Relatórios | `administrador/relatorios/categorias-de-relatorios.md#5-resultados-e-classificacao` | Documentado |
| **Relatórios** | Relatórios | Resultados e Classificação por Item | 6.8 | Mesma visibilidade de Relatórios | `administrador/relatorios/resultados-por-item.md` | Documentado |
| **Relatórios** | Relatórios | Operacionais | 6.9 | Mesma visibilidade de Relatórios | `administrador/relatorios/categorias-de-relatorios.md#6-operacionais` | Documentado |
| **Portal e Comunicação** | Portal e Comunicação | Gestão do Portal | 7.1 | `ADMIN` / SuperAdmin / `manage Page` / `portal.view` | `administrador/portal-e-comunicacao/gestao-do-portal.md` | Documentado |
| **Portal e Comunicação** | Portal e Comunicação | Publicações Oficiais | 7.2 | `ADMIN` / SuperAdmin / `manage PublicacaoOficial` / `publicacoes.view` | `administrador/portal-e-comunicacao/publicacoes-oficiais.md` | Documentado |
| **Portal e Comunicação** | Portal e Comunicação | E-mails e Campanhas | 7.3 | `ADMIN` / SuperAdmin / `manage CampanhaEmail` / `comunicacao.view` | `administrador/portal-e-comunicacao/emails-e-campanhas.md` | Documentado |
| **Portal e Comunicação** | Portal e Comunicação | Suporte (Chamados) | 7.4 | `ADMIN` / SuperAdmin / `manage Chamado` / `suporte.view` | `administrador/portal-e-comunicacao/suporte-chamados.md` | Documentado |
| **Administração** | Administração | Auditoria | 8.1 | `ADMIN` / SuperAdmin / `auditoria.view` (rota restrita a `ADMIN`) | `administrador/administracao/auditoria.md` | Documentado |
| **Administração** | Administração | Configurações | 8.2 | `ADMIN` / SuperAdmin / `viewAny ConfiguracaoSistema` / `configuracoes.view` | `administrador/administracao/configuracoes.md` | Documentado |
| **Administração** | Administração | Tipos de Documentos | 8.3 | `ADMIN` / SuperAdmin / `configuracoes.view` / `documentos.view` | `administrador/administracao/tipos-de-documentos.md` | Documentado |

---

## 3. Grupos Educacionais Complementares Autorizados

| Grupo Educacional | Subitens no Manual | Finalidade |
|---|---|---|
| **Primeiros Passos** | Acesso, perfis e 2FA; Navegação, meu perfil e segurança | Introduzir acesso administrativo, perfis RBAC, 2FA por e-mail e uso do shell |
| **Ajuda → Solução de Problemas** | Índice + 5 temas operacionais agrupados pelos módulos reais | Autoatendimento administrativo sem orientar edição direta em banco ou bypass |
| **Ajuda → Entenda os status do sistema** | Glossário consolidado de todos os domínios administrativos | Referência exata de rótulos, cores, permissões e transições |
