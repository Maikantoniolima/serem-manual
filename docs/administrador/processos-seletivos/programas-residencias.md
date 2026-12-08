# Programas / Residências

## Visão geral

O catálogo **Programas / Residências** (`/admin/programas`) reúne todas as especialidades médicas e multiprofissionais disponíveis para vinculação nos editais dos processos seletivos.

## Como acessar

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-programas.html" data-src="../../../telas/administrador/admin-programas.html" title="Módulo Programas / Residências" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>


No menu lateral esquerdo, expanda **Processos Seletivos → Programas / Residências**.

## Operações disponíveis

- **Consultar e filtrar:** localize programas cadastrados por nome, código ou situação.
- **Cadastrar programa:** crie novas especialidades no catálogo global (também é possível criar um programa diretamente durante a **Etapa 3 — Programas** do assistente de criação de processo).
- **Editar programa:** atualize nome, código, tipo ou descrição do programa.
- **Excluir programa:** disponível apenas quando o programa não possui vínculos com editais, ofertas ou inscrições.

## Regras de negócio e impactos

- **Proteção de integridade referencial:** programas já vinculados a editais, ofertas ou inscrições não podem ser excluídos (`temVinculos()`), preservando a consistência histórica das inscrições e relatórios.
- **Exigências específicas por especialidade:** documentos de pré-requisito ou exigências próprias de um programa (ex.: comprovante de conclusão de Clínica Médica para especialidades com pré-requisito) são configurados por processo na **Etapa 7 (`Documentos Exigidos → Por Especialidade / Programa`)** em [Gestão de Processos](gestao-de-processos.md).
- **Retirada de programa em processo ativo:** caso um programa precise ser retirado após o início das inscrições, utilize o fluxo de **Retirada de Oferta** na gestão do processo (com análise de impacto e liberação de reescolha em lote), nunca tentando excluí-lo do catálogo.

## Veja também

- [Gestão de Processos](gestao-de-processos.md)
- [Instituições](instituicoes.md)
- [Ofertas e Vagas](ofertas-e-vagas.md)
