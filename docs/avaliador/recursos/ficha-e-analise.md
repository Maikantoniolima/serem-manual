# Ficha do Recurso, Anexos, Tramitação e Notas Internas

Ao clicar em **Analisar recurso** na fila de [Recursos Recebidos](painel-e-fila.md), o sistema abre a ficha detalhada do protocolo (`/admin/recursos/recebidos/{uuid}`), reunindo a peça protocolada pelo candidato, os anexos do recurso, o histórico de movimentações, o controle de tramitação e a área de parecer/decisão.

## 1. Identificação e dados visíveis ao analista

No cabeçalho e na faixa de metadados superiores da ficha aparecem:

- **Assunto do recurso**, **Protocolo** (`REC-XXXXXX`), **data e hora do protocolo** no fuso oficial de Manaus e botão **Voltar para Lista**.
- **Situação atual** e, se já julgado, a **decisão** com o aviso `(ainda não publicada)` enquanto a gestão não publicar.
- **Categoria**, **Candidato** (nome completo), **Inscrição** (protocolo) e **Processo**.
- Na coluna lateral **Informações do Recurso:** `Protocolo`, `Edital`, `Cadastro`, `Período`, `Programa` (quando houver), **CPF formatado** (`000.000.000-00`) e data do julgamento (se julgado).

!!! info "Quais dados do candidato o Analista de Recursos vê — e quais NÃO vê"
    - **Visíveis:** nome completo, CPF formatado, protocolo da inscrição, programa, peça protocolada e anexos enviados especificamente no recurso.
    - **Não visíveis:** e-mail, telefone, RG, endereço, formação, documentos gerais da inscrição, ficha da avaliação curricular e cartão-resposta da prova teórica.

<div class="areman-tela" data-guia="aval-recursos-parecer" data-guia-titulo="Análise Técnica e Parecer do Relator de Recursos">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/avaliador/recursos-ficha-parecer.html" data-src="../../../telas/avaliador/recursos-ficha-parecer.html" title="Ficha do Recurso — Peça Protocolada, Anexos, Notas Internas e Parecer Técnico" style="height: 980px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (analista sem permissão de decisão formal: tramitação, notas internas e parecer técnico).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 2. Peça protocolada e anexos do recurso

O primeiro cartão da coluna principal (**Histórico do Recurso → Peça protocolada**) é **somente leitura** e reproduz integralmente o que o candidato enviou no momento do protocolo:

- **Categoria** e **Número da questão** (exibido quando a categoria for `Questões`);
- **Assunto / objeto**;
- **Fundamentação** apresentada pelo candidato;
- **Pedido** objetivo;
- **Arquivos anexados (N):** lista somente os arquivos anexados pelo candidato **neste protocolo de recurso**.

### Como consultar os anexos do recurso

- Clique no link do arquivo em **Arquivos anexados** para realizar o **download direto** do documento.
- **Sem visualizador embutido:** diferentemente da Avaliação Curricular, o módulo de recursos entrega anexos por download protegido (não há modal de visualização em tela).
- **Auditoria obrigatória:** cada download de anexo é registrado automaticamente no histórico de auditoria com identificação de usuário e horário.

## 3. Linha do tempo e Notas Internas

Logo abaixo da peça protocolada, a linha do tempo exibe todas as movimentações do recurso diferenciadas visualmente:

- **Cartões em verde-água (`Visível ao candidato`):** atualizações neutras de tramitação, convocações e publicação da decisão que o candidato enxerga no portal dele.
- **Cartões em âmbar (`Nota interna` / `Restrito`):** registros exclusivos da equipe avaliadora e da gestão — **nunca exibidos ao candidato**.

### Como registrar uma Nota Interna

1. Clique em **Criar nota interna** no cartão **Histórico do Recurso**.
2. Na janela **Nota Interna**, escreva sua observação técnica ou recado para a equipe (entre **3** e **10.000 caracteres**).
3. Clique em **Registrar nota**.

!!! warning "Notas internas são imutáveis"
    Após registrada, uma nota interna não pode ser editada nem excluída. Ela serve para registrar conferências intermediárias, dúvidas entre membros da comissão e alinhamentos com a gestão sem exposição ao candidato.

## 4. Atualizar a Situação da Tramitação

Na coluna lateral direita, dentro do cartão **Gestão da Análise**, enquanto o recurso estiver em uma das situações manuais (`Recebido`, `Em triagem` ou `Em análise`), o bloco **Situação da tramitação** permite atualizar o andamento:

1. Selecione a nova situação: **Recebido**, **Em triagem** ou **Em análise**.
2. **Justificativa:**
   - Opcional ao **avançar** a tramitação (ex.: de `Recebido` para `Em análise`);
   - **Obrigatória (mínimo de 10 e máximo de 2.000 caracteres)** ao **regredir** a situação (ex.: voltar de `Em análise` para `Em triagem` ou `Recebido`).
3. Clique em **Atualizar situação**.

O candidato visualiza apenas o aviso neutro (*"Situação atualizada: Em análise."*) — a justificativa interna permanece gravada somente na auditoria.

## 5. Proteção contra edição simultânea (`lock_version`)

Sempre que você atualizar situação, registrar decisão ou gerenciar convocações, o sistema verifica se o protocolo foi alterado por outro membro da comissão ou pela gestão enquanto sua tela estava aberta. Em caso de conflito, o sistema impede a gravação e exibe:

> *"Este recurso foi alterado por outra pessoa enquanto você trabalhava. Recarregue a página e confira antes de repetir a operação."*

Nesse caso, recarregue a página, confira as alterações registradas e repita a operação se ainda for necessária.

## Veja também

- [Parecer técnico e decisão formal](parecer-e-decisao.md)
- [Convocação presencial e histórico](convocacao-e-historico.md)
- [Solução de problemas: Recursos](../solucao-de-problemas/recursos.md)
