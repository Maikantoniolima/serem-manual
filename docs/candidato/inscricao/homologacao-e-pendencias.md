# Pendências

A Central de **Pendências e Tarefas** (menu **Acompanhamento → Pendências**) consolida automaticamente o que exige ação sua, o que já está em conferência pela comissão organizadora e o histórico dos itens regularizados — abrangendo cadastro, rascunhos, documentação obrigatória, cotas, isenção, bonificação, pagamentos, alterações autorizadas e homologação.

## 1. Visão geral e indicadores

No topo da tela são exibidos **4 indicadores clicáveis** calculados sobre o total das suas pendências (antes dos filtros):

| Indicador | Subtítulo | O que contabiliza | Aba aberta ao clicar |
|---|---|---|---|
| **Ação necessária** | *Dependem de você* | Itens pendentes que aguardam alguma providência sua | **Ação necessária** |
| **Urgentes** | *Prazo próximo ou crítico* | Subconjunto de **Ação necessária** com prioridade urgente ou prazo próximo | **Ação necessária** |
| **Aguardando análise** | *Em conferência administrativa* | Itens já enviados por você que aguardam análise/homologação pela comissão | **Aguardando análise** |
| **Regularizadas** | *Itens aprovados / histórico* | Itens concluídos, aprovados, pagos, isentos ou homologados | **Histórico** |

<div class="areman-tela" data-guia="cand-pendencias" data-guia-titulo="Central de Pendências e Tarefas">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/pendencias.html" data-src="../../../telas/candidato/pendencias.html" title="Central de Pendências e Tarefas" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (candidato com inscrição ativa e reenvio documental solicitado).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 2. Filtros combináveis

Logo abaixo dos indicadores, você pode combinar até 4 filtros e clicar em **Filtrar** (ou **Limpar** para redefinir):

- **Processo seletivo:** filtra pelas seleções em que você possui inscrição.
- **Inscrição:** filtra por um protocolo específico (`INS-...`) ou rascunho.
- **Categoria:** `Cadastro`, `Inscrição`, `Documentos`, `Cotas`, `Pagamentos` e `Homologação`. *(Nota real do sistema: documentos de **Isenção** e **Bonificação** solicitados pela comissão aparecem nos cartões com suas respectivas etiquetas quando o filtro está em **Todas as categorias**, mas essas duas opções não aparecem na lista suspensa do filtro.)*
- **Situação:** `Pendente / Não enviado`, `Reenvio solicitado`, `Documento recusado`, `Prazo urgente`, `Prazo encerrado`, `Aguardando análise` e `Regularizada / Concluída`.

## 3. Abas de visualização

1. **Ação necessária (padrão):** reúne tudo o que precisa de ação sua (incluindo envio inline para documentos em `Reenvio Solicitado`).
2. **Aguardando análise:** reúne itens já enviados por você que aguardam conferência documental, compensação de pagamento ou homologação (também exibe inscrições `Indeferidas` em modo informativo).
3. **Histórico:** reúne todos os itens já regularizados, aprovados, pagos, isentos, homologados ou substituídos.
4. **Visão Consolidada:** exibe simultaneamente os três blocos agrupados (*Ação Necessária*, *Aguardando Análise* e *Regularizadas / Histórico*).

## 4. Estrutura de um cartão de pendência

Conforme o tipo do item, cada cartão exibe:

- **Etiquetas superiores:** **Categoria** (ex.: `Inscrição`, `Documentos`, `Cotas`, `Isenção`, `Bonificação`, `Pagamentos`, `Homologação`), **Situação**, **Prioridade** (`Urgente`, quando aplicável) e **Prazo** (quando há data limite vinculada);
- **Título e subtítulo** da pendência;
- **Identificação da inscrição:** Processo seletivo, Edital, Número da inscrição (`INS-...`), Programa e Modalidade de concorrência (ou *Perfil Cadastral do Candidato*, quando for pendência de cadastro);
- **Descrição, motivo e instruções administrativas** (apenas o parecer público registrado pela comissão);
- **Botões de ação:** botão principal conforme o tipo (como **Completar Cadastro**, **Continuar Inscrição**, **Realizar Pagamento**, **Enviar Documento** / **Reenviar Documento** ou **Alterar Escolhas**) e, nas pendências ligadas a uma inscrição, o botão **Ver Detalhes da Inscrição** / **Ver Inscrição**.

