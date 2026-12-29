# Minha Conta, Perfil e Segurança

Os recursos de gerenciamento da própria conta diferem entre o **Avaliador de Banca** e o **Avaliador de Recursos**. Consulte abaixo exatamente o que está disponível para o seu perfil.

## 1. Avaliador de Banca — Meu Perfil e Segurança da Conta

No perfil **Avaliador da Banca**, clique no seu nome no canto superior direito e selecione **Meu Perfil** ou **Segurança** para abrir a tela **Minha Conta — Banca Examinadora** (`/avaliador/perfil`).

### Cartão de resumo da conta e Foto de perfil (opcional)

No topo da tela, o sistema exibe seu avatar clicável (**88 × 88 px**) com ícone de câmera sobreposto (exibindo sua fotografia ou suas iniciais como fallback), nome de exibição, os selos **Avaliador da Banca** e **Conta Ativa**, seu e-mail de acesso, a quantidade de sessões ativas e a data/hora do último acesso.

- **Gerenciar foto de perfil (modal único):** clique diretamente sobre o avatar (ou no ícone de câmera) para abrir o modal **Foto de perfil**, selecionar ou arrastar uma imagem (**JPG, JPEG, PNG ou WebP** estáticos até **5 MB**), enquadrar automaticamente na etapa **Editar foto de perfil** (arraste, zoom, rotação ±90°, restaurar e pré-visualização) ou remover a fotografia mediante confirmação no mesmo modal. A otimização gera **WebP estático 512 × 512 px** (até 100 KB) sem distorção e atualiza o cartão, a topbar e o menu do usuário sem recarregar a página.

### Aba 1: Meu Perfil

Permite atualizar diretamente seus dados cadastrais:

- **Nome Completo / Exibição** (obrigatório, até 255 caracteres);
- **E-mail de Acesso** (obrigatório, e-mail válido e único no sistema).

Clique em **Salvar Dados do Perfil** para gravar as alterações. O cartão lateral **Perfil da Banca** exibe, em somente leitura, seu papel atribuído, papéis RBAC ativos, data de cadastro e último acesso.

### Aba 2: Segurança da Conta

1. **Alterar Senha de Acesso:**
   - Preencha **Senha Atual**, **Nova Senha** (mínimo configurado no sistema, padrão de **8 caracteres**, diferente da senha atual) e **Confirmar Nova Senha**.
   - Clique em **Atualizar Senha**.
   - Por segurança, ao concluir a troca, o sistema **desconecta automaticamente todas as outras sessões ativas** em outros dispositivos e regenera sua sessão atual.
   - Proteção contra abuso: até **5 tentativas por minuto**.
2. **Sessões e Dispositivos Conectados:**
   - Lista todos os acessos ativos da sua conta com navegador, sistema operacional, endereço IP, última atividade e identificação de **Dispositivo Atual** ou **Outra Sessão**.
   - Quando houver mais de um dispositivo conectado, clique em **Encerrar Outras Sessões (N)**, informe sua senha atual na janela de confirmação e clique em **Confirmar e Desconectar Outros**.

<div class="areman-tela" data-guia="aval-perfil-seguranca" data-guia-titulo="Perfil e Segurança da Conta do Avaliador">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/avaliador/banca-perfil-seguranca.html" data-src="../../../telas/avaliador/banca-perfil-seguranca.html" title="Tela Minha Conta — Banca Examinadora (Meu Perfil e Segurança)" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. Alterne entre as abas Meu Perfil e Segurança da Conta.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

!!! info "O que não existe na segurança do Avaliador de Banca"
    - Não há configuração de autenticação em dois fatores (2FA) na conta do Avaliador de Banca.
    - Não há revogação individual de uma única sessão específica — o botão **Encerrar Outras Sessões** desconecta de uma vez todos os demais dispositivos, mantendo apenas o atual.

---

## 2. Avaliador de Recursos (Analista de Recursos) — Perfil do Avaliador e Restrições de Conta

Por política de isolamento de acesso do sistema, o perfil **Analista de Recursos** permanece restrito exclusivamente ao escopo de **Recursos Recebidos**, contando com acesso próprio à tela **Perfil do avaliador** (`/admin/recursos/recebidos/perfil`):

- No menu do usuário no canto superior direito, exibe sua foto de perfil (ou iniciais), nome, e-mail, o atalho **Perfil do avaliador** e **Sair**.
- Em **Perfil do avaliador**, clique diretamente sobre o avatar principal (**88 × 88 px**, com ícone de câmera) no cartão superior para abrir o modal único **Foto de perfil** e selecionar/arrastar, enquadrar (arraste, zoom e rotação ±90°), substituir ou remover sua fotografia (opcional; JPG, JPEG, PNG ou WebP estáticos até 5 MB, convertidos proporcionalmente em WebP 512 × 512 px até 100 KB), além de atualizar nome de exibição, e-mail e senha de acesso.
- Tentativas de acessar diretamente módulos administrativos gerais (como `/admin`, `/admin/candidatos`, `/admin/perfil` ou `/admin/configuracoes`) continuam redirecionando automaticamente de volta para **Recursos Recebidos**.
- O fluxo público **Esqueci minha senha** (`/esqueci-senha`) também não se aplica a contas internas.

### Demais procedimentos no perfil de Recursos

- **Suspeita de acesso indevido ou revogação de sessões de terceiros:** clique em **Sair** no dispositivo atual e solicite à coordenação a revogação imediata das sessões ativas da sua conta.
- **Verificação em Dois Fatores (2FA):** quando o 2FA por e-mail estiver habilitado globalmente no sistema, ele será exigido automaticamente no login do **Analista de Recursos** (código numérico de 6 dígitos enviado por e-mail com validade de 10 minutos).

## 3. Isolamento e proteção de dados (ambos os perfis)

- Todas as páginas autenticadas da Área do Avaliador utilizam cabeçalhos de não armazenamento em cache público e bloqueio de indexação por buscadores.
- Cada perfil acessa estritamente os registros **atribuídos ativamente** à sua conta. Tentar abrir URL de ficha ou recurso de outro avaliador, de atribuição revogada/encerrada ou de módulo fora do seu escopo resulta em negação de acesso ou redirecionamento automático ao seu portal.
- Quando a coordenação altera sua conta para **Inativa**, todas as sessões abertas são encerradas imediatamente.

## Veja também

- [Acesso ao portal e identificação do perfil](../primeiros-passos/acesso-e-perfis.md)
- [Suporte e canais de atendimento](../suporte/canais-de-atendimento.md)
- [Solução de problemas: Acesso e conta](../solucao-de-problemas/acesso-e-conta.md)
