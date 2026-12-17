# Google reCAPTCHA v3 (Aba 3 — Integrações)

O cartão **Google reCAPTCHA v3** dentro de **Configurações → Aba 3 — Integrações** controla a proteção invisível baseada em pontuação (*score* de confiança entre `0.0` provável bot e `1.0` provável usuário legítimo) contra automações maliciosas no **login** e no **autocadastro de candidatos**, sem interromper o usuário com desafios visuais de seleção de imagens.

Para explorar o cartão e a demonstração interativa da aba **Integrações**, acesse [Visão Geral das Integrações](integracoes.md).

---

## 1. Status e Indicadores do Cartão

- **Badges dinâmicas:** **`Operacional`** (proteção ativa com chaves configuradas), **`Pendente`** (ativada, mas aguardando configuração completa das chaves) ou **`Desativado`**.
- **Resumo no cartão:** mostra a **Chave de Site (Pública)** configurada (ou *Não configurada*) e o **Score Mínimo** ativo (padrão `0.5`).
- **Ações no rodapé:** botão **Testar Conexão →** e botão **Configurar** (abre o modal *Configuração do Google reCAPTCHA v3*).

---

## 2. Campos do Modal de Configuração

| Campo | Natureza | Regras e Comportamento |
|---|---|---|
| **Ativar Proteção reCAPTCHA v3** | Alternador (`boolean`) | Habilita ou desabilita a exigência de token invisível nos endpoints públicos sensíveis de autenticação e cadastro. |
| **Chave de Site (Site Key)** | Chave pública | Inserida no HTML/frontend das telas de login e autocadastro para geração do token no navegador do usuário. |
| **Chave Secreta (Secret Key)** | Segredo criptografado | Gravada no MySQL com criptografia autenticada e usada exclusivamente pelo servidor para validar o token junto ao serviço do Google. **Deixar em branco preserva a chave já salva.** |
| **Pontuação Mínima de Confiança (`score_minimo`)** | Seleção (`0.3` a `0.7`) | Opções disponíveis: `0.3` (mais permissivo), `0.4`, **`0.5` (recomendado oficial — padrão)**, `0.6` (moderado rigoroso) e `0.7` (rigoroso contra ataques persistentes). Tokens abaixo desse limiar são bloqueados. |
| **Domínios Autorizados (*Hostname Validation*)** | Lista de hostnames | Aceita apenas nomes de domínio separados por vírgula ou quebra de linha (sem protocolo `https://`, caminhos ou `*` genérico isolado). O hostname principal configurado em `APP_URL` é incluído automaticamente pelo sistema. |

---

## 3. Validação Antes da Ativação

1. Cadastre as chaves do tipo **reCAPTCHA v3** no painel oficial do Google informando o domínio oficial da instituição.
2. Preencha **Chave de Site**, **Chave Secreta**, **Score Mínimo** e eventuais **Domínios Autorizados** adicionais no modal do AREMAN.
3. Clique em **Testar Conexão** dentro do modal ou no rodapé do cartão para confirmar a disponibilidade da validação antes de ativar em produção.

---

## Veja também

- [Aba 3 — Visão Geral das Integrações](integracoes.md)
- [Aba 6 — Segurança e LGPD](seguranca-e-lgpd.md)
- [Configurações — Visão Geral](configuracoes.md)
