# Painel

O **Painel** é a tela inicial da Área do Candidato. Ele reúne seus indicadores principais, o progresso da inscrição em destaque, os alertas importantes, os próximos prazos e os atalhos de acesso rápido — adaptando-se automaticamente conforme a fase em que você se encontra (primeiro acesso, inscrição em andamento, pagamento pendente, isenção confirmada ou etapas acadêmicas).

## 1. Painel no primeiro acesso (cadastro incompleto)

Logo após criar sua conta (com 12% de completude inicial e sem inscrições), o Painel exibe:

- **Banner de primeiro acesso ("Primeira vez por aqui?"):** exibido logo abaixo da saudação `Olá, <Nome>` com o botão **Abrir guia do candidato ↗** (abre o Manual do Candidato em nova aba) e o botão `×` para dispensar; após aberto ou dispensado, o guia permanece acessível pelo ícone **`?`** na barra superior;
- **Indicador de cadastro incompleto no topo:** `Complete seu cadastro.` + link **Completar**;
- **Banner âmbar de pendências:** *"Você possui 1 pendência que precisa de atenção."* + botão **Ver Pendências**;
- **Botões do cabeçalho:** **Ações Rápidas** (abre atalhos para Nova Inscrição, Consultar Pagamento, Meu Cadastro e Meus Documentos) e **Mensagens e comunicados (1 não lida)**;
- **4 indicadores zerados:** `Inscrições Ativas` (`Nenhuma`), `Pagamentos Pendentes` (`Em Dia`), `Documentos Pendentes` (`Regular`) e `Resultados Disponíveis` (`Aguardando`);
- **Área central:** estado vazio *"Nenhuma inscrição ativa no momento"* + botão **Explorar Processos Disponíveis**;
- **Alertas Importantes:** alerta vermelho **Cadastro Incompleto** + alerta azul permanente **Cronograma Oficial**.

<div class="areman-tela" data-guia="cand-primeiro-acesso" data-guia-titulo="Primeiro Acesso e Alertas de Cadastro Incompleto">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../telas/candidato/painel-primeiro-acesso.html" data-src="../../telas/candidato/painel-primeiro-acesso.html" title="Painel do Candidato no Primeiro Acesso" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (primeiro acesso com cadastro em 12%).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

Para ver o detalhamento de cada alerta inicial e o que bloqueia ou não uma inscrição, consulte [Primeiro acesso e alertas](primeiros-passos/primeiro-acesso-e-alertas.md).

## 2. Painel com inscrição ativa e pendências

Com o cadastro completo e uma inscrição em andamento ou finalizada, o Painel passa a destacar os indicadores reais:

- **Inscrições Ativas**, **Pagamentos Pendentes**, **Documentos Pendentes** e **Resultados Disponíveis**;
- **Faixa superior de avisos (acima do cabeçalho):** quando houver avisos institucionais ativos publicados para candidatos, o sistema exibe uma única faixa fixa em largura total **acima de todo o cabeçalho e do menu lateral** (nunca empilha duas faixas). Exibe sempre **1 aviso por vez** conforme a prioridade (`Urgente`, `Importante` ou `Normal`); quando houver dois ou mais avisos ativos, alterna automaticamente entre eles (com seletor clicável `1/N`) e oferece o botão **`×`** para fechar o aviso atual — exibindo imediatamente o próximo aviso ou recolhendo a faixa ao dispensar o último;
- **Notificações e menu de ajuda (`?`) na barra superior:** ícone do sino com ponto turquesa indicando mensagens não lidas, ícone **`?`** que abre a caixa rápida com **Manual do candidato** (*Todos os passo a passo*) e **Falar com o suporte** (*Abrir ou acompanhar chamados*), e botão **Mensagens e comunicados (N não lidas)**;
- **Faixa consolidada de pendências** quando há itens na aba **Ação necessária**;
- **Aviso de regularização cadastral (nome completo irregular):** exibido em destaque no topo do Painel sempre que o nome completo cadastrado anteriormente não atender aos requisitos mínimos de identificação civil (por exemplo, cadastro com apenas o primeiro nome). O bloco exibe o título **Regularização cadastral necessária**, o nome atualmente cadastrado e o botão **Corrigir meus dados cadastrais** (direcionando diretamente para o campo **Nome Completo** em [Meu Cadastro](primeiros-passos/meu-cadastro.md)). O aviso não pode ser dispensado manualmente e desaparece automaticamente após o salvamento válido;
- **Banner prioritário no topo** quando houver autorização ativa de [Alteração de inscrição (Reescolha Excepcional)](inscricao/alteracao-de-inscricao.md).

<div class="areman-tela" data-guia="cand-painel" data-guia-titulo="Entendendo o Painel do Candidato">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../telas/candidato/painel.html" data-src="../../telas/candidato/painel.html" title="Painel do Candidato com Inscrição Ativa" style="height: 860px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (inscrição enviada, taxa pendente e pendência documental).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 3. Progresso Atual da Inscrição (linha do tempo)

