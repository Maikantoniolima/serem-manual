# Meus Documentos

Na central **Meus Dados → Meus Documentos**, você gerencia antecipadamente seus documentos de perfil (pessoais e de formação) para reaproveitamento nas inscrições e consulta todos os arquivos já vinculados às suas candidaturas.

## 1. Visão geral e indicadores

No topo da tela são exibidos **3 indicadores**:

- **Habilitados:** quantidade de tipos documentais ativos configurados no sistema para envio antecipado no perfil do candidato.
- **Enviados:** quantidade de documentos de perfil que você já enviou e possui ativos.
- **Em Inscrições:** quantidade de arquivos vinculados às suas inscrições já iniciadas ou finalizadas.

<div class="areman-tela" data-guia="cand-meus-documentos" data-guia-titulo="Acervo Permanente em Meus Documentos">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/candidato/meus-documentos.html" data-src="../../../telas/candidato/meus-documentos.html" title="Central Meus Documentos" style="height: 880px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (8 tipos habilitados, histórico de versões e documentos vinculados à inscrição).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

### Diferença entre documentos do perfil e documentos da inscrição

- **Documentos do perfil (`1. Documentos Pessoais e de Formação (Perfil)`):** armazenados na sua conta para reutilização em futuras inscrições (e na Avaliação Curricular, quando compatíveis).
- **Documentos vinculados à inscrição (`2. Documentos Vinculados às Suas Inscrições`):** cópias e comprovantes específicos de cada candidatura (incluindo documentos gerais do edital, comprovação de cota, isenção e bonificação), preservados em registro próprio daquela inscrição.

## 2. Tipos de documentos habilitados no perfil

Os tipos exibidos na seção de perfil dependem das configurações ativas do sistema e do edital — **nem todos os documentos listados são obrigatórios para todos os candidatos**. Exemplos reais habilitados no sistema:

- **Comprovante de Pré-Requisito de Residência Médica** (até 15 MB)
- **Declaração de Conclusão do Curso de Medicina** (até 10 MB)
- **Diploma** (até 10 MB)
- **Diploma de Conclusão do Curso de Medicina** (até 10 MB)
- **Histórico Escolar** (até 10 MB)
- **Comprovante de candidato concluinte de Residência Médica** (até 10 MB)
- **Declaração do Programa de Residência** (até 10 MB)
- **Registro de Qualificação de Especialista (RQE)** (até 10 MB)

## 3. Estrutura da tabela

Na seção **1. Documentos Pessoais e de Formação (Perfil)**, cada linha apresenta 5 colunas:

| Coluna | O que exibe |
|---|---|
| **Documento / Tipo** | Nome oficial do tipo documental e categoria |
| **Arquivo & Versão** | Nome do arquivo enviado, versão atual (`v1`, `v2`, ...) e data de envio (ou indicação de nenhum arquivo enviado) |
| **Formatos / Tam. Máx** | Extensões aceitas (ex.: `PDF, JPG, JPEG, PNG`) e limite máximo em MB configurado para aquele tipo |
| **Situação** | `Enviado` ou `Não enviado` |
| **Ações** | **Enviar Arquivo** (quando ainda não enviado) ou **Baixar**, **Substituir** e ícone de **Histórico** (quando há mais de uma versão) |

## 4. Como enviar um documento

1. Na seção **1. Documentos Pessoais e de Formação (Perfil)**, localize o tipo documental desejado e clique em **Enviar Arquivo**.
2. Na janela aberta, selecione o arquivo em `PDF`, `JPG`, `JPEG` ou `PNG` (dentro do tamanho máximo exibido na coluna **Formatos / Tam. Máx**).
3. Confirme o envio e aguarde a barra de progresso concluir.
4. A situação muda automaticamente para **Enviado** (`v1`), sem necessidade de recarregar a página.

## 5. Como substituir um documento

1. Localize o documento já enviado na seção **1. Documentos Pessoais e de Formação (Perfil)** e clique em **Substituir** (disponível quando a substituição é permitida para aquele tipo).
2. Na janela de substituição, confira o aviso de versionamento e selecione o novo arquivo válido.
3. Clique em **Confirmar Substituição** e aguarde a confirmação na tela.
4. O sistema preserva a versão anterior no histórico (sem apagar o arquivo antigo), registra a nova versão (`v2`, `v3`, ...) como atual e passa a exibir o ícone de **Histórico** para consultar ou baixar versões anteriores.

!!! warning "Substituir no perfil altera inscrições anteriores?"
    **Não.** Confirmado no funcionamento real do sistema:
    - **Inscrições já finalizadas:** permanecem **100% intactas**, vinculadas à versão original enviada na data da inscrição.
    - **Inscrições em rascunho que já vincularam aquele tipo documental:** também **não** são atualizadas automaticamente; para trocar o arquivo em um rascunho já preenchido, substitua diretamente na [Etapa 4 da inscrição](../inscricao/etapa-4-documentacao-e-bonificacoes.md).
    - **Novas inscrições (ou rascunhos sem vínculo prévio):** passam a reutilizar automaticamente a versão mais recente salva no seu perfil com o selo **Reutilizado de Meus Documentos**.

## 6. Como baixar um documento

Clique em **Baixar** ao lado de qualquer documento enviado (tanto na seção de perfil quanto na seção **2. Documentos Vinculados às Suas Inscrições** ou dentro do histórico de versões). O arquivo é entregue com verificação de titularidade exclusiva da sua conta.

## 7. Documentos Submetidos na Inscrição

Na seção **2. Documentos Vinculados às Suas Inscrições** de **Meus Documentos**, você visualiza os arquivos agrupados por protocolo com atalho **Ver Inscrição** e botão **Baixar**.

Para acompanhar o status de análise pela comissão ou atender pedidos de regularização, abra **Minhas Inscrições → Ver Detalhes → 2. Documentos**, onde fica a seção completa **Documentos Submetidos na Inscrição**, dividida em:

- **Documentação Geral Obrigatória** (inclui também eventuais documentos de isenção);
- **Comprovação de Modalidade de Cota**;
- **Documentação Específica do Programa**;
- **Bonificações e Pontuação Adicional**.

Quando algum documento da inscrição estiver com status **Reenvio Solicitado**, a instrução administrativa aparece destacada junto ao botão **Enviar Documento** / **Enviar Nova Versão** (também disponível em [Pendências](../inscricao/homologacao-e-pendencias.md)). **Atenção:** substituir um arquivo em **Meus Documentos** não regulariza uma pendência de reenvio — é obrigatório enviar a nova versão diretamente pelo botão de reenvio em **Pendências** ou na aba **2. Documentos** dos Detalhes da Inscrição.

## Veja também

- [Etapa 4: Documentação e Bonificações](../inscricao/etapa-4-documentacao-e-bonificacoes.md)
- [Pendências](../inscricao/homologacao-e-pendencias.md)
- [Solução de problemas: Documentos](../solucao-de-problemas/documentos.md)
