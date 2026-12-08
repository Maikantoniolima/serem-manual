# Auditoria

## Visão geral

O módulo **Auditoria** (`/admin/auditoria`) mantém a trilha imutável e somente leitura de eventos administrativos, operacionais e de segurança do AREMAN. Ele permite rastrear quem realizou cada ação, em qual módulo, em que data/hora, qual foi o resultado e o resumo técnico dos campos afetados.

> **Acesso exclusivo:** o módulo **Auditoria** é visível e acessível **exclusivamente para o perfil `ADMIN`**, e opera estritamente em **modo somente leitura** (nenhum usuário pode editar ou apagar registros de auditoria pela interface).

## Como acessar

No menu lateral esquerdo, expanda **Administração → Auditoria**.

## Conhecendo a interface

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-auditoria.html" data-src="../../../telas/administrador/admin-auditoria.html" title="Módulo de Auditoria" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### 1. Indicadores (KPIs)

| Indicador | O que apresenta |
|---|---|
| **Total de Eventos** | Quantidade total de registros de auditoria no recorte filtrado. |
| **Eventos Hoje** | Volume de ações registradas no dia corrente. |
| **Eventos Críticos** | Ações de alto impacto operacional ou de segurança (`CRITICAL`). |
| **Falhas / Negados** | Tentativas que resultaram em erro, acesso negado ou bloqueio. |

### 2. Filtros disponíveis

Você pode combinar múltiplos critérios para investigações pontuais:

- **Módulo (13 módulos auditados):** autenticação/acesso, processos seletivos, inscrições, candidatos, documentos, pagamentos, prova teórica, avaliação curricular, recursos, apuração de resultados, portal/publicações, e-mails/suporte e configurações/administração.
- **Tipo de Ator:** `ADMINISTRADOR`, `CANDIDATO`, `AVALIADOR` ou `SISTEMA` (rotinas automáticas).
- **Resultado:** `SUCESSO`, `FALHA`, `NEGADO` ou `BLOQUEADO`.
- **Nível de Severidade:** `INFO`, `NOTICE`, `WARNING`, `CRITICAL` ou `ERROR`.
- **Origem** e **Intervalo de Datas** (data inicial e final).
- **Busca textual** por ação, descrição ou identificador do registro.

## Detalhes do evento e proteção LGPD

Ao abrir um registro de auditoria:

- O painel exibe data/hora no fuso institucional (Manaus), ator responsável, módulo, ação executada, resultado e resumo antes/depois (quando aplicável).
- **Mascaramento automático de segurança:** campos sensíveis (como senhas, tokens, chaves de integração e segredos) são automaticamente mascarados antes da exibição na tela de detalhes, preservando a conformidade de segurança e a LGPD.

## Quando consultar a Auditoria

- Conferir quem alterou o status de uma inscrição, deferiu uma isenção ou retificou uma nota.
- Verificar o histórico de uso do **Modo de Assistência** (início, justificativa e encerramento da sessão assistida).
- Investigar bloqueios de acesso, tentativas de login negadas ou falhas em operações críticas (fechamento/reabertura de apuração, publicação ou retirada de documentos oficiais, restauração de backup).

## Veja também

- [Navegação e Segurança](../primeiros-passos/navegacao-e-seguranca.md)
- [Configurações](configuracoes.md)
- [Relatórios → Operacionais (Eventos de Auditoria)](../relatorios/categorias-de-relatorios.md#6-operacionais)
