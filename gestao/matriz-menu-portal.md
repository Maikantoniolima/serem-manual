# Matriz de Correspondência de Menus — Portal Público (Manual AREMAN)

Documento interno de controle (mantido fora de `docs/`, sem dados sensíveis). Extraído diretamente de `resources/views/portal/shell.blade.php`, `routes/web.php`, `PortalPublicController.php`, `PublicacaoPublicaController.php` e `AutenticidadeDocumentoController.php`.

## 1. Menu Principal do Cabeçalho (Ordem Real)

| Ordem | Item real no Portal Público | Rota pública | Autenticação | Página correspondente no Manual | Reprodução real | Situação |
|---|---|---|---|---|---|---|
| 1 | **Início** | `/` | Não | `docs/portal/pagina-inicial.md` | `docs/telas/portal/portal-inicio.html` | Coberto |
| 2 | **Processos seletivos** | `/processos` e `/processos/{id}` | Não | `docs/portal/processos-seletivos.md` e `docs/portal/detalhes-do-processo.md` | `portal-processos.html`, `portal-processo-detalhe.html` | Coberto |
| 3 | **Publicações Oficiais** | `/publicacoes` e `/publicacoes/{uuid}` | Não | `docs/portal/publicacoes-oficiais.md` | `portal-publicacoes.html`, `portal-publicacao-detalhe.html` | Coberto |
| 4 | **Resultados** | `/publicacoes?tipo=RESULTADO` | Não | `docs/portal/resultados-e-classificacoes.md` | `portal-resultados.html` | Coberto |
| 5 | **Comunicados** | `/comunicados` e `/comunicados/{slug}` | Não | `docs/portal/comunicados-e-avisos.md` | `portal-comunicados.html`, `portal-comunicado-detalhe.html` | Coberto |
| 6 | **Central de ajuda** | `/ajuda` | Não | `docs/portal/central-de-ajuda.md` | `portal-ajuda.html` | Coberto |
| CTA | **Entrar** / **Meu painel** | `/login` | Transição | `docs/portal/primeiros-passos/como-usar-e-acessar.md` | Link para Manual do Candidato/Avaliador | Coberto |

## 2. Elementos de Topo, Rodapé e Serviços Públicos

| Local | Elemento real | Rota pública | Autenticação | Página correspondente no Manual | Reprodução real | Situação |
|---|---|---|---|---|---|---|
| Topo | **Faixa de avisos (`aviso-ticker`)** | Global (quando há avisos ativos) | Não | `docs/portal/comunicados-e-avisos.md` | `portal-inicio.html` | Coberto |
| Rodapé — Atendimento | **Verificar Autenticidade** | `/autenticidade` | Não | `docs/portal/autenticidade-de-documentos.md` | `docs/telas/candidato/autenticidade.html` (reuso) | Coberto |
| Rodapé — Atendimento | **Pedidos de ajuda** | `/candidato/suporte` | Sim (redireciona ao login) | `docs/portal/central-de-ajuda.md` | Link para Manual do Candidato | Coberto |
| Rodapé — Área do candidato | **Meu painel**, **Criar conta**, **Recuperar senha** | `/login`, `/cadastro`, `/esqueci-senha` | Não / Transição | `docs/portal/primeiros-passos/como-usar-e-acessar.md` | Links para Manual do Candidato | Coberto |
| Rodapé — Faixa inferior | **Política de privacidade**, **Termos de uso** e páginas extras | `/paginas/{slug}` | Não | `docs/portal/paginas-institucionais.md` | `portal-pagina-institucional.html` | Coberto |

## 3. Grupos Educacionais Adicionais Autorizados

| Grupo | Páginas no Manual |
|---|---|
| **Primeiros Passos** | `portal/primeiros-passos/como-usar-e-acessar.md`, `portal/primeiros-passos/navegacao-no-celular.md` |
| **Solução de Problemas** | `portal/solucao-de-problemas/index.md` + 3 páginas temáticas (Processos/Editais/Resultados, Acesso/Autenticidade, Problemas Técnicos) |
| **Entenda os status do sistema** | `portal/status/entenda-os-status.md` |
