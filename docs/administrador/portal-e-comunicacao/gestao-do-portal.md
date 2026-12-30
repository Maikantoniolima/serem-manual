# Gestão do Portal

## Visão geral

O módulo **Gestão do Portal** (`/admin/gestao-portal`) permite administrar todo o conteúdo editorial exibido no [Portal Público](../../portal/index.md) e nos avisos internos do AREMAN, com fluxo de revisão e aprovação, pré-visualização segura (`noindex, nofollow`) e biblioteca de mídias.

## Como acessar

No menu lateral esquerdo, expanda **Portal e Comunicação → Gestão do Portal**.

## Conhecendo a interface

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-portal.html" data-src="../../../telas/administrador/admin-portal.html" title="Módulo Gestão do Portal" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Os 8 tipos de conteúdo gerenciáveis

| Tipo | Finalidade no Portal Público / Painel |
|---|---|
| **Banners** (`banners`) | Destaques visuais da página inicial do portal com título, imagem, link e ordem de exibição. |
| **Páginas** (`paginas`) | Páginas institucionais (ex.: sobre a CERMAM, orientações gerais, políticas) com conteúdo estruturado e slug amigável. |
| **Avisos** (`avisos`) | Faixas ou alertas rápidos com prioridade (`NORMAL`, `IMPORTANTE`, `URGENTE`) e público-alvo (`PUBLICO`, `CANDIDATOS`, `INTERNO`). |
| **Comunicados** (`comunicados`) | Notas oficiais e informativos institucionais exibidos na área de comunicados do portal. |
| **Categorias de FAQ** (`categorias-faq`) | Agrupamentos temáticos das perguntas frequentes. |
| **FAQs** (`faqs`) | Perguntas e respostas exibidas na central de dúvidas do Portal Público. |
| **Menus** (`menus`) | Links de navegação exibidos no cabeçalho/rodapé do Portal Público. |
| **Mídias** (`midias`) | Biblioteca central de imagens e arquivos editoriais (limite de até **2 MB** por upload). |

## Fluxo editorial e status

Os conteúdos editoriais seguem um ciclo de publicação controlado:

| Status | Significado |
|---|---|
| `RASCUNHO` | Em elaboração; visível apenas no painel administrativo e na pré-visualização. |
| `EM_REVISAO` | Enviado para conferência editorial antes da liberação. |
| `APROVADO` | Validado e pronto para publicação. |
| `PUBLICADO` | Visível publicamente no portal (ou para o público-alvo configurado em Avisos). |
| `PAUSADO` | Temporariamente retirado de exibição sem exclusão do registro. |

### Regras editoriais importantes

- **Reedição exige nova aprovação (demais conteúdos):** editar itens que não sejam `Páginas`, `Mídias` ou `Categorias de FAQ` retorna automaticamente o item para o status **`RASCUNHO`**, garantindo nova conferência editorial antes de voltar ao ar.
- **Versionamento imutável e rascunho seguro em Páginas e SEO:** páginas já publicadas mantêm a versão vigente acessível no Portal Público enquanto o administrador edita e salva alterações em rascunho. Ao publicar novamente, o sistema cria uma nova **versão numerada e imutável** (com registro de data/hora, autor e integridade SHA-256), preservando integralmente o histórico das versões anteriores para consulta.
- **Proteção de documentos institucionais obrigatórios:** as páginas **`/paginas/termos-de-uso`** e **`/paginas/politica-de-privacidade`** possuem proteção especial porque são vinculadas ao autocadastro dos candidatos. Seus slugs não podem ser alterados e o sistema bloqueia despublicação, pausa ou exclusão que as tornem indisponíveis.
- **Fluxo obrigatório de Comunicados:** comunicados seguem explicitamente a sequência **`Revisar` → `Aprovar` → `Publicar`**.
- **Avisos segmentados:** ao criar um Aviso, defina corretamente o **Público** (`PUBLICO` aparece no Portal Público; `CANDIDATOS` aparece na Área do Candidato; `INTERNO` aparece apenas no ambiente administrativo) e a **Prioridade** (`NORMAL`, `IMPORTANTE` ou `URGENTE`).
- **Pré-visualização segura:** o link de **Pré-visualizar** permite conferir o layout final antes de publicar e envia cabeçalhos `noindex, nofollow` para evitar indexação indevida por buscadores.
- **Invalidação automática de cache (Cloudflare CDN):** ao publicar, atualizar, despublicar ou excluir páginas institucionais, comunicados, avisos, banners, FAQs ou mídias públicas com a integração [Cloudflare CDN / Cache](../administracao/cloudflare-cdn.md) ativa, o sistema solicita automaticamente a limpeza seletiva das URLs afetadas. Salvar apenas um rascunho de página publicada não remove a versão vigente do ar nem provoca purga desnecessária.

## Veja também

- [LGPD e Privacidade](../administracao/lgpd-e-privacidade.md)
- [Publicações Oficiais](publicacoes-oficiais.md)
- [E-mails e Campanhas](emails-e-campanhas.md)
- [Cloudflare CDN / Cache](../administracao/cloudflare-cdn.md)
- [Manual do Portal Público](../../portal/index.md)
