# Ofertas e Vagas

## Visão geral

A tela **Ofertas e Vagas** (`/admin/ofertas-vagas`) apresenta a visão consolidada da distribuição de vagas por **Processo Seletivo**, **Edital**, **Programa / Residência** e **Instituição Formadora**, incluindo o detalhamento das reservas por modalidade de concorrência.

## Como acessar

No menu lateral esquerdo, expanda **Processos Seletivos → Ofertas e Vagas**.

## Conhecendo a interface

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-ofertas.html" data-src="../../../telas/administrador/admin-ofertas.html" title="Módulo Ofertas e Vagas" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Operações disponíveis e regras de negócio

- **Consulta consolidada:** filtre por processo seletivo, edital, programa ou instituição para conferir rapidamente o quadro geral de vagas disponíveis.
- **Onde criar ou alterar ofertas:** esta tela funciona como painel consolidado de consulta. A criação, edição, exclusão e distribuição de cotas por oferta são realizadas na **Etapa 5 (`Instituições e Vagas`)** do assistente em [Gestão de Processos](gestao-de-processos.md).
- **Regra de soma de vagas:** em cada oferta, a soma das vagas reservadas para modalidades de cota não pode exceder o total de vagas (`vagas_total`) daquela oferta.
- **Impacto na inscrição:** somente ofertas ativas com vagas configuradas aparecem disponíveis para escolha na Etapa 2 da inscrição do candidato. Ofertas marcadas como `RETIRADO` ficam bloqueadas para novas inscrições e acionam o alerta de vaga indisponível para candidatos já inscritos.

## Veja também

- [Gestão de Processos](gestao-de-processos.md)
- [Programas / Residências](programas-residencias.md)
- [Instituições](instituicoes.md)
- [Cotas](cotas.md)
