# Manual AREMAN — Central de Ajuda e Documentação

Documentação oficial do sistema **AREMAN** construída com **MkDocs Material**, integrando orientações passo a passo, autoatendimento e reproduções isoladas e sanitizadas das interfaces reais com dados fictícios.

- **Endereço institucional:** `https://manual.cermam.com.br/`
- **Repositório público:** `https://github.com/Maikantoniolima/serem-manual.git`

## Estrutura do projeto

```text
serem-manual/
├── .github/workflows/deploy.yml   # Build estrito, validação e deploy no GitHub Pages
├── .agents/skills/serem-manual/   # Skill permanente de manutenção fiel ao sistema real
├── AGENTS.md                      # Regras permanentes de fidelidade visual e governança
├── gestao/                        # Controle técnico interno (fora de docs/, não publicado)
│   ├── matriz-cobertura-candidato.md
│   ├── matriz-cobertura-avaliador.md
│   └── matriz-conhecimento-suporte.md
├── mkdocs.yml                     # Configuração do MkDocs Material e navegação
├── requirements.txt               # Dependências Python fixadas
├── scripts/
│   ├── validar_manual.py          # Validador de segurança, LGPD, domínio, links e isolamento
│   └── testar_simulador.mjs       # Testes do adaptador local, iframes e busca compilada
└── docs/
    ├── index.md                   # Página inicial da Central de Ajuda
    ├── candidato/                 # Manual completo da Área do Candidato, Solução de Problemas e Status
    ├── administrador/             # Painel Administrativo (em preparação)
    ├── avaliador/                 # Manual completo da Área do Avaliador (Banca e Recursos), Solução de Problemas e Status
    ├── portal/                    # Portal Público (em preparação)
    ├── novidades/                 # Histórico de atualizações
    ├── telas/candidato/           # 46 reproduções HTML sanitizadas e isoladas das telas reais
    ├── telas/avaliador/           # 16 reproduções HTML sanitizadas e isoladas das telas reais (Banca e Recursos)
    └── assets/
        ├── css/areman-theme.css   # Tema institucional sóbrio (claro e escuro)
        ├── js/tela-embed.js       # Controle discreto de iframe (Reiniciar / Expandir) e índice
        ├── js/vendor/             # Alpine.js local para interatividade nas telas
        ├── sistema/               # CSS compilado oficial revisado e imagens institucionais
        └── telas/adaptador-tela.js# Adaptador local sem backend para formulários e uploads
```

## Executar localmente

```powershell
# 1. Validar segurança, LGPD, domínio, links e assets
.venv\Scripts\python.exe scripts\validar_manual.py

# 2. Compilar em modo estrito
.venv\Scripts\mkdocs.exe build --strict

# 3. Validar adaptador local, iframes e índice de pesquisa
node scripts\testar_simulador.mjs

# 4. Servir localmente em http://127.0.0.1:8001
.venv\Scripts\mkdocs.exe serve -a 127.0.0.1:8001
```

## Publicação

Ao enviar commits autorizados para a branch `main`, o workflow `.github/workflows/deploy.yml` executa a validação, compila o site com `mkdocs build --strict` e publica automaticamente no GitHub Pages com domínio personalizado `https://manual.cermam.com.br/`.
