# Tipos de Documentos

## Visão geral

O módulo **Tipos de Documentos** (`/admin/configuracoes/tipos-documentos`) mantém o catálogo mestre de documentos que podem ser exigidos em inscrições, solicitações de cota, pedidos de isenção, critérios da avaliação curricular, recursos e suporte.

Ao centralizar os tipos de documento em um catálogo único, o sistema garante padronização de nomes, extensões aceitas, limites de tamanho e modelos para download em todos os processos seletivos.

## Como acessar

No menu lateral esquerdo, expanda **Administração → Tipos de Documentos**.

## Conhecendo a interface

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-tipos-documentos.html" data-src="../../../telas/administrador/admin-tipos-documentos.html" title="Módulo Tipos de Documentos" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## As 10 categorias suportadas

Cada tipo de documento pertence a uma das 10 categorias oficiais do sistema:

| Categoria | Onde é utilizada |
|---|---|
| `PESSOAL` | Documentos de identificação civil (RG, CPF, CNH, comprovante de residência). |
| `FORMACAO` | Diploma, histórico escolar, declaração de conclusão, registro no CRM. |
| `INSCRICAO` | Documentos gerais exigidos no ato da inscrição. |
| `COTA` | Autodeclaração, laudo médico PCD e comprovantes de reserva de vagas. |
| `ISENCAO` | Comprovante CadÚnico, declaração de hipossuficiência ou comprovação legal de isenção. |
| `AVALIACAO_CURRICULAR` | Certificados de congressos, publicações científicas, monitoria, cursos e títulos curriculares. |
| `PAGAMENTO` | Comprovantes vinculados a conferência financeira. |
| `RECURSO` | Anexos probatórios enviados em recursos administrativos. |
| `SUPORTE` | Anexos enviados em chamados de atendimento. |
| `OUTRO` | Demais documentos complementares previstos em edital. |

## Regras de cadastro e edição

- **Provisionamento automático:** o sistema provisiona automaticamente **3 tipos de documento base** para evitar que o catálogo inicie vazio em novos ambientes.
- **Limite de tamanho por arquivo:** configurável entre **1 MB e 50 MB** por tipo de documento.
- **Arquivo modelo opcional (Template):** é possível anexar um arquivo modelo (por exemplo, um modelo de autodeclaração em PDF ou DOCX de até **20 MB**) para que o candidato baixe diretamente na tela de envio.
- **Status (`ATIVO` / `INATIVO`):** apenas tipos `ATIVO` aparecem para vinculação em novos editais, cotas ou critérios curriculares.

## Proteção contra exclusão em uso

- Se um tipo de documento já estiver vinculado a algum processo seletivo, cota, critério curricular ou documento enviado por candidato, o sistema **bloqueia a exclusão definitiva** para preservar o histórico jurídico e documental.
- Nesses casos, altere o status para **`INATIVO`** para impedir novos usos sem perder o vínculo histórico.

## Veja também

- [Configurações](configuracoes.md)
- [Gestão de Processos](../processos-seletivos/gestao-de-processos.md)
- [Cotas](../processos-seletivos/cotas.md)
- [Avaliação Curricular](../etapas-de-selecao/avaliacao-curricular.md)
