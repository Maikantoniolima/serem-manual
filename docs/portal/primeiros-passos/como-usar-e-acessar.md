# Como usar o Portal Público e acessar áreas autenticadas

## O que é o Portal Público

O **Portal Público** é a vitrine oficial de transparência do sistema AREMAN. Qualquer cidadão, candidato, instituição ou órgão conferente pode acessá-lo **sem necessidade de cadastro ou login** para consultar processos seletivos, baixar editais, acompanhar cronogramas, ler comunicados, conferir resultados oficiais e validar a autenticidade de comprovantes.

## O que você faz sem login × o que exige conta

| Disponível sem login (Portal Público) | Exige login (Área Autenticada) |
|---|---|
| Consultar processos seletivos abertos, futuros, em andamento e finalizados (`/processos`) | Iniciar, salvar, alterar ou finalizar uma inscrição ([Manual do Candidato](../../candidato/inscricao/index.md)) |
| Ver detalhes do processo, taxa, cronograma oficial e baixar editais em PDF (`/processos/{id}`) | Enviar documentos pessoais, de cota, de isenção ou curriculares |
| Consultar e baixar Publicações Oficiais, Retificações e Resultados em PDF (`/publicacoes`) | Gerar cobrança PagBank (PIX, Boleto, Cartão) e consultar notas individuais/cartão-resposta |
| Ler Comunicados oficiais e a Faixa de Avisos no topo (`/comunicados`) | Protocolar recursos administrativos e acompanhar parecer individual |
| Pesquisar perguntas frequentes na Central de Ajuda (`/ajuda`) | Abrir e acompanhar chamados em **Suporte** (`/candidato/suporte`) |
| Validar a Chave SHA-256 de comprovantes oficiais (`/autenticidade`) | Acessar o painel de avaliação ([Manual do Avaliador](../../avaliador/index.md)) ou gestão ([Manual Administrativo](../../administrador/index.md)) |

## Como iniciar uma inscrição a partir do Portal Público

1. No menu superior do Portal Público, clique em **Processos seletivos** (ou localize o processo diretamente na página **Início**).
2. Abra o processo desejado clicando sobre o card para conferir a situação, o cronograma (horário de Manaus) e baixar o **Edital (PDF)**.
3. Quando o processo estiver com a badge **Inscrições abertas**, clique no botão **Inscreva-se aqui**.
4. O portal direciona você para a tela unificada de entrada (`/login`):
   - **Se você já tem conta:** informe seu CPF ou e-mail e senha para entrar na Área do Candidato.
   - **Se ainda não tem conta:** clique em **Criar conta** (`/cadastro`) — veja o passo a passo completo em [Criar conta, verificação e login](../../candidato/primeiros-passos/criar-conta-e-login.md).
   - **Se já estiver autenticado:** o botão do cabeçalho exibe **Meu painel** e leva diretamente ao seu painel.
5. **Quando a inscrição não está aberta:**
   - **Inscrições em breve:** o botão é substituído pelo aviso informativo `Inscrições em breve` com a data prevista de abertura.
   - **Inscrições encerradas / Processo finalizado:** novas inscrições ficam bloqueadas; o botão inferior exibe **Acessar Inscrição** para que quem já se inscreveu acompanhe sua situação na Área do Candidato.

## Acesso às áreas autenticadas (Candidato, Avaliador e Administração)

- O Portal Público utiliza uma **única porta de entrada** pelo botão **Entrar** no canto superior direito (ou **Meu painel** no rodapé), que abre a tela `/login`.
- Após a autenticação, o sistema redireciona automaticamente cada usuário para o painel correspondente ao seu perfil:
  - **Candidatos** → [Área do Candidato](../../candidato/index.md)
  - **Avaliadores de Banca e de Recursos** → [Área do Avaliador](../../avaliador/index.md)
  - **Equipe de Gestão** → [Painel Administrativo](../../administrador/index.md) *(não há link administrativo exposto no menu público)*

## E se eu não conseguir acessar minha conta (sem login)?

Como o módulo de **Suporte** exige autenticação, visitantes que perderam acesso à conta devem seguir estas alternativas reais:

- **Esqueceu a senha (mas tem acesso ao e-mail):** use **Recuperar senha** no rodapé (`/esqueci-senha`) — veja [Recuperação de senha](../../candidato/primeiros-passos/recuperar-senha.md).
- **Perdeu acesso ao e-mail cadastrado, mas lembra a senha:** entre usando seu **CPF + senha** na tela `/login` e abra um chamado pedindo a atualização do e-mail.
- **Esqueceu a senha E perdeu acesso ao e-mail:** consulte os canais oficiais de atendimento informados no **Edital do processo seletivo**.

## Veja também

- [Navegação pelo Celular](navegacao-no-celular.md)
- [Página Inicial do Portal Público](../pagina-inicial.md)
- [Processos Seletivos](../processos-seletivos.md)