## 5. Todos os tipos de pendência implementados

### Cenário A — Primeiro acesso (cadastro incompleto)

Para um candidato recém-cadastrado (12% de completude), a aba **Ação necessária** exibe o cartão **Completar Dados Cadastrais Obrigatórios** com atalho direto para [Meu Cadastro](../primeiros-passos/meu-cadastro.md):

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/pendencias-primeiro-acesso.html" data-src="../../../telas/candidato/pendencias-primeiro-acesso.html" title="Central de Pendências — Cadastro Incompleto no Primeiro Acesso" style="height: 800px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (primeiro acesso).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Cenário B — Fluxos excepcionais (Alteração autorizada, Isenção e Bonificação)

Quando a comissão autoriza uma alteração excepcional de escolhas ou solicita comprovantes de isenção/bonificação administrativa, esses itens aparecem com prioridade na aba **Ação necessária** — **inclusive quando a inscrição já estiver Homologada**:

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/pendencias-excepcionais.html" data-src="../../../telas/candidato/pendencias-excepcionais.html" title="Central de Pendências — Reescolha, Isenção Administrativa e Bonificação Administrativa" style="height: 860px;" loading="lazy"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (Reescolha + Isenção + Bonificação).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Tabela completa dos tipos efetivamente gerados pelo sistema

| Categoria | Tipo de pendência | Aba | Ação disponível para regularizar |
|---|---|---|---|
| **Cadastro** | Regularização cadastral necessária (Nome completo irregular) | `Ação necessária` (urgente) | Clicar em **Corrigir meus dados cadastrais**, informar todos os nomes e sobrenomes conforme o documento oficial e salvar em [Meu Cadastro](../primeiros-passos/meu-cadastro.md) |
| **Cadastro** | Cadastro incompleto / Cadastro completo | `Ação necessária` → `Histórico` | Clicar em **Completar Cadastro** e salvar as 3 abas em [Meu Cadastro](../primeiros-passos/meu-cadastro.md) |
| **Inscrição** | Inscrição em rascunho (não finalizada ou prazo encerrado) | `Ação necessária` | Clicar em **Continuar Inscrição** e finalizar a Etapa 5 dentro do prazo |
| **Inscrição** | Alteração de escolhas solicitada pela comissão (Reescolha) | `Ação necessária` (urgente) | Clicar em **Alterar Escolhas** dentro do prazo ([Alteração de inscrição](alteracao-de-inscricao.md)) |
| **Documentos / Cotas** | Documento obrigatório individual não enviado / Grupo alternativo ("OU") pendente | `Ação necessária` | Enviar na etapa documental da inscrição enquanto o prazo estiver aberto |
| **Documentos / Cotas / Isenção / Bonificação** | Reenvio solicitado / Aguardando envio *(único tipo com upload inline)* | `Ação necessária` (urgente) | Clicar em **Enviar Documento** / **Reenviar Documento**, selecionar arquivo (`PDF`, `JPG`, `JPEG` ou `PNG`, até 10 MB) e clicar em **Enviar Nova Versão** |
| **Documentos / Cotas / Isenção / Bonificação** | Documento recusado | `Ação necessária` *(informativo)* | Não libera botão de upload; leia o motivo e verifique regras do edital / [Recursos](../etapas/recursos.md) |
| **Documentos / Cotas / Isenção / Bonificação** | Documento em análise / Reenviado — Em análise | `Aguardando análise` | Aguardar conferência da comissão |
| **Documentos / Cotas / Isenção / Bonificação** | Documento aprovado / Reenvio realizado | `Histórico` | Apenas consulta |
| **Pagamentos** | Pagamento pendente *(ou prazo encerrado)* | `Ação necessária` | Clicar em **Realizar Pagamento** ([Pagamentos](pagamento-da-taxa.md)) |
| **Pagamentos** | Pagamento em processamento | `Aguardando análise` | Aguardar compensação |
| **Pagamentos** | Pagamento confirmado / Isenção concedida | `Histórico` | Apenas consulta |
| **Homologação** | Pendência administrativa na inscrição (`COM_PENDENCIA`) | `Ação necessária` (urgente) | Ler o motivo público nos Detalhes e regularizar conforme orientação |
| **Homologação** | Aguardando homologação / Inscrição indeferida | `Aguardando análise` | Aguardar decisão (ou verificar prazo recursal em caso de indeferimento) |
| **Homologação** | Inscrição homologada / Pendência administrativa superada | `Histórico` | Apenas consulta |

