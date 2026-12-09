# Navegação, Notificações, Meu Perfil e Segurança

O layout do **Painel Administrativo** organiza o trabalho em três áreas fixas: a **barra lateral esquerda** (grupos de módulos e atalhos), a **barra superior** (busca, notificações, ajuda e conta) e a **área principal de conteúdo**.

## Estrutura da barra lateral esquerda

1. **Botão recolher/expandir (`☰`):** alterna o menu lateral entre o modo expandido e o modo compacto (somente ícones), salvando a preferência no navegador.
2. **Botão primário `+ Novo Processo`:** <span class="doc-tag doc-tag--cond">Condicional</span> exibido para usuários com permissão de criação de processos; abre diretamente o assistente de configuração de um novo processo seletivo.
3. **Os 8 grupos reais de navegação (31 links diretos / 27 módulos funcionais):**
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

- **Buscar no painel...:** campo de busca rápida no topo esquerdo.
- **Sino de Notificações:** exibe os alertas recentes de atendimento da **Central de Suporte**, contador de não lidas, ação **Marcar todas lidas** e atalho **Ir para Central de Suporte**.
- **Ícone de Ajuda (`?`):** abre a Central de Ajuda (`/ajuda`).
- **Menu do Usuário (avatar à direita):** exibe nome, papel (ex.: `Super Administrador`), e-mail institucional e os links **Meu Perfil**, **Segurança** e **Sair**.
- **Faixa superior de Avisos Internos:** <span class="doc-tag doc-tag--cond">Condicional</span> quando existem avisos internos publicados para o portal administrativo, aparece acima da barra superior com rotação automática e botão para dispensar.
- **Banner global de Modo de Assistência Ativo:** <span class="doc-tag doc-tag--cond">Condicional</span> quando o operador inicia o **Modo de Assistência** em um candidato, uma faixa âmbar fixa no topo do conteúdo identifica o candidato atendido, o operador responsável, atalhos rápidos (**Dados Pessoais**, **Inscrições**) e o botão **Encerrar Assistência**.

## Meu Perfil e Segurança da Conta (`/admin/perfil`)

Acessível pelo menu do usuário no canto superior direito (disponível para administradores e operadores; indisponível para `ANALISTA_RECURSOS`):

- **Aba Meu Perfil:** permite atualizar nome e dados básicos da própria conta.
- **Aba Segurança:**
  - **Alterar senha:** exige senha atual válida, nova senha com no mínimo 8 caracteres (diferente da atual) e confirmação; protegido por limite de tentativas. Ao alterar a senha, outras sessões ativas são desconectadas por segurança.
  - **Encerrar outras sessões:** desconecta dispositivos onde sua conta administrativa esteja autenticada, mantendo apenas a sessão atual.

## Veja também

- [Acesso, perfis administrativos e 2FA](acesso-e-perfis.md)
- [Painel Geral](../visao-geral/painel-geral.md)
- [Modo de Assistência em Candidatos](../gestao-de-candidatos/candidatos.md#modo-de-assistencia-ao-candidato)
