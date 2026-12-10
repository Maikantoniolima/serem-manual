# Convocação Presencial, Responsáveis e Histórico

Quando a análise de um recurso exige comparecimento presencial do candidato (como bancas recursais de **Heteroidentificação** ou perícias/verificações de **PcD**), o **Avaliador de Recursos** gerencia todo o ciclo de convocação diretamente na coluna lateral da ficha.

## 1. Como solicitar comparecimento presencial

Enquanto o recurso estiver em situação manual (`Recebido`, `Em triagem` ou `Em análise`) e não houver outra convocação aberta:

1. Na coluna lateral, no cartão **Convocação / Comparecimento**, clique em **Solicitar comparecimento presencial**.
2. Preencha os campos do formulário:
   - **Data e hora (obrigatório):** deve ser uma data e hora **estritamente futuras** no horário oficial de Manaus;
   - **Instituição / local (obrigatório):** até 255 caracteres;
   - **Endereço (opcional):** até 500 caracteres;
   - **Setor / responsável (opcional):** até 255 caracteres;
   - **Motivo (obrigatório):** mínimo **10** e máximo **3.000 caracteres**;
   - **Orientações e documentos a apresentar (opcional):** até 5.000 caracteres.
3. Marque a caixa de confirmação obrigatória e clique em **Convocar**.

### Efeitos imediatos da convocação

- A situação do recurso muda automaticamente para **Aguardando comparecimento**.
- O candidato recebe **notificação interna** e **e-mail** com data, local, motivo e orientações, podendo clicar em **Estou ciente** no portal dele (quando confirma, o status da convocação evolui de `Convocado` para `Ciente`, exibindo o horário da ciência na sua ficha).
- O botão de decisão formal fica temporariamente bloqueado até que o comparecimento seja registrado ou a convocação seja cancelada.

<div class="areman-tela" data-guia="aval-recursos-convocacao" data-guia-titulo="Convocação Presencial e Registro de Comparecimento">
  <div class="areman-tela__frame-wrap">
    <iframe class="areman-tela__iframe" src="../../../telas/avaliador/recursos-ficha-convocacao.html" data-src="../../../telas/avaliador/recursos-ficha-convocacao.html" title="Ficha do Recurso com Convocação Presencial Agendada e Comissão de Heteroidentificação" style="height: 960px;"></iframe>
  </div>
  <div class="areman-tela__bar">
    <p class="areman-tela__caption">Ambiente demonstrativo com dados fictícios (Heteroidentificação com 3 membros, convocação Ciente e botões Registrar, Reagendar e Cancelar).</p>
    <div class="areman-tela__actions">
      <button type="button" class="areman-tela__btn" data-tela-action="reset">Reiniciar</button>
      <button type="button" class="areman-tela__btn" data-tela-action="expand">Expandir</button>
    </div>
  </div>
</div>

## 2. Registrar comparecimento, reagendar ou cancelar

Com uma convocação vigente (`Convocado` ou `Ciente`), três botões aparecem no cartão lateral:

| Ação | Quando está liberada | Regras e efeitos |
|---|---|---|
| **Registrar** *(comparecimento)* | A partir do **início do dia agendado** (horário de Manaus) | Selecione **Compareceu** ou **Não compareceu**. Se marcar **Não compareceu**, o campo **Observação** torna-se **obrigatório (mínimo 10 caracteres)**. O recurso retorna automaticamente para **Em análise** e libera o julgamento. *Importante: registrar ausência **não indefere** o recurso automaticamente.* |
| **Reagendar** | Enquanto a convocação estiver vigente | Exige nova data/hora futura e **Motivo do reagendamento** (mínimo **10** e máximo **2.000 caracteres**). Marca a convocação anterior como `Reagendado`, cria uma nova convocação vinculada e notifica o candidato por e-mail e no portal. |
| **Cancelar** | Enquanto a convocação estiver vigente | Exige **Motivo do cancelamento** (mínimo **10** e máximo **2.000 caracteres**). Restaura o recurso para a situação anterior (ou `Em análise`) e notifica o candidato sobre o cancelamento. |

Convocações anteriores (reagendadas, canceladas ou concluídas) permanecem preservadas no bloco expansível **Convocações anteriores (N)**.

## 3. Responsáveis e Histórico de Auditoria

Na coluna lateral da ficha você também acompanha:

- **Responsáveis (em Gestão da Análise):** exibe em modo somente leitura todos os membros atualmente atribuídos ao recurso (com papel **Relator** ou **Membro da banca** e indicação de autorização de decisão), além do bloco expansível **Atribuições encerradas (N)** quando houve substituições anteriores. Apenas administradores podem adicionar ou encerrar atribuições.
- **Histórico e Auditoria:** exibe os **últimos 60 eventos de auditoria** do módulo de recursos vinculados àquele protocolo e aos seus anexos (downloads de anexos, mudanças de status, notas internas, pareceres, decisões, convocações e ações administrativas).

## Veja também

- [Ficha do recurso e análise](ficha-e-analise.md)
- [Parecer técnico e decisão formal](parecer-e-decisao.md)
- [Entenda os status do sistema](../status/entenda-os-status.md)