## 6. Ciclo de vida real de uma pendência documental

1. **Pendência criada (`Ação necessária`):** a comissão marca um documento como **Reenvio Solicitado** (ou solicita comprovante de isenção/bonificação administrativa).
2. **Envio pelo candidato:** você envia a nova versão diretamente pelo formulário inline em **Pendências** (ou em **Detalhes → 2. Documentos**). Não há etapa adicional de confirmação.
3. **Aguardando análise:** a versão anterior passa para **Histórico** como *Reenvio Realizado* (`Substituído`), e a nova versão entra imediatamente em **Aguardando análise** (*Reenviado — Em análise*).
4. **Decisão da comissão:**
   - **Aprovado:** o item migra para **Histórico** (`Regularizadas`).
   - **Novo pedido de reenvio:** retorna para **Ação necessária** com nova instrução administrativa.
   - **Recusado:** aparece em **Ação necessária** como *Documento recusado* (somente informativo, sem botão de reenvio).

## 7. O que NÃO gera pendência nesta tela

Os itens abaixo pertencem a outros módulos e **não aparecem** na Central de Pendências:

- **Declaração Complementar de Bonificação** (acompanhe no alerta do [Painel](../painel.md) e em **Detalhes da Inscrição → 2. Documentos**);
- **Avaliação Curricular** e **Solicitações de Comprovação Complementar** (acompanhe em [Avaliação Curricular](../etapas/avaliacao-curricular.md) e em [Mensagens](../comunicacao/mensagens-e-comunicados.md));
- **Recursos Administrativos** e **Convocações presenciais** (acompanhe em [Recursos](../etapas/recursos.md));
- **Mensagens não lidas**, **Chamados de Suporte**, **Verificação de e-mail**, **Documentos do Perfil** não vinculados a inscrições e **Inscrições Canceladas**.

## 8. Outras intervenções administrativas que afetam a inscrição

- **Reavaliação administrativa:** a comissão pode reabrir uma inscrição já **Homologada** ou **Indeferida**, retornando-a para **Em análise** (`Inscrição em reavaliação administrativa` na aba **4. Histórico** dos Detalhes, sem envio automático de e-mail).
- **Conciliação financeira:** pagamentos são conciliados junto ao PagBank; ao confirmar, a pendência passa automaticamente para **Histórico** (`Regularizadas`).
- **Bloqueio/inativação de conta:** encerra todas as sessões ativas imediatamente.

## Veja também

- [Painel](../painel.md)
- [Alteração de inscrição](alteracao-de-inscricao.md)
- [Isenção realizada administrativamente](etapa-5-confirmacao-isencao-e-finalizacao.md#isencao-realizada-administrativamente)
- [Bonificação realizada administrativamente](etapa-4-documentacao-e-bonificacoes.md#bonificacao-realizada-administrativamente)
- [Entenda os status do sistema](../status-do-sistema.md)
