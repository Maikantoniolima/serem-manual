# Avaliador de Recursos (Analista de Recursos)

O perfil **Avaliador de Recursos** (identificado na barra superior como **Analista de Recursos**) atua exclusivamente na análise dos protocolos de recurso administrativo formalmente atribuídos à sua conta pela gestão do certame.

## Mapa do menu real do Avaliador de Recursos

Ao entrar no sistema, você é direcionado diretamente para **Recursos Administrativos** (`/admin/recursos/recebidos`). Por segurança, o perfil possui acesso restrito a essa única seção:

| Grupo no sistema | Item do menu | O que você encontra |
|---|---|---|
| **RECURSOS** | [Recursos Recebidos](painel-e-fila.md) | 6 indicadores de fila, filtros avançados, lista de protocolos atribuídos a você e acesso à ficha completa de análise |

No rodapé do menu lateral constam apenas **Ir para site** (abre o Portal Público em nova aba) e **Sair**. O menu do seu nome no canto superior direito exibe apenas nome, e-mail e **Sair** (sem acesso a *Meu Perfil*, *Segurança* ou outros módulos administrativos).

## Papéis na atribuição e permissão de decisão

Quando a coordenação atribui um recurso à sua conta, define duas configurações que determinam exatamente o que você vê na ficha:

- **Papel na atribuição:** **Relator** (responsável principal pela relatoria) ou **Membro da banca** (integrante adicional da comissão recursal, obrigatório em casos de *Heteroidentificação*).
- **Autorização para decidir (`pode_decidir`):** <span class="doc-tag doc-tag--cond">Condicional</span>
  - **Sem autorização para decidir:** você tramita o recurso, registra notas internas, convoca comparecimento presencial quando cabível e elabora o **Parecer técnico fundamentado** (rascunho ou formal) para subsidiar a decisão da gestão.
  - **Com autorização para decidir:** além do parecer interno, o sistema libera o formulário **Registrar Decisão Formal** (e, enquanto o recurso estiver em `Julgado` antes da publicação, o botão **Alterar / Reverter decisão**).

## Categorias (tipos) de recurso configuradas no sistema

As categorias são gerenciadas pela administração para cada certame. O sistema traz **8 categorias padrão**:

| Categoria | Particularidade na ficha de análise |
|---|---|
| **Questões** | Exibe o campo **Número da questão** contestada pelo candidato |
| **Prova** | Contestação relacionada à aplicação ou estrutura da prova |
| **Impugnação** | Impugnação de regras ou atos do certame |
| **Resultado** | Revisão de resultado preliminar (prova teórica ou avaliação curricular) |
| **PcD** | Recurso relativo à condição ou documentação de Pessoa com Deficiência |
| **Heteroidentificação** | Exige **comissão recursal distinta** (número **ímpar >= 3 membros** ativos e **nenhum membro impedido** que tenha atuado na banca inicial) |
| **Isenção** | Recurso contra indeferimento preliminar de isenção de taxa |
| **Inscrição** | Recurso relativo à inscrição ou homologação |

## Jornada típica do Avaliador de Recursos

1. **Localize os protocolos atribuídos** em [Painel e fila de recursos](painel-e-fila.md) usando os cartões de resumo ou filtros.
2. **Analise a peça e os anexos** em [Ficha do recurso e análise](ficha-e-analise.md), atualize a situação de tramitação (`Em triagem` / `Em análise`) e registre notas internas restritas à equipe, se necessário.
3. **Convoque comparecimento presencial**, quando aplicável, conforme [Convocação e histórico](convocacao-e-historico.md).
4. **Elabore o Parecer Técnico** (rascunho privado ou registro formal imutável) e, se autorizado, registre a **Decisão Formal** em [Parecer técnico e decisão](parecer-e-decisao.md).
5. **Aguarde publicação pela gestão:** a decisão registrada (`Julgado`) permanece sigilosa até a administração publicá-la oficialmente (`Decisão publicada`) e registrar eventuais efeitos nos módulos de destino.

## O que este perfil faz e o que NÃO faz

- **Visualiza apenas recursos com atribuição ativa:** se a gestão encerrar sua atribuição ou substituir o relator, o protocolo deixa de aparecer na fila e o acesso direto é bloqueado (`403`).
- **Não acessa dossiê completo do candidato:** você visualiza apenas os anexos enviados **no próprio recurso** (download direto) — não tem acesso aos documentos gerais da inscrição, à ficha da avaliação curricular nem ao cartão-resposta da prova.
- **Nunca altera notas, inscrições ou classificação diretamente:** o módulo de recursos registra o julgamento; qualquer ajuste de nota ou classificação é registrado e aplicado posteriormente pela gestão em **Efeitos da Decisão**.
- **Não publica nem retifica decisões publicadas** e **não exporta relatórios** (CSV/XLSX/PDF).
