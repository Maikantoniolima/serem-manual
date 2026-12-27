function configuracoesIdentidadeState() {
        return {
            modalTextosBanner: false,
            logoPreview: null,
            faviconPreview: null,
            removerLogo: false,
            removerFavicon: false,
            bannerLoginPreview: null,
            removerBannerLogin: false,
            previewLogo(event) {
                const file = event.target.files[0];
                if (file) {
                    this.logoPreview = URL.createObjectURL(file);
                    this.removerLogo = false;
                }
            },
            previewFavicon(event) {
                const file = event.target.files[0];
                if (file) {
                    this.faviconPreview = URL.createObjectURL(file);
                    this.removerFavicon = false;
                }
            },
            resetLogo() {
                this.logoPreview = null;
                this.removerLogo = true;
                const input = document.getElementById('input-logo');
                if (input) input.value = '';
            },
            resetFavicon() {
                this.faviconPreview = null;
                this.removerFavicon = true;
                const input = document.getElementById('input-favicon');
                if (input) input.value = '';
            },
            previewBannerLogin(event) {
                const file = event.target.files[0];
                if (file) {
                    this.bannerLoginPreview = URL.createObjectURL(file);
                    this.removerBannerLogin = false;
                }
            },
            resetBannerLogin() {
                this.bannerLoginPreview = null;
                this.removerBannerLogin = true;
                const input = document.getElementById('input-banner-login');
                if (input) input.value = '';
            }
        };
    }

    function configuracoesUsuariosState() {
        return {
            buscaUsuario: '',
            filtroPapel: '',
            filtroStatus: '',
            modalCriarUsuario: false,
            modalConvidar: false,
            modalSessoesAtivas: false,
            modalMatrizRbac: false,
            senhaProvisoria: '',
            modalEditarUsuario: false,
            usuarioEmEdicao: { id: null, name: '', email: '', tipo_usuario: 'ADMIN', status: 'ATIVO', updateUrl: '' },
            modalRedefinirSenha: false,
            usuarioParaRedefinir: { id: null, name: '', email: '', actionUrl: '' },
            modalRevogarSessao: false,
            usuarioParaRevogar: { id: null, name: '', total_sessoes: 0, actionUrl: '' },
            modalExcluirUsuario: false,
            usuarioParaExcluir: { id: null, name: '', email: '', tipo_usuario: '', actionUrl: '' },

            // Sessões Conectadas em Tempo Real (Carregadas sob demanda via API)
            carregandoSessoes: false,
            sessoesConectadas: [],
            totalSessoesConectadas: (window.__cermamConfigInit?.totalSessoesConectadas ?? 0),
            erroSessoes: null,
            revogandoSessaoId: null,
            revogandoOutras: false,

            async abrirModalSessoes() {
                this.modalSessoesAtivas = true;
                await this.carregarSessoesAtivas();
            },

            async carregarSessoesAtivas() {
                this.carregandoSessoes = true;
                this.erroSessoes = null;
                try {
                    const res = await window.__aremanDemoFetch(window.__cermamConfigInit.routes.sessoesListar, {
                        headers: {
                            'Accept': 'application/json',
                            'X-Requested-With': 'XMLHttpRequest'
                        }
                    });
                    if (!res.ok) throw new Error('Falha na resposta do servidor.');
                    const data = await res.json();
                    this.sessoesConectadas = data.sessoes || [];
                    this.totalSessoesConectadas = typeof data.total === 'number' ? data.total : this.sessoesConectadas.length;
                } catch (e) {
                    this.erroSessoes = 'Não foi possível carregar as sessões ativas no momento.';
                } finally {
                    this.carregandoSessoes = false;
                }
            },

            async encerrarSessaoRemota(sess) {
                if (!confirm('Encerrar esta sessão remota?')) return;
                this.revogandoSessaoId = sess.id;
                try {
                    const res = await window.__aremanDemoFetch(sess.revogar_url, {
                        method: 'POST',
                        headers: {
                            'X-Demo-Mode': '1',
                            'Accept': 'application/json',
                            'X-Requested-With': 'XMLHttpRequest',
                            'Content-Type': 'application/json'
                        }
                    });
                    if (res.ok) {
                        this.sessoesConectadas = this.sessoesConectadas.filter(s => s.id !== sess.id);
                        this.totalSessoesConectadas = this.sessoesConectadas.length;
                    } else {
                        alert('Não foi possível encerrar a sessão remota.');
                    }
                } catch (e) {
                    alert('Erro de comunicação ao encerrar sessão.');
                } finally {
                    this.revogandoSessaoId = null;
                }
            },

            async encerrarTodasOutrasSessoes() {
                if (!confirm('Tem certeza que deseja desconectar todas as outras sessões ativas?')) return;
                this.revogandoOutras = true;
                try {
                    const res = await window.__aremanDemoFetch(window.__cermamConfigInit.routes.sessoesRevogarOutras, {
                        method: 'POST',
                        headers: {
                            'X-Demo-Mode': '1',
                            'Accept': 'application/json',
                            'X-Requested-With': 'XMLHttpRequest',
                            'Content-Type': 'application/json'
                        }
                    });
                    if (res.ok) {
                        this.sessoesConectadas = this.sessoesConectadas.filter(s => s.is_current);
                        this.totalSessoesConectadas = this.sessoesConectadas.length;
                    } else {
                        alert('Não foi possível desconectar as outras sessões.');
                    }
                } catch (e) {
                    alert('Erro de comunicação ao desconectar sessões.');
                } finally {
                    this.revogandoOutras = false;
                }
            },
            gerarSenhaProvisoria() {
                const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$';
                let res = '';
                for (let i = 0; i < 10; i++) {
                    res += chars.charAt(Math.floor(Math.random() * chars.length));
                }
                this.senhaProvisoria = res;
            },
            abrirEdicaoUsuario(user) {
                this.usuarioEmEdicao = {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    tipo_usuario: user.tipo_usuario,
                    status: user.status || 'ATIVO',
                    updateUrl: window.__cermamConfigInit.routes.usuariosBase + '/' + user.id + '/atualizar'
                };
                this.modalEditarUsuario = true;
            },
            abrirRedefinirSenha(user) {
                this.usuarioParaRedefinir = {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    actionUrl: window.__cermamConfigInit.routes.usuariosBase + '/' + user.id + '/redefinir-senha'
                };
                this.modalRedefinirSenha = true;
            },
            abrirRevogacaoSessao(user) {
                this.usuarioParaRevogar = {
                    id: user.id,
                    name: user.name,
                    total_sessoes: user.total_sessoes || 0,
                    actionUrl: window.__cermamConfigInit.routes.usuariosBase + '/' + user.id + '/revogar-sessoes'
                };
                this.modalRevogarSessao = true;
            },
            abrirExclusaoUsuario(user) {
                this.modalEditarUsuario = false;
                this.usuarioParaExcluir = {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    tipo_usuario: user.tipo_usuario || 'ADMIN',
                    actionUrl: window.__cermamConfigInit.routes.usuariosBase + '/' + user.id + '/excluir'
                };
                this.modalExcluirUsuario = true;
            },
            filtraUsuario(nome, email, papel, status) {
                const q = this.buscaUsuario.trim().toLowerCase();
                if (q && !nome.includes(q) && !email.includes(q)) {
                    return false;
                }
                const papeis = String(this.filtroPapel || '').split(',').map((s) => s.trim()).filter(Boolean);
                if (papeis.length > 0 && !papeis.includes(papel)) {
                    return false;
                }
                const statuses = String(this.filtroStatus || '').split(',').map((s) => s.trim()).filter(Boolean);
                if (statuses.length > 0 && !statuses.includes(status)) {
                    return false;
                }
                return true;
            },
            limparFiltrosUsuarios() {
                this.buscaUsuario = '';
                this.filtroPapel = '';
                this.filtroStatus = '';
                document.querySelectorAll('#config-usr-papel, #config-usr-status').forEach((el) => {
                    el.closest('[data-multi-select]')?.dispatchEvent(new CustomEvent('cermam:multiselect-clear'));
                });
            }
        };
    }

    function configuracoesIntegracoesState() {
        return {
            modalConfigurarGateway: false,
            gatewayAba: 'conexao',
            gatewayDirty: false,
            modalConfirmarProducaoGateway: false,
            editandoTokenSandbox: false,
            editandoTokenProducao: false,
            salvandoGateway: false,
            testandoConexao: false,
            conexaoResultado: null,
            conexaoTipo: 'info',
            copiadoWebhook: false,
            copiadoRetorno: false,
            modalRemoverToken: false,
            ambienteParaRemover: null,
            gatewayStatus: (window.__cermamConfigInit?.gatewayStatus ?? []),
            selecionarAmbienteGateway(novoAmbiente) {
                const atual = this.gatewayStatus?.ambiente || 'sandbox';
                if (novoAmbiente === 'producao' && atual !== 'producao') {
                    this.modalConfirmarProducaoGateway = true;
                    return;
                }
                if (this.gatewayStatus) {
                    this.gatewayStatus.ambiente = novoAmbiente;
                    this.gatewayDirty = true;
                }
            },
            confirmarProducaoGateway() {
                this.modalConfirmarProducaoGateway = false;
                if (this.gatewayStatus) {
                    this.gatewayStatus.ambiente = 'producao';
                    this.gatewayDirty = true;
                }
            },
            cancelarProducaoGateway() {
                this.modalConfirmarProducaoGateway = false;
            },
            exemploVencimentoBoletoGateway(dias) {
                const d = Number(dias) || 2;
                const hoje = new Date();
                const venc = new Date(hoje.getTime() + (d * 86400000));
                const dd = String(venc.getDate()).padStart(2, '0');
                const mm = String(venc.getMonth() + 1).padStart(2, '0');
                const hh = String(hoje.getHours()).padStart(2, '0');
                const mi = String(hoje.getMinutes()).padStart(2, '0');
                const ddH = String(hoje.getDate()).padStart(2, '0');
                const mmH = String(hoje.getMonth() + 1).padStart(2, '0');
                return `Exemplo: boleto emitido em ${ddH}/${mmH} às ${hh}:${mi} vence em ${dd}/${mm} às 23:59, ou no prazo final do processo, o que vier primeiro.`;
            },

            // SendPulse State
            modalConfigurarSendPulse: false,
            sendPulseAba: 'conexao',
            sendPulseDirty: false,
            smtpAvancadoAberto: false,
            editandoApiSecretSendPulse: false,
            editandoSmtpPasswordSendPulse: false,
            copiadoCampoSendPulse: null,
            salvandoSendPulse: false,
            testandoSendPulse: false,
            sincronizandoLimites: false,
            enviandoEmailTeste: false,
            sendPulseFeedback: null,
            sendPulseTipo: 'info',
            webhookSecretGeradoRecente: null,
            copiarTextoSendPulse(chave, valor) {
                const texto = String(valor || '').trim();
                if (!texto) return;
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(texto).catch(() => {});
                } else {
                    const ta = document.createElement('textarea');
                    ta.value = texto;
                    ta.style.position = 'fixed';
                    ta.style.opacity = '0';
                    document.body.appendChild(ta);
                    ta.select();
                    try { document.execCommand('copy'); } catch (_) {}
                    document.body.removeChild(ta);
                }
                this.copiadoCampoSendPulse = chave;
                setTimeout(() => {
                    if (this.copiadoCampoSendPulse === chave) {
                        this.copiadoCampoSendPulse = null;
                    }
                }, 1500);
            },
            gerarWebhookSecretSendPulse() {
                const bytes = new Uint8Array(32);
                window.crypto.getRandomValues(bytes);
                const hex = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
                this.webhookSecretGeradoRecente = hex;
                this.sendPulseDirty = true;
                const input = document.getElementById('sendpulse_webhook_secret');
                if (input) {
                    input.value = hex;
                }
            },
            modalEmailTesteSendPulse: false,
            emailDestinatarioTeste: window.__cermamConfigInit.emailDestinatarioTeste,
            modalRemoverSendPulse: false,
            tipoCredencialParaRemover: null,
            sendPulseStatus: (window.__cermamConfigInit?.sendPulseStatus ?? []),

            // SMTP Padrão (Failover / Próprio) State
            modalConfigurarSmtp: false,
            salvandoSmtp: false,
            testandoSmtp: false,
            enviandoEmailTesteSmtp: false,
            smtpFeedback: null,
            smtpTipo: 'info',
            modalEmailTesteSmtp: false,
            smtpStatus: (window.__cermamConfigInit?.smtpStatus ?? []),

            // Google reCAPTCHA State
            modalConfigurarRecaptcha: false,
            salvandoRecaptcha: false,
            testandoRecaptcha: false,
            recaptchaFeedback: null,
            recaptchaTipo: 'info',
            recaptchaStatus: (window.__cermamConfigInit?.recaptchaStatus ?? []),

            definirIntegracoesStatus(gateway, sendpulse, recaptcha) {
                if (gateway && Object.keys(gateway).length > 0) this.gatewayStatus = gateway;
                if (sendpulse && Object.keys(sendpulse).length > 0) this.sendPulseStatus = sendpulse;
                if (recaptcha && Object.keys(recaptcha).length > 0) this.recaptchaStatus = recaptcha;
            },

            copiarTexto(texto, tipo) {
                if (!texto) return;
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(texto).then(() => {
                        this.marcarCopiado(tipo);
                    }).catch(() => this.copiarFallback(texto, tipo));
                } else {
                    this.copiarFallback(texto, tipo);
                }
            },
            copiarFallback(texto, tipo) {
                const ta = document.createElement('textarea');
                ta.value = texto;
                ta.style.position = 'fixed';
                ta.style.left = '-9999px';
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy');
                    this.marcarCopiado(tipo);
                } catch (e) {
                    console.error('Falha ao copiar:', e);
                }
                document.body.removeChild(ta);
            },
            marcarCopiado(tipo) {
                if (tipo === 'webhook') {
                    this.copiadoWebhook = true;
                    setTimeout(() => this.copiadoWebhook = false, 2500);
                } else if (tipo === 'retorno') {
                    this.copiadoRetorno = true;
                    setTimeout(() => this.copiadoRetorno = false, 2500);
                }
            },
            abrirConfirmacaoRemocaoToken(ambiente) {
                this.ambienteParaRemover = ambiente;
                this.modalRemoverToken = true;
            },
            confirmarRemoverToken() {
                if (!this.ambienteParaRemover) return;
                const currentPath = window.location.pathname;
                const baseAdminConfig = currentPath.substring(0, currentPath.indexOf('/admin/configuracoes') + '/admin/configuracoes'.length);
                const url = `${window.location.origin}${baseAdminConfig}/integracoes/gateway/remover-token`;

                window.__aremanDemoFetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                        'X-Demo-Mode': '1'
                    },
                    body: JSON.stringify({ ambiente: this.ambienteParaRemover })
                })
                .then(r => r.json())
                .then(data => {
                    this.modalRemoverToken = false;
                    if (data.status) {
                        this.gatewayStatus = data.status;
                    }
                    window.location.reload();
                })
                .catch(err => {
                    console.error(err);
                    this.modalRemoverToken = false;
                });
            },
            salvarConfiguracaoGateway(event) {
                event.preventDefault();
                this.salvandoGateway = true;
                const form = event.target;
                const formData = new FormData(form);

                const currentPath = window.location.pathname;
                const baseAdminConfig = currentPath.substring(0, currentPath.indexOf('/admin/configuracoes') + '/admin/configuracoes'.length);
                const url = `${window.location.origin}${baseAdminConfig}/integracoes/gateway/salvar`;

                window.__aremanDemoFetch(url, {
                    method: 'POST',
                    headers: {
                        'X-Demo-Mode': '1',
                        'Accept': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest'
                    },
                    body: formData
                })
                .then(async r => {
                    const data = await r.json().catch(() => null);
                    if (!r.ok) {
                        throw new Error((data && data.mensagem) ? data.mensagem : `Erro HTTP ${r.status}`);
                    }
                    return data;
                })
                .then(data => {
                    this.salvandoGateway = false;
                    if (data.sucesso) {
                        this.gatewayStatus = data.status;
                        this.gatewayDirty = false;
                        this.editandoTokenSandbox = false;
                        this.editandoTokenProducao = false;
                        this.modalConfigurarGateway = false;
                        this.conexaoResultado = data.mensagem;
                        this.conexaoTipo = 'success';
                    } else {
                        alert(data.mensagem || 'Erro ao salvar configurações do gateway.');
                    }
                })
                .catch(err => {
                    this.salvandoGateway = false;
                    console.error(err);
                    form.submit();
                });
            },
            testar(servico) {
                this.testandoConexao = true;
                this.conexaoResultado = null;

                const currentPath = window.location.pathname;
                const baseAdminConfig = currentPath.substring(0, currentPath.indexOf('/admin/configuracoes') + '/admin/configuracoes'.length);

                const isPagBank = (servico === 'gateway' || servico === 'pagbank');
                const url = isPagBank
                    ? `${window.location.origin}${baseAdminConfig}/integracoes/gateway/testar`
                    : `${window.location.origin}${baseAdminConfig}/testar-conexao`;

                let payload = { servico: servico };

                if (isPagBank) {
                    const amb = this.gatewayStatus?.ambiente || 'sandbox';
                    // Verifica se o usuário digitou um novo token no campo do modal
                    const inputToken = document.querySelector(`input[name="token_${amb}"]`);
                    const tokenDigitado = (inputToken && inputToken.value.trim() !== '') ? inputToken.value.trim() : null;

                    payload = {
                        ambiente: amb,
                        token: tokenDigitado
                    };
                }

                window.__aremanDemoFetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                        'X-Demo-Mode': '1'
                    },
                    body: JSON.stringify(payload)
                })
                .then(async res => {
                    const data = await res.json().catch(() => null);
                    if (!res.ok) {
                        const msg = (data && data.mensagem) ? data.mensagem : `Erro do servidor (HTTP ${res.status}).`;
                        throw new Error(msg);
                    }
                    return data;
                })
                .then(data => {
                    this.testandoConexao = false;
                    this.conexaoResultado = data.mensagem;
                    this.conexaoTipo = (data.sucesso || data.status === 'SUCESSO' || data.status === 'ok') ? 'success' : 'error';
                    if (data.status === 'CHAVE_INCOMPATIVEL') {
                        this.conexaoTipo = 'warning';
                    }
                    if (this.gatewayStatus) {
                        this.gatewayStatus.status_verificacao = data.status;
                        this.gatewayStatus.verificado_em = data.verificado_em || new Date().toLocaleString('pt-BR');
                        this.gatewayStatus.mensagem_verificacao = data.mensagem;
                        if (data.sucesso || data.status === 'SUCESSO') {
                            this.gatewayStatus.is_operacional = this.gatewayStatus.ativo;
                            this.gatewayStatus.has_erro_chave_ativo = false;
                        } else {
                            this.gatewayStatus.is_operacional = false;
                        }
                    }
                })
                .catch(err => {
                    this.testandoConexao = false;
                    console.error('Falha na chamada de teste de gateway:', err);
                    this.conexaoResultado = err.message || 'Erro de comunicação ao testar o serviço. Verifique a conexão de rede.';
                    this.conexaoTipo = 'error';
                });
            },

            abrirModalEmailTesteSendPulse() {
                this.modalEmailTesteSendPulse = true;
            },
            confirmarEnvioEmailTesteSendPulse() {
                if (!this.emailDestinatarioTeste) {
                    alert('Informe um e-mail de destino válido.');
                    return;
                }
                this.enviandoEmailTeste = true;
                this.sendPulseFeedback = null;

                const currentPath = window.location.pathname;
                const baseAdminConfig = currentPath.substring(0, currentPath.indexOf('/admin/configuracoes') + '/admin/configuracoes'.length);
                const url = `${window.location.origin}${baseAdminConfig}/integracoes/sendpulse/enviar-teste`;

                window.__aremanDemoFetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                        'X-Demo-Mode': '1'
                    },
                    body: JSON.stringify({
                        email: this.emailDestinatarioTeste,
                        email_destino: this.emailDestinatarioTeste
                    })
                })
                .then(async res => {
                    const data = await res.json().catch(() => null);
                    if (!res.ok) {
                        const firstError = data && data.errors ? Object.values(data.errors).flat()[0] : null;
                        const msg = firstError || (data && (data.mensagem || data.message)) || `Erro do servidor (HTTP ${res.status}).`;
                        throw new Error(msg);
                    }
                    return data;
                })
                .then(data => {
                    this.enviandoEmailTeste = false;
                    this.modalEmailTesteSendPulse = false;
                    this.sendPulseFeedback = data.mensagem;
                    this.sendPulseTipo = data.sucesso ? 'success' : 'error';
                })
                .catch(err => {
                    this.enviandoEmailTeste = false;
                    this.sendPulseFeedback = err.message || 'Falha ao enviar e-mail de teste.';
                    this.sendPulseTipo = 'error';
                });
            },
            abrirConfirmacaoRemocaoSendPulse(tipo) {
                this.tipoCredencialParaRemover = tipo;
                this.modalRemoverSendPulse = true;
            },
            confirmarRemoverSendPulse() {
                if (!this.tipoCredencialParaRemover) return;
                const currentPath = window.location.pathname;
                const baseAdminConfig = currentPath.substring(0, currentPath.indexOf('/admin/configuracoes') + '/admin/configuracoes'.length);
                const url = `${window.location.origin}${baseAdminConfig}/integracoes/sendpulse/remover-credencial`;

                window.__aremanDemoFetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                        'X-Demo-Mode': '1'
                    },
                    body: JSON.stringify({ tipo: this.tipoCredencialParaRemover })
                })
                .then(r => r.json())
                .then(data => {
                    this.modalRemoverSendPulse = false;
                    if (data.status) {
                        this.sendPulseStatus = data.status;
                    }
                    window.location.reload();
                })
                .catch(err => {
                    console.error(err);
                    this.modalRemoverSendPulse = false;
                });
            },
            salvarConfiguracaoSendPulse(event) {
                event.preventDefault();
                this.salvandoSendPulse = true;
                const form = event.target;
                const formData = new FormData(form);

                const currentPath = window.location.pathname;
                const baseAdminConfig = currentPath.substring(0, currentPath.indexOf('/admin/configuracoes') + '/admin/configuracoes'.length);
                const url = `${window.location.origin}${baseAdminConfig}/integracoes/sendpulse/salvar`;

                window.__aremanDemoFetch(url, {
                    method: 'POST',
                    headers: {
                        'X-Demo-Mode': '1',
                        'Accept': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest'
                    },
                    body: formData
                })
                .then(async r => {
                    const data = await r.json().catch(() => null);
                    if (!r.ok) {
                        const firstValidationError = data && data.errors
                            ? Object.values(data.errors).flat()[0]
                            : null;
                        const msg = firstValidationError || (data && (data.mensagem || data.message)) || `Erro HTTP ${r.status}`;
                        if (r.status === 422) {
                            return { sucesso: false, validacao: true, mensagem: msg };
                        }
                        throw new Error(msg);
                    }
                    return data;
                })
                .then(data => {
                    this.salvandoSendPulse = false;
                    if (data.sucesso) {
                        this.sendPulseStatus = data.status;
                        if (data.smtp_status) {
                            this.smtpStatus = data.smtp_status;
                        }
                        this.webhookSecretGeradoRecente = null;
                        this.sendPulseDirty = false;
                        this.editandoApiSecretSendPulse = false;
                        this.editandoSmtpPasswordSendPulse = false;
                        const inputWs = document.getElementById('sendpulse_webhook_secret');
                        if (inputWs) inputWs.value = '';
                        const checkRm = form.querySelector('input[name="remover_webhook_secret"]');
                        if (checkRm) checkRm.checked = false;
                        this.modalConfigurarSendPulse = false;
                        this.sendPulseFeedback = data.mensagem;
                        this.sendPulseTipo = 'success';
                    } else if (data.validacao) {
                        this.sendPulseFeedback = data.mensagem || 'Verifique os valores informados nos limites do SendPulse.';
                        this.sendPulseTipo = 'error';
                    } else {
                        alert(data.mensagem || 'Erro ao salvar configurações do SendPulse.');
                    }
                })
                .catch(err => {
                    this.salvandoSendPulse = false;
                    console.error(err);
                    form.submit();
                });
            },
            sincronizarLimitesSendPulse() {
                this.sincronizandoLimites = true;
                this.sendPulseFeedback = null;

                const currentPath = window.location.pathname;
                const baseAdminConfig = currentPath.substring(0, currentPath.indexOf('/admin/configuracoes') + '/admin/configuracoes'.length);
                const url = `${window.location.origin}${baseAdminConfig}/integracoes/sendpulse/sincronizar-limites`;

                window.__aremanDemoFetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                        'X-Demo-Mode': '1'
                    }
                })
                .then(async res => {
                    const data = await res.json().catch(() => null);
                    if (!res.ok) {
                        const msg = (data && data.mensagem) ? data.mensagem : `Erro do servidor (HTTP ${res.status}).`;
                        throw new Error(msg);
                    }
                    return data;
                })
                .then(data => {
                    this.sincronizandoLimites = false;
                    if (data.status) {
                        this.sendPulseStatus = data.status;
                    }
                    this.sendPulseFeedback = data.mensagem;
                    this.sendPulseTipo = data.sucesso ? 'success' : 'warning';
                })
                .catch(err => {
                    this.sincronizandoLimites = false;
                    this.sendPulseFeedback = err.message || 'Falha ao sincronizar limites com o SendPulse.';
                    this.sendPulseTipo = 'error';
                });
            },
            testarSendPulse(tipo = 'api') {
                this.testandoSendPulse = true;
                this.sendPulseFeedback = null;

                const currentPath = window.location.pathname;
                const baseAdminConfig = currentPath.substring(0, currentPath.indexOf('/admin/configuracoes') + '/admin/configuracoes'.length);
                const url = `${window.location.origin}${baseAdminConfig}/integracoes/sendpulse/testar`;

                const inputClientId = document.querySelector('input[name="client_id"]');
                const inputClientSecret = document.querySelector('input[name="client_secret"]');
                const inputSmtpHost = document.querySelector('input[name="smtp_host"]');
                const inputSmtpPort = document.querySelector('input[name="smtp_port"]');

                const payload = {
                    tipo: tipo,
                    client_id: (inputClientId && inputClientId.value.trim() !== '') ? inputClientId.value.trim() : (this.sendPulseStatus?.client_id || null),
                    client_secret: (inputClientSecret && inputClientSecret.value.trim() !== '') ? inputClientSecret.value.trim() : null,
                    smtp_host: (inputSmtpHost && inputSmtpHost.value.trim() !== '') ? inputSmtpHost.value.trim() : (this.sendPulseStatus?.smtp_host || 'smtp-pulse.com'),
                    smtp_port: (inputSmtpPort && inputSmtpPort.value.trim() !== '') ? parseInt(inputSmtpPort.value.trim()) : (this.sendPulseStatus?.smtp_port || 587)
                };

                window.__aremanDemoFetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                        'X-Demo-Mode': '1'
                    },
                    body: JSON.stringify(payload)
                })
                .then(async res => {
                    const data = await res.json().catch(() => null);
                    if (!res.ok) {
                        const msg = (data && data.mensagem) ? data.mensagem : `Erro do servidor (HTTP ${res.status}).`;
                        throw new Error(msg);
                    }
                    return data;
                })
                .then(data => {
                    this.testandoSendPulse = false;
                    this.sendPulseFeedback = data.mensagem;
                    this.sendPulseTipo = (data.sucesso || data.status === 'SUCESSO' || data.status === 'ok') ? 'success' : 'error';
                    if (data.status === 'CHAVE_INCOMPATIVEL') {
                        this.sendPulseTipo = 'warning';
                    }
                    if (this.sendPulseStatus) {
                        this.sendPulseStatus.status_verificacao = data.status;
                        this.sendPulseStatus.verificado_em = data.verificado_em || new Date().toLocaleString('pt-BR');
                        this.sendPulseStatus.mensagem_verificacao = data.mensagem;
                        if (data.sucesso || data.status === 'SUCESSO') {
                            this.sendPulseStatus.is_operacional = this.sendPulseStatus.ativo;
                            this.sendPulseStatus.has_erro_criptografia = false;
                        }
                    }
                })
                .catch(err => {
                    this.testandoSendPulse = false;
                    console.error('Falha na chamada de teste SendPulse:', err);
                    this.sendPulseFeedback = err.message || 'Erro de comunicação ao testar o serviço. Verifique a conexão de rede.';
                    this.sendPulseTipo = 'error';
                });
            },

            // =========================================================
            // SMTP PADRÃO (PRÓPRIO / FAILOVER)
            // =========================================================
            abrirModalEmailTesteSmtp() {
                this.modalEmailTesteSmtp = true;
            },
            confirmarEnvioEmailTesteSmtp() {
                if (!this.emailDestinatarioTeste) {
                    alert('Informe um e-mail de destino válido.');
                    return;
                }
                this.enviandoEmailTesteSmtp = true;
                this.smtpFeedback = null;

                const currentPath = window.location.pathname;
                const baseAdminConfig = currentPath.substring(0, currentPath.indexOf('/admin/configuracoes') + '/admin/configuracoes'.length);
                const url = `${window.location.origin}${baseAdminConfig}/integracoes/smtp/enviar-teste`;

                window.__aremanDemoFetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                        'X-Demo-Mode': '1'
                    },
                    body: JSON.stringify({
                        email: this.emailDestinatarioTeste,
                        email_destino: this.emailDestinatarioTeste
                    })
                })
                .then(async res => {
                    const data = await res.json().catch(() => null);
                    if (!res.ok) {
                        const firstError = data && data.errors ? Object.values(data.errors).flat()[0] : null;
                        const msg = firstError || (data && (data.mensagem || data.message)) || `Erro do servidor (HTTP ${res.status}).`;
                        throw new Error(msg);
                    }
                    return data;
                })
                .then(data => {
                    this.enviandoEmailTesteSmtp = false;
                    this.modalEmailTesteSmtp = false;
                    this.smtpFeedback = data.mensagem;
                    this.smtpTipo = data.sucesso ? 'success' : 'error';
                })
                .catch(err => {
                    this.enviandoEmailTesteSmtp = false;
                    this.smtpFeedback = err.message || 'Falha ao enviar e-mail de teste via SMTP Padrão.';
                    this.smtpTipo = 'error';
                });
            },
            salvarConfiguracaoSmtp(event) {
                event.preventDefault();
                this.salvandoSmtp = true;
                this.smtpFeedback = null;
                const form = event.target;
                const formData = new FormData(form);

                const currentPath = window.location.pathname;
                const baseAdminConfig = currentPath.substring(0, currentPath.indexOf('/admin/configuracoes') + '/admin/configuracoes'.length);
                const url = `${window.location.origin}${baseAdminConfig}/integracoes/smtp/salvar`;

                window.__aremanDemoFetch(url, {
                    method: 'POST',
                    headers: {
                        'X-Demo-Mode': '1',
                        'Accept': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest'
                    },
                    body: formData
                })
                .then(async r => {
                    const data = await r.json().catch(() => null);
                    if (!r.ok) {
                        const firstValidationError = data && data.errors
                            ? Object.values(data.errors).flat()[0]
                            : null;
                        const msg = firstValidationError || (data && (data.mensagem || data.message)) || `Erro HTTP ${r.status}`;
                        if (r.status === 422) {
                            return { sucesso: false, validacao: true, mensagem: msg };
                        }
                        throw new Error(msg);
                    }
                    return data;
                })
                .then(data => {
                    this.salvandoSmtp = false;
                    if (data.sucesso) {
                        this.smtpStatus = data.status;
                        if (data.sendpulse_status) {
                            this.sendPulseStatus = data.sendpulse_status;
                        }
                        this.modalConfigurarSmtp = false;
                        this.smtpFeedback = data.mensagem;
                        this.smtpTipo = 'success';
                    } else {
                        this.smtpFeedback = data.mensagem || 'Verifique os dados informados para o servidor SMTP.';
                        this.smtpTipo = 'error';
                    }
                })
                .catch(err => {
                    this.salvandoSmtp = false;
                    console.error(err);
                    this.smtpFeedback = err.message || 'Erro ao salvar configurações SMTP.';
                    this.smtpTipo = 'error';
                });
            },
            testarSmtp() {
                this.testandoSmtp = true;
                this.smtpFeedback = null;

                const currentPath = window.location.pathname;
                const baseAdminConfig = currentPath.substring(0, currentPath.indexOf('/admin/configuracoes') + '/admin/configuracoes'.length);
                const url = `${window.location.origin}${baseAdminConfig}/integracoes/smtp/testar`;

                const hostEl = document.getElementById('smtp_padrao_host');
                const portEl = document.getElementById('smtp_padrao_port');
                const encEl = document.getElementById('smtp_padrao_encryption');
                const userEl = document.getElementById('smtp_padrao_user');
                const passEl = document.getElementById('smtp_padrao_password');

                const payload = {
                    smtp_host: (hostEl && hostEl.value.trim() !== '') ? hostEl.value.trim() : (this.smtpStatus?.smtp_host || null),
                    smtp_port: (portEl && portEl.value.trim() !== '') ? parseInt(portEl.value.trim()) : (this.smtpStatus?.smtp_port || 465),
                    smtp_encryption: (encEl && encEl.value) ? encEl.value : (this.smtpStatus?.smtp_encryption || 'ssl'),
                    smtp_user: (userEl && userEl.value.trim() !== '') ? userEl.value.trim() : (this.smtpStatus?.smtp_user || null),
                    smtp_password: (passEl && passEl.value.trim() !== '') ? passEl.value.trim() : null
                };

                window.__aremanDemoFetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                        'X-Demo-Mode': '1'
                    },
                    body: JSON.stringify(payload)
                })
                .then(async res => {
                    const data = await res.json().catch(() => null);
                    if (!res.ok) {
                        const msg = (data && data.mensagem) ? data.mensagem : `Erro do servidor (HTTP ${res.status}).`;
                        throw new Error(msg);
                    }
                    return data;
                })
                .then(data => {
                    this.testandoSmtp = false;
                    this.smtpFeedback = data.mensagem;
                    this.smtpTipo = data.sucesso ? 'success' : 'error';
                    if (this.smtpStatus) {
                        this.smtpStatus.status_verificacao = data.status;
                        this.smtpStatus.verificado_em = data.verificado_em || new Date().toLocaleString('pt-BR');
                        this.smtpStatus.mensagem_verificacao = data.mensagem;
                        if (data.sucesso) {
                            this.smtpStatus.is_operacional = this.smtpStatus.ativo;
                            this.smtpStatus.has_erro_criptografia = false;
                        }
                    }
                })
                .catch(err => {
                    this.testandoSmtp = false;
                    this.smtpFeedback = err.message || 'Falha ao testar conexão SMTP.';
                    this.smtpTipo = 'error';
                });
            },
            removerSenhaSmtp() {
                if (!confirm('Deseja remover a senha SMTP armazenada?')) return;
                const currentPath = window.location.pathname;
                const baseAdminConfig = currentPath.substring(0, currentPath.indexOf('/admin/configuracoes') + '/admin/configuracoes'.length);
                const url = `${window.location.origin}${baseAdminConfig}/integracoes/smtp/remover-senha`;

                window.__aremanDemoFetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                        'X-Demo-Mode': '1'
                    }
                })
                .then(r => r.json())
                .then(data => {
                    if (data.status) {
                        this.smtpStatus = data.status;
                    }
                    this.smtpFeedback = data.mensagem || 'Senha SMTP removida.';
                    this.smtpTipo = 'info';
                })
                .catch(err => {
                    console.error(err);
                });
            },
            salvarConfiguracaoRecaptcha(event) {
                event.preventDefault();
                this.salvandoRecaptcha = true;
                const form = event.target;
                const formData = new FormData(form);

                const currentPath = window.location.pathname;
                const baseAdminConfig = currentPath.substring(0, currentPath.indexOf('/admin/configuracoes') + '/admin/configuracoes'.length);
                const url = `${window.location.origin}${baseAdminConfig}/integracoes/recaptcha/salvar`;

                window.__aremanDemoFetch(url, {
                    method: 'POST',
                    headers: {
                        'X-Demo-Mode': '1',
                        'Accept': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest'
                    },
                    body: formData
                })
                .then(async r => {
                    const data = await r.json().catch(() => null);
                    if (!r.ok) {
                        const firstValidationError = data && data.errors
                            ? Object.values(data.errors).flat()[0]
                            : null;
                        const msg = firstValidationError || (data && (data.mensagem || data.message)) || `Erro HTTP ${r.status}`;
                        if (r.status === 422) {
                            return { sucesso: false, validacao: true, mensagem: msg };
                        }
                        throw new Error(msg);
                    }
                    return data;
                })
                .then(data => {
                    this.salvandoRecaptcha = false;
                    if (data.sucesso) {
                        this.recaptchaStatus = data.status;
                        this.modalConfigurarRecaptcha = false;
                        this.recaptchaFeedback = data.mensagem;
                        this.recaptchaTipo = 'success';
                    } else if (data.validacao) {
                        this.recaptchaFeedback = data.mensagem || 'Verifique os valores informados no reCAPTCHA.';
                        this.recaptchaTipo = 'error';
                    } else {
                        alert(data.mensagem || 'Erro ao salvar configurações do reCAPTCHA.');
                    }
                })
                .catch(err => {
                    this.salvandoRecaptcha = false;
                    console.error(err);
                    form.submit();
                });
            },
            testarRecaptcha() {
                this.testandoRecaptcha = true;
                this.recaptchaFeedback = null;

                const currentPath = window.location.pathname;
                const baseAdminConfig = currentPath.substring(0, currentPath.indexOf('/admin/configuracoes') + '/admin/configuracoes'.length);
                const url = `${window.location.origin}${baseAdminConfig}/integracoes/recaptcha/testar`;

                const inputSiteKey = document.querySelector('input[name="site_key"]');
                const inputSecretKey = document.querySelector('input[name="secret_key"]');

                const payload = {
                    site_key: inputSiteKey ? inputSiteKey.value.trim() : null,
                    secret_key: inputSecretKey ? inputSecretKey.value.trim() : null
                };

                window.__aremanDemoFetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                        'X-Demo-Mode': '1'
                    },
                    body: JSON.stringify(payload)
                })
                .then(async res => {
                    const data = await res.json().catch(() => null);
                    if (!res.ok) {
                        const msg = (data && data.mensagem) ? data.mensagem : `Erro do servidor (HTTP ${res.status}).`;
                        throw new Error(msg);
                    }
                    return data;
                })
                .then(data => {
                    this.testandoRecaptcha = false;
                    this.recaptchaFeedback = data.mensagem;
                    this.recaptchaTipo = data.sucesso ? 'success' : 'error';
                })
                .catch(err => {
                    this.testandoRecaptcha = false;
                    console.error('Falha na chamada de teste reCAPTCHA:', err);
                    this.recaptchaFeedback = err.message || 'Erro de comunicação ao testar o serviço. Verifique a conexão de rede.';
                    this.recaptchaTipo = 'error';
                });
            }
        };
    }

    function configuracoesMonitorRecursosState() {
        return {
            modalMonitorRecursos: false,
            abaMonitor: 'visao_geral',
            carregandoAbaMonitor: false,
            erroAbaMonitor: null,
            testandoServico: null,
            processandoFilaMonitor: false,
            feedbackFilaMonitor: null,
            dadosVisaoGeral: null,
            dadosPhp: null,
            dadosProcessamentos: null,
            dadosBanco: null,
            dadosConectividade: null,

            abrirModalMonitor() {
                this.modalMonitorRecursos = true;
                this.abaMonitor = 'visao_geral';
                if (!this.dadosVisaoGeral) {
                    this.carregarDadosAba('visao_geral');
                }
            },

            fecharModalMonitor() {
                this.modalMonitorRecursos = false;
            },

            selecionarAbaMonitor(aba) {
                this.abaMonitor = aba;
                if (!this.getDadosAba(aba)) {
                    this.carregarDadosAba(aba);
                }
            },

            atualizarAbaAtivaMonitor() {
                this.carregarDadosAba(this.abaMonitor, true);
            },

            getDadosAba(aba) {
                switch (aba) {
                    case 'visao_geral': return this.dadosVisaoGeral;
                    case 'php': return this.dadosPhp;
                    case 'processamentos': return this.dadosProcessamentos;
                    case 'banco': return this.dadosBanco;
                    case 'conectividade': return this.dadosConectividade;
                    default: return null;
                }
            },

            setDadosAba(aba, dados) {
                switch (aba) {
                    case 'visao_geral': this.dadosVisaoGeral = dados; break;
                    case 'php': this.dadosPhp = dados; break;
                    case 'processamentos': this.dadosProcessamentos = dados; break;
                    case 'banco': this.dadosBanco = dados; break;
                    case 'conectividade': this.dadosConectividade = dados; break;
                }
            },

            getEndpointAba(aba) {
                const endpoints = {
                    'visao_geral': window.__cermamConfigInit.routes.monitorRecursos,
                    'php': window.__cermamConfigInit.routes.monitorPhp,
                    'processamentos': window.__cermamConfigInit.routes.monitorProcessamentos,
                    'banco': window.__cermamConfigInit.routes.monitorBanco,
                    'conectividade': window.__cermamConfigInit.routes.monitorConectividade
                };
                return endpoints[aba] || null;
            },

            async carregarDadosAba(aba, force = false) {
                const endpoint = this.getEndpointAba(aba);
                if (!endpoint) return;

                this.carregandoAbaMonitor = true;
                this.erroAbaMonitor = null;

                try {
                    const url = force ? `${endpoint}?refresh=1` : endpoint;
                    const res = await window.__aremanDemoFetch(url, {
                        headers: {
                            'Accept': 'application/json',
                            'X-Requested-With': 'XMLHttpRequest'
                        }
                    });

                    if (!res.ok) {
                        throw new Error(`Erro do servidor (${res.status})`);
                    }

                    const data = await res.json();
                    this.setDadosAba(aba, data.dados !== undefined ? data.dados : data);
                } catch (err) {
                    console.error(`Erro ao carregar dados da aba ${aba}:`, err);
                    this.erroAbaMonitor = 'Não foi possível carregar os dados desta aba. Verifique a conexão com o servidor.';
                } finally {
                    this.carregandoAbaMonitor = false;
                }
            },

            async testarServicoConectividade(chave) {
                if (this.testandoServico) return;

                this.testandoServico = chave;
                try {
                    const res = await window.__aremanDemoFetch(window.__cermamConfigInit.routes.monitorConectividadeTestar, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json',
                            'X-Requested-With': 'XMLHttpRequest',
                            'X-Demo-Mode': '1'
                        },
                        body: JSON.stringify({ servico: chave })
                    });

                    const data = await res.json();
                    if (this.dadosConectividade && data.resultado) {
                        this.dadosConectividade[chave] = data.resultado;
                    }
                } catch (err) {
                    console.error(`Erro ao testar conectividade de ${chave}:`, err);
                    if (this.dadosConectividade && this.dadosConectividade[chave]) {
                        this.dadosConectividade[chave].status = 'FALHA CONEXÃO';
                        this.dadosConectividade[chave].erro = 'Falha na requisição de teste.';
                    }
                } finally {
                    this.testandoServico = null;
                }
            },

            async processarFilaManualMonitor() {
                if (this.processandoFilaMonitor) return;

                this.processandoFilaMonitor = true;
                this.feedbackFilaMonitor = null;

                try {
                    const res = await window.__aremanDemoFetch(window.__cermamConfigInit.routes.monitorFilaProcessar, {
                        method: 'POST',
                        headers: {
                            'Accept': 'application/json',
                            'X-Requested-With': 'XMLHttpRequest',
                            'X-Demo-Mode': '1'
                        }
                    });

                    const data = await res.json();
                    this.feedbackFilaMonitor = {
                        tipo: res.ok && data.sucesso ? 'sucesso' : 'erro',
                        mensagem: data.mensagem || (res.ok ? 'Lote processado.' : 'Não foi possível processar a fila.')
                    };

                    this.dadosProcessamentos = null;
                    await this.carregarDadosAba('visao_geral', true);
                } catch (err) {
                    console.error('Erro ao processar fila manual:', err);
                    this.feedbackFilaMonitor = {
                        tipo: 'erro',
                        mensagem: 'Falha de comunicação ao processar a fila de jobs.'
                    };
                } finally {
                    this.processandoFilaMonitor = false;
                }
            }
        };
    }

    function configuracoesCacheDesempenhoState() {
        return {
            modalCacheAberto: false,
            abaCache: 'visao-geral',
            carregandoCache: false,
            executandoAcaoCache: false,
            erroCache: null,
            feedbackCache: null,
            confirmacaoCache: null,
            dadosCacheVisaoGeral: null,
            dadosCacheProcessos: null,
            dadosCacheAutomacoes: null,
            dadosCacheConfiguracoes: null,
            dadosCacheHistorico: null,

            ajudaServicoCache(chave) {
                const mapa = {
                    pre_aquecimento: {
                        titulo: 'Pré-aquecimento automático',
                        descricao: 'Prepara antecipadamente os dados do processo seletivo no cache assim que ele é publicado ou alterado, deixando o cache quente antes do primeiro candidato acessar.',
                        finalidade: 'Evitar que o primeiro acesso de um candidato fique mais lento (cache frio) ou gere pico de consultas estruturais no banco.',
                        impacto: 'Mantém o tempo de leitura reduzido e estável desde o início das inscrições.',
                        acao: 'Caso algum processo apareça como Ausente, utilize a ação Aquecer na aba Processos.'
                    },
                    invalidacao: {
                        titulo: 'Invalidação automática e versionamento estrutural',
                        descricao: 'Marca a versão antiga do cache como obsoleta sempre que o administrador altera regras, editais, vagas, cotas, documentos ou cronograma.',
                        finalidade: 'Garantir que nenhum candidato veja regras desatualizadas após uma edição administrativa, usando versionamento estrutural seguro.',
                        impacto: 'Os novos acessos passam a ler imediatamente a versão atualizada após o salvamento no banco.',
                        acao: 'Se suspeitar de divergência em algum processo, use Reconstruir na aba Processos.'
                    },
                    regeneracao: {
                        titulo: 'Regeneração automática e hidratação',
                        descricao: 'Reconstrói automaticamente o cache quando ele expira ou apresenta contrato incompatível, realizando a hidratação dos dados a partir do banco oficial.',
                        finalidade: 'Manter a disponibilidade do pré-cache sem exigir intervenção manual contínua.',
                        impacto: 'Usa lock de geração para evitar Cache Stampede (vários acessos reconstruindo o mesmo processo ao mesmo tempo).',
                        acao: 'Se o status permanecer Incompatível ou com Falha, clique em Reconstruir na aba Processos.'
                    },
                    limpeza_expirados: {
                        titulo: 'Limpeza de caches expirados',
                        descricao: 'Remove periodicamente apenas registros e arquivos que já passaram do prazo de validade (TTL), preservando todos os caches válidos.',
                        finalidade: 'Controlar o espaço ocupado em disco e manter a tabela de cache enxuta no cPanel.',
                        impacto: 'Não interrompe inscrições nem apaga dados válidos em uso.',
                        acao: 'Você pode executar a limpeza manualmente a qualquer momento na aba Automações.'
                    },
                    scheduler: {
                        titulo: 'Laravel Scheduler, Cron do cPanel e Heartbeat',
                        descricao: 'O Laravel Scheduler coordena as rotinas automáticas do sistema a cada minuto, disparado pelo Cron do cPanel. O Heartbeat é o sinal recente que comprova que o agendador está ativo.',
                        finalidade: 'Executar tarefas recorrentes como limpeza de expirados, fila de e-mails e conciliações.',
                        impacto: 'Mesmo se o cron estiver parado, as inscrições continuam funcionando normalmente (apenas as rotinas agendadas ficam pendentes).',
                        acao: 'Se aparecer Sem sinal recente, verifique no cPanel se o cron do artisan schedule:run está configurado para rodar a cada minuto.'
                    }
                };
                return mapa[chave] || {
                    titulo: 'Serviço de cache',
                    descricao: 'Componente responsável pela manutenção automática da infraestrutura de cache.',
                    finalidade: '',
                    impacto: '',
                    acao: ''
                };
            },

            ajudaRotinaCache(chave) {
                const mapa = {
                    pre_aquecimento_publicacao: {
                        titulo: 'Pré-aquecimento na publicação',
                        descricao: 'Constrói o cache quente do processo seletivo automaticamente no momento da publicação.',
                        finalidade: 'Garantir baixo tempo de leitura e zero consultas estruturais repetitivas já na abertura das inscrições.',
                        impacto: 'Reduz a carga no MySQL durante picos de acesso logo após a publicação do edital.',
                        acao: 'Se o processo não aquecer automaticamente, use o botão Aquecer na aba Processos.'
                    },
                    invalidacao_alteracoes: {
                        titulo: 'Invalidação e reconstrução após alterações',
                        descricao: 'Executa invalidação versionada após o salvamento de alterações em editais, vagas, cotas, documentos ou cronograma.',
                        finalidade: 'Manter o Portal do Candidato sincronizado com as regras oficiais do processo seletivo.',
                        impacto: 'Substitui a versão antiga sem precisar limpar o cache global do sistema.',
                        acao: 'Em caso de falha de invalidação, o sistema ativa fallback para MySQL automaticamente; use Reconstruir na aba Processos.'
                    },
                    regeneracao_incompativel: {
                        titulo: 'Regeneração de cache incompatível',
                        descricao: 'Detecta quando um cache foi gerado com um contrato antigo (cache incompatível) e gera uma nova versão compatível.',
                        finalidade: 'Evitar erros após atualizações de versão do sistema ou mudanças no formato dos dados.',
                        impacto: 'Realiza hidratação segura do novo formato sem derrubar o atendimento ao candidato.',
                        acao: 'Se algum processo continuar marcado como Incompatível, clique em Reconstruir na aba Processos.'
                    },
                    regeneracao_expiracao: {
                        titulo: 'Regeneração após expiração (TTL e Cache Stampede)',
                        descricao: 'Quando o TTL (tempo máximo de validade) termina, o cache fica frio e é reconstruído automaticamente sob proteção de lock de geração.',
                        finalidade: 'Manter os dados renovados e evitar Cache Stampede (múltiplos usuários reconstruindo o mesmo cache simultaneamente).',
                        impacto: 'Apenas uma requisição reconstrói o cache enquanto as demais aguardam brevemente ou usam fallback seguro.',
                        acao: 'Caso ocorra lentidão pontual, aqueça os processos publicados na aba Processos.'
                    },
                    limpeza_expirados: {
                        titulo: 'Limpeza automática de caches expirados',
                        descricao: 'Rotina agendada diariamente às 03:00 (horário de Manaus) que apaga apenas entradas vencidas no banco e nos arquivos de pré-cache.',
                        finalidade: 'Evitar acúmulo desnecessário de arquivos e reduzir espaço ocupado no servidor.',
                        impacto: 'Preserva integralmente caches válidos e locks em andamento.',
                        acao: 'Se a última execução falhar, clique em Limpar Caches Expirados Agora e verifique as permissões de escrita do diretório.'
                    },
                    monitoramento_scheduler: {
                        titulo: 'Monitoramento do Laravel Scheduler (Heartbeat)',
                        descricao: 'Registra um sinal periódico (Heartbeat) a cada minuto para confirmar que o Cron do cPanel está acionando o Laravel Scheduler.',
                        finalidade: 'Permitir que o administrador identifique rapidamente se o agendador do servidor parou.',
                        impacto: 'Não consome recursos relevantes e não bloqueia inscrições caso falhe.',
                        acao: 'Se o status indicar Sem sinal recente ou Atrasado, verifique a tarefa Cron configurada no painel do cPanel.'
                    }
                };
                return mapa[chave] || {
                    titulo: 'Rotina automática',
                    descricao: 'Processo automático de manutenção do cache do sistema.',
                    finalidade: '',
                    impacto: '',
                    acao: ''
                };
            },

            ajudaAlternarPrecache() {
                const ativo = Boolean(this.dadosCacheConfiguracoes?.controle?.ativo_efetivo);
                if (ativo) {
                    return {
                        titulo: 'Desativar pré-cache',
                        descricao: 'Interrompe a utilização do pré-cache do candidato, passando a utilizar o mecanismo de consulta direta ao MySQL.',
                        finalidade: 'Permitir rollback operacional imediato caso haja suspeita de inconsistência ou manutenção emergencial.',
                        impacto: 'Pode aumentar o consumo de recursos do servidor e a quantidade de consultas estruturais no banco durante picos de acesso.',
                        acao: 'Para restaurar a performance, clique novamente em Ativar Pré-cache quando desejar.'
                    };
                }
                return {
                    titulo: 'Ativar pré-cache',
                    descricao: 'Habilita novamente a utilização da estrutura otimizada de inscrição, respeitando as configurações de infraestrutura.',
                    finalidade: 'Reduzir o tempo de leitura e aliviar o banco de dados MySQL durante as inscrições.',
                    impacto: 'Ao ativar, o sistema verifica a disponibilidade do armazenamento e prepara automaticamente os processos publicados elegíveis.',
                    acao: 'Se o botão estiver bloqueado, verifique se CANDIDATO_PRECACHE_ATIVO=true no ambiente e se o diretório possui permissões de escrita.'
                };
            },

            abrirModalCacheDesempenho() {
                this.modalCacheAberto = true;
                this.abaCache = 'visao-geral';
                this.erroCache = null;
                this.feedbackCache = null;
                this.confirmacaoCache = null;
                this.carregarAbaCache('visao-geral', false);
            },

            fecharModalCacheDesempenho() {
                this.modalCacheAberto = false;
                this.confirmacaoCache = null;
            },

            selecionarAbaCache(aba) {
                this.abaCache = aba;
                this.erroCache = null;
                this.confirmacaoCache = null;
                this.carregarAbaCache(aba, false);
            },

            atualizarAbaCache() {
                this.carregarAbaCache(this.abaCache, true);
            },

            badgeClasseStatusCache(status) {
                const mapa = {
                    valido: 'bg-emerald-100 text-emerald-700',
                    ativo: 'bg-emerald-100 text-emerald-700',
                    ausente: 'bg-amber-100 text-amber-800',
                    expirado: 'bg-amber-100 text-amber-800',
                    pausado: 'bg-amber-100 text-amber-800',
                    alerta: 'bg-amber-100 text-amber-800',
                    agendado: 'bg-sky-100 text-sky-800',
                    standby: 'bg-surface-container text-on-surface-variant',
                    em_geracao: 'bg-sky-100 text-sky-800',
                    incompativel: 'bg-error/15 text-error',
                    falha: 'bg-error/15 text-error',
                    desabilitado: 'bg-surface-container text-on-surface-variant',
                    desativado: 'bg-surface-container text-on-surface-variant',
                    nao_aplicavel: 'bg-surface-container text-on-surface-variant',
                };
                return mapa[status] || 'bg-surface-container text-on-surface-variant';
            },

            async carregarAbaCache(aba, forcar = false) {
                const cacheLocal = {
                    'visao-geral': 'dadosCacheVisaoGeral',
                    'processos': 'dadosCacheProcessos',
                    'automacoes': 'dadosCacheAutomacoes',
                    'configuracoes': 'dadosCacheConfiguracoes',
                    'historico': 'dadosCacheHistorico',
                };

                const prop = cacheLocal[aba];
                if (!prop) return;

                if (!forcar && this[prop]) {
                    return;
                }

                const urls = {
                    'visao-geral': window.__cermamConfigInit.routes.cacheVisaoGeral,
                    'processos': window.__cermamConfigInit.routes.cacheProcessos,
                    'automacoes': window.__cermamConfigInit.routes.cacheAutomacoes,
                    'configuracoes': window.__cermamConfigInit.routes.cacheConfiguracoes,
                    'historico': window.__cermamConfigInit.routes.cacheHistorico,
                };

                this.carregandoCache = true;
                this.erroCache = null;

                try {
                    const res = await window.__aremanDemoFetch(urls[aba], {
                        headers: {
                            'Accept': 'application/json',
                            'X-Requested-With': 'XMLHttpRequest'
                        }
                    });

                    if (!res.ok) {
                        throw new Error('Não foi possível consultar os dados de cache (HTTP ' + res.status + ').');
                    }

                    const json = await res.json();
                    if (!json.sucesso) {
                        throw new Error(json.mensagem || 'Erro ao carregar dados da infraestrutura de cache.');
                    }

                    this[prop] = json.dados;
                } catch (err) {
                    console.error('Erro no modal Cache e Desempenho:', err);
                    this.erroCache = err.message || 'Falha de comunicação ao consultar o servidor.';
                } finally {
                    this.carregandoCache = false;
                }
            },

            solicitarConfirmacaoCache(titulo, mensagem, callback) {
                this.confirmacaoCache = { titulo, mensagem, callback };
            },

            cancelarConfirmacaoCache() {
                this.confirmacaoCache = null;
            },

            async confirmarAcaoCache() {
                if (!this.confirmacaoCache || typeof this.confirmacaoCache.callback !== 'function') {
                    return;
                }
                const fn = this.confirmacaoCache.callback;
                this.confirmacaoCache = null;
                await fn();
            },

            async requisitarAcaoCache(url, payload = null) {
                if (this.executandoAcaoCache) return null;

                this.executandoAcaoCache = true;
                this.feedbackCache = null;

                try {
                    const options = {
                        method: 'POST',
                        headers: {
                            'Accept': 'application/json',
                            'X-Requested-With': 'XMLHttpRequest',
                            'X-Demo-Mode': '1'
                        }
                    };

                    if (payload !== null) {
                        options.headers['Content-Type'] = 'application/json';
                        options.body = JSON.stringify(payload);
                    }

                    const res = await window.__aremanDemoFetch(url, options);
                    const json = await res.json();

                    this.feedbackCache = {
                        tipo: res.ok && json.sucesso ? 'sucesso' : 'erro',
                        mensagem: json.mensagem || (res.ok ? 'Operação concluída.' : 'Não foi possível concluir a operação.')
                    };

                    // Invalida snapshots em memória para refletir o estado atualizado
                    this.dadosCacheVisaoGeral = null;
                    this.dadosCacheHistorico = null;

                    return json;
                } catch (err) {
                    console.error('Erro na ação de cache:', err);
                    this.feedbackCache = {
                        tipo: 'erro',
                        mensagem: 'Falha de comunicação ao executar a operação de cache.'
                    };
                    return null;
                } finally {
                    this.executandoAcaoCache = false;
                }
            },

            async executarAcaoProcesso(processoId, acao) {
                const base = window.__cermamConfigInit.routes.cacheProcessosBase;
                const url = `${base}/${processoId}/${acao}`;
                await this.requisitarAcaoCache(url);
                await this.carregarAbaCache('processos', true);
            },

            async executarAquecerPublicados() {
                await this.requisitarAcaoCache(window.__cermamConfigInit.routes.cacheAquecerPublicados);
                await this.carregarAbaCache('processos', true);
            },

            async executarLimpezaExpirados() {
                await this.requisitarAcaoCache(window.__cermamConfigInit.routes.cacheLimparExpirados);
                await this.carregarAbaCache('automacoes', true);
            },

            solicitarAlternarPrecache() {
                const ativoAtual = Boolean(this.dadosCacheConfiguracoes?.controle?.ativo_efetivo);
                const novoEstado = !ativoAtual;

                if (novoEstado) {
                    this.solicitarConfirmacaoCache(
                        'Ativar pré-cache do candidato',
                        'O sistema validará o armazenamento e preparará os processos publicados elegíveis imediatamente. Confirmar ativação?',
                        async () => {
                            await this.requisitarAcaoCache(window.__cermamConfigInit.routes.cacheAlternarPrecache, { ativo: true });
                            this.dadosCacheProcessos = null;
                            await this.carregarAbaCache('configuracoes', true);
                        }
                    );
                } else {
                    this.solicitarConfirmacaoCache(
                        'Desativar pré-cache do candidato',
                        'Atenção: ao desativar, o Portal do Candidato passará a consultar o MySQL diretamente, elevando a carga no banco em horários de pico. Deseja desativar?',
                        async () => {
                            await this.requisitarAcaoCache(window.__cermamConfigInit.routes.cacheAlternarPrecache, { ativo: false });
                            this.dadosCacheProcessos = null;
                            await this.carregarAbaCache('configuracoes', true);
                        }
                    );
                }
            }
        };
    }

    function configuracoesCloudflareState() {
        const statusInicial = window.__cermamConfigInit?.cloudflareStatus || {};
        const cfRoute = (sufixo) => `${window.__cermamConfigInit?.routes?.configBase || '#demo/admin/configuracoes'}${sufixo}`;

        const criarFormCloudflare = (status = {}) => ({
            ativo: Boolean(status.ativo),
            zone_name: String(status.zone_name || ''),
            zone_id: String(status.zone_id || ''),
            account_id: String(status.account_id || ''),
            hostname: String(status.hostname || ''),
            plano: String(status.plano || 'free'),
            api_token: '',
            auto_purge: status.auto_purge !== undefined ? Boolean(status.auto_purge) : true,
            eventos: Object.assign({}, status.eventos || {}),
            timeout: Number(status.timeout || 10),
            max_tentativas: Number(status.max_tentativas || 3),
        });

        const extrairMensagemErro = (json, fallback) => {
            if (json && json.errors && typeof json.errors === 'object') {
                const primeiro = Object.values(json.errors).flat()[0];
                if (primeiro) return String(primeiro);
            }
            if (json && (json.mensagem || json.message)) {
                return String(json.mensagem || json.message);
            }
            return fallback;
        };

        const confirmarAcaoInstitucional = async (titulo, mensagem, textoConfirmar = 'Confirmar', variante = 'warning') => {
            if (typeof window.__cermamConfirmDialog === 'function') {
                return await window.__cermamConfirmDialog({
                    title: titulo,
                    message: mensagem,
                    confirmText: textoConfirmar,
                    cancelText: 'Cancelar',
                    variant: variante,
                });
            }
            return true;
        };

        return {
            cloudflareStatus: Object.assign({}, statusInicial),
            cloudflareForm: criarFormCloudflare(statusInicial),
            modalConfigurarCloudflare: false,
            cloudflareAba: 'conexao',
            cloudflareDirty: false,
            cloudflareSalvando: false,
            cloudflareLocalizando: false,
            cloudflareTestando: false,
            cloudflareTestandoPurga: false,
            cloudflareRemovendoToken: false,
            cloudflareSubstituirToken: false,
            cloudflareMostrarNovoToken: false,
            cloudflareInstrucoesTokenAbertas: false,
            cloudflareResultadoAberto: false,
            cloudflareManualAberto: false,
            cloudflareResultadoAssistido: null,
            cloudflareZoneIdCopiado: false,
            cloudflareCarregandoPoliticas: false,
            cloudflarePoliticas: [],
            cloudflarePoliticasCarregadas: false,
            cloudflareFeedback: null,
            cloudflareFeedbackTipo: 'success',
            cloudflareCaminhoTeste: '/sitemap.xml',
            cloudflarePurgeUrlsTexto: '',
            cloudflarePurgePrefixo: '',
            _cfLocalizarSeq: 0,
            _cfTestarSeq: 0,

            rotuloEstadoVerificacaoCloudflare(estado) {
                const mapa = {
                    NAO_CONFIGURADO: 'Não configurado',
                    NAO_TESTADO: 'Não testado',
                    VALIDADO: 'Validado',
                    AUTORIZADO: 'Autorizado',
                    NAO_AUTORIZADO: 'Não autorizado',
                    NAO_LOCALIZADO: 'Não localizado',
                    INATIVO: 'Inativo',
                    DESATUALIZADO: 'Desatualizado',
                    FALHA_COMUNICACAO: 'Falha de comunicação',
                    ERRO: 'Erro',
                };
                return mapa[estado] || estado || 'Não testado';
            },

            classeBadgeVerificacaoCloudflare(estado) {
                if (estado === 'VALIDADO' || estado === 'AUTORIZADO') {
                    return 'bg-emerald-50 text-emerald-800 border-emerald-200';
                }
                if (estado === 'NAO_AUTORIZADO' || estado === 'NAO_LOCALIZADO' || estado === 'ERRO' || estado === 'FALHA_COMUNICACAO') {
                    return 'bg-rose-50 text-rose-800 border-rose-200';
                }
                if (estado === 'INATIVO' || estado === 'DESATUALIZADO') {
                    return 'bg-amber-50 text-amber-800 border-amber-200';
                }
                return 'bg-surface-container-low text-on-surface-variant border-surface-container-high';
            },

            obterUrlPainelZonaAtual() {
                const acc = String(this.cloudflareResultadoAssistido?.zona?.account_id || this.cloudflareForm.account_id || this.cloudflareStatus.account_id || '').trim().toLowerCase();
                const zona = String(this.cloudflareResultadoAssistido?.zona?.zone_name || this.cloudflareForm.zone_name || this.cloudflareStatus.zone_name || '').trim().toLowerCase();
                if (/^[a-f0-9]{32}$/.test(acc) && /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(zona)) {
                    return `https://dash.cloudflare.com/${acc}/${zona}`;
                }
                return this.cloudflareStatus?.url_painel_zona || null;
            },

            marcarAlteracaoConexaoCloudflare() {
                this.cloudflareDirty = true;
                this._cfLocalizarSeq++;
                this._cfTestarSeq++;
            },

            async copiarZoneIdCloudflare() {
                const valor = String(this.cloudflareForm.zone_id || '').trim();
                if (!valor) return;
                try {
                    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                        await navigator.clipboard.writeText(valor);
                    }
                } catch (_) {
                    // fallback silencioso em iframe demo
                }
                this.cloudflareZoneIdCopiado = true;
                setTimeout(() => { this.cloudflareZoneIdCopiado = false; }, 1800);
            },

            sincronizarEstadoCloudflare(status) {
                if (!status || typeof status !== 'object') return;
                this.cloudflareStatus = Object.assign({}, status);
                if (!this.cloudflareDirty) {
                    this.cloudflareForm = criarFormCloudflare(status);
                }
            },

            abrirModalCloudflare(aba = 'conexao') {
                this.cloudflareAba = aba || 'conexao';
                this.cloudflareFeedback = null;
                this.cloudflareSubstituirToken = false;
                this.cloudflareMostrarNovoToken = false;
                this.cloudflareDirty = false;
                this.cloudflareResultadoAssistido = null;
                this.cloudflareResultadoAberto = false;
                this.cloudflareZoneIdCopiado = false;
                this.cloudflareForm = criarFormCloudflare(this.cloudflareStatus);
                this.cloudflareManualAberto = this.cloudflareStatus?.verificacoes?.permissao_leitura?.estado === 'NAO_AUTORIZADO';
                this.modalConfigurarCloudflare = true;
                if (this.cloudflareAba === 'cache') {
                    this.carregarPoliticasCloudflare(false);
                }
            },

            async fecharModalCloudflare() {
                if (this.cloudflareDirty) {
                    const confirmar = await confirmarAcaoInstitucional(
                        'Descartar alterações não salvas?',
                        'Existem alterações pendentes na configuração da Cloudflare CDN que ainda não foram gravadas. Deseja fechar mesmo assim?',
                        'Descartar e fechar',
                        'warning'
                    );
                    if (!confirmar) return;
                }
                this._cfLocalizarSeq++;
                this._cfTestarSeq++;
                this.cloudflareDirty = false;
                this.cloudflareSubstituirToken = false;
                this.cloudflareMostrarNovoToken = false;
                this.cloudflareLocalizando = false;
                this.cloudflareTestando = false;
                this.cloudflareForm.api_token = '';
                this.modalConfigurarCloudflare = false;
            },

            selecionarAbaCloudflare(aba) {
                this.cloudflareAba = aba;
                if (aba === 'cache' && !this.cloudflarePoliticasCarregadas) {
                    this.carregarPoliticasCloudflare(false);
                }
            },

            async localizarZonaCloudflare() {
                if (this.cloudflareLocalizando) return;
                const url = cfRoute('/integracoes/cloudflare/localizar-zona');
                const zoneName = String(this.cloudflareForm.zone_name || '').trim();
                if (!zoneName) {
                    this.cloudflareFeedbackTipo = 'warning';
                    this.cloudflareFeedback = 'Informe o nome da zona Cloudflare (ex.: exemplo.com.br) antes de localizar.';
                    return;
                }

                const seq = ++this._cfLocalizarSeq;
                this.cloudflareLocalizando = true;
                this.cloudflareFeedback = null;

                try {
                    const res = await window.__aremanDemoFetch(url, {
                        method: 'POST',
                        headers: {
                            'Accept': 'application/json',
                            'Content-Type': 'application/json',
                            'X-Requested-With': 'XMLHttpRequest',
                            'X-Demo-Mode': '1',
                        },
                        body: JSON.stringify({
                            zone_name: zoneName,
                            api_token: String(this.cloudflareForm.api_token || '').trim() || null,
                            account_id: String(this.cloudflareForm.account_id || '').trim() || null,
                        }),
                    });

                    const json = await res.json().catch(() => ({}));
                    if (seq !== this._cfLocalizarSeq) return;

                    this.cloudflareResultadoAssistido = json;

                    if (!res.ok || !json.sucesso) {
                        if (json.sugerir_modo_manual) {
                            this.cloudflareManualAberto = true;
                        }
                        this.cloudflareFeedbackTipo = json.codigo === 'SEM_PERMISSAO_LEITURA' || json.codigo === 'ZONA_AMBIGUA' ? 'warning' : 'error';
                        this.cloudflareFeedback = extrairMensagemErro(json, 'Não foi possível localizar a zona na Cloudflare.');
                        return;
                    }

                    if (json.zona) {
                        this.cloudflareForm.zone_name = String(json.zona.zone_name || zoneName);
                        this.cloudflareForm.zone_id = String(json.zona.zone_id || '');
                        if (json.zona.account_id) {
                            this.cloudflareForm.account_id = String(json.zona.account_id);
                        }
                        if (json.zona.plano) {
                            this.cloudflareForm.plano = String(json.zona.plano);
                        }
                        this.cloudflareResultadoAberto = true;
                        this.cloudflareDirty = true;
                    }

                    this.cloudflareFeedbackTipo = json.codigo === 'ZONA_INATIVA' ? 'warning' : 'success';
                    this.cloudflareFeedback = json.mensagem || 'Zona localizada com sucesso no ambiente demonstrativo. Revise os dados e salve as configurações.';
                } catch (err) {
                    this.cloudflareFeedbackTipo = 'error';
                    this.cloudflareFeedback = 'Falha ao simular localização de zona.';
                } finally {
                    if (seq === this._cfLocalizarSeq) {
                        this.cloudflareLocalizando = false;
                    }
                }
            },

            async carregarPoliticasCloudflare(forcar = false) {
                if (!forcar && this.cloudflarePoliticasCarregadas) return;
                const url = cfRoute('/integracoes/cloudflare/politicas');
                this.cloudflareCarregandoPoliticas = true;

                try {
                    const res = await window.__aremanDemoFetch(url, {
                        headers: {
                            'Accept': 'application/json',
                            'X-Requested-With': 'XMLHttpRequest',
                        },
                    });
                    const json = await res.json().catch(() => ({}));
                    if (!res.ok || !json.sucesso) {
                        throw new Error(extrairMensagemErro(json, 'Não foi possível carregar a matriz de políticas de cache.'));
                    }
                    this.cloudflarePoliticas = Array.isArray(json.politicas) ? json.politicas : [];
                    this.cloudflarePoliticasCarregadas = true;
                    if (json.status) {
                        this.cloudflareStatus = Object.assign({}, json.status);
                    }
                } catch (err) {
                    this.cloudflareFeedbackTipo = 'error';
                    this.cloudflareFeedback = err.message || 'Falha ao consultar políticas de cache.';
                } finally {
                    this.cloudflareCarregandoPoliticas = false;
                }
            },

            async salvarConfiguracaoCloudflare() {
                if (this.cloudflareSalvando) return;
                const url = cfRoute('/integracoes/cloudflare/salvar');
                this.cloudflareSalvando = true;
                this.cloudflareFeedback = null;

                try {
                    const payload = {
                        ativo: Boolean(this.cloudflareForm.ativo),
                        zone_name: String(this.cloudflareForm.zone_name || '').trim(),
                        zone_id: String(this.cloudflareForm.zone_id || '').trim(),
                        account_id: String(this.cloudflareForm.account_id || '').trim() || null,
                        hostname: String(this.cloudflareForm.hostname || '').trim(),
                        plano: String(this.cloudflareForm.plano || 'free'),
                        api_token: String(this.cloudflareForm.api_token || '').trim() || null,
                        auto_purge: Boolean(this.cloudflareForm.auto_purge),
                        eventos: Object.assign({}, this.cloudflareForm.eventos || {}),
                        timeout: Number(this.cloudflareForm.timeout || 10),
                        max_tentativas: Number(this.cloudflareForm.max_tentativas || 3),
                    };

                    const res = await window.__aremanDemoFetch(url, {
                        method: 'POST',
                        headers: {
                            'Accept': 'application/json',
                            'Content-Type': 'application/json',
                            'X-Requested-With': 'XMLHttpRequest',
                            'X-Demo-Mode': '1',
                        },
                        body: JSON.stringify(payload),
                    });

                    const json = await res.json().catch(() => ({}));
                    if (!res.ok || !json.sucesso) {
                        this.cloudflareFeedbackTipo = 'error';
                        this.cloudflareFeedback = extrairMensagemErro(json, 'Não foi possível salvar as configurações da Cloudflare CDN.');
                        return;
                    }

                    if (json.status) {
                        this.cloudflareStatus = Object.assign({}, json.status);
                        this.cloudflareForm = criarFormCloudflare(json.status);
                    }
                    this.cloudflareDirty = false;
                    this.cloudflareSubstituirToken = false;
                    this.cloudflareMostrarNovoToken = false;
                    this.cloudflarePoliticasCarregadas = false;
                    this.cloudflareFeedbackTipo = 'success';
                    this.cloudflareFeedback = json.mensagem || 'Configurações da Cloudflare CDN salvas no ambiente demonstrativo.';
                } catch (err) {
                    this.cloudflareFeedbackTipo = 'error';
                    this.cloudflareFeedback = 'Falha ao salvar as configurações demonstrativas da Cloudflare CDN.';
                } finally {
                    this.cloudflareSalvando = false;
                }
            },

            async removerTokenCloudflare() {
                if (this.cloudflareRemovendoToken) return;
                const url = cfRoute('/integracoes/cloudflare/remover-token');
                const confirmar = await confirmarAcaoInstitucional(
                    'Remover API Token da Cloudflare?',
                    'A credencial criptografada será removida do banco de dados e a integração Cloudflare CDN será desativada imediatamente. Deseja prosseguir?',
                    'Remover token',
                    'danger'
                );
                if (!confirmar) return;

                this.cloudflareRemovendoToken = true;
                this.cloudflareFeedback = null;

                try {
                    const res = await window.__aremanDemoFetch(url, {
                        method: 'POST',
                        headers: {
                            'Accept': 'application/json',
                            'X-Requested-With': 'XMLHttpRequest',
                            'X-Demo-Mode': '1',
                        },
                    });
                    const json = await res.json().catch(() => ({}));
                    if (!res.ok || !json.sucesso) {
                        this.cloudflareFeedbackTipo = 'error';
                        this.cloudflareFeedback = extrairMensagemErro(json, 'Não foi possível remover o API Token da Cloudflare.');
                        return;
                    }
                    if (json.status) {
                        this.cloudflareStatus = Object.assign({}, json.status);
                        this.cloudflareForm = criarFormCloudflare(json.status);
                    }
                    this.cloudflareDirty = false;
                    this.cloudflareSubstituirToken = false;
                    this.cloudflareMostrarNovoToken = false;
                    this.cloudflareResultadoAssistido = null;
                    this.cloudflareFeedbackTipo = 'warning';
                    this.cloudflareFeedback = json.mensagem || 'API Token removido apenas no ambiente demonstrativo.';
                } catch (err) {
                    this.cloudflareFeedbackTipo = 'error';
                    this.cloudflareFeedback = 'Falha ao simular remoção do API Token.';
                } finally {
                    this.cloudflareRemovendoToken = false;
                }
            },

            async testarConexaoCloudflare() {
                if (this.cloudflareTestando) return;
                const url = cfRoute('/integracoes/cloudflare/testar');
                const seq = ++this._cfTestarSeq;
                this.cloudflareTestando = true;
                this.cloudflareFeedback = null;

                try {
                    const res = await window.__aremanDemoFetch(url, {
                        method: 'POST',
                        headers: {
                            'Accept': 'application/json',
                            'X-Requested-With': 'XMLHttpRequest',
                            'X-Demo-Mode': '1',
                        },
                    });
                    const json = await res.json().catch(() => ({}));
                    if (seq !== this._cfTestarSeq) return;
                    if (json.status) {
                        this.cloudflareStatus = Object.assign({}, json.status);
                    }
                    this.cloudflarePoliticasCarregadas = false;
                    this.cloudflareFeedbackTipo = res.ok && json.sucesso
                        ? (json.diagnostico?.status === 'OPERACIONAL' ? 'success' : 'warning')
                        : 'error';
                    this.cloudflareFeedback = extrairMensagemErro(json, res.ok ? 'Diagnóstico demonstrativo concluído.' : 'Falha no diagnóstico demonstrativo da Cloudflare.');
                } catch (err) {
                    this.cloudflareFeedbackTipo = 'error';
                    this.cloudflareFeedback = 'Falha ao simular diagnóstico da Cloudflare.';
                } finally {
                    if (seq === this._cfTestarSeq) {
                        this.cloudflareTestando = false;
                    }
                }
            },

            async executarPurgaTesteCloudflare() {
                if (this.cloudflareTestandoPurga) return;
                const url = cfRoute('/integracoes/cloudflare/testar-purga');
                const caminho = String(this.cloudflareCaminhoTeste || '/sitemap.xml').trim() || '/sitemap.xml';
                const host = this.cloudflareStatus?.hostname || this.cloudflareForm.hostname || 'hostname autorizado';
                const confirmar = await confirmarAcaoInstitucional(
                    'Executar purga de teste controlada?',
                    `Será enviada uma purga seletiva exclusivamente para https://${host}${caminho.startsWith('/') ? caminho : '/' + caminho} (nunca purge_everything) para comprovar a permissão Cache Purge. Deseja prosseguir?`,
                    'Executar purga de teste',
                    'warning'
                );
                if (!confirmar) return;

                this.cloudflareTestandoPurga = true;
                this.cloudflareFeedback = null;

                try {
                    const res = await window.__aremanDemoFetch(url, {
                        method: 'POST',
                        headers: {
                            'Accept': 'application/json',
                            'Content-Type': 'application/json',
                            'X-Requested-With': 'XMLHttpRequest',
                            'X-Demo-Mode': '1',
                        },
                        body: JSON.stringify({ caminho_teste: caminho }),
                    });
                    const json = await res.json().catch(() => ({}));
                    if (json.status) {
                        this.cloudflareStatus = Object.assign({}, json.status);
                    }
                    this.cloudflareFeedbackTipo = res.ok && json.sucesso ? 'success' : 'error';
                    this.cloudflareFeedback = extrairMensagemErro(json, res.ok ? 'Purga de teste simulada com sucesso.' : 'Falha na purga de teste.');
                } catch (err) {
                    this.cloudflareFeedbackTipo = 'error';
                    this.cloudflareFeedback = 'Falha ao simular purga de teste.';
                } finally {
                    this.cloudflareTestandoPurga = false;
                }
            },
        };
    }

    function configuracoesSistemaState() {
        return Object.assign(
            {
                activeTab: (new URLSearchParams(window.location.search).get('tab') || window.__cermamConfigInit?.activeTab || 'gerais'),
                loadedTabs: { [(window.__cermamConfigInit?.activeTab || 'gerais')]: true, emails: true },
                loadingTab: null,
                canScrollLeft: false,
                canScrollRight: false,
                dirty: false,
                salvarAbaAtiva() {
                    const form = document.getElementById('form-' + this.activeTab);
                    if (form) {
                        if (typeof form.requestSubmit === 'function') {
                            form.requestSubmit();
                        } else {
                            form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
                        }
                    }
                },
                trocarAba(tab) {
                    const preloaded = document.getElementById('tab-container-' + tab);
                    if (this.loadedTabs[tab] || (preloaded && preloaded.children.length > 0)) {
                        this.loadedTabs[tab] = true;
                        this.activeTab = tab;
                        const url = new URL(window.location);
                        url.searchParams.set('tab', tab);
                        window.history.replaceState({}, '', url);
                        return;
                    }

                    this.loadingTab = tab;
                    this.activeTab = tab;

                    const url = new URL(window.location);
                    url.searchParams.set('tab', tab);
                    window.history.replaceState({}, '', url);

                    const currentPath = window.location.pathname;
                    const baseAdminConfig = currentPath.substring(0, currentPath.indexOf('/admin/configuracoes') + '/admin/configuracoes'.length);
                    const targetUrl = `${window.location.origin}${baseAdminConfig}/aba/` + tab;

                    window.__aremanDemoFetch(targetUrl, {
                        headers: {
                            'X-Requested-With': 'XMLHttpRequest',
                            'Accept': 'text/html, application/xhtml+xml'
                        }
                    })
                    .then(r => {
                        if (!r.ok) throw new Error('Falha ao carregar a aba selecionada.');
                        return r.text();
                    })
                    .then(html => {
                        const container = document.getElementById('tab-container-' + tab);
                        if (container) {
                            container.innerHTML = html;
                            if (window.Alpine && typeof window.Alpine.initTree === 'function') {
                                window.Alpine.initTree(container);
                            }
                        }
                        this.loadedTabs[tab] = true;
                        this.loadingTab = null;
                    })
                    .catch(err => {
                        console.error('Erro ao carregar aba:', err);
                        this.loadingTab = null;
                        alert('Não foi possível carregar a seção de configurações. Por favor, tente novamente.');
                    });
                }
            },
            configuracoesIdentidadeState(),
            configuracoesUsuariosState(),
            configuracoesIntegracoesState(),
            configuracoesCloudflareState(),
            configuracoesMonitorRecursosState(),
            configuracoesCacheDesempenhoState()
        );
    }
