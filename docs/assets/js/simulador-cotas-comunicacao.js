(function () {
    'use strict';

    var CENARIOS_PRONTOS = [
        {
            id: 'capacidade_disponivel',
            titulo: '1. Capacidade disponível (50/h, 800/dia, reserva 10)',
            descricao: 'Consumo moderado: mensagens comuns e especiais seguem normalmente pelo SendPulse.',
            entrada: {
                limiteHoraManual: 50,
                limiteHoraProvedor: 50,
                limiteDiaManual: 800,
                limiteDiaProvedor: 800,
                reservaPrioritaria: 10,
                consumoComum60m: 18,
                consumoEspecial60m: 2,
                consumoEnviando60m: 0,
                consumoIncerto60m: 0,
                consumoDiarioTotal: 120,
                provedorPrincipal: 'sendpulse',
                secundarioDisponivel: true,
                situacaoSendPulse: 'normal'
            }
        },
        {
            id: 'comum_esgotada',
            titulo: '2. Capacidade comum esgotada (Reserva protegida)',
            descricao: '40 envios na janela deixam apenas as 10 vagas da Reserva Prioritária; comuns aguardam sem acionar SMTP.',
            entrada: {
                limiteHoraManual: 50,
                limiteHoraProvedor: 50,
                limiteDiaManual: 800,
                limiteDiaProvedor: 800,
                reservaPrioritaria: 10,
                consumoComum60m: 35,
                consumoEspecial60m: 5,
                consumoEnviando60m: 0,
                consumoIncerto60m: 0,
                consumoDiarioTotal: 190,
                provedorPrincipal: 'sendpulse',
                secundarioDisponivel: true,
                situacaoSendPulse: 'normal'
            }
        },
        {
            id: 'hora_esgotada_com_smtp',
            titulo: '3. Cota horária esgotada com SMTP secundário',
            descricao: 'Todas as 50 vagas da hora foram preenchidas (inclusive reserva). SMTP secundário assume a contingência.',
            entrada: {
                limiteHoraManual: 50,
                limiteHoraProvedor: 50,
                limiteDiaManual: 800,
                limiteDiaProvedor: 800,
                reservaPrioritaria: 10,
                consumoComum60m: 40,
                consumoEspecial60m: 10,
                consumoEnviando60m: 0,
                consumoIncerto60m: 0,
                consumoDiarioTotal: 250,
                provedorPrincipal: 'sendpulse',
                secundarioDisponivel: true,
                situacaoSendPulse: 'normal'
            }
        },
        {
            id: 'hora_esgotada_sem_smtp',
            titulo: '4. Cota horária esgotada sem SMTP secundário',
            descricao: 'Cota de 60 minutos zerada e sem provedor secundário operacional: todos os envios ficam retidos na fila.',
            entrada: {
                limiteHoraManual: 50,
                limiteHoraProvedor: 50,
                limiteDiaManual: 800,
                limiteDiaProvedor: 800,
                reservaPrioritaria: 10,
                consumoComum60m: 40,
                consumoEspecial60m: 10,
                consumoEnviando60m: 0,
                consumoIncerto60m: 0,
                consumoDiarioTotal: 250,
                provedorPrincipal: 'sendpulse',
                secundarioDisponivel: false,
                situacaoSendPulse: 'normal'
            }
        },
        {
            id: 'dia_esgotado',
            titulo: '5. Limite diário UTC esgotado',
            descricao: 'Mesmo com saldo horário disponível, atingir 800/dia bloqueia inclusive a Reserva Prioritária até 20h00 (Manaus).',
            entrada: {
                limiteHoraManual: 50,
                limiteHoraProvedor: 50,
                limiteDiaManual: 800,
                limiteDiaProvedor: 800,
                reservaPrioritaria: 10,
                consumoComum60m: 8,
                consumoEspecial60m: 2,
                consumoEnviando60m: 0,
                consumoIncerto60m: 0,
                consumoDiarioTotal: 800,
                provedorPrincipal: 'sendpulse',
                secundarioDisponivel: true,
                situacaoSendPulse: 'normal'
            }
        },
        {
            id: 'reserva_reduzida',
            titulo: '6. Reserva reduzida por mensagens especiais',
            descricao: 'Após zerar a cota comum, 6 mensagens especiais consumiram parte da reserva, restando 4 vagas protegidas.',
            entrada: {
                limiteHoraManual: 50,
                limiteHoraProvedor: 50,
                limiteDiaManual: 800,
                limiteDiaProvedor: 800,
                reservaPrioritaria: 10,
                consumoComum60m: 40,
                consumoEspecial60m: 6,
                consumoEnviando60m: 0,
                consumoIncerto60m: 0,
                consumoDiarioTotal: 310,
                provedorPrincipal: 'sendpulse',
                secundarioDisponivel: true,
                situacaoSendPulse: 'normal'
            }
        },
        {
            id: 'enviando_e_incerto',
            titulo: '7. ENVIANDO e INCERTO ocupando cota',
            descricao: '3 mensagens ENVIANDO e 2 INCERTO somam-se aos 35 aceitos e reduzem a capacidade comum a zero.',
            entrada: {
                limiteHoraManual: 50,
                limiteHoraProvedor: 50,
                limiteDiaManual: 800,
                limiteDiaProvedor: 800,
                reservaPrioritaria: 10,
                consumoComum60m: 33,
                consumoEspecial60m: 2,
                consumoEnviando60m: 3,
                consumoIncerto60m: 2,
                consumoDiarioTotal: 185,
                provedorPrincipal: 'sendpulse',
                secundarioDisponivel: true,
                situacaoSendPulse: 'normal'
            }
        },
        {
            id: 'cota_externa',
            titulo: '8. Cota externa excedida no provedor',
            descricao: 'Mesmo com saldo local restante, o SendPulse retornou limite externo excedido (suspensão temporária + failover).',
            entrada: {
                limiteHoraManual: 50,
                limiteHoraProvedor: 50,
                limiteDiaManual: 800,
                limiteDiaProvedor: 800,
                reservaPrioritaria: 10,
                consumoComum60m: 15,
                consumoEspecial60m: 1,
                consumoEnviando60m: 0,
                consumoIncerto60m: 0,
                consumoDiarioTotal: 90,
                provedorPrincipal: 'sendpulse',
                secundarioDisponivel: true,
                situacaoSendPulse: 'cota_externa'
            }
        },
        {
            id: 'circuito_conectividade',
            titulo: '9. Circuito aberto por conectividade (60s)',
            descricao: 'Três falhas de conectividade em 180s abrem o disjuntor por 60s; SMTP secundário assume se ativo.',
            entrada: {
                limiteHoraManual: 50,
                limiteHoraProvedor: 50,
                limiteDiaManual: 800,
                limiteDiaProvedor: 800,
                reservaPrioritaria: 10,
                consumoComum60m: 10,
                consumoEspecial60m: 0,
                consumoEnviando60m: 0,
                consumoIncerto60m: 0,
                consumoDiarioTotal: 60,
                provedorPrincipal: 'sendpulse',
                secundarioDisponivel: true,
                situacaoSendPulse: 'circuito_conectividade'
            }
        },
        {
            id: 'bloqueio_ip',
            titulo: '10. Bloqueio de IP no SendPulse (Failover bloqueado)',
            descricao: 'Erro estrutural de IP não autorizado suspende o SendPulse por 300s e impede failover automático.',
            entrada: {
                limiteHoraManual: 50,
                limiteHoraProvedor: 50,
                limiteDiaManual: 800,
                limiteDiaProvedor: 800,
                reservaPrioritaria: 10,
                consumoComum60m: 5,
                consumoEspecial60m: 0,
                consumoEnviando60m: 0,
                consumoIncerto60m: 0,
                consumoDiarioTotal: 35,
                provedorPrincipal: 'sendpulse',
                secundarioDisponivel: true,
                situacaoSendPulse: 'bloqueio_ip'
            }
        },
        {
            id: 'smtp_principal',
            titulo: '11. SMTP Padrão principal + SendPulse secundário',
            descricao: 'Inversão de papéis: envios seguem pelo SMTP institucional, que não usa as cotas locais do SendPulse.',
            entrada: {
                limiteHoraManual: 50,
                limiteHoraProvedor: 50,
                limiteDiaManual: 800,
                limiteDiaProvedor: 800,
                reservaPrioritaria: 10,
                consumoComum60m: 0,
                consumoEspecial60m: 0,
                consumoEnviando60m: 0,
                consumoIncerto60m: 0,
                consumoDiarioTotal: 0,
                provedorPrincipal: 'smtp',
                secundarioDisponivel: true,
                situacaoSendPulse: 'normal'
            }
        },
        {
            id: 'recuperacao_janela',
            titulo: '12. Recuperação após janela de 60 minutos (11h16)',
            descricao: 'Os 41 envios das 10h15 saíram da janela; apenas 3 registros das 10h30 permanecem, liberando 37 vagas comuns + 10 reservadas.',
            entrada: {
                limiteHoraManual: 50,
                limiteHoraProvedor: 50,
                limiteDiaManual: 800,
                limiteDiaProvedor: 800,
                reservaPrioritaria: 10,
                consumoComum60m: 0,
                consumoEspecial60m: 0,
                consumoEnviando60m: 1,
                consumoIncerto60m: 2,
                consumoDiarioTotal: 44,
                provedorPrincipal: 'sendpulse',
                secundarioDisponivel: true,
                situacaoSendPulse: 'normal'
            }
        }
    ];

    function parseOpcional(valor, nomeCampo, erros) {
        if (valor === null || valor === undefined || valor === '') {
            return null;
        }
        var num = Number(valor);
        if (!Number.isFinite(num) || num < 0) {
            erros.push('O campo "' + nomeCampo + '" deve ser um número igual ou maior que zero.');
            return null;
        }
        return Math.floor(num);
    }

    function parseObrigatorio(valor, nomeCampo, erros, padrao) {
        if (valor === null || valor === undefined || valor === '') {
            return padrao;
        }
        var num = Number(valor);
        if (!Number.isFinite(num) || num < 0) {
            erros.push('O campo "' + nomeCampo + '" não pode ser negativo ou inválido.');
            return padrao;
        }
        return Math.floor(num);
    }

    function menorNaoNulo(a, b) {
        if (a !== null && b !== null) {
            return Math.min(a, b);
        }
        return a !== null ? a : b;
    }

    function determinarOrigemLimite(manual, provedor) {
        if (manual === null && provedor === null) {
            return 'nao_configurado';
        }
        if (manual !== null && provedor !== null) {
            if (manual < provedor) {
                return 'manual';
            }
            if (provedor < manual) {
                return 'provedor';
            }
            return 'manual_e_provedor';
        }
        return manual !== null ? 'manual' : 'provedor';
    }

    function simularCotasComunicacao(bruto) {
        var input = bruto || {};
        var erros = [];
        var avisos = [];

        var limiteHoraManual = parseOpcional(input.limiteHoraManual, 'Limite horário manual', erros);
        var limiteHoraProvedor = parseOpcional(input.limiteHoraProvedor, 'Limite horário informado pelo provedor', erros);
        var limiteDiaManual = parseOpcional(input.limiteDiaManual, 'Limite diário manual', erros);
        var limiteDiaProvedor = parseOpcional(input.limiteDiaProvedor, 'Limite diário informado pelo provedor', erros);
        var reservaPrioritaria = parseObrigatorio(input.reservaPrioritaria, 'Reserva Prioritária', erros, 0);

        var consumoComum60m = parseObrigatorio(input.consumoComum60m, 'Consumo comum (60 min)', erros, 0);
        var consumoEspecial60m = parseObrigatorio(input.consumoEspecial60m, 'Consumo especial (60 min)', erros, 0);
        var consumoEnviando60m = parseObrigatorio(input.consumoEnviando60m, 'Mensagens ENVIANDO (60 min)', erros, 0);
        var consumoIncerto60m = parseObrigatorio(input.consumoIncerto60m, 'Mensagens INCERTO (60 min)', erros, 0);
        var consumoDiarioTotal = parseObrigatorio(input.consumoDiarioTotal, 'Consumo diário UTC', erros, 0);

        var provedorPrincipal = input.provedorPrincipal === 'smtp' ? 'smtp' : 'sendpulse';
        var secundarioDisponivel = Boolean(input.secundarioDisponivel);
        var situacoesValidas = ['normal', 'cota_externa', 'circuito_conectividade', 'bloqueio_ip'];
        var situacaoSendPulse = situacoesValidas.indexOf(input.situacaoSendPulse) >= 0 ? input.situacaoSendPulse : 'normal';

        if (erros.length > 0) {
            return {
                valido: false,
                erros: erros,
                avisos: [],
                consumoHoraTotal: 0,
                consumoDiarioTotal: consumoDiarioTotal,
                limiteHoraEfetivo: null,
                limiteDiaEfetivo: null,
                origemLimiteHora: 'invalido',
                origemLimiteDia: 'invalido',
                reservaConfigurada: reservaPrioritaria,
                reservaEfetiva: 0,
                saldoHora: null,
                saldoDia: null,
                capacidadeGeral: null,
                capacidadeComum: null,
                vagasReservadas: 0,
                controleLocalAtivo: false,
                decisaoComum: { status: 'Erro de validação', provedor: '-', elegivel: false, failover: false, motivo: erros[0] },
                decisaoEspecial: { status: 'Erro de validação', provedor: '-', elegivel: false, failover: false, motivo: erros[0] },
                orientacao: 'Corrija os valores inválidos antes de interpretar a disponibilidade da fila.'
            };
        }

        var limiteHoraEfetivo = menorNaoNulo(limiteHoraManual, limiteHoraProvedor);
        var limiteDiaEfetivo = menorNaoNulo(limiteDiaManual, limiteDiaProvedor);
        var origemLimiteHora = determinarOrigemLimite(limiteHoraManual, limiteHoraProvedor);
        var origemLimiteDia = determinarOrigemLimite(limiteDiaManual, limiteDiaProvedor);

        var consumoHoraTotal = consumoComum60m + consumoEspecial60m + consumoEnviando60m + consumoIncerto60m;

        if (consumoDiarioTotal < consumoHoraTotal) {
            avisos.push('Consumo diário UTC menor que o consumo da janela de 60 minutos — situação possível logo após a virada diária UTC (20h00 em Manaus).');
        }

        var reservaEfetiva = limiteHoraEfetivo !== null ? Math.min(reservaPrioritaria, limiteHoraEfetivo) : reservaPrioritaria;
        if (limiteHoraEfetivo !== null && reservaPrioritaria > limiteHoraEfetivo) {
            avisos.push('A Reserva Prioritária (' + reservaPrioritaria + ') supera o limite horário efetivo (' + limiteHoraEfetivo + '); a reserva efetiva fica limitada a ' + reservaEfetiva + '.');
        }
        if (limiteDiaEfetivo !== null && limiteHoraEfetivo !== null && limiteDiaEfetivo < limiteHoraEfetivo) {
            avisos.push('O limite diário efetivo (' + limiteDiaEfetivo + ') é menor que o limite horário efetivo (' + limiteHoraEfetivo + '); o saldo diário prevalece como teto.');
        }

        var saldoHora = limiteHoraEfetivo !== null ? Math.max(0, limiteHoraEfetivo - consumoHoraTotal) : null;
        var saldoDia = limiteDiaEfetivo !== null ? Math.max(0, limiteDiaEfetivo - consumoDiarioTotal) : null;

        var controleLocalAtivo = (saldoHora !== null || saldoDia !== null);
        var capacidadeGeral = menorNaoNulo(saldoHora, saldoDia);
        var capacidadeComum = null;
        var vagasReservadas = 0;

        if (controleLocalAtivo) {
            var saldoHoraSemReserva = saldoHora !== null ? Math.max(0, saldoHora - reservaEfetiva) : null;
            capacidadeComum = menorNaoNulo(saldoHoraSemReserva, saldoDia);
            vagasReservadas = Math.max(0, capacidadeGeral - capacidadeComum);
        } else {
            avisos.push('Nenhum limite local (horário ou diário) foi informado: o controle operacional local fica inativo, mas o provedor externo continua aplicando suas próprias cotas.');
        }

        var decisaoComum;
        var decisaoEspecial;
        var orientacao;

        if (provedorPrincipal === 'smtp') {
            decisaoComum = {
                status: 'Elegível via SMTP Padrão',
                provedor: 'SMTP Padrão (principal)',
                elegivel: true,
                failover: false,
                motivo: 'SMTP Padrão ativo como principal; não é bloqueado pelas cotas locais do SendPulse, mas respeita os limites do servidor SMTP externo.'
            };
            decisaoEspecial = {
                status: 'Elegível via SMTP Padrão',
                provedor: 'SMTP Padrão (principal)',
                elegivel: true,
                failover: false,
                motivo: 'Fluxos especiais também seguem diretamente pelo SMTP principal quando elegíveis.'
            };
            orientacao = 'Com SMTP Padrão como principal, acompanhe eventuais falhas de entrega junto ao servidor institucional; SendPulse secundário só atua em falhas transitórias elegíveis do SMTP.';
        } else if (situacaoSendPulse === 'bloqueio_ip') {
            decisaoComum = {
                status: 'Retida (PENDENTE)',
                provedor: 'Bloqueio estrutural (suspensão 300s)',
                elegivel: false,
                failover: false,
                motivo: 'Erro estrutural de IP não autorizado bloqueia o SendPulse e impede failover automático para o SMTP secundário.'
            };
            decisaoEspecial = {
                status: 'Retida (PENDENTE)',
                provedor: 'Bloqueio estrutural (suspensão 300s)',
                elegivel: false,
                failover: false,
                motivo: 'Nem mensagens especiais elegíveis à reserva acionam failover durante bloqueio de IP.'
            };
            orientacao = 'Regularize a autorização de IP no painel do SendPulse e execute Testar Conexão nas Configurações antes de processar a fila.';
        } else if (situacaoSendPulse === 'circuito_conectividade' || situacaoSendPulse === 'cota_externa') {
            var causaSusp = situacaoSendPulse === 'circuito_conectividade'
                ? 'Circuito aberto por 3 falhas de conectividade em 180s (suspensão temporária de 60s).'
                : 'Cota externa excedida informada pelo SendPulse (suspensão temporária de 15 a 20 min).';
            if (secundarioDisponivel) {
                decisaoComum = {
                    status: 'Elegível por contingência',
                    provedor: 'SMTP Padrão (secundário)',
                    elegivel: true,
                    failover: true,
                    motivo: causaSusp + ' Contingência para SMTP secundário autorizada.'
                };
                decisaoEspecial = {
                    status: 'Elegível por contingência',
                    provedor: 'SMTP Padrão (secundário)',
                    elegivel: true,
                    failover: true,
                    motivo: causaSusp + ' Mensagens especiais seguem pelo SMTP secundário sem aguardar o fim da suspensão.'
                };
                orientacao = 'Monitore o histórico de failover enquanto o SendPulse estiver suspenso; lembre que o SMTP secundário utiliza a própria identidade de remetente configurada no AREMAN.';
            } else {
                decisaoComum = {
                    status: 'Retida (PENDENTE)',
                    provedor: 'Sem secundário disponível',
                    elegivel: false,
                    failover: false,
                    motivo: causaSusp + ' Não há provedor secundário ativo para contingência.'
                };
                decisaoEspecial = {
                    status: 'Retida (PENDENTE)',
                    provedor: 'Sem secundário disponível',
                    elegivel: false,
                    failover: false,
                    motivo: causaSusp + ' Sem SMTP secundário operacional, a mensagem aguarda retomada automática.'
                };
                orientacao = 'Aguarde o fim da suspensão ou verifique se o provedor secundário deve ser ativado conforme autorização operacional.';
            }
        } else if (!controleLocalAtivo) {
            decisaoComum = {
                status: 'Elegível via SendPulse (sem limite local)',
                provedor: 'SendPulse (principal)',
                elegivel: true,
                failover: false,
                motivo: 'Controle local desativado; elegível no sistema, sujeito a prioridade, agendamento e limites externos do provedor.'
            };
            decisaoEspecial = {
                status: 'Elegível via SendPulse (sem limite local)',
                provedor: 'SendPulse (principal)',
                elegivel: true,
                failover: false,
                motivo: 'Controle local desativado; fluxo especial segue diretamente se elegível.'
            };
            orientacao = 'Defina limites operacionais e execute Sincronizar Limites para habilitar a Reserva Prioritária contra picos de campanhas.';
        } else if (capacidadeGeral === 0) {
            var motivoZero = saldoDia === 0
                ? 'Limite diário UTC esgotado (0/dia): bloqueia capacidade comum e também a Reserva Prioritária.'
                : 'Cota horária totalmente esgotada (inclusive todas as vagas da Reserva Prioritária).';
            if (secundarioDisponivel) {
                decisaoComum = {
                    status: 'Elegível por contingência',
                    provedor: 'SMTP Padrão (secundário)',
                    elegivel: true,
                    failover: true,
                    motivo: motivoZero + ' SMTP secundário assume por contingência.'
                };
                decisaoEspecial = {
                    status: 'Elegível por contingência',
                    provedor: 'SMTP Padrão (secundário)',
                    elegivel: true,
                    failover: true,
                    motivo: motivoZero + ' SMTP secundário assume também as mensagens especiais elegíveis.'
                };
                orientacao = 'Com cota geral zerada, o failover preserva o escoamento desde que o SMTP secundário tenha limite externo compatível.';
            } else {
                decisaoComum = {
                    status: 'Retida (PENDENTE)',
                    provedor: 'SendPulse sem saldo (sem SMTP)',
                    elegivel: false,
                    failover: false,
                    motivo: motivoZero + ' Sem provedor secundário ativo.'
                };
                decisaoEspecial = {
                    status: 'Retida (PENDENTE)',
                    provedor: 'SendPulse sem saldo (sem SMTP)',
                    elegivel: false,
                    failover: false,
                    motivo: motivoZero + ' Sem provedor secundário ativo.'
                };
                orientacao = saldoDia === 0
                    ? 'Aguarde a renovação diária UTC (20h00 em Manaus) ou ative um provedor secundário operacional.'
                    : 'Aguarde a liberação da janela móvel de 60 minutos conforme registros mais antigos completarem 1 hora.';
            }
        } else if (capacidadeComum === 0 && vagasReservadas > 0) {
            decisaoComum = {
                status: 'Retida (PENDENTE) — Reserva protegida',
                provedor: 'SendPulse (aguarda cota comum)',
                elegivel: false,
                failover: false,
                motivo: 'Capacidade comum esgotada (0 vagas); apenas a Reserva Prioritária resta disponível. O SMTP secundário NÃO assume apenas porque a cota comum zerou.'
            };
            decisaoEspecial = {
                status: 'Elegível via Reserva Prioritária',
                provedor: 'SendPulse (principal — Reserva)',
                elegivel: true,
                failover: false,
                motivo: vagasReservadas + ' vaga(s) reservada(s) disponível(is) exclusivamente para verificação de e-mail, recuperação de senha e 2FA administrativo.'
            };
            orientacao = 'Comportamento esperado de proteção: campanhas e alertas comuns (incluindo alertas críticos sem elegibilidade à reserva) aguardam vaga comum enquanto códigos de autenticação continuam fluindo.';
        } else {
            decisaoComum = {
                status: 'Elegível via SendPulse',
                provedor: 'SendPulse (principal)',
                elegivel: true,
                failover: false,
                motivo: capacidadeComum + ' vaga(s) comum(ns) disponível(is) na combinação entre janela de 60 min e saldo diário UTC.'
            };
            decisaoEspecial = {
                status: 'Elegível via SendPulse',
                provedor: 'SendPulse (principal)',
                elegivel: true,
                failover: false,
                motivo: capacidadeGeral + ' vaga(s) total(is) disponível(is); fluxos especiais permanecem prioritários na fila.'
            };
            orientacao = 'Capacidade disponível dentro da normalidade. A seleção efetiva de cada registro ainda respeita prioridade, agendamento e travas de concorrência.';
        }

        return {
            valido: true,
            erros: [],
            avisos: avisos,
            consumoHoraTotal: consumoHoraTotal,
            consumoDiarioTotal: consumoDiarioTotal,
            limiteHoraEfetivo: limiteHoraEfetivo,
            limiteDiaEfetivo: limiteDiaEfetivo,
            origemLimiteHora: origemLimiteHora,
            origemLimiteDia: origemLimiteDia,
            reservaConfigurada: reservaPrioritaria,
            reservaEfetiva: reservaEfetiva,
            saldoHora: saldoHora,
            saldoDia: saldoDia,
            capacidadeGeral: capacidadeGeral,
            capacidadeComum: capacidadeComum,
            vagasReservadas: vagasReservadas,
            controleLocalAtivo: controleLocalAtivo,
            decisaoComum: decisaoComum,
            decisaoEspecial: decisaoEspecial,
            orientacao: orientacao
        };
    }

    function escapeHtml(txt) {
        return String(txt)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function renderCampoNumero(id, label, valor, dica) {
        var valStr = (valor === null || valor === undefined) ? '' : String(valor);
        return '<div class="areman-sim-field">' +
            '<label for="' + id + '">' + escapeHtml(label) + '</label>' +
            '<input type="number" min="0" step="1" id="' + id + '" data-sim-field="' + id + '" value="' + escapeHtml(valStr) + '" placeholder="Não configurado">' +
            (dica ? '<small>' + escapeHtml(dica) + '</small>' : '') +
            '</div>';
    }

    function montarSimuladorNoContainer(container) {
        if (!container || container.dataset.simMounted === '1') {
            return;
        }
        container.dataset.simMounted = '1';

        var state = Object.assign({}, CENARIOS_PRONTOS[0].entrada);
        var activePresetId = CENARIOS_PRONTOS[0].id;

        container.innerHTML =
            '<div class="areman-sim-cotas" role="region" aria-label="Simulador didático de cotas e contingência de e-mails">' +
            '  <div class="areman-sim-cotas__banner">' +
            '    <strong>Simulador didático — não altera as configurações reais do AREMAN.</strong>' +
            '    <span>Valores como 50/h, 800/dia e reserva de 10 são exemplos ilustrativos parametrizáveis. A elegibilidade efetiva de cada mensagem na fila também depende de prioridade, data/hora agendada e lock de processamento.</span>' +
            '  </div>' +
            '  <div class="areman-sim-cotas__presets">' +
            '    <div class="areman-sim-cotas__section-title">Cenários prontos para demonstração (12 casos)</div>' +
            '    <div class="areman-sim-cotas__preset-grid" data-sim-presets></div>' +
            '  </div>' +
            '  <div class="areman-sim-cotas__layout">' +
            '    <div class="areman-sim-cotas__inputs" data-sim-inputs></div>' +
            '    <div class="areman-sim-cotas__output" data-sim-output aria-live="polite"></div>' +
            '  </div>' +
            '</div>';

        var presetsWrap = container.querySelector('[data-sim-presets]');
        var inputsWrap = container.querySelector('[data-sim-inputs]');
        var outputWrap = container.querySelector('[data-sim-output]');

        CENARIOS_PRONTOS.forEach(function (cenario) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'areman-sim-preset-btn';
            btn.dataset.presetId = cenario.id;
            btn.textContent = cenario.titulo;
            btn.title = cenario.descricao;
            btn.addEventListener('click', function () {
                activePresetId = cenario.id;
                state = Object.assign({}, cenario.entrada);
                renderInputs();
                atualizarSaida();
                destacarPreset();
            });
            presetsWrap.appendChild(btn);
        });

        function destacarPreset() {
            var btns = presetsWrap.querySelectorAll('.areman-sim-preset-btn');
            btns.forEach(function (b) {
                b.classList.toggle('is-active', b.dataset.presetId === activePresetId);
            });
        }

        function renderInputs() {
            inputsWrap.innerHTML =
                '<div class="areman-sim-group">' +
                '  <div class="areman-sim-cotas__section-title">1. Limites configurados e Reserva Prioritária</div>' +
                '  <div class="areman-sim-grid">' +
                renderCampoNumero('limiteHoraManual', 'Limite horário manual', state.limiteHoraManual, 'Ex.: 50') +
                renderCampoNumero('limiteHoraProvedor', 'Limite horário (provedor)', state.limiteHoraProvedor, 'Sincronizado') +
                renderCampoNumero('limiteDiaManual', 'Limite diário manual (UTC)', state.limiteDiaManual, 'Ex.: 800') +
                renderCampoNumero('limiteDiaProvedor', 'Limite diário (provedor)', state.limiteDiaProvedor, 'Sincronizado') +
                renderCampoNumero('reservaPrioritaria', 'Reserva Prioritária', state.reservaPrioritaria, 'Vagas horárias protegidas') +
                '  </div>' +
                '</div>' +
                '<div class="areman-sim-group">' +
                '  <div class="areman-sim-cotas__section-title">2. Consumo local registrado</div>' +
                '  <div class="areman-sim-grid">' +
                renderCampoNumero('consumoComum60m', 'Comuns aceitos (60 min)', state.consumoComum60m, 'Subconjunto comum') +
                renderCampoNumero('consumoEspecial60m', 'Especiais aceitos (60 min)', state.consumoEspecial60m, 'Subconjunto reserva') +
                renderCampoNumero('consumoEnviando60m', 'Em ENVIANDO (60 min)', state.consumoEnviando60m, 'Ocupam cota horária') +
                renderCampoNumero('consumoIncerto60m', 'Com INCERTO (60 min)', state.consumoIncerto60m, 'Ocupam cota horária') +
                renderCampoNumero('consumoDiarioTotal', 'Consumo diário (dia UTC)', state.consumoDiarioTotal, 'Zera às 20h00 Manaus') +
                '  </div>' +
                '</div>' +
                '<div class="areman-sim-group">' +
                '  <div class="areman-sim-cotas__section-title">3. Topologia de provedores e estado do SendPulse</div>' +
                '  <div class="areman-sim-grid">' +
                '    <div class="areman-sim-field">' +
                '      <label for="sim-principal">Provedor principal</label>' +
                '      <select id="sim-principal" data-sim-field="provedorPrincipal">' +
                '        <option value="sendpulse"' + (state.provedorPrincipal === 'sendpulse' ? ' selected' : '') + '>SendPulse (principal)</option>' +
                '        <option value="smtp"' + (state.provedorPrincipal === 'smtp' ? ' selected' : '') + '>SMTP Padrão (principal)</option>' +
                '      </select>' +
                '    </div>' +
                '    <div class="areman-sim-field">' +
                '      <label for="sim-situacao">Situação do SendPulse</label>' +
                '      <select id="sim-situacao" data-sim-field="situacaoSendPulse">' +
                '        <option value="normal"' + (state.situacaoSendPulse === 'normal' ? ' selected' : '') + '>Operacional normal</option>' +
                '        <option value="cota_externa"' + (state.situacaoSendPulse === 'cota_externa' ? ' selected' : '') + '>Cota externa excedida</option>' +
                '        <option value="circuito_conectividade"' + (state.situacaoSendPulse === 'circuito_conectividade' ? ' selected' : '') + '>Circuito aberto (conectividade 60s)</option>' +
                '        <option value="bloqueio_ip"' + (state.situacaoSendPulse === 'bloqueio_ip' ? ' selected' : '') + '>Bloqueio de IP (suspensão 300s)</option>' +
                '      </select>' +
                '    </div>' +
                '    <div class="areman-sim-field areman-sim-field--check">' +
                '      <label><input type="checkbox" data-sim-field="secundarioDisponivel"' + (state.secundarioDisponivel ? ' checked' : '') + '> Provedor secundário ativo e disponível</label>' +
                '    </div>' +
                '  </div>' +
                '</div>';

            inputsWrap.querySelectorAll('[data-sim-field]').forEach(function (el) {
                var eventName = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input';
                el.addEventListener(eventName, function () {
                    activePresetId = '';
                    destacarPreset();
                    var key = el.dataset.simField;
                    if (el.type === 'checkbox') {
                        state[key] = el.checked;
                    } else if (el.type === 'number') {
                        state[key] = el.value === '' ? null : el.value;
                    } else {
                        state[key] = el.value;
                    }
                    atualizarSaida();
                });
            });
        }

        function atualizarSaida() {
            var res = simularCotasComunicacao(state);
            var html = '';

            if (!res.valido) {
                html += '<div class="areman-sim-alert areman-sim-alert--error"><strong>Entrada inválida:</strong><ul>' +
                    res.erros.map(function (e) { return '<li>' + escapeHtml(e) + '</li>'; }).join('') +
                    '</ul></div>';
            }

            if (res.avisos.length > 0) {
                html += '<div class="areman-sim-alert areman-sim-alert--warn"><strong>Observações operacionais:</strong><ul>' +
                    res.avisos.map(function (a) { return '<li>' + escapeHtml(a) + '</li>'; }).join('') +
                    '</ul></div>';
            }

            var capGeralTxt = res.capacidadeGeral === null ? 'Sem teto local' : String(res.capacidadeGeral);
            var capComumTxt = res.capacidadeComum === null ? 'Sem teto local' : String(res.capacidadeComum);
            var limHoraTxt = res.limiteHoraEfetivo === null ? 'N/D' : (res.limiteHoraEfetivo + '/h (' + res.origemLimiteHora + ')');
            var limDiaTxt = res.limiteDiaEfetivo === null ? 'N/D' : (res.limiteDiaEfetivo + '/dia (' + res.origemLimiteDia + ')');

            html +=
                '<div class="areman-sim-kpis">' +
                '  <div class="areman-sim-kpi"><span>Consumo 60 min</span><strong>' + escapeHtml(res.consumoHoraTotal) + '</strong><small>Limite: ' + escapeHtml(limHoraTxt) + '</small></div>' +
                '  <div class="areman-sim-kpi"><span>Consumo dia UTC</span><strong>' + escapeHtml(res.consumoDiarioTotal) + '</strong><small>Limite: ' + escapeHtml(limDiaTxt) + '</small></div>' +
                '  <div class="areman-sim-kpi"><span>Capacidade geral</span><strong>' + escapeHtml(capGeralTxt) + '</strong><small>Menor saldo entre 60m e dia</small></div>' +
                '  <div class="areman-sim-kpi"><span>Capacidade comum</span><strong>' + escapeHtml(capComumTxt) + '</strong><small>Reservadas: ' + escapeHtml(res.vagasReservadas) + ' (efetiva ' + escapeHtml(res.reservaEfetiva) + ')</small></div>' +
                '</div>' +
                '<div class="areman-sim-decisions">' +
                '  <div class="areman-sim-decision ' + (res.decisaoComum.elegivel ? 'is-ok' : 'is-wait') + '">' +
                '    <div class="areman-sim-decision__head"><span>Mensagens Comuns</span><strong>' + escapeHtml(res.decisaoComum.status) + '</strong></div>' +
                '    <p><strong>Provedor:</strong> ' + escapeHtml(res.decisaoComum.provedor) + '</p>' +
                '    <p><strong>Contingência (failover):</strong> ' + (res.decisaoComum.failover ? 'Acionada' : 'Não acionada') + '</p>' +
                '    <p>' + escapeHtml(res.decisaoComum.motivo) + '</p>' +
                '  </div>' +
                '  <div class="areman-sim-decision ' + (res.decisaoEspecial.elegivel ? 'is-ok' : 'is-wait') + '">' +
                '    <div class="areman-sim-decision__head"><span>Mensagens Especiais (Reserva)</span><strong>' + escapeHtml(res.decisaoEspecial.status) + '</strong></div>' +
                '    <p><strong>Provedor:</strong> ' + escapeHtml(res.decisaoEspecial.provedor) + '</p>' +
                '    <p><strong>Contingência (failover):</strong> ' + (res.decisaoEspecial.failover ? 'Acionada' : 'Não acionada') + '</p>' +
                '    <p>' + escapeHtml(res.decisaoEspecial.motivo) + '</p>' +
                '  </div>' +
                '</div>' +
                '<div class="areman-sim-note">' +
                '  <strong>Orientação operacional:</strong> ' + escapeHtml(res.orientacao) +
                '  <br><small>Observação: alertas de segurança sem elegibilidade à reserva (como notificação de alteração de e-mail do candidato) têm prioridade CRÍTICA na ordenação, mas utilizam a capacidade comum nesta análise.</small>' +
                '</div>';

            outputWrap.innerHTML = html;
        }

        renderInputs();
        destacarPreset();
        atualizarSaida();
    }

    function iniciarTodosSimuladores() {
        if (typeof document === 'undefined') {
            return;
        }
        var alvos = document.querySelectorAll('[data-simulador-cotas]');
        alvos.forEach(function (el) {
            montarSimuladorNoContainer(el);
        });
    }

    var api = {
        CENARIOS_PRONTOS: CENARIOS_PRONTOS,
        simularCotasComunicacao: simularCotasComunicacao,
        montarSimuladorNoContainer: montarSimuladorNoContainer,
        iniciarTodosSimuladores: iniciarTodosSimuladores
    };

    if (typeof window !== 'undefined') {
        window.AremanSimuladorCotas = api;
        if (typeof document !== 'undefined') {
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', iniciarTodosSimuladores);
            } else {
                iniciarTodosSimuladores();
            }
        }
        if (window.document$ && typeof window.document$.subscribe === 'function') {
            window.document$.subscribe(function () {
                setTimeout(iniciarTodosSimuladores, 30);
            });
        }
    }

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = api;
    }
})();
