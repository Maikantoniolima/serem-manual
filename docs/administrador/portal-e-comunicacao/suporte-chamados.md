# Suporte (Chamados)

## Visão geral

O módulo **Suporte (Chamados)** (`/admin/suporte`) centraliza o atendimento formal aos candidatos com numeração sequencial de protocolo (ex.: `SUP-000001`), controle de prioridade e SLA, troca de mensagens públicas com anexos, **notas internas invisíveis ao candidato** e integração direta com o **Modo de Assistência**.

## Como acessar

No menu lateral esquerdo, expanda **Portal e Comunicação → Suporte (Chamados)**.

## Conhecendo a interface

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-suporte.html" data-src="../../../telas/administrador/admin-suporte.html" title="Módulo Suporte (Chamados)" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Filtros e filas rápidas

- **Meus chamados (`meus`):** filtra apenas os protocolos atribuídos ao seu usuário.
- **Atrasados (`atrasados`):** destaca chamados cujo prazo de resposta (SLA) está vencido.
- **Status, Prioridade, Processo Seletivo e Busca** (por protocolo `SUP-000001`, assunto, nome ou CPF do candidato).

## Status e prioridades do chamado

| Status | Significado operacional |
|---|---|
| `ABERTO` | Chamado recém-criado pelo candidato, ainda sem triagem. |
| `EM_TRIAGEM` | Em classificação inicial ou aguardando direcionamento ao setor responsável. |
| `EM_ATENDIMENTO` | Em análise ativa por um atendente da equipe. |
| `AGUARDANDO_CANDIDATO` | Definido automaticamente quando a equipe envia uma **resposta pública** aguardando retorno do candidato. |
| `RESOLVIDO` | Demanda solucionada; candidato notificado. |
| `ENCERRADO` | Protocolo concluído definitivamente. |
| `REABERTO` | Chamado anteriormente `RESOLVIDO` ou `ENCERRADO` que precisou voltar para atendimento. |

- **Prioridades disponíveis:** `BAIXA`, `NORMAL`, `ALTA` e `URGENTE`.

## Fluxo operacional completo: atendimento ao candidato

<div class="areman-tela" data-guia="admin-suporte-atendimento" data-guia-titulo="Atendimento e Resposta em Chamado de Suporte">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-suporte-detalhe.html" data-src="../../../telas/administrador/admin-suporte-detalhe.html" title="Atendimento de Chamado de Suporte" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (ficha individual do chamado).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

1. **Abra o chamado** pela fila (priorizando `atrasados` e `URGENTE`/`ALTA`).
2. **Consulte o contexto do candidato** diretamente nos links da barra lateral do chamado (ficha do candidato, inscrição vinculada, pagamentos ou documentos).
3. **Use Notas Internas para alinhamento da equipe:**
   - Marque a opção **Nota Interna** ao registrar uma observação técnica ou pedir conferência de outro setor.
   - **Garantia de privacidade:** notas internas ficam **totalmente ocultas para o candidato** e não disparam e-mail para ele.
4. **Envie a Resposta Pública ao candidato:**
   - Na **primeira resposta pública**, o sistema **atribui automaticamente o chamado** ao atendente que respondeu (caso ainda estivesse sem responsável).
   - O status muda automaticamente para **`AGUARDANDO_CANDIDATO`**.
   - O sistema enfileira o e-mail transacional **`SUPORTE_RESPONDIDO`** (`ALTA`) avisando o candidato.
5. **Anexos no atendimento:** você e o candidato podem enviar anexos nos formatos **`pdf`, `jpg`, `jpeg`, `png`, `webp`** de até **2 MB** por arquivo.
6. **Usar o Modo de Assistência a partir do chamado (diferença entre os dois contextos):**
   - Ao acionar **Iniciar Assistência** dentro do chamado (`suporte.assist`), o sistema registra uma **sessão assistida vinculada àquele protocolo** (`suporte.assistencia_iniciar`, `suporte.assistencia_visualizada`, `suporte.assistencia_encerrar` na Auditoria), mantendo o atendente **na própria interface administrativa do chamado** — o sistema não alterna para a visualização da Área do Candidato nem faz login na conta dele.
   - Para **editar dados cadastrais** sob rastreio de atendimento ou disparar **Recuperar Senha**, abra a ficha do candidato pelo link lateral e ative o **Modo de Assistência** na Ficha do Candidato (permissão `candidatos.assist`), que ativa o banner âmbar global e grava `em_modo_assistencia = true` nas alterações cadastrais. Consulte os dois contextos e limites em [Candidatos — Modo de Assistência](../gestao-de-candidatos/candidatos.md#modo-de-assistencia-ao-candidato).
7. **Encerramento e Reabertura:**
   - Concluído o atendimento, altere o status para **`RESOLVIDO`** ou **`ENCERRADO`**.
   - **Regra de reabertura:** se um chamado `RESOLVIDO` ou `ENCERRADO` precisar voltar à fila, a transição exige passar pelo status **`REABERTO`** para preservar a rastreabilidade.

## Veja também

- [Candidatos](../gestao-de-candidatos/candidatos.md)
- [E-mails e Campanhas](emails-e-campanhas.md)
- [Área do Candidato: Suporte](../../candidato/comunicacao/suporte-e-chamados.md)
