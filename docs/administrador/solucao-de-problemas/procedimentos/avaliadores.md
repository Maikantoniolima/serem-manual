# Procedimentos — Avaliadores

Este guia cruza as situações enfrentadas por **Avaliadores de Banca** (`AVALIADOR`) e **Avaliadores de Recursos** (`ANALISTA_RECURSOS`) — documentadas no [Manual do Avaliador](../../../avaliador/index.md) — com a intervenção administrativa correspondente.

## Matriz rápida de resolução para avaliadores

| Situação relatada pelo avaliador | Onde verificar | Como a administração resolve |
|---|---|---|
| **Não consegue acessar o sistema / 2FA não chega** | **Configurações → Usuários e Permissões** e **E-mails e Campanhas → Falhas** | Confirmar se a conta está `ATIVO`, com o perfil correto (`AVALIADOR` ou `ANALISTA_RECURSOS`). Para `ANALISTA_RECURSOS` com 2FA ativo, verificar fila de e-mails prioritária. |
| **Não possui atribuições ou recebeu atribuição incorreta** | **Avaliação Curricular → Distribuição e Fila** | Executar **Motor de Distribuição** ou revogar/reatribuir a ficha específica para o avaliador correto. |
| **Não visualiza documentos na ficha curricular** | **Avaliação Curricular → Ficha / Documentos** | Confirmar se o candidato enviou documento com `versao_atual = 1` no critério e se a conta do avaliador possui permissão `avaliador.anexos.view`. Documentos do perfil do candidato só aparecem após **Confirmar aproveitamento**. |
| **Não consegue lançar nota (tela em *Modo Somente Consulta*)** | **Avaliação Curricular → Distribuição e Fila** | Outro avaliador detém a reserva exclusiva (lock TTL 15 min) ou a ficha já está `CONCLUIDA`. Usar **Forçar Desbloqueio** (se lock preso) ou **Revisão Pós-Finalização** (se concluída). |
| **Não consegue finalizar a avaliação curricular** | **Avaliação Curricular → Ficha** | Conferir se há **Solicitação de Comprovação Complementar** com status `AGUARDANDO_CANDIDATO` ou algum critério com anexo ainda `PENDENTE` — ambos bloqueiam a finalização. |
| **Avaliador precisa ser substituído ou prazo encerrou** | **Avaliação Curricular** / **Usuários e Permissões** | Redistribuir as fichas pendentes para outro avaliador ativo e, se necessário, ajustar a janela de avaliação da banca. |
| **Recurso não aparece para o `ANALISTA_RECURSOS`** | **Etapas de Seleção → Recursos** | Confirmar se o recurso foi atribuído ao analista ou à sua categoria/escopo e se a conta tem perfil `ANALISTA_RECURSOS` ativo (nunca atribuir permissões de `ADMIN` ao avaliador). |

> **Separação de papéis:** o avaliador **não** pode desbloquear fichas de terceiros, **não** pode editar fichas já concluídas e **não** pode publicar resultados para candidatos — todas essas ações são exclusivas da equipe administrativa autorizada.
