# Navegação, Notificações, Meu Perfil e Segurança

O layout do **Painel Administrativo** organiza o trabalho em três áreas fixas: a **barra lateral esquerda** (grupos de módulos e atalhos), a **barra superior** (busca, notificações, ajuda e conta) e a **área principal de conteúdo**.

## Estrutura da barra lateral esquerda

1. **Logotipo institucional (`Ir para o início`):** tanto o logotipo completo (menu expandido) quanto o símbolo reduzido (menu recolhido) funcionam como atalho clicável para a página inicial autorizada do perfil (`Painel Geral` para administradores/operadores e `Recursos Recebidos` para `ANALISTA_RECURSOS`), utilizando a navegação parcial sem recarregar a barra lateral. O mesmo padrão existe na Área do Candidato (`Painel`), na Área do Avaliador de Banca (`Painel Geral`), no Portal Público e nas telas de autenticação (`Início` do Portal Público).
2. **Botão recolher/expandir (`☰`):** alterna o menu lateral entre o modo expandido e o modo compacto (somente ícones), salvando a preferência no navegador.
3. **Botão primário `+ Novo Processo`:** <span class="doc-tag doc-tag--cond">Condicional</span> exibido para usuários com permissão de criação de processos; abre diretamente o assistente de configuração de um novo processo seletivo.
4. **Os 8 grupos reais de navegação (31 links diretos / 27 módulos funcionais):**
   - **Visão Geral** → *Painel Geral*
   - **Processos Seletivos** *(expansível)* → *Gestão de Processos*, *Editais*, *Programas / Residências*, *Instituições*, *Ofertas e Vagas*, *Cotas*, *Bonificações*, *Inscrições*
   - **Gestão de Candidatos** → *Candidatos*
   - **Etapas de Seleção** *(expansível)* → *Prova Teórica*, *Avaliação Curricular*, *Recursos*, *Apuração de Resultados*
   - **Gestão Financeira** → *Pagamentos*
   - **Relatórios** *(expansível, 9 links)* → *Inteligência Gerencial* <span class="doc-tag doc-tag--cond">Condicional</span>, *Central de Relatórios*, *Inscrições e Candidatos*, *Financeiro e Isenções*, *Documentos*, *Avaliações e Notas*, *Resultados e Classificação*, *Resultados e Classificação por Item*, *Operacionais*
   - **Portal e Comunicação** *(expansível)* → *Gestão do Portal*, *Publicações Oficiais*, *E-mails e Campanhas*, *Suporte (Chamados)*
   - **Administração** *(expansível)* → *Auditoria*, *Configurações*, *Tipos de Documentos*

> **Modo restrito (`ANALISTA_RECURSOS`):** quando o usuário possui exclusivamente perfil de Analista de Recursos, a barra lateral oculta os 8 grupos e exibe apenas **Recursos → Recursos Recebidos**.
4. **Rodapé da barra lateral:**
   - **Suporte:** atalho direto para a fila de chamados (quando autorizado).
   - **Ir para site:** abre o Portal Público em nova aba.
   - **Sair:** encerra a sessão administrativa com segurança.

## Barra superior e faixas contextuais

- **Buscar no painel... (`Ctrl + K` / `⌘K`):** campo de **Pesquisa Global Contextual** localizado no topo esquerdo para localizar rapidamente módulos, abas de configuração, integrações, relatórios e registros autorizados.
- **Sino de Notificações:** exibe os alertas recentes de atendimento da **Central de Suporte**, contador de não lidas, ação **Marcar todas lidas** e atalho **Ir para Central de Suporte**.
- **Ícone de Ajuda (`?`):** abre o Manual do Administrador.
- **Menu do Usuário (avatar à direita):** exibe nome, papel (ex.: `Super Administrador`), e-mail institucional e os links **Meu Perfil**, **Segurança** e **Sair**.
- **Faixa superior de Avisos Internos:** <span class="doc-tag doc-tag--cond">Condicional</span> quando existem avisos internos publicados para o portal administrativo, aparece acima da barra superior com rotação automática e botão para dispensar.
- **Banner global de Modo de Assistência Ativo:** <span class="doc-tag doc-tag--cond">Condicional</span> quando o operador inicia o **Modo de Assistência** em um candidato, uma faixa âmbar fixa no topo do conteúdo identifica o candidato atendido, o operador responsável, atalhos rápidos (**Dados Pessoais**, **Inscrições**) e o botão **Encerrar Assistência**.

## Pesquisa Global Contextual (`Ctrl + K`)

A barra **Buscar no painel...** funciona em duas camadas integradas para oferecer resposta imediata sem sobrecarregar o sistema:

1. **Pesquisa instantânea de funcionalidades (local):** ao abrir o campo ou digitar, o sistema filtra imediatamente os menus, abas, relatórios, integrações e manuais disponíveis para o seu perfil, reconhecendo **linguagem operacional, sinônimos e siglas** (por exemplo: `Inscritos` ou `Inscritos no processo` → *Inscrições*; `Cadastro` → *Candidatos*; `Cloudflare` ou `CDN` → *Integrações*; `Cache` → *Saúde do Sistema*; `Backup` → *Armazenamento e Arquivos*; `Boleto` ou `PIX` → *Pagamentos*; `Sala` ou `Local de prova` → *Gestão de Ensalamento*; `Notas`, `Resultado` ou `Classificação` → *Prova Teórica / Avaliação Curricular / Apuração / Publicações*).
2. **Pesquisa sob demanda de registros:** ao informar um nome, identificadores completos (CPF de 11 dígitos como `123.456.789-09`, e-mail completo, protocolo de inscrição `INS-2026-DEMO01`, recurso `REC-000001`, chamado `SUP-000001`, publicação `PUB-000001` ou código PagBank), selecionar uma **categoria de filtro** ou clicar em **Buscar registros**, o sistema consulta o banco respeitando estritamente suas permissões.

### Categorias pesquisáveis e seletor compacto

- **Seletor compacto sem cortes:** ao digitar, a barra superior do painel exibe o filtro **Tudo**, até **2 categorias principais** e o botão **Categorias ▾**, que abre um menu organizado com todas as categorias autorizadas para o seu perfil. Quando uma categoria secundária é selecionada (ex.: *Programas* ou *Instituições*), ela fica destacada em um marcador com botão **`×`** para retorno imediato a **Tudo**. Ao fechar e reabrir a pesquisa, o filtro retorna automaticamente para **Tudo**.
- **Categorias administrativas (conforme permissão):** *Candidatos*, *Inscrições*, *Processos*, *Editais*, *Programas*, *Instituições*, *Locais de Prova*, *Salas de Prova*, *Pagamentos*, *Recursos*, *Publicações*, *Chamados* e *Usuários Internos*.
- **Privacidade (LGPD):** CPFs e e-mails exibidos nos resultados aparecem sempre mascarados (`***.456.789-**`); fragmentos numéricos de CPF não realizam busca para evitar enumeração.
- **Restrições por perfil:** usuários `OPERADOR` não visualizam categorias financeiras ou de configurações; gestores com escopo `processos.own_only` consultam apenas os próprios processos; em **Modo de Assistência**, a busca de registros fica restrita exclusivamente ao candidato em atendimento.
- **Atalhos de teclado:** `Ctrl + K` (Windows/Linux) ou `⌘K` (macOS) para abrir, `↑`/`↓` para navegar, `Enter` para abrir o destino e `Esc` para fechar (fecha primeiro o menu de categorias, quando aberto).
- **Sem resultados ou falha temporária:** pesquisas sem correspondência exibem orientação clara sem erro técnico; em caso de falha temporária na consulta remota, os resultados locais de navegação permanecem acessíveis com opção **Tentar novamente**.

### Demonstração interativa (Painel Administrativo)

Clique no campo **Buscar no painel...** no topo da tela abaixo (ou pressione `Ctrl + K` dentro dela) para testar termos como `Cloudflare`, `Cache`, `Backup`, `INS-2026-DEMO01`, `REC-000001` ou `123.456.789-09` e alternar entre categorias:

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-painel.html" data-src="../../../telas/administrador/admin-painel.html" title="Demonstração da Pesquisa Global no Painel Administrativo" style="height: 620px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Teste a barra "Buscar no painel..." na barra superior.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Meu Perfil e Segurança da Conta (`/admin/perfil`)

Acessível pelo menu do usuário no canto superior direito (disponível para administradores e operadores; usuários exclusivamente `ANALISTA_RECURSOS` utilizam **Perfil do avaliador** em `/admin/recursos/recebidos/perfil`):

- **Cartão superior — Foto de perfil (opcional):** clique diretamente no avatar principal (**88 × 88 px**) com ícone de câmera sobreposto para abrir o **modal único** **Foto de perfil**, selecionar ou arrastar uma imagem (**JPG, JPEG, PNG ou WebP** estáticos até **5 MB**), ajustar automaticamente na etapa **Editar foto de perfil** (arraste, zoom, rotação ±90°, restaurar e pré-visualização) ou remover a fotografia mediante confirmação no mesmo modal. O arquivo é otimizado em **WebP estático 512 × 512 px** (até 100 KB) sem distorção e atualiza simultaneamente o cartão, a barra superior e o menu do usuário sem recarregar a página. Sem foto cadastrada, o sistema exibe suas iniciais.
- **Aba Meu Perfil:** permite atualizar nome de exibição e e-mail institucional da própria conta.
- **Aba Segurança:**
  - **Alterar senha:** exige senha atual válida, nova senha com no mínimo 8 caracteres (diferente da atual) e confirmação; protegido por limite de tentativas. Ao alterar a senha, outras sessões ativas são desconectadas por segurança.
  - **Encerrar outras sessões:** desconecta dispositivos onde sua conta administrativa esteja autenticada, mantendo apenas a sessão atual.

## Veja também

- [Acesso, perfis administrativos e 2FA](acesso-e-perfis.md)
- [Painel Geral](../visao-geral/painel-geral.md)
- [Modo de Assistência em Candidatos](../gestao-de-candidatos/candidatos.md#modo-de-assistencia-ao-candidato)
