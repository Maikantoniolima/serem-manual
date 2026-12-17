# Aba 1 — Configurações Gerais

A **Aba 1 — Configurações Gerais** de **Administração → Configurações** centraliza a identidade institucional exibida em todo o ecossistema do AREMAN (Portal Público, Área do Candidato, e-mails transacionais e relatórios gerenciais), os ativos visuais oficiais, a regionalização e a identidade de remetente usada como fallback global.

## Como acessar

No menu lateral esquerdo, expanda **Administração → Configurações → Aba 1 — Configurações Gerais**.

## Conhecendo a interface (Aba Configurações Gerais)

<div class="areman-tela">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/administrador/admin-configuracoes.html?tab=gerais" data-src="../../../telas/administrador/admin-configuracoes.html?tab=gerais" title="Configurações — Aba 1 — Configurações Gerais" style="height: 860px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios.</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

---

## 1. Parâmetros Institucionais, Visual e Fuso Horário

| Bloco / Campo | Finalidade e Comportamento |
|---|---|
| **Identidade institucional** | Define o nome completo da instituição, sigla, textos institucionais de rodapé e canais oficiais de atendimento (e-mail, telefone e WhatsApp) apresentados nos portais, relatórios e rodapés de comunicação. |
| **Ativos visuais** | Permite enviar ou substituir **Logotipo**, **Favicon** e **Banner padrão** exibidos na interface pública, na tela de acesso e nos documentos emitidos. |
| **Regionalização** | Define o fuso horário institucional oficial (referência operacional de datas, prazos e agendamentos exibidos nas interfaces administrativas e de candidatos). |
| **Links públicos em e-mails** | Todos os links enviados nas comunicações automáticas utilizam exclusivamente o domínio oficial configurado; o endereço do portal somente é aceito quando pertence a esse mesmo domínio oficial. |

---

## 2. Identidade Institucional de Remetente (Fallback Global)

O cartão de remetente presente nesta aba define a **identidade institucional de fallback** para os disparos de e-mail do sistema:

1. **1º Nível — Provedor selecionado:** utiliza prioritariamente o remetente, nome e *Reply-To* configurados especificamente no cartão do provedor escolhido ([SendPulse](provedores-de-email.md) ou [SMTP Padrão](smtp-padrao.md)).
2. **2º Nível — Identidade institucional de fallback (esta aba):** utilizada apenas quando algum campo de remetente estiver em branco no provedor selecionado.
3. **3º Nível — Parâmetros padrão da infraestrutura:** aplicados somente se os níveis anteriores não tiverem preenchimento.

!!! note "Independência entre abas"
    Salvar alterações na Aba 1 ou na Aba 4 **nunca sobrescreve** o endereço de remetente próprio salvo individualmente nos cartões de **SendPulse** ou **SMTP Padrão** em [Aba 3 — Integrações](integracoes.md).

---

## 3. Auditoria e Restauração de Padrões

- Toda alteração salva nesta aba é registrada automaticamente na [Auditoria](auditoria.md).
- A ação **Restaurar padrões** repõe exclusivamente os valores padrão desta aba, sem modificar as configurações das demais abas.

---

## Veja também

- [Configurações — Visão Geral](configuracoes.md)
- [Aba 3 — Integrações](integracoes.md)
- [Aba 4 — Regras de E-mail, Fila e Contingência](regras-de-email.md)
- [Auditoria](auditoria.md)