O bloco **Progresso Atual da Inscrição** exibe automaticamente uma linha do tempo de **5 etapas** para a sua inscrição prioritária (priorizando inscrições com reescolha ativa, depois inscrições ativas não canceladas):

### Como identificar o estado visual de cada etapa

- **Etapa concluída:** círculo escuro com ícone de visto (`✓`).
- **Etapa atual (ativa):** círculo escuro pulsante com o número da etapa (`1` a `5`); quando há ação recomendada, exibe uma caixa azul destacada com botão de atalho.
- **Etapa com alerta:** círculo âmbar com exclamação (`!`), indicando pendência que precisa ser regularizada (ex.: pagamento estornado ou recusado).
- **Etapa reprovada ou cancelada:** círculo vermelho com `✕`.
- **Etapa futura ou encerrada:** círculo cinza neutro com o número da etapa.

### As 5 etapas reais da linha do tempo

| Etapa | Cenários e títulos exibidos | Quando avança / muda |
|---|---|---|
| **1. Inscrição** | `Inscrição em Andamento` (rascunho com botão **Continuar Inscrição**) · `Inscrição Enviada` (concluída) · `Inscrição Cancelada` (vermelho) | Conclui ao finalizar a Etapa 5 |
| **2. Pagamento / Isenção** | `Pagamento da Taxa` (futuro) · `Pagamento Pendente` (ativo + **Consultar Pagamento**) · `Pagamento em Processamento` (ativo) · `Pagamento com Pendência` (alerta + **Regularizar Pagamento**) · `Pagamento de Taxa Confirmado` (concluído) · `Isenção de Taxa Confirmada` (concluído) | Conclui quando a taxa é paga ou a isenção/gratuidade é confirmada. *(Observação: enquanto um pedido de isenção feito na Etapa 5 aguarda decisão, esta etapa ainda aparece como `Pagamento Pendente` até o deferimento.)* |
| **3. Prova Teórica** | `Prova Teórica` (futuro ou aguardando realização com data prevista) · `Prova Teórica Realizada` (aguardando resultado) · `Prova Teórica — Aprovado` (concluído) · `Prova Teórica — Não Aprovado` (vermelho) | Libera após confirmação financeira e atualiza conforme o lançamento da prova |
| **4. Avaliação Curricular** | `Avaliação Curricular` (futuro ou aguardando abertura) · `Avaliação Curricular — Envio Disponível` (ativo + botão de acesso) · `Avaliação Curricular — Em Preenchimento` · `Avaliação Curricular — Enviada` · `Avaliação Curricular — Em Análise` · `Avaliação Curricular — Encerrada` | Libera somente para aprovados na Prova Teórica em certames com etapa curricular |
| **5. Resultado Final** | `Resultado Final` (futuro) · `Resultado Final Disponível` (concluído + **Consultar Resultado**) | Conclui quando o resultado final do processo é publicado |

Abaixo, exemplo do Painel quando a inscrição já teve **Isenção de Taxa Confirmada**, **Prova Teórica — Aprovado** e **Avaliação Curricular — Envio Disponível**:

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../telas/candidato/painel-isento-progresso.html" data-src="../../telas/candidato/painel-isento-progresso.html" title="Painel com Linha do Tempo Avançada (Isenção Confirmada e Avaliação Curricular)" style="height: 860px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (linha do tempo após isenção confirmada e aprovação na prova teórica).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 4. Inventário de todos os Alertas Importantes do Painel

O cartão **Alertas Importantes** (lateral direita do Painel) exibe somente os alertas aplicáveis à sua situação atual:

| Alerta | Quando aparece | O que significa | Onde clicar / Como resolver | Quando desaparece |
|---|---|---|---|---|
| **Regularização cadastral necessária** *(atenção — destaque no topo e no cartão de alertas)* | Nome completo cadastrado não atende aos requisitos mínimos de identificação civil (menos de 2 palavras válidas, abreviações ou caracteres incompatíveis) | É necessário informar todos os nomes e sobrenomes conforme documento oficial | Clique em **Corrigir meus dados cadastrais**, ajuste o campo **Nome Completo** e salve ([Meu Cadastro](primeiros-passos/meu-cadastro.md)) | Desaparece automaticamente após salvar um nome completo válido |
| **Alteração de Escolhas Solicitada** *(urgente)* | Existe liberação ativa de Reescolha Excepcional em inscrição não cancelada | A comissão autorizou alteração de programa, instituições e/ou cota com prazo limite | Clique em **Alterar Escolhas** e confirme as novas opções ([Alteração de inscrição](inscricao/alteracao-de-inscricao.md)) | Ao confirmar a alteração, expirar o prazo ou revogação |
| **Cadastro Incompleto** *(urgente)* | Perfil ainda abaixo de 100% ou endereço residencial ausente | Faltam dados obrigatórios em **Meu Cadastro** | Clique em **Completar Cadastro**, preencha e salve as 3 abas ([Meu Cadastro](primeiros-passos/meu-cadastro.md)) | Ao atingir 100% com endereço salvo |
| **Inscrição em Andamento (Rascunho)** *(atenção)* | Existe ao menos uma inscrição em status `Rascunho` | A candidatura foi iniciada, mas ainda não foi finalizada na Etapa 5 | Clique em **Continuar Inscrição** e conclua até gerar protocolo | Ao finalizar (ou cancelar) todos os rascunhos |
| **Documento com Pendência** *(urgente)* | Existe documento ativo em situação de exigência/rejeição | Um arquivo vinculado à inscrição exige atenção | Clique em **Corrigir Documento** e consulte [Pendências](inscricao/homologacao-e-pendencias.md) / Detalhes | Quando não houver mais documento nessa situação |
| **Comprovação de Bonificação Solicitada** *(atenção)* | Bonificação administrativa aguarda documento comprobatório ou aceite de Declaração Complementar | É necessário enviar comprovante e/ou confirmar a declaração da bonificação | Clique em **Enviar Comprovação** (abre os Detalhes direto na aba **2. Documentos** — veja [Bonificação administrativa](inscricao/etapa-4-documentacao-e-bonificacoes.md#bonificacao-realizada-administrativamente)) | Quando os documentos forem enviados e a declaração for aceita |
| **Comprovação de Isenção Solicitada** *(atenção)* | Isenção atribuída administrativamente possui documento comprobatório pendente de envio | A comissão concedeu isenção administrativa e solicitou o envio de comprovante(s) | Clique em **Enviar Comprovação** (abre os Detalhes direto na aba **2. Documentos** — veja [Isenção realizada administrativamente](inscricao/etapa-5-confirmacao-isencao-e-finalizacao.md#isencao-realizada-administrativamente)) | Assim que os documentos de isenção solicitados forem enviados |
| **Pagamento de Taxa Pendente** *(atenção)* | Existe inscrição ativa com `status_pagamento = PENDENTE` | A taxa de inscrição ainda não foi compensada | Clique em **Pagar Inscrição** ([Pagamentos](inscricao/pagamento-da-taxa.md)) | Quando o pagamento for confirmado ou a isenção for concedida |
| **Cronograma Oficial** *(informativo)* | **Sempre exibido** | Lembrete permanente para acompanhar prazos, recursos e retificações | Clique em **Ver Comunicados** ([Mensagens](comunicacao/mensagens-e-comunicados.md)) | Não desaparece (aviso fixo) |

## 5. Pesquisa Global Contextual do Candidato (`Ctrl + K`)

Na barra superior do Portal do Candidato, o campo **Buscar no portal do candidato...** permite localizar rapidamente qualquer área do seu portal e consultar seus próprios registros sem precisar navegar por vários menus:

- **Como usar:** clique no campo no topo esquerdo ou pressione `Ctrl + K` (`⌘K` no macOS). Ao abrir vazio, o painel mostra seus atalhos mais usados; ao digitar, filtra imediatamente telas e abas como *Meu Cadastro* (Dados Pessoais, Endereço, Formação/CRM), *Meus Documentos*, *Pagamentos* (`PIX`, `Boleto`), *Pendências*, *Recursos*, *Resultados*, *Avaliação Curricular*, *Segurança* (`Senha`), *Suporte* e *Manual do Candidato*.
- **Categorias pesquisáveis (exclusivamente seus dados e editais públicos):** *Minhas Inscrições* (ex.: `INS-2026-DEMO01`), *Meus Pagamentos*, *Meus Recursos* (ex.: `REC-000001`), *Meus Chamados* (ex.: `SUP-000001`), *Processos Disponíveis* e *Editais Disponíveis*.
- **Privacidade e limitações:** por segurança e LGPD, o candidato visualiza apenas os próprios registros e processos públicos disponíveis — não é possível pesquisar por CPF de terceiros, dados de outros candidatos, notas não publicadas ou áreas administrativas.
- **Atalhos de teclado:** `Ctrl + K` / `⌘K` para abrir, `↑`/`↓` para escolher o resultado, `Enter` para abrir e `Esc` para fechar.
- **Teste na demonstração acima:** clique no campo de busca na barra superior da tela demonstrativa do Painel (Seção 2) e experimente digitar `boleto`, `senha`, `INS-2026-DEMO01` ou `REC-000001`.

## Veja também

- [Primeiro acesso e alertas](primeiros-passos/primeiro-acesso-e-alertas.md)
- [Pendências](inscricao/homologacao-e-pendencias.md)
- [Mensagens](comunicacao/mensagens-e-comunicados.md)
- [Entenda os status do sistema](status-do-sistema.md)
