#!/usr/bin/env node
/**
 * Testes automatizados do Manual AREMAN:
 * 1. Executa adaptador-tela.js em sandbox isolada (CEP local, upload local, detalhes de pagamento e leitura de mensagem sem rede).
 * 2. Verifica que TODOS os <iframe src="..."> em site/**\/*.html resolvem para telas reais existentes.
 * 3. Verifica que cada tela em site/telas/candidato/*.html usa app.css oficial, Alpine local e adaptador local sem vazamentos.
 * 4. Verifica o índice de pesquisa completo da Área do Candidato e ausência de caminhos absolutos quebráveis.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SITE = path.join(ROOT, 'site');

// 1. Testar adaptador-tela.js em VM isolada
const adapterCode = fs.readFileSync(path.join(ROOT, 'docs/assets/telas/adaptador-tela.js'), 'utf8');
const sandbox = {
  console,
  setTimeout: (fn) => { fn(); return 1; },
  document: {
    documentElement: { getAttribute: () => 'cadastro.html', scrollHeight: 800 },
    body: { scrollHeight: 800 },
    addEventListener: () => {},
    querySelectorAll: () => [],
    querySelector: () => null,
    getElementById: () => null
  }
};
sandbox.window = sandbox;
sandbox.window.parent = sandbox.window;
sandbox.window.addEventListener = () => {};

vm.createContext(sandbox);
vm.runInContext(adapterCode, sandbox);

assert.equal(typeof sandbox.window.__aremanDemoFetch, 'function', '__aremanDemoFetch deve estar disponível');
assert.equal(typeof sandbox.window.__aremanDemoXhr, 'function', '__aremanDemoXhr deve estar disponível');

// Testa consulta de CEP 100% local (sem rede)
const cepResp = await sandbox.window.__aremanDemoFetch('demo://viacep/69057000/json/');
const cepJson = await cepResp.json();
assert.equal(cepJson.bairro, 'Adrianópolis', 'CEP fictício 69057-000 deve resolver localmente');

// Testa detalhes de pagamento e abertura de mensagem 100% locais
const pagResp = await sandbox.window.__aremanDemoFetch('demo://pagamentos/detalhes');
const pagJson = await pagResp.json();
assert.equal(pagJson.inscricao.protocolo, 'INS-2026-DEMO01', 'Detalhes de pagamento devem retornar protocolo fictício');

const msgResp = await sandbox.window.__aremanDemoFetch('demo://mensagens/abrir');
const msgJson = await msgResp.json();
assert.equal(msgJson.ok, true, 'Leitura de mensagem demonstrativa deve responder localmente');

// Testa upload simulado 100% local
const xhr = sandbox.window.__aremanDemoXhr();
let loaded = false;
xhr.addEventListener('load', () => { loaded = true; });
xhr.send(null);
assert.equal(loaded, true, 'Upload simulado deve concluir sem chamada de rede');
assert.equal(JSON.parse(xhr.responseText).sucesso, true);

// Testa operações locais da Área do Avaliador (sem rede)
const avItemResp = await sandbox.window.__aremanDemoFetch('demo://avaliador/item/2/avaliar', {
  body: { get: (k) => ({ decisao: 'VALIDO', nota_atribuida: '2.50', parecer: 'Comprovante válido.' }[k] || '') }
});
const avItemJson = await avItemResp.json();
assert.equal(avItemJson.sucesso, true, 'Avaliação de item curricular deve responder localmente');
assert.equal(avItemJson.item.nota_efetiva_formatada, '2,50', 'Nota curricular deve usar 2 casas decimais');

const avInvResp = await sandbox.window.__aremanDemoFetch('demo://avaliador/item/2/avaliar', {
  body: { get: (k) => ({ decisao: 'INVALIDO', nota_atribuida: '0', parecer: '' }[k] || '') }
});
assert.equal(avInvResp.ok, false, 'Invalidação sem parecer obrigatório deve retornar erro 422');

const avFinResp = await sandbox.window.__aremanDemoFetch('demo://avaliador/finalizar');
const avFinJson = await avFinResp.json();
assert.equal(avFinJson.avaliacao.status_avaliacao, 'CONCLUIDA', 'Finalização demonstrativa deve consolidar ficha');

// Testa operações locais do Painel Administrativo (sem rede)
const admProcResp = await sandbox.window.__aremanDemoFetch('#demo/admin/processos');
const admProcJson = await admProcResp.json();
assert.equal(admProcJson.sucesso, true, 'Wizard administrativo deve responder localmente sem rede');
assert.equal(admProcJson.processo_id, 901, 'Wizard administrativo deve retornar ID demonstrativo');

const admPagResp = await sandbox.window.__aremanDemoFetch('#demo/admin/pagamentos');
const admPagJson = await admPagResp.json();
assert.equal(admPagJson.status, 'PAGO', 'Conciliação demonstrativa deve responder localmente');

const admMemResp = await sandbox.window.__aremanDemoFetch('#demo/admin/apuracoes/itens/1/memoria');
const admMemJson = await admMemResp.json();
assert.equal(admMemJson.item.nota_final, '8,86', 'Memória de cálculo demonstrativa deve retornar nota consistente 8,86');

const admDadosResp = await sandbox.window.__aremanDemoFetch('#demo/admin/apuracoes/processos/1099/dados');
const admDadosJson = await admDadosResp.json();
assert.equal(admDadosJson.ok, true, 'Carregamento de dados do processo para apuração deve responder localmente');
assert.ok(Array.isArray(admDadosJson.editais) && admDadosJson.editais.length >= 1, 'Dados do processo devem listar editais');

const admSimResp = await sandbox.window.__aremanDemoFetch('#demo/admin/apuracoes/simular', {
  method: 'POST',
  body: JSON.stringify({
    nota_teorica: 88,
    escala_teorica: 100,
    nota_curricular: 9.5,
    escala_curricular: 10,
    bonificacao_percentual: 10,
    bonificacao_forma: 'POR_FASE',
    regras: {
      peso_teorico: 90,
      peso_curricular: 10,
      modo_normalizacao: 'PROPORCIONAL_10',
      momento_arredondamento: 'APENAS_FINAL',
      modo_arredondamento: 'HALF_UP',
      casas_decimais_exibicao: 2,
      politica_teto: 'VALOR_FIXO',
      teto_valor_fixo: 10
    }
  })
});
const admSimJson = await admSimResp.json();
assert.equal(admSimJson.ok, true, 'Simulador demonstrativo deve responder localmente');
assert.equal(admSimJson.simulacao.nota_apresentacao, '9,76', 'Simulador deve calcular e formatar em pt-BR (8,87 * 1,10 = 9,757 -> 9,76)');

// Bateria de paridade matemática validada contra App\Services\Apuracao\ApuracaoCalculadoraService (BCMath PHP)
const cenariosParidadePhp = [
  {
    nome: '01_sem_bonus_90_10_prop10',
    payload: { nota_teorica: 90, escala_teorica: 100, nota_curricular: 7.75, escala_curricular: 10, regras: { peso_teorico: 90, peso_curricular: 10, modo_normalizacao: 'PROPORCIONAL_10', momento_arredondamento: 'APENAS_FINAL', modo_arredondamento: 'HALF_UP', precisao_classificacao: 2, politica_teto: 'SEM_LIMITE', aplicar_bonificacoes: false } },
    esperado: { nota_final: '8.8800', total_bonificacao: '0.000000' }
  },
  {
    nome: '02_bonus_10_por_fase_sem_limite',
    payload: { nota_teorica: 90, escala_teorica: 100, nota_curricular: 7.75, escala_curricular: 10, bonificacao_percentual: 10, bonificacao_forma: 'POR_FASE', regras: { peso_teorico: 90, peso_curricular: 10, modo_normalizacao: 'PROPORCIONAL_10', momento_arredondamento: 'APENAS_FINAL', modo_arredondamento: 'HALF_UP', precisao_classificacao: 2, politica_teto: 'SEM_LIMITE', aplicar_bonificacoes: true } },
    esperado: { nota_final: '9.7600', total_bonificacao: '0.887500' }
  },
  {
    nome: '03_bonus_10_nota_final_sem_limite',
    payload: { nota_teorica: 90, escala_teorica: 100, nota_curricular: 7.75, escala_curricular: 10, bonificacao_percentual: 10, bonificacao_forma: 'NOTA_FINAL', regras: { peso_teorico: 90, peso_curricular: 10, modo_normalizacao: 'PROPORCIONAL_10', momento_arredondamento: 'APENAS_FINAL', modo_arredondamento: 'HALF_UP', precisao_classificacao: 2, politica_teto: 'SEM_LIMITE', aplicar_bonificacoes: true } },
    esperado: { nota_final: '9.7600', total_bonificacao: '0.887500' }
  },
  {
    nome: '04_bonus_10_teto_limitar_escala',
    payload: { nota_teorica: 96, escala_teorica: 100, nota_curricular: 9.5, escala_curricular: 10, bonificacao_percentual: 10, bonificacao_forma: 'NOTA_FINAL', regras: { peso_teorico: 90, peso_curricular: 10, modo_normalizacao: 'PROPORCIONAL_10', momento_arredondamento: 'APENAS_FINAL', modo_arredondamento: 'HALF_UP', precisao_classificacao: 2, politica_teto: 'LIMITAR_ESCALA', aplicar_bonificacoes: true } },
    esperado: { nota_final: '10.0000', total_bonificacao: '0.959000' }
  },
  {
    nome: '05_bonus_10_teto_valor_fixo_9_50',
    payload: { nota_teorica: 96, escala_teorica: 100, nota_curricular: 9.5, escala_curricular: 10, bonificacao_percentual: 10, bonificacao_forma: 'NOTA_FINAL', regras: { peso_teorico: 90, peso_curricular: 10, modo_normalizacao: 'PROPORCIONAL_10', momento_arredondamento: 'APENAS_FINAL', modo_arredondamento: 'HALF_UP', precisao_classificacao: 2, politica_teto: 'VALOR_FIXO', teto_valor_fixo: 9.5, aplicar_bonificacoes: true } },
    esperado: { nota_final: '9.5000', total_bonificacao: '0.959000' }
  },
  {
    nome: '06_bonus_acumulavel_10_mais_5',
    payload: { nota_teorica: 80, escala_teorica: 100, nota_curricular: 8.0, escala_curricular: 10, bonificacoes: [{ percentual: 10, forma: 'NOTA_FINAL', acumulavel: true }, { percentual: 5, forma: 'NOTA_FINAL', acumulavel: true }], regras: { peso_teorico: 90, peso_curricular: 10, modo_normalizacao: 'PROPORCIONAL_10', momento_arredondamento: 'APENAS_FINAL', modo_arredondamento: 'HALF_UP', precisao_classificacao: 2, politica_teto: 'SEM_LIMITE', aplicar_bonificacoes: true } },
    esperado: { nota_final: '9.2000', total_bonificacao: '1.200000' }
  },
  {
    nome: '07_bonus_nao_acumulavel_10_e_5',
    payload: { nota_teorica: 80, escala_teorica: 100, nota_curricular: 8.0, escala_curricular: 10, bonificacoes: [{ percentual: 10, forma: 'NOTA_FINAL', acumulavel: false }, { percentual: 5, forma: 'NOTA_FINAL', acumulavel: false }], regras: { peso_teorico: 90, peso_curricular: 10, modo_normalizacao: 'PROPORCIONAL_10', momento_arredondamento: 'APENAS_FINAL', modo_arredondamento: 'HALF_UP', precisao_classificacao: 2, politica_teto: 'SEM_LIMITE', aplicar_bonificacoes: true } },
    esperado: { nota_final: '8.8000', total_bonificacao: '0.800000' }
  },
  {
    nome: '08_norm_nenhuma_pesos_70_30',
    payload: { nota_teorica: 80, escala_teorica: 100, nota_curricular: 60, escala_curricular: 100, regras: { peso_teorico: 70, peso_curricular: 30, modo_normalizacao: 'NENHUMA', momento_arredondamento: 'APENAS_FINAL', modo_arredondamento: 'HALF_UP', precisao_classificacao: 2, politica_teto: 'SEM_LIMITE', aplicar_bonificacoes: false } },
    esperado: { nota_final: '74.0000', total_bonificacao: '0.000000' }
  },
  {
    nome: '09_norm_prop100_pesos_80_20',
    payload: { nota_teorica: 85, escala_teorica: 100, nota_curricular: 7.5, escala_curricular: 10, regras: { peso_teorico: 80, peso_curricular: 20, modo_normalizacao: 'PROPORCIONAL_100', momento_arredondamento: 'APENAS_FINAL', modo_arredondamento: 'HALF_UP', precisao_classificacao: 2, politica_teto: 'SEM_LIMITE', aplicar_bonificacoes: false } },
    esperado: { nota_final: '83.0000', total_bonificacao: '0.000000' }
  },
  {
    nome: '10_arredondamento_truncate',
    payload: { nota_teorica: 83, escala_teorica: 100, nota_curricular: 7.77, escala_curricular: 10, regras: { peso_teorico: 90, peso_curricular: 10, modo_normalizacao: 'PROPORCIONAL_10', momento_arredondamento: 'APENAS_FINAL', modo_arredondamento: 'TRUNCATE', precisao_classificacao: 2, politica_teto: 'SEM_LIMITE', aplicar_bonificacoes: false } },
    esperado: { nota_final: '8.2400', total_bonificacao: '0.000000' }
  },
  {
    nome: '11_arredondamento_half_up',
    payload: { nota_teorica: 83, escala_teorica: 100, nota_curricular: 7.77, escala_curricular: 10, regras: { peso_teorico: 90, peso_curricular: 10, modo_normalizacao: 'PROPORCIONAL_10', momento_arredondamento: 'APENAS_FINAL', modo_arredondamento: 'HALF_UP', precisao_classificacao: 2, politica_teto: 'SEM_LIMITE', aplicar_bonificacoes: false } },
    esperado: { nota_final: '8.2500', total_bonificacao: '0.000000' }
  },
  {
    nome: '12_momento_por_etapa_half_up',
    payload: { nota_teorica: 83.33, escala_teorica: 100, nota_curricular: 7.77, escala_curricular: 10, bonificacao_percentual: 10, bonificacao_forma: 'POR_FASE', regras: { peso_teorico: 90, peso_curricular: 10, modo_normalizacao: 'PROPORCIONAL_10', momento_arredondamento: 'POR_ETAPA', modo_arredondamento: 'HALF_UP', casas_decimais_calculo: 2, precisao_classificacao: 2, politica_teto: 'SEM_LIMITE', aplicar_bonificacoes: true } },
    esperado: { nota_final: '9.1100', total_bonificacao: '0.830000' }
  },
  {
    nome: '13_ausencia_curricular_null',
    payload: { nota_teorica: 85, escala_teorica: 100, nota_curricular: null, escala_curricular: 10, regras: { peso_teorico: 90, peso_curricular: 10, modo_normalizacao: 'PROPORCIONAL_10', momento_arredondamento: 'APENAS_FINAL', modo_arredondamento: 'HALF_UP', precisao_classificacao: 2, politica_teto: 'SEM_LIMITE', aplicar_bonificacoes: false } },
    esperado: { nota_final: null, total_bonificacao: '0.000000' }
  }
];

for (const cen of cenariosParidadePhp) {
  const r = await sandbox.window.__aremanDemoFetch('#demo/admin/apuracoes/simular', {
    method: 'POST',
    body: JSON.stringify(cen.payload)
  });
  const j = await r.json();
  assert.equal(j.ok, true, `Cenário ${cen.nome}: simulador deve responder ok=true`);
  assert.equal(j.simulacao.nota_final, cen.esperado.nota_final, `Cenário ${cen.nome}: nota_final deve coincidir com PHP BCMath`);
  assert.equal(j.simulacao.total_bonificacao, cen.esperado.total_bonificacao, `Cenário ${cen.nome}: total_bonificacao deve coincidir com PHP BCMath`);
}

const admValResp = await sandbox.window.__aremanDemoFetch('#demo/admin/apuracoes/validar', {
  method: 'POST',
  body: JSON.stringify({
    regras: {
      peso_teorico: 90,
      peso_curricular: 10,
      politica_teto: 'VALOR_FIXO',
      arredondamento_confirmado: true,
      desempate_confirmado: true,
      criterios_desempate: ['MAIOR_NOTA_TEORICA'],
      regras_provisorias: false
    }
  })
});
const admValJson = await admValResp.json();
assert.equal(admValJson.ok, true, 'Validação diagnóstica demonstrativa deve responder localmente');
assert.equal(admValJson.diagnostico.grupos.length, 7, 'Diagnóstico da apuração deve retornar os 7 grupos oficiais');
assert.equal(admValJson.diagnostico.pode_processar_provisorio, true, 'Diagnóstico deve liberar processamento provisório com pesos = 100%');
assert.equal(admValJson.diagnostico.pode_fechar_definitivo, true, 'Diagnóstico deve liberar fechamento definitivo quando regras estão confirmadas');

// Testa roteador local interligando telas administrativas e do portal público
assert.equal(sandbox.window.__aremanResolveDemoRoute('#demo/admin/candidatos/1400'), '../administrador/admin-candidato-detalhe.html');
assert.equal(sandbox.window.__aremanResolveDemoRoute('#demo/admin/inscricoes/1474'), '../administrador/admin-inscricao-detalhe.html');
assert.equal(sandbox.window.__aremanResolveDemoRoute('#demo/admin/apuracoes?aba=notas'), '../administrador/admin-apuracoes-notas.html');
assert.equal(sandbox.window.__aremanResolveDemoRoute('#demo/processos/1095'), '../portal/portal-processo-detalhe.html');

// 2. Auditar todos os HTML compilados em site/ e validar resolução de iframes
const htmlFiles = [];
function walkHtml(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
walkHtml(SITE);

let iframeCount = 0;
const telasCandidatoDir = path.join(SITE, 'telas', 'candidato');
const telasAvaliadorDir = path.join(SITE, 'telas', 'avaliador');
const telasAdminDir = path.join(SITE, 'telas', 'administrador');
const telasPortalDir = path.join(SITE, 'telas', 'portal');
const telasCandidatoFiles = fs.readdirSync(telasCandidatoDir).filter((f) => f.endsWith('.html'));
const telasAvaliadorFiles = fs.readdirSync(telasAvaliadorDir).filter((f) => f.endsWith('.html'));
const telasAdminFiles = fs.readdirSync(telasAdminDir).filter((f) => f.endsWith('.html'));
const telasPortalFiles = fs.readdirSync(telasPortalDir).filter((f) => f.endsWith('.html'));
assert.ok(telasCandidatoFiles.length >= 46, `Esperadas >= 46 telas do candidato reproduzidas (encontradas: ${telasCandidatoFiles.length})`);
assert.ok(telasAvaliadorFiles.length >= 16, `Esperadas >= 16 telas do avaliador reproduzidas (encontradas: ${telasAvaliadorFiles.length})`);
assert.ok(telasAdminFiles.length >= 37, `Esperadas >= 37 telas do administrador reproduzidas (encontradas: ${telasAdminFiles.length})`);
assert.ok(telasPortalFiles.length >= 10, `Esperadas >= 10 telas do portal público reproduzidas (encontradas: ${telasPortalFiles.length})`);

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const is404 = path.basename(file) === '404.html';
  if (!is404) {
    assert.ok(!/(?:href|src)="\/(?:assets|telas)\//.test(html), `Path absoluto de raiz encontrado em ${file}`);
  }

  const isTela = file.startsWith(telasCandidatoDir) || file.startsWith(telasAvaliadorDir) || file.startsWith(telasAdminDir) || file.startsWith(telasPortalDir);
  if (isTela) {
    assert.ok(html.includes('../../assets/sistema/app.css'), `Tela ${path.basename(file)} deve carregar app.css oficial`);
    assert.ok(html.includes('../../assets/telas/adaptador-tela.js'), `Tela ${path.basename(file)} deve carregar adaptador-tela.js`);
    assert.ok(html.includes('../../assets/js/vendor/alpine.min.js'), `Tela ${path.basename(file)} deve carregar Alpine local`);
    assert.ok(!/browser-logger-active|name="_token"|recaptcha/i.test(html), `Tela ${path.basename(file)} não pode conter tokens ou scripts privados`);
    assert.ok(!/http:\\?\/\\?\/localhost/i.test(html), `Tela ${path.basename(file)} não pode conter URLs localhost residuais`);
    assert.ok(!/abrirVisualizador\(\s*['"]#/i.test(html), `Tela ${path.basename(file)} não pode passar âncora '#' para abrirVisualizador`);

    const pdfMatches = [...html.matchAll(/['"](\.\.\/\.\.\/assets\/documentos-demo\/[^'"]+\.pdf)['"]/g)];
    for (const pm of pdfMatches) {
      const pdfResolved = path.resolve(path.dirname(file), pm[1]);
      assert.ok(fs.existsSync(pdfResolved), `PDF demonstrativo ausente referenciado em ${path.basename(file)}: ${pm[1]}`);
    }
    if (file.includes('banca-ficha-')) {
      assert.ok(html.includes('../../assets/js/vendor/pdf.min.js'), `Ficha ${path.basename(file)} deve referenciar pdf.min.js local`);
      assert.ok(html.includes('../../assets/js/vendor/pdf.worker.min.js'), `Ficha ${path.basename(file)} deve referenciar pdf.worker.min.js local`);
    }
  } else {
    const matches = [...html.matchAll(/<iframe[^>]+src="([^"]+)"/g)];
    for (const m of matches) {
      iframeCount++;
      const cleanSrc = m[1].split('?')[0].split('#')[0];
      const resolved = path.resolve(path.dirname(file), cleanSrc);
      assert.ok(fs.existsSync(resolved), `Iframe quebrado em ${file}: ${m[1]} -> ${resolved}`);
    }
  }
}

assert.ok(iframeCount >= 62, `Esperados >= 62 iframes integrados nas páginas (encontrados: ${iframeCount})`);

// 3. Validar índice de busca do MkDocs
const searchIndexPath = path.join(SITE, 'search', 'search_index.json');
assert.ok(fs.existsSync(searchIndexPath), 'Índice de busca deve existir');
const searchData = JSON.parse(fs.readFileSync(searchIndexPath, 'utf8'));
const allText = searchData.docs.map((d) => `${d.title} ${d.text}`).join(' ').toLowerCase();
for (const termo of [
  'isenção', 'cotas', 'boleto', 'comprovante', 'bonificações', 'reescolha', 'pagbank',
  'pendências', 'avaliação curricular', 'recursos', 'chamado', 'cartão-resposta',
  'segurança', 'solução de problemas', 'homologada', 'estornado', 'comprovação complementar',
  'primeiro acesso', 'vinculação administrativa', 'declaração complementar', 'retificada', 'reavaliação',
  'autenticidade', 'visão consolidada', 'prazo de solicitação de isenção encerrado', 'e-mails e notificações', 'substituir',
  'avaliador de banca', 'avaliador de recursos', 'analista de recursos', 'reserva exclusiva', 'modo somente consulta',
  'heteroidentificação', 'parecer técnico', 'decisão formal', 'efeitos da decisão', 'convocação presencial', 'revisão pós-finalização',
  'motor de compensação', 'inteligência gerencial', 'central de relatórios', 'publicações oficiais', 'backup externo', 'tipos de documentos',
  'retirada segura', 'modo de assistência', 'auditoria', 'lock_version', 'bcmath', 'desatualizada',
  'procedimentos administrativos', 'atribuição administrativa de isenção', 'modelos sugeridos de resposta',
  'faixa de avisos', 'central de ajuda', 'inscrições em breve', 'política de privacidade', 'navegação pelo celular',
  'reserva prioritária', 'circuit breaker', 'resultado incerto', 'webhook', 'simulador didático'
]) {
  assert.ok(allText.includes(termo), `Termo '${termo}' deve estar indexado na pesquisa`);
}

// 4. Testes unitários do Simulador Didático de Cotas (paridade com ProcessadorFilaEmailsService)
const simCotasCode = fs.readFileSync(path.join(ROOT, 'docs/assets/js/simulador-cotas-comunicacao.js'), 'utf8');
const simCtx = { console };
simCtx.window = simCtx;
vm.runInNewContext(simCotasCode, simCtx);
const { simularCotasComunicacao, CENARIOS_PRONTOS } = simCtx.AremanSimuladorCotas;

assert.equal(CENARIOS_PRONTOS.length, 12, 'Devem existir exatamente 12 cenários prontos no simulador');
for (const c of CENARIOS_PRONTOS) {
  const rc = simularCotasComunicacao(c.entrada);
  assert.equal(rc.valido, true, `Preset '${c.id}' deve ser válido`);
}

// T1-T2: Menor limite efetivo entre manual e provedor (nos dois sentidos)
const rMenManual = simularCotasComunicacao({ limiteHoraManual: 40, limiteHoraProvedor: 60, limiteDiaManual: 900, limiteDiaProvedor: 700, reservaPrioritaria: 10 });
assert.equal(rMenManual.limiteHoraEfetivo, 40);
assert.equal(rMenManual.origemLimiteHora, 'manual');
assert.equal(rMenManual.limiteDiaEfetivo, 700);
assert.equal(rMenManual.origemLimiteDia, 'provedor');

// T3: Limites ausentes
const rSemLimites = simularCotasComunicacao({ limiteHoraManual: null, limiteHoraProvedor: null, limiteDiaManual: null, limiteDiaProvedor: null, reservaPrioritaria: 10, consumoComum60m: 5 });
assert.equal(rSemLimites.controleLocalAtivo, false);
assert.equal(rSemLimites.capacidadeGeral, null);
assert.ok(rSemLimites.avisos.some((a) => /inativo/i.test(a)));

// T4: Reserva = 0
const rResZero = simularCotasComunicacao({ limiteHoraManual: 50, limiteDiaManual: 800, reservaPrioritaria: 0, consumoComum60m: 10, consumoDiarioTotal: 10 });
assert.equal(rResZero.capacidadeComum, 40);
assert.equal(rResZero.capacidadeGeral, 40);
assert.equal(rResZero.vagasReservadas, 0);

// T5: Reserva > limite horário efetivo
const rResMaior = simularCotasComunicacao({ limiteHoraManual: 20, limiteDiaManual: 100, reservaPrioritaria: 30, consumoComum60m: 0, consumoDiarioTotal: 0 });
assert.equal(rResMaior.reservaEfetiva, 20);
assert.equal(rResMaior.capacidadeComum, 0);
assert.equal(rResMaior.vagasReservadas, 20);
assert.ok(rResMaior.avisos.some((a) => /supera o limite/i.test(a)));

// T6: Capacidade comum esgotada com reserva restante (sem failover para SMTP)
const rComumZero = simularCotasComunicacao(CENARIOS_PRONTOS[1].entrada);
assert.equal(rComumZero.capacidadeComum, 0);
assert.equal(rComumZero.vagasReservadas, 10);
assert.equal(rComumZero.decisaoComum.elegivel, false);
assert.equal(rComumZero.decisaoComum.failover, false);
assert.equal(rComumZero.decisaoEspecial.elegivel, true);

// T7: Cota horária total esgotada com SMTP secundário ativo
const rGeralZeroSmtp = simularCotasComunicacao(CENARIOS_PRONTOS[2].entrada);
assert.equal(rGeralZeroSmtp.capacidadeGeral, 0);
assert.equal(rGeralZeroSmtp.decisaoComum.failover, true);
assert.equal(rGeralZeroSmtp.decisaoEspecial.failover, true);

// T8: Cota horária esgotada sem SMTP secundário
const rGeralZeroSem = simularCotasComunicacao(CENARIOS_PRONTOS[3].entrada);
assert.equal(rGeralZeroSem.capacidadeGeral, 0);
assert.equal(rGeralZeroSem.decisaoComum.elegivel, false);
assert.equal(rGeralZeroSem.decisaoEspecial.elegivel, false);
assert.equal(rGeralZeroSem.decisaoComum.failover, false);

// T9: Limite diário UTC esgotado trava reserva também
const rDiaZero = simularCotasComunicacao(CENARIOS_PRONTOS[4].entrada);
assert.equal(rDiaZero.saldoDia, 0);
assert.equal(rDiaZero.capacidadeGeral, 0);
assert.equal(rDiaZero.vagasReservadas, 0);
assert.equal(rDiaZero.decisaoEspecial.failover, true);

// T10: Mensagens especiais reduzem reserva (40 + 6 de 50 => 4 vagas reservadas)
const rResRed = simularCotasComunicacao(CENARIOS_PRONTOS[5].entrada);
assert.equal(rResRed.capacidadeGeral, 4);
assert.equal(rResRed.vagasReservadas, 4);

// T11: ENVIANDO e INCERTO ocupam cota sem dupla contagem
const rEnvInc = simularCotasComunicacao(CENARIOS_PRONTOS[6].entrada);
assert.equal(rEnvInc.consumoHoraTotal, 40);
assert.equal(rEnvInc.capacidadeComum, 0);
assert.equal(rEnvInc.vagasReservadas, 10);

// T12: Recuperação janela 11h16 corrigida (3 restantes na janela => 47 geral, 37 comuns, 10 reserva)
const rRec1116 = simularCotasComunicacao(CENARIOS_PRONTOS[11].entrada);
assert.equal(rRec1116.consumoHoraTotal, 3);
assert.equal(rRec1116.capacidadeGeral, 47);
assert.equal(rRec1116.capacidadeComum, 37);
assert.equal(rRec1116.vagasReservadas, 10);

// T13: Bloqueio de IP bloqueia failover mesmo com SMTP ativo
const rBloqIp = simularCotasComunicacao(CENARIOS_PRONTOS[9].entrada);
assert.equal(rBloqIp.decisaoComum.elegivel, false);
assert.equal(rBloqIp.decisaoComum.failover, false);
assert.equal(rBloqIp.decisaoEspecial.elegivel, false);
assert.equal(rBloqIp.decisaoEspecial.failover, false);

// T14-T15: Circuito aberto conectividade e cota externa permitem failover SMTP
assert.equal(simularCotasComunicacao(CENARIOS_PRONTOS[8].entrada).decisaoComum.failover, true);
assert.equal(simularCotasComunicacao(CENARIOS_PRONTOS[7].entrada).decisaoComum.failover, true);

// T16: SMTP principal
const rSmtpPrin = simularCotasComunicacao(CENARIOS_PRONTOS[10].entrada);
assert.equal(rSmtpPrin.decisaoComum.elegivel, true);
assert.match(rSmtpPrin.decisaoComum.provedor, /SMTP/i);

// T17-T18: Entradas negativas/inválidas e consistência sem dupla contagem após 20h00 UTC
const rInvalido = simularCotasComunicacao({ limiteHoraManual: -5, reservaPrioritaria: -1 });
assert.equal(rInvalido.valido, false);
assert.ok(rInvalido.erros.length >= 2);
const rPos20h = simularCotasComunicacao({ limiteHoraManual: 50, limiteDiaManual: 800, reservaPrioritaria: 10, consumoComum60m: 15, consumoEspecial60m: 0, consumoDiarioTotal: 0 });
assert.equal(rPos20h.valido, true);
assert.equal(rPos20h.capacidadeGeral, 35);
assert.equal(rPos20h.capacidadeComum, 25);

console.log(`OK — Testes concluídos: ${telasCandidatoFiles.length} telas candidato + ${telasAvaliadorFiles.length} telas avaliador + ${telasAdminFiles.length} telas administrador + ${telasPortalFiles.length} telas portal público sanitizadas, ${iframeCount} iframes resolvidos, ${searchData.docs.length} entradas no índice de busca + 18 asserções do Simulador de Cotas.`);
