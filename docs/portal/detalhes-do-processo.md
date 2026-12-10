# Detalhes do Processo Seletivo

## Visão geral

Ao clicar em um processo na página **Início** ou em **Processos seletivos**, você acessa a ficha pública completa (`/processos/{id}`), que reúne as informações gerais do certame, o **Cronograma Oficial** (no fuso horário de Manaus), os **Editais e Documentos Publicados** em PDF e os botões de ação conforme a situação atual do processo.

## Conhecendo a interface real

<div class="areman-tela" data-guia="portal-processo-detalhe" data-guia-titulo="Consulta de Edital, Cronograma e Vagas do Processo">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../telas/portal/portal-processo-detalhe.html" data-src="../../telas/portal/portal-processo-detalhe.html" title="Detalhes Públicos do Processo Seletivo" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios. O botão Baixar Edital (PDF) abre um edital demonstrativo sem validade oficial.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## Seções exibidas na página de detalhes

### 1. Identificação e botões de ação dinâmicos
- Exibe código, ano, título oficial, descrição e banner do processo (quando configurado).
- **Comportamento dos botões conforme o estado:**
  - **Inscrições abertas:** exibe o botão **Inscreva-se aqui** (no topo e no bloco de destaque), que leva à tela de login/cadastro (`/login`).
  - **Inscrições em breve:** exibe a etiqueta **Inscrições em breve** com a data/hora prevista de abertura (sem botão de inscrição ainda).
  - **Inscrições encerradas / Processo finalizado:** bloqueia novas inscrições e exibe o botão **Acessar Inscrição** para que candidatos já inscritos acompanhem seu protocolo na Área do Candidato.

### 2. Informações Gerais
Quadro resumido com:
- **Início das inscrições** e **Fim das inscrições** (ou *A definir*);
- **Taxa de Inscrição** (valor em reais ou inscrição gratuita);
- **Limite para pagamento** (quando configurado);
- **Envio de documentos** (quando há janela específica configurada).

### 3. Cronograma Oficial (Horário de Manaus)
- Lista sequencialmente todas as etapas configuradas para o processo seletivo, sempre no fuso **Horário de Manaus (`America/Manaus`)**.
- Quando o processo possui **mais de um edital**, aparece um seletor **Filtrar por edital** no canto superior direito do cronograma.
- Cada etapa exibe uma **badge temporal real**:
  - **Em andamento** (verde) — janela aberta no momento;
  - **Em breve** (azul) — etapa futura ainda não iniciada;
  - **Aguardando próxima abertura** (âmbar) — etapa com datas específicas que possui novas janelas programadas;
  - **Encerrada** (cinza) — prazo finalizado;
  - **A definir** — data ainda não publicada.
- *Observação:* nem todos os processos possuem as mesmas etapas; as datas e fases dependem exclusivamente do edital publicado.

### 4. Editais e Documentos Publicados
- Lista cada edital publicado vinculado ao processo com número, data de publicação, título, resumo, link para o ato correspondente em [Publicações Oficiais](publicacoes-oficiais.md) e botão **Baixar Edital (PDF)**.
- Exemplo demonstrativo sem validade oficial: [Baixar Edital nº 01/2026 (Demonstração PDF)](../assets/documentos-demo/edital-01-2026-demo.pdf).

### 5. Programas, Instituições, Vagas e Cotas
- Na listagem pública (`/processos`), você pode filtrar processos por **Programa** e **Instituição**; na página de detalhes (`/processos/{id}`), o quadro completo de vagas por instituição, pré-requisitos e modalidades de cota é consultado no **Edital (PDF)** e na Etapa 2 da inscrição na Área do Candidato (não há tabela administrativa interna de ofertas exposta nesta página).
- No rodapé da página, o link **Consultar resultados deste processo** abre diretamente [Publicações Oficiais filtradas por `RESULTADO`](resultados-e-classificacoes.md) para aquele certame.

## Veja também

- [Como usar o Portal e iniciar uma inscrição](primeiros-passos/como-usar-e-acessar.md)
- [Publicações Oficiais](publicacoes-oficiais.md)
- [Resultados e Classificações](resultados-e-classificacoes.md)
