# Procedimentos — Suporte, Configurações e Segurança

## 1. Biblioteca de modelos sugeridos de resposta ao candidato

> **Aviso editorial obrigatório:** o módulo de Suporte do AREMAN **não possui respostas rápidas cadastradas no sistema**. Os textos abaixo são **modelos sugeridos de apoio** para padronizar a comunicação institucional, sem prometer aprovação, prazos ou direitos não previstos em edital.

| Situação do atendimento | Modelo sugerido de resposta *(sugestão editorial)* |
|---|---|
| **Solicitação aguardando documentação** | *"Olá. Para prosseguirmos com a análise do protocolo `SUP-000001`, pedimos que anexe neste chamado o documento oficial comprobatório legível (PDF, JPG ou PNG, até 2 MB)."* |
| **Solicitação aguardando análise** | *"Olá. Recebemos sua solicitação (protocolo `SUP-000001`) e a encaminhamos para conferência da comissão responsável. Assim que houver posicionamento, responderemos por este mesmo chamado."* |
| **Solicitação atendida / concluída** | *"Olá. Sua solicitação referente ao protocolo `SUP-000001` foi atendida. Acesse a Área do Candidato para conferir a atualização e, caso não haja pendências adicionais, este atendimento será encerrado."* |
| **Solicitação não permitida pelas regras atuais** | *"Olá. Após análise do protocolo `SUP-000001`, informamos que a alteração solicitada não é permitida pelas regras vigentes do edital/sistema para a etapa atual da inscrição."* |
| **Prazo encerrado** | *"Olá. Verificamos o cronograma oficial do edital e constatamos que o prazo previsto para a operação solicitada no protocolo `SUP-000001` já se encontra encerrado, impossibilitando o atendimento."* |
| **Atendimento encaminhado** | *"Olá. Registramos as informações do protocolo `SUP-000001` e encaminhamos o caso ao setor responsável para verificação técnica/institucional. Retornaremos neste chamado assim que concluída a análise."* |

---

## 2. Procedimentos operacionais de armazenamento e Backup Externo (nível público seguro)

### Documento indisponível, falha de backup ou arquivos pendentes de proteção
1. Acesse **Administração → Configurações → Aba Armazenamento e Arquivos**.
2. Verifique o status do **Backup Externo** (Cloudflare R2 ou Backblaze B2):
   - Se **`ERRO_CONEXAO`:** revise os parâmetros salvos (sem expor credenciais fora do painel) e clique em **Testar Conexão**.
   - Se precisar interromper ou retomar a rotina: utilize **Pausar**, **Retomar** ou **Desativar provedor** conforme o caso, mantendo a **Política de carga** compatível com o tráfego do dia.
   - Se houver documentos pendentes ou com falha de envio: clique em **Reenfileirar Falhas** ou **Executar Backup Manual**.
   - Para conferir integridade dos arquivos protegidos: utilize **Verificar Integridade**.
3. **Recuperação de um documento específico:** utilize a **Restauração Isolada** informando **justificativa obrigatória** (mínimo de 5 caracteres). A operação fica integralmente registrada em **Auditoria**.
4. **Lembrete crítico:** o Backup Externo do painel protege **exclusivamente documentos e arquivos enviados**; o **backup do banco de dados MySQL** é realizado automaticamente pela rotina de infraestrutura **durante o processo de deploy/atualização** e rotinas do servidor.

### Processo publicado ou cronograma alterado ainda exibe dados anteriores
1. Acesse **Administração → Configurações → Aba Saúde do Sistema → Cache e Desempenho**.
2. Acione **Atualizar cache de cronograma** (quando houver troca de datas/fases) ou **Reconstruir cache do processo** / **Aquecer publicados** e confira o Portal Público em seguida.

---

## 3. Permissões, acesso administrativo e Auditoria

- **Usuário não visualiza um módulo ou ação está bloqueada:** solicite a um perfil `ADMIN` a revisão em **Administração → Configurações → Aba Usuários e Permissões** (lembre-se de que **Auditoria** é exclusiva de `ADMIN` e que o sistema impede desativar a própria conta ou o último `ADMIN` ativo).
- **Localizar quem executou uma alteração:** acesse **Administração → Auditoria** (somente leitura), filtre por **Módulo**, **Tipo de Ator** (`ADMINISTRADOR`, `CANDIDATO`, `AVALIADOR`, `SISTEMA`), **Resultado** e **Período**, e clique em **Inspecionar** (campos sensíveis são mascarados automaticamente).
- **Quando encaminhar ao suporte técnico de infraestrutura:** indisponibilidade persistente do banco de dados, rotinas agendadas paradas na aba **Automações e Agendamentos**, falha recorrente no provedor externo mesmo após credenciais válidas ou erros HTTP 500 persistentes.
