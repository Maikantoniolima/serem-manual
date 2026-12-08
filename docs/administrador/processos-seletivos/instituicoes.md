# Instituições

## Visão geral

O módulo **Instituições** (`/admin/instituicoes`) mantém o catálogo geral de hospitais de ensino, fundações de saúde e centros formadores conveniados que ofertam vagas nos processos seletivos.

## Como acessar

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-instituicoes.html" data-src="../../../telas/administrador/admin-instituicoes.html" title="Módulo Instituições" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>


No menu lateral esquerdo, expanda **Processos Seletivos → Instituições**.

## Operações disponíveis

- **Consultar e buscar:** filtre instituições cadastradas por nome, sigla ou identificação.
- **Cadastrar instituição:** registre novos hospitais/instituições formadoras no catálogo global (também acessível rapidamente durante a **Etapa 5 — Instituições e Vagas** do assistente do processo).
- **Editar instituição:** atualize dados cadastrais e informações de identificação/endereço.
- **Excluir instituição:** permitida somente quando a instituição não possui vínculos ativos ou históricos com ofertas ou inscrições.

## Regras de negócio e impactos

- **Proteção contra exclusão em uso:** o sistema bloqueia a exclusão de qualquer instituição vinculada a ofertas de processos seletivos ou escolhas de candidatos.
- **Ordem de preferência do candidato:** na Área do Candidato (Etapa 2 da inscrição), o candidato seleciona e ordena suas instituições de preferência dentre aquelas efetivamente vinculadas à oferta do programa escolhido na **Etapa 5** do processo.
- **Relatórios e Inteligência Gerencial:** o desempenho de procura por instituição (1ª, 2ª e 3ª opção) é consolidado automaticamente na aba **Instituições** de [Inteligência Gerencial](../relatorios/inteligencia-gerencial.md).

## Veja também

- [Ofertas e Vagas](ofertas-e-vagas.md)
- [Gestão de Processos](gestao-de-processos.md)
- [Inteligência Gerencial](../relatorios/inteligencia-gerencial.md)
