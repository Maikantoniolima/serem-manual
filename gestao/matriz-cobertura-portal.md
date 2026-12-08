# Matriz Técnica de Cobertura — Portal Público (Manual AREMAN)

Documento interno de controle (mantido fora de `docs/`, sem dados reais ou informações confidenciais).

## Resumo de Cobertura
- **Rotas públicas reais auditadas:** 12 rotas públicas principais (`/`, `/processos`, `/processos/{id}`, `/processos/{id}/editais/{editalId}/download`, `/publicacoes`, `/publicacoes/{uuid}`, `/publicacoes/{uuid}/versoes/{numero}/arquivos/{arquivo}`, `/comunicados`, `/comunicados/{slug}`, `/autenticidade`, `/ajuda`, `/paginas/{slug}`).
- **Itens do menu principal:** 6 / 6 (100%) + CTA `Entrar` + Faixa de Avisos + Rodapé + Páginas Institucionais.
- **Telas reais capturadas e sanitizadas (`docs/telas/portal/`):** 10 telas novas + 1 tela reaproveitada (`docs/telas/candidato/autenticidade.html`) = **11 telas reais**.
- **PDFs demonstrativos oficiais do Portal Público:** `edital-01-2026-demo.pdf`, `retificacao-01-edital-2026-demo.pdf`, `resultado-preliminar-2026-demo.pdf`.

## Matriz Funcional

| Área / Menu | Funcionalidade | Rota | Condição de exibição | Estados possíveis | Dependência administrativa | Autenticação | Página no Manual | Reprodução | Situação |
|---|---|---|---|---|---|---|---|---|---|
| Faixa de Avisos | Aviso único rotativo no topo (12s, marquee) | Global | Aviso `PUBLICADO` com público `PUBLICO` vigente | `Urgente`, `Importante`, `Normal`, Oculta | Gestão do Portal → Avisos | Não | `portal/comunicados-e-avisos.md` | `portal-inicio.html` | Coberto |
| Início | Hero banner + processos filtráveis + publicações + comunicados | `/` | Sempre pública | Com/sem processos abertos, 5 abas de situação, busca `q` | Gestão do Portal + Processos | Não | `portal/pagina-inicial.md` | `portal-inicio.html` | Coberto |
| Processos seletivos | Listagem com busca e filtros múltiplos (ano, situação, programa, instituição) | `/processos` | Processos disponíveis no portal | `ABERTAS`, `EM_BREVE`, `ENCERRADAS`, `EM_ANDAMENTO`, `FINALIZADO` | Gestão de Processos (Publicar/Encerrar) | Não | `portal/processos-seletivos.md` | `portal-processos.html` | Coberto |
| Detalhes do Processo | Informações gerais, Cronograma Oficial (Manaus), Editais PDF e CTAs | `/processos/{id}` | Processo público | `Inscreva-se aqui`, `Inscrições em breve`, `Acessar Inscrição`; etapas `EM_ANDAMENTO`, `EM_BREVE`, `AGUARDANDO_PROXIMA_ABERTURA`, `ENCERRADA`, `A definir` | Gestão de Processos + Editais + Cronograma | Não (CTA leva ao `/login`) | `portal/detalhes-do-processo.md` | `portal-processo-detalhe.html` | Coberto |
| Publicações Oficiais | Listagem, busca, filtros por tipo (8 tipos) e processo, detalhe versionado e download | `/publicacoes`, `/publicacoes/{uuid}` | Publicação `PUBLICADO` vigente | 8 tipos (`EDITAL`, `RETIFICACAO`, `CRONOGRAMA`, `RESULTADO`, `CONVOCACAO`, `HOMOLOGACAO`, `GABARITO`, `OUTRO`); histórico `v1..vN`; vínculo de retificação | Publicações Oficiais (Publicar/Nova Versão/Retirar) | Não | `portal/publicacoes-oficiais.md` | `portal-publicacoes.html`, `portal-publicacao-detalhe.html` | Coberto |
| Resultados | Consulta pública de resultados oficiais em PDF | `/publicacoes?tipo=RESULTADO` | Publicação tipo `RESULTADO` vigente | Preliminar, Definitivo, Convocação (via PDFs oficiais) | Publicações Oficiais + Apuração de Resultados | Não (nota individual exige login) | `portal/resultados-e-classificacoes.md` | `portal-resultados.html` | Coberto |
| Comunicados | Listagem e leitura completa de comunicados oficiais | `/comunicados`, `/comunicados/{slug}` | Comunicado `PUBLICADO` vigente | Ativo / Nenhum comunicado | Gestão do Portal → Comunicados | Não | `portal/comunicados-e-avisos.md` | `portal-comunicados.html`, `portal-comunicado-detalhe.html` | Coberto |
| Central de ajuda | Cartões (Manual do candidato + Falar com suporte), busca e FAQs por categoria | `/ajuda` | Sempre pública | Com/sem FAQs, filtrado por categoria ou busca | Gestão do Portal → FAQs / Categorias FAQ | Não (Suporte exige login) | `portal/central-de-ajuda.md` | `portal-ajuda.html` | Coberto |
| Autenticidade | Consulta pública de Chave SHA-256 (Inscrição e Recurso) | `/autenticidade` | Sempre pública (30 req/min/IP) | Localizado, Não localizado/Inválido, Campo vazio | Emissão automática na Inscrição/Recurso | Não | `portal/autenticidade-de-documentos.md` | `candidato/autenticidade.html` | Coberto |
| Páginas Institucionais | Política de privacidade, Termos de uso e páginas de rodapé | `/paginas/{slug}` | Página `PUBLICADO` | Ativa / 404 se inativa | Gestão do Portal → Páginas | Não | `portal/paginas-institucionais.md` | `portal-pagina-institucional.html` | Coberto |
| Navegação Mobile | Menu hambúrguer, cards responsivos e leitura no celular | Todas | Viewports < 1024px | Menu aberto / fechado | Layout responsivo nativo | Não | `portal/primeiros-passos/navegacao-no-celular.md` | Validado em 390×844 e 360×800 | Coberto |
