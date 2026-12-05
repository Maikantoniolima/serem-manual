# Manual AREMAN — Central de Ajuda e Documentação

Documentação oficial do sistema **AREMAN** construída com **MkDocs Material**, integrando orientações passo a passo e reproduções isoladas e sanitizadas das interfaces reais com dados fictícios.

- **Endereço previsto (GitHub Pages):** `https://maikantoniolima.github.io/serem-manual/`

## Estrutura do projeto

```text
serem-manual/
├── .github/workflows/deploy.yml   # Build estrito, validação e deploy no GitHub Pages
├── .agents/skills/serem-manual/   # Skill de manutenção fiel ao sistema real
├── AGENTS.md                      # Regras permanentes de fidelidade visual e governança
├── mkdocs.yml                     # Configuração do MkDocs Material e navegação
├── requirements.txt               # Dependências Python fixadas
├── scripts/
│   ├── validar_manual.py          # Validador de segurança, LGPD, links e isolamento
│   └── testar_simulador.mjs       # Testes do adaptador local, iframes e busca compilada
└── docs/
    ├── index.md                   # Página inicial da Central de Ajuda
    ├── candidato/                 # Documentação da Área do Candidato e Jornada de Inscrição
    ├── administrador/             # Painel Administrativo (em preparação)
    ├── avaliador/                 # Área do Avaliador (em preparação)
    ├── portal/                    # Portal Público (em preparação)
    ├── novidades/                 # Histórico de atualizações
    ├── telas/candidato/           # Reproduções HTML sanitizadas e isoladas das telas reais
    └── assets/
        ├── css/areman-theme.css   # Tema institucional sóbrio (claro e escuro)
        ├── js/tela-embed.js       # Controle discreto de iframe (Reiniciar / Expandir)
        ├── js/vendor/             # Alpine.js local para interatividade nas telas
        ├── sistema/               # CSS compilado oficial revisado e imagens institucionais
        └── telas/adaptador-tela.js# Adaptador local sem backend para formulários e uploads
```

## Executar localmente

```powershell
# 1. Validar segurança, LGPD, links e assets
.venv\Scripts\python.exe scripts\validar_manual.py

# 2. Compilar em modo estrito
.venv\Scripts\mkdocs.exe build --strict

# 3. Validar adaptador local, iframes e índice de pesquisa
node scripts\testar_simulador.mjs

# 4. Servir localmente em http://127.0.0.1:8001
.venv\Scripts\mkdocs.exe serve -a 127.0.0.1:8001
```

## Publicação no GitHub Pages

1. Em **Settings → Pages** do repositório no GitHub, selecione **GitHub Actions** em **Source**.
2. Ao enviar commits autorizados para a branch `main`, o workflow `.github/workflows/deploy.yml` valida, compila com `mkdocs build --strict` e publica automaticamente em `/serem-manual/`.
