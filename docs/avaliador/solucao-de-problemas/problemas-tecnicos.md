# Solução de Problemas — Problemas Técnicos

## Minha sessão expirou durante a análise e voltei para o login

**Problema:** Ao clicar em salvar parecer, registrar nota ou finalizar, o sistema exibiu *"Sua sessão expirou por inatividade. Faça login novamente para continuar."*

**Possíveis causas:**

- A página permaneceu sem atividade por mais de **120 minutos** (tempo limite padrão da sessão);
- Sua senha foi alterada ou suas sessões foram encerradas em outro dispositivo / pela administração;
- Os cookies do navegador foram limpos ou bloqueados.

**O que fazer:**

1. Faça login novamente com seu e-mail e senha (e código 2FA, se solicitado no perfil de Recursos).
2. Na **Avaliação Curricular**, cada item já validado/pontuado é gravado individualmente no servidor assim que confirmado; confira apenas o último item em que estava trabalhando.
3. Em **Recursos**, utilize o botão **Salvar rascunho** periodicamente durante a redação de pareceres extensos.
4. Certifique-se de que o navegador aceita cookies do domínio oficial do portal.

**Quando procurar a coordenação:** Se a sessão encerrar imediatamente após cada novo login mesmo em outro navegador.

**Veja também:** [Minha conta e segurança](../minha-conta/perfil-e-seguranca.md).

---

## A página não carrega, um botão não responde ou o layout ficou desalinhado

**Problema:** Modais de pontuação, menus suspensos, filtros ou o botão de confirmar não respondem ao clique.

**Possíveis causas:**

- Cache antigo armazenado pelo navegador após uma atualização do sistema;
- Extensões de bloqueio de scripts, anúncios ou tradução automática interferindo na página;
- Conexão instável durante uma requisição assíncrona.

**O que fazer:**

1. Recarregue a página forçando a limpeza do cache (`Ctrl + F5` no Windows ou `Cmd + Shift + R` no Mac).
2. Teste em uma aba anônima/privativa (sem extensões) usando um navegador atualizado (**Chrome**, **Edge**, **Firefox** ou **Safari**).
3. Verifique se sua conexão com a internet está estável antes de tentar salvar novamente.

**Quando procurar a coordenação:** Se o erro continuar em aba anônima e em mais de um navegador. Informe a tela, o protocolo, o navegador utilizado e a mensagem exibida.

**Veja também:** [Suporte e canais de atendimento](../suporte/canais-de-atendimento.md).

---

## O PDF não abre no visualizador interno da Avaliação Curricular

**Problema:** Ao clicar em **Visualizar** em um comprovante curricular, o modal exibe *"Não foi possível carregar o documento em tela. Verifique a integridade do arquivo."* ou permanece em branco.

**Possíveis causas:**

- O candidato enviou um arquivo corrompido, protegido por senha ou em formato de imagem incompatível com o renderizador PDF embutido;
- Bloqueio temporário de rede ou extensão de navegador interferindo no carregamento do canvas.

**O que fazer:**

1. Feche o modal, recarregue a ficha e tente abrir o documento novamente.
2. Teste em aba anônima para descartar interferência de extensões do navegador.
3. Se apenas aquele arquivo específico falhar enquanto outros PDFs da mesma ficha abrem normalmente, o problema está no arquivo enviado pelo candidato — utilize **Solicitar Comprovação** ou **Invalidar** conforme as diretrizes do edital.

**Quando procurar a coordenação:** Se **nenhum** documento PDF abrir em nenhuma ficha mesmo em outro navegador.

**Veja também:** [Avaliação Curricular — Visualização protegida](../banca/avaliacao-curricular.md#3-visualizacao-protegida-dos-comprovantes).

---

## Não consigo baixar um anexo na Ficha do Recurso

**Problema:** Ao clicar em um arquivo listado em **Arquivos anexados** no módulo de Recursos, o navegador não inicia o download ou exibe página de erro.

**Possíveis causas:**

- Bloqueador de downloads/pop-ups do navegador ou política restritiva da rede corporativa;
- Sua atribuição naquele recurso foi encerrada pela gestão enquanto a página estava aberta;
- Sessão expirada.

**O que fazer:**

1. Recarregue a ficha para confirmar que sua sessão e sua atribuição continuam ativas.
2. Verifique na barra de downloads do navegador se o arquivo foi salvo automaticamente na pasta **Downloads** ou se há ícone de download bloqueado na barra de endereços.

**Quando procurar a coordenação:** Se a ficha estiver ativa e o erro persistir em outro navegador.

**Veja também:** [Ficha do recurso e análise](../recursos/ficha-e-analise.md#como-consultar-os-anexos-do-recurso).

---

## Fechei a aba sem sair da Avaliação Curricular — o que acontece?

**Problema:** Você fechou o navegador ou perdeu a conexão durante a análise de uma ficha curricular sem clicar em **Voltar à Fila**.

**Possíveis causas:**

- O sistema não libera o bloqueio ao fechar abruptamente a aba; a **Reserva Exclusiva** permanece vinculada à sua conta até atingir o tempo limite de **15 minutos** sem renovação.

**O que fazer:**

1. Se voltar ao sistema com a **mesma conta**, você retoma automaticamente a edição da ficha imediatamente (sua própria reserva é renovada).
2. Caso outro usuário precise abrir a ficha nesse intervalo, aguarde o prazo de 15 minutos ou solicite o **Forçar Desbloqueio** à administração.

**Quando procurar a coordenação:** Apenas se outro usuário precisar assumir a ficha imediatamente antes de 15 minutos.

**Veja também:** [Avaliação Curricular — Controle de Reserva Exclusiva](../banca/avaliacao-curricular.md#2-controle-de-reserva-exclusiva-lock).
