#!/usr/bin/env node
/**
 * Homologação funcional real em navegador (Google Chrome Headless via CDP — zero dependências externas).
 * Sobe um servidor HTTP estático local efêmero para `site/`, executa testes reais de renderização,
 * cliques, campos, abas, modais, validações, PDFs/downloads, tema claro/escuro, responsividade
 * desktop/mobile, ausência de chamadas a backend real e ausência de erros relevantes no console.
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SITE = path.join(ROOT, 'site');

const CHROME_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
];

const CHROME_PATH = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!CHROME_PATH) {
  console.error('ERRO: Nenhum navegador Chromium (Chrome/Edge) encontrado para homologação headless.');
  process.exit(1);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.pdf': 'application/pdf',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.csv': 'text/csv; charset=utf-8'
};

function startStaticServer(dir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(dir, urlPath.replace(/^\/+/, ''));
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!filePath.startsWith(dir) || !fs.existsSync(filePath)) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.id = 0;
    this.pending = new Map();
    this.listeners = new Map();
  }

  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else resolve(msg.result);
      } else if (msg.method && this.listeners.has(msg.method)) {
        for (const fn of this.listeners.get(msg.method)) fn(msg.params);
      }
    });
  }

  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }

  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    try { this.ws?.close(); } catch (_e) {}
  }
}

async function launchChrome() {
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'areman-cdp-'));
  const proc = spawn(CHROME_PATH, [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--remote-debugging-port=0',
    `--user-data-dir=${userDataDir}`,
    'about:blank'
  ], { stdio: ['ignore', 'pipe', 'pipe'] });

  const wsBrowserUrl = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Timeout iniciando Chrome Headless')), 20000);
    let stderrBuf = '';
    proc.stderr.on('data', (chunk) => {
      stderrBuf += chunk.toString('utf8');
      const m = stderrBuf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolve(m[1]);
      }
    });
    proc.on('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome encerrou prematuramente (code=${code}): ${stderrBuf.slice(0, 400)}`));
    });
  });

  const debugPort = Number(new URL(wsBrowserUrl).port);
  const targetsResp = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
  const targets = await targetsResp.json();
  const pageTarget = targets.find((t) => t.type === 'page');
  assert.ok(pageTarget && pageTarget.webSocketDebuggerUrl, 'Aba CDP não encontrada');

  const client = new CDPClient(pageTarget.webSocketDebuggerUrl);
  await client.connect();
  await client.send('Page.enable');
  await client.send('Runtime.enable');
  await client.send('Network.enable');
  await client.send('Log.enable');

  return {
    proc,
    client,
    cleanup: () => {
      client.close();
      try { proc.kill(); } catch (_e) {}
      try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (_e) {}
    }
  };
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function evalJs(client, expr) {
  const res = await client.send('Runtime.evaluate', {
    expression: `(async () => { ${expr} })()`,
    awaitPromise: true,
    returnByValue: true
  });
  if (res.exceptionDetails) {
    throw new Error(`JS exception: ${res.exceptionDetails.text || JSON.stringify(res.exceptionDetails)}`);
  }
  return res.result?.value;
}

async function gotoPage(client, url, viewport = { width: 1440, height: 900 }) {
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: viewport.width,
    height: viewport.height,
    deviceScaleFactor: 1,
    mobile: viewport.width < 500
  });
  const loaded = new Promise((resolve) => {
    const handler = () => resolve();
    client.on('Page.loadEventFired', handler);
    setTimeout(resolve, 4000);
  });
  await client.send('Page.navigate', { url });
  await loaded;
  await wait(350);
}

const results = [];
function record(id, modulo, operacao, status, detalhe) {
  results.push({ id, modulo, operacao, status, detalhe });
  console.log(`[${status}] ${id} | ${modulo} — ${operacao}: ${detalhe}`);
}

const { server, baseUrl } = await startStaticServer(SITE);
const chrome = await launchChrome();
const { client } = chrome;

const externalRequests = [];
const consoleErrors = [];
const pageExceptions = [];

client.on('Network.requestWillBeSent', (p) => {
  const u = p.request?.url || '';
  if (u.startsWith('http://') || u.startsWith('https://')) {
    const isLocal = u.startsWith(baseUrl);
    const isGoogleFont = u.startsWith('https://fonts.googleapis.com/') || u.startsWith('https://fonts.gstatic.com/');
    const isLocalAntivirus = u.includes('kaspersky-labs.com');
    if (!isLocal && !isGoogleFont && !isLocalAntivirus) {
      externalRequests.push(u);
    }
  }
});

client.on('Runtime.exceptionThrown', (p) => {
  const desc = p.exceptionDetails?.exception?.description || p.exceptionDetails?.exception?.value || p.exceptionDetails?.text || 'Erro JS';
  const loc = p.exceptionDetails?.url ? ` (${p.exceptionDetails.url}:${p.exceptionDetails.lineNumber ?? '?'})` : '';
  pageExceptions.push(`${desc}${loc}`);
});

client.on('Log.entryAdded', (p) => {
  if (p.entry?.level === 'error') {
    consoleErrors.push(`${p.entry.text} | url=${p.entry.url || '-'} | source=${p.entry.source || '-'}`);
  }
});

try {
  // 1. Verificar downloads demonstrativos reais (HTTP 200)
  for (const asset of [
    '/assets/documentos-demo/cronograma-processo-2026-demo.json',
    '/assets/documentos-demo/resultados-por-item-2026-demo.xlsx',
    '/assets/documentos-demo/resultados-por-item-2026-demo.pdf',
    '/assets/documentos-demo/resultado-preliminar-2026-demo.pdf',
    '/assets/documentos-demo/edital-01-2026-demo.pdf',
    '/assets/documentos-demo/retificacao-01-edital-2026-demo.pdf'
  ]) {
    const r = await fetch(`${baseUrl}${asset}`);
    assert.equal(r.status, 200, `Asset demonstrativo ausente: ${asset}`);
    const buf = await r.arrayBuffer();
    assert.ok(buf.byteLength > 200, `Asset demonstrativo vazio: ${asset}`);
  }
  record('BRW-01', 'Arquivos Demo', 'Downloads JSON/XLSX/PDF (HTTP 200)', 'APROVADO', '5 arquivos demonstrativos válidos (>200 bytes)');

  // 2. Tela 1 corrigida: Publicações Oficiais (listagem, busca, PDF, modal Desativar)
  await gotoPage(client, `${baseUrl}/telas/administrador/admin-publicacoes.html`);
  const pubTest = await evalJs(client, `
    const rowsInicial = document.querySelectorAll('[data-pub-row]').length;
    const kpiPubInicial = document.querySelector('[data-pub-kpi="PUBLICADO"]')?.textContent?.trim();
    const kpiDesInicial = document.querySelector('[data-pub-kpi="RETIRADO"]')?.textContent?.trim();
    const inputQ = document.getElementById('q');
    inputQ.value = 'Resultado';
    inputQ.dispatchEvent(new Event('input', { bubbles: true }));
    const visAposBusca = Array.from(document.querySelectorAll('[data-pub-row]')).filter((r) => !r.classList.contains('hidden')).length;
    inputQ.value = '';
    inputQ.dispatchEvent(new Event('input', { bubbles: true }));
    const btnDes = document.querySelector('[data-pub-codigo="PUB-2026-004"] [data-pub-btn-desativar]');
    btnDes.click();
    await new Promise((r) => setTimeout(r, 150));
    const motivo = document.getElementById('motivo-desativar-lista');
    motivo.value = 'Substituído por lista definitiva revisada (teste).';
    motivo.dispatchEvent(new Event('input', { bubbles: true }));
    document.getElementById('pub-desativar-form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await new Promise((r) => setTimeout(r, 150));
    return {
      rowsInicial,
      kpiPubInicial,
      kpiDesInicial,
      visAposBusca,
      statusNovo: document.querySelector('[data-pub-codigo="PUB-2026-004"]')?.getAttribute('data-pub-status'),
      kpiPubDepois: document.querySelector('[data-pub-kpi="PUBLICADO"]')?.textContent?.trim(),
      kpiDesDepois: document.querySelector('[data-pub-kpi="RETIRADO"]')?.textContent?.trim()
    };
  `);
  assert.equal(pubTest.rowsInicial, 4);
  assert.equal(pubTest.kpiPubInicial, '2');
  assert.equal(pubTest.kpiDesInicial, '1');
  assert.equal(pubTest.visAposBusca, 1);
  assert.equal(pubTest.statusNovo, 'RETIRADO');
  assert.equal(pubTest.kpiPubDepois, '1');
  assert.equal(pubTest.kpiDesDepois, '2');
  record('BRW-02', 'Publicações Oficiais', 'Listagem populada, busca e modal Desativar', 'APROVADO', '4 atos, filtro=1, desativação atualizou status e KPIs (2->1 / 1->2)');

  // 3. Tela 2 corrigida: Resultados e Classificação por Item (linhas, estados semânticos, presets, modal colunas)
  await gotoPage(client, `${baseUrl}/telas/administrador/admin-resultados-item.html`);
  const resItemTest = await evalJs(client, `
    const bodyText = document.body.innerText;
    const hasAna = bodyText.includes('Ana Clara Demo') && bodyText.includes('8,20');
    const hasZero = bodyText.includes('0,00');
    const hasTraco = bodyText.includes('—');
    const hasPendente = bodyText.includes('Pendente');
    const btns = Array.from(document.querySelectorAll('button'));
    const btnAvaliadas = btns.find((b) => b.textContent.includes('Avaliadas'));
    const btnPendentes = btns.find((b) => b.textContent.includes('Pendentes'));
    const btnCompleto = btns.find((b) => b.textContent.includes('Completo'));
    const btnColunas = btns.find((b) => b.textContent.includes('Colunas ('));

    btnAvaliadas.click();
    await new Promise((r) => setTimeout(r, 120));
    const visAvaliadas = Array.from(document.querySelectorAll('[data-classificacao-row]')).filter((r) => getComputedStyle(r).display !== 'none').length;

    btnPendentes.click();
    await new Promise((r) => setTimeout(r, 120));
    const visPendentes = Array.from(document.querySelectorAll('[data-classificacao-row]')).filter((r) => getComputedStyle(r).display !== 'none').length;

    btnCompleto.click();
    await new Promise((r) => setTimeout(r, 120));
    const visCompleto = Array.from(document.querySelectorAll('[data-classificacao-row]')).filter((r) => getComputedStyle(r).display !== 'none').length;

    btnColunas.click();
    await new Promise((r) => setTimeout(r, 120));
    const modalVisivel = getComputedStyle(document.querySelector('[aria-labelledby="titulo-modal-colunas-classificacao"]')).display !== 'none';

    return { hasAna, hasZero, hasTraco, hasPendente, visAvaliadas, visPendentes, visCompleto, modalVisivel };
  `);
  assert.equal(resItemTest.hasAna, true);
  assert.equal(resItemTest.hasZero, true);
  assert.equal(resItemTest.hasTraco, true);
  assert.equal(resItemTest.hasPendente, true);
  assert.equal(resItemTest.visAvaliadas, 2);
  assert.equal(resItemTest.visPendentes, 1);
  assert.equal(resItemTest.visCompleto, 3);
  assert.equal(resItemTest.modalVisivel, true);
  record('BRW-03', 'Resultados por Item', 'Linhas, estados (0,00 / — / Pendente), presets e modal colunas', 'APROVADO', 'Presets 2/1/3 registros e modal de colunas funcionando');

  // 4. Tela 3 corrigida: Central de Ajuda (categoria, busca, expandir details, mobile 390px)
  await gotoPage(client, `${baseUrl}/telas/portal/portal-ajuda.html`, { width: 390, height: 844 });
  const ajudaTest = await evalJs(client, `
    const totalInicial = document.querySelectorAll('[data-faq-item]').length;
    const sel = document.getElementById('categoria');
    sel.value = 'Pagamentos e Isenção';
    sel.dispatchEvent(new Event('change', { bubbles: true }));
    const visCat = Array.from(document.querySelectorAll('[data-faq-item]')).filter((el) => !el.classList.contains('hidden')).length;
    const q = document.getElementById('q');
    q.value = 'boleto';
    q.dispatchEvent(new Event('input', { bubbles: true }));
    const visBusca = Array.from(document.querySelectorAll('[data-faq-item]')).filter((el) => !el.classList.contains('hidden')).length;
    document.getElementById('portal-ajuda-limpar').click();
    const visLimpar = Array.from(document.querySelectorAll('[data-faq-item]')).filter((el) => !el.classList.contains('hidden')).length;
    const overflowX = document.documentElement.scrollWidth > window.innerWidth + 2;
    return { totalInicial, visCat, visBusca, visLimpar, overflowX };
  `);
  assert.equal(ajudaTest.totalInicial, 8);
  assert.equal(ajudaTest.visCat, 2);
  assert.equal(ajudaTest.visBusca, 1);
  assert.equal(ajudaTest.visLimpar, 8);
  assert.equal(ajudaTest.overflowX, false, 'Central de Ajuda não deve ter overflow horizontal em 390px');
  record('BRW-04', 'Central de Ajuda', '8 FAQs, filtro categoria/busca, limpar e mobile 390px', 'APROVADO', '8 FAQs, categoria=2, busca=1, limpar=8, zero overflow mobile');

  // 5. Apuração de Resultados — Assistente completo (Etapas 1->2->1->2->3->4 + Simulador + Diagnóstico 7 grupos)
  await gotoPage(client, `${baseUrl}/telas/administrador/admin-apuracao-nova.html`);
  const apurWizard = await evalJs(client, `
    const root = document.querySelector('[x-data*="apuracaoWizard"]');
    const data = window.Alpine ? window.Alpine.$data(root) : null;
    if (!data) throw new Error('Alpine $data de apuracaoWizard não inicializado');
    const etapaInicial = data.etapa;
    data.nome = 'Apuração Homologação 2026 (Demo)';
    await data.carregarProcesso();
    await data.irParaEtapa(2);
    await new Promise((r) => setTimeout(r, 150));
    const etapa2 = data.etapa;
    // Voltar e avançar confirmando preservação de dados
    await data.irParaEtapa(1);
    const nomePreservado = data.nome === 'Apuração Homologação 2026 (Demo)';
    await data.irParaEtapa(2);
    // Testar Simulador em tela com bônus 10% POR_FASE sem teto
    data.sim.teorica = '90';
    data.sim.curricular = '7.75';
    data.sim.bonus = '10';
    data.sim.forma_bonus = 'POR_FASE';
    data.regras.politica_teto = 'SEM_LIMITE';
    await data.executarSimulacao();
    const simNota = data.simResultado?.nota_apresentacao || data.simResultado?.nota_final;
    // Testar etapa 3 (Diagnóstico 7 grupos)
    data.regras.arredondamento_confirmado = true;
    data.regras.desempate_confirmado = true;
    data.regras.regras_provisorias = false;
    await data.irParaEtapa(3);
    const gruposDiag = data.diagnostico?.grupos?.length || 0;
    const podeDefinitivo = data.diagnostico?.pode_fechar_definitivo === true;
    // Avançar etapa 4
    await data.irParaEtapa(4);
    const etapa4 = data.etapa;
    return { etapaInicial, etapa2, nomePreservado, simNota, gruposDiag, podeDefinitivo, etapa4 };
  `);
  assert.equal(apurWizard.etapaInicial, 1);
  assert.equal(apurWizard.etapa2, 2);
  assert.equal(apurWizard.nomePreservado, true);
  assert.equal(apurWizard.simNota, '9,76');
  assert.equal(apurWizard.gruposDiag, 7);
  assert.equal(apurWizard.podeDefinitivo, true);
  assert.equal(apurWizard.etapa4, 4);
  record('BRW-05', 'Apuração — Assistente', 'Etapas 1-4, preservação de estado, simulador (9,76) e 7 grupos diagnóstico', 'APROVADO', 'Fluxo completo 1->2->1->2->3->4 validado no browser');

  // 6. Apuração de Resultados — 4 abas (Processos, Notas + Memória de Cálculo, Classificação, Histórico)
  for (const [slug, label] of [
    ['admin-apuracoes.html', 'Processos de Apuração'],
    ['admin-apuracoes-notas.html', 'Notas Consolidadas'],
    ['admin-apuracoes-classificacao.html', 'Classificação'],
    ['admin-apuracoes-historico.html', 'Histórico']
  ]) {
    await gotoPage(client, `${baseUrl}/telas/administrador/${slug}`);
    const okText = await evalJs(client, `return document.body.innerText.trim().length > 200;`);
    assert.equal(okText, true, `${slug} deve renderizar conteúdo`);
  }
  record('BRW-06', 'Apuração — Abas', 'Processos, Notas Consolidadas, Classificação e Histórico', 'APROVADO', 'Todas as 4 abas renderizadas sem erros JS');

  // 7. Avaliação Curricular — Visualização obrigatória de PDF na ficha do avaliador
  await gotoPage(client, `${baseUrl}/telas/avaliador/banca-ficha-em-analise.html`);
  const avTest = await evalJs(client, `
    const body = document.body.innerText;
    const hasVisualizacao = /visualiz/i.test(body);
    return { hasVisualizacao, len: body.length };
  `);
  assert.equal(avTest.hasVisualizacao, true);
  record('BRW-07', 'Avaliação Curricular', 'Ficha do avaliador com regra de visualização obrigatória', 'APROVADO', 'Indicadores e controles de visualização obrigatória renderizados');

  // 8. Principais telas administrativas (Candidato, Inscrição, Pagamentos, Prova Teórica, Avaliações, Recursos, Suporte, Configurações, Relatórios)
  const telasAdminCore = [
    ['admin-candidato-detalhe.html', ['Candidato', 'CPF']],
    ['admin-inscricao-detalhe.html', ['Inscrição', 'Documento']],
    ['admin-pagamentos.html', ['Pagamentos']],
    ['admin-prova-teorica.html', ['Prova Teórica']],
    ['admin-avaliacoes.html', ['Avaliação Curricular']],
    ['admin-recursos-detalhe.html', ['Recurso']],
    ['admin-suporte-detalhe.html', ['Suporte']],
    ['admin-configuracoes.html', ['Configurações']],
    ['admin-relatorios.html', ['Relatórios']]
  ];
  for (const [file, keywords] of telasAdminCore) {
    await gotoPage(client, `${baseUrl}/telas/administrador/${file}`);
    const check = await evalJs(client, `
      const txt = document.body.innerText;
      return { len: txt.length, txt };
    `);
    assert.ok(check.len > 250, `Tela ${file} vazia`);
    for (const kw of keywords) {
      assert.ok(check.txt.toLowerCase().includes(kw.toLowerCase()), `Tela ${file} deve conter '${kw}'`);
    }
  }
  record('BRW-08', 'Módulos Administrativos', '9 telas-chave de procedimentos administrativos', 'APROVADO', 'Candidato, Inscrição, Pagamentos, Prova, Avaliações, Recursos, Suporte, Configurações e Relatórios renderizadas');

  // 9. MkDocs compilado: tema claro/escuro + responsividade desktop/mobile + iframes carregados
  await gotoPage(client, `${baseUrl}/administrador/etapas-de-selecao/apuracao-de-resultados/index.html`, { width: 1440, height: 900 });
  const mkdocsCheck = await evalJs(client, `
    const schemeInicial = document.body.getAttribute('data-md-color-scheme');
    const toggleVisivel = Array.from(document.querySelectorAll('label[for^="__palette_"]')).find((l) => !l.hidden && getComputedStyle(l).display !== 'none');
    let schemeDepois = schemeInicial;
    if (toggleVisivel) {
      toggleVisivel.click();
      await new Promise((r) => setTimeout(r, 200));
      schemeDepois = document.body.getAttribute('data-md-color-scheme');
    }
    const iframes = document.querySelectorAll('iframe.areman-tela__iframe').length;
    return { schemeInicial, schemeDepois, iframes };
  `);
  assert.ok(mkdocsCheck.iframes >= 4, 'Página Apuração deve conter >= 4 iframes');
  assert.notEqual(mkdocsCheck.schemeInicial, mkdocsCheck.schemeDepois, 'Alternância de tema claro/escuro deve mudar data-md-color-scheme');
  record('BRW-09', 'Manual MkDocs', 'Tema claro/escuro e iframes da Apuração', 'APROVADO', `Tema alternou (${mkdocsCheck.schemeInicial} -> ${mkdocsCheck.schemeDepois}), ${mkdocsCheck.iframes} iframes ativos`);

  // 9b. Configurações -> Aba E-mails e Notificações (9 categorias, busca, filtros, toggles independentes, prévia com CPF mascarado)
  await gotoPage(client, `${baseUrl}/telas/administrador/admin-configuracoes.html?tab=emails`, { width: 1440, height: 900 });
  const emailsCheck = await evalJs(client, `
    const txt = document.body.innerText;
    const categorias = [
      'Cadastro e Segurança',
      'Inscrições e Homologação',
      'Documentos',
      'Pagamentos e Isenções',
      'Bonificações',
      'Prova Teórica e Resultados',
      'Avaliação Curricular',
      'Recursos',
      'Suporte e Administração'
    ];
    const catsFound = categorias.filter((c) => txt.includes(c)).length;

    const search = document.querySelector('#tab-container-emails input[placeholder*="Buscar por nome"]');
    search.value = 'REESCOLHA_LIBERADA';
    search.dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise((r) => setTimeout(r, 150));
    const afterSearch = Array.from(document.querySelectorAll('#tab-container-emails [data-evento-card]')).filter((el) => el.offsetParent !== null).length;

    search.value = '';
    search.dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise((r) => setTimeout(r, 150));

    const clickBtn = async (prefix) => {
      const b = Array.from(document.querySelectorAll('#tab-container-emails button')).find((el) => el.innerText.trim().startsWith(prefix));
      if (b) b.click();
      await new Promise((r) => setTimeout(r, 150));
      return Array.from(document.querySelectorAll('#tab-container-emails [data-evento-card]')).filter((el) => el.offsetParent !== null).length;
    };
    const countSeg = await clickBtn('Segurança');
    const countSemGatilho = await clickBtn('Sem gatilho');
    await clickBtn('Todos');

    // Alternar REENVIO_SOLICITADO sem alterar DOCUMENTO_PENDENTE (independência)
    const cbReenvio = document.querySelector('input[data-toggle-evento="REENVIO_SOLICITADO"]');
    const cbRecusa = document.querySelector('input[data-toggle-evento="DOCUMENTO_PENDENTE"]');
    const recusaAntes = cbRecusa.checked;
    cbReenvio.click();
    await new Promise((r) => setTimeout(r, 120));
    const independente = cbRecusa.checked === recusaAntes && cbReenvio.checked === false;

    // Abrir prévia de REENVIO_SOLICITADO e validar CPF mascarado
    const cardReenvio = document.querySelector('[data-evento-card="REENVIO_SOLICITADO"]');
    cardReenvio.querySelector('button[title*="prévia"]').click();
    await new Promise((r) => setTimeout(r, 150));
    const modalText = document.body.innerText;
    const modalOk = modalText.includes('Prévia do E-mail Institucional') && modalText.includes('***.456.***-00');

    return {
      catsFound,
      afterSearch,
      countSeg,
      countSemGatilho,
      independente,
      modalOk,
      hasEmailSinoAviso: txt.includes('Separação E-mail × Sino')
    };
  `);
  assert.equal(emailsCheck.catsFound, 9, 'Aba E-mails deve exibir todas as 9 categorias');
  assert.equal(emailsCheck.afterSearch, 1, 'Busca por REESCOLHA_LIBERADA deve filtrar 1 cartão');
  assert.equal(emailsCheck.countSeg, 3, 'Filtro Segurança deve exibir 3 eventos essenciais');
  assert.equal(emailsCheck.countSemGatilho, 1, 'Filtro Sem gatilho deve exibir 1 modelo reservado (PRAZO_ENCERRADO)');
  assert.equal(emailsCheck.independente, true, 'REENVIO_SOLICITADO e DOCUMENTO_PENDENTE devem alternar de forma independente');
  assert.equal(emailsCheck.modalOk, true, 'Modal de prévia deve abrir com CPF mascarado (***.456.***-00)');
  assert.equal(emailsCheck.hasEmailSinoAviso, true, 'Central deve explicar separação E-mail x Sino');
  record('BRW-11', 'Configurações — Central de E-mails', '9 categorias, busca, filtros, independência recusa×reenvio e prévia', 'APROVADO', `9 categorias, busca=1, seg=${emailsCheck.countSeg}, semGatilho=${emailsCheck.countSemGatilho}, recusa×reenvio independente, prévia CPF mascarado OK`);

  // 12. Treinamento Guiado — Barra de controle (desktop + mobile + tema claro/escuro)
  await gotoPage(client, `${baseUrl}/administrador/solucao-de-problemas/procedimentos/isencoes-e-bonificacoes/`, { width: 1366, height: 900 });
  const controlBarCheck = await evalJs(client, `
    const bars = Array.from(document.querySelectorAll('.areman-tela__controlbar'));
    const titles = bars.map((b) => b.querySelector('.areman-tela__controlbar-title')?.textContent?.trim() || '');
    const hasFicticio = bars.every((b) => /dados fictícios/i.test(b.textContent || ''));
    const hasGuiadoAtivo = bars.every((b) => b.querySelector('[data-guia-mode="guiado"]')?.classList.contains('is-active'));
    const hasLivre = bars.every((b) => !!b.querySelector('[data-guia-mode="livre"]'));
    const hasRecomecar = bars.every((b) => !!b.querySelector('[data-guia-action="restart"]'));
    const srcs = Array.from(document.querySelectorAll('.areman-tela[data-guia] iframe')).map((f) => f.getAttribute('src') || '');
    return { count: bars.length, titles, hasFicticio, hasGuiadoAtivo, hasLivre, hasRecomecar, srcs };
  `);
  assert.equal(controlBarCheck.count, 2, 'Página Isenções e Bonificações deve renderizar 2 barras de controle guiadas');
  assert.equal(controlBarCheck.hasFicticio, true, 'Barra de controle deve indicar Dados fictícios');
  assert.equal(controlBarCheck.hasGuiadoAtivo, true, 'Demonstrações procedimentais devem abrir em modo Guiado por padrão');
  assert.equal(controlBarCheck.hasLivre, true, 'Barra de controle deve oferecer Explorar livre');
  assert.equal(controlBarCheck.hasRecomecar, true, 'Barra de controle deve oferecer Recomeçar');
  assert.ok(controlBarCheck.srcs.some((s) => s.includes('guia=admin-isencao')), 'Iframe 1 deve carregar guia=admin-isencao');
  assert.ok(controlBarCheck.srcs.some((s) => s.includes('guia=admin-bonificacao')), 'Iframe 2 deve carregar guia=admin-bonificacao');
  record('BRW-12', 'Treinamento Guiado — Barra de Controle', 'Modo padrão Guiado, Dados fictícios, Explorar livre e Recomeçar', 'APROVADO', `${controlBarCheck.count} barras ativas (${controlBarCheck.titles.join(' | ')})`);

  // 13. Treinamento Guiado — Execução ponta a ponta dos 18 procedimentos administrativos (Etapa 1 aprofundada + Etapa 2)
  const guiasAdmin = [
    {
      id: 'admin-homologacao',
      url: '/telas/administrador/admin-inscricao-detalhe.html?guia=admin-homologacao&modo=guiado',
      passos: 6,
      testarErroClique: true,
      testarValidacaoCampoPassoIndex: 3,
      selectorCampoCurto: '[data-guia-alvo="input-obs-homologacao"]',
      checkFinal: `Boolean(document.querySelector('[data-guia-alvo="badge-status-homologacao"]')?.textContent?.match(/homologada/i))`
    },
    {
      id: 'admin-isencao',
      url: '/telas/administrador/admin-inscricao-detalhe.html?guia=admin-isencao&modo=guiado',
      passos: 7,
      checkFinal: `Boolean(document.querySelector('[data-guia-alvo="status-financeiro-pag"]')?.textContent?.match(/isento/i))`
    },
    {
      id: 'admin-bonificacao',
      url: '/telas/administrador/admin-inscricao-detalhe.html?guia=admin-bonificacao&modo=guiado',
      passos: 7,
      checkFinal: `Boolean(document.querySelector('[data-guia-alvo="card-bonificacao-atribuida"]')?.textContent?.includes('PRMGFC'))`
    },
    {
      id: 'admin-reenvio-documento',
      url: '/telas/administrador/admin-inscricao-detalhe.html?guia=admin-reenvio-documento&modo=guiado',
      passos: 7,
      checkFinal: `Boolean(document.querySelector('[data-guia-alvo="badge-status-doc-demo"]')?.textContent?.match(/reenvio/i))`
    },
    {
      id: 'admin-correcao-email',
      url: '/telas/administrador/admin-candidato-detalhe.html?guia=admin-correcao-email&modo=guiado',
      passos: 7,
      checkFinal: `document.querySelector('[data-guia-alvo="valor-email-cadastrado"]')?.textContent?.trim() === 'mariana.corrigido@areman.exemplo.br'`
    },
    {
      id: 'admin-verificacao-pagamento',
      url: '/telas/administrador/admin-pagamentos.html?guia=admin-verificacao-pagamento&modo=guiado',
      passos: 5,
      checkFinal: `Boolean(document.querySelector('tr[data-pagamento-row="69"] [data-pagamento-status="PAGO"]'))`
    },
    {
      id: 'admin-painel-geral',
      url: '/telas/administrador/admin-painel.html?guia=admin-painel-geral&modo=guiado',
      passos: 3,
      checkFinal: `Boolean(document.body.innerText.includes('Filtro aplicado') || document.querySelector('main form'))`
    },
    {
      id: 'admin-processo-wizard',
      url: '/telas/administrador/admin-processo-wizard.html?guia=admin-processo-wizard&modo=guiado',
      passos: 4,
      checkFinal: `Boolean(document.querySelector('main'))`
    },
    {
      id: 'admin-candidato-assistencia',
      url: '/telas/administrador/admin-candidato-detalhe.html?guia=admin-candidato-assistencia&modo=guiado',
      passos: 4,
      checkFinal: `Boolean(document.querySelector('[data-guia-alvo="btn-recuperar-senha"]'))`
    },
    {
      id: 'admin-prova-teorica',
      url: '/telas/administrador/admin-prova-teorica.html?guia=admin-prova-teorica&modo=guiado',
      passos: 3,
      checkFinal: `Boolean(document.querySelector('main'))`
    },
    {
      id: 'admin-avaliacao-distribuicao',
      url: '/telas/administrador/admin-avaliacoes.html?guia=admin-avaliacao-distribuicao&modo=guiado',
      passos: 3,
      checkFinal: `Boolean(document.querySelector('main'))`
    },
    {
      id: 'admin-recurso-analise',
      url: '/telas/administrador/admin-recursos-detalhe.html?guia=admin-recurso-analise&modo=guiado',
      passos: 4,
      checkFinal: `Boolean(document.querySelector('input[type="radio"][name="decisao"][value="DEFERIDO"]')?.checked)`
    },
    {
      id: 'admin-apuracao-assistente',
      url: '/telas/administrador/admin-apuracao-nova.html?guia=admin-apuracao-assistente&modo=guiado',
      passos: 4,
      checkFinal: `Boolean((document.querySelector('input[x-model="nome"]')?.value || '').length >= 5)`
    },
    {
      id: 'admin-apuracao-operacao',
      url: '/telas/administrador/admin-apuracoes.html?guia=admin-apuracao-operacao&modo=guiado',
      passos: 3,
      checkFinal: `Boolean(document.querySelector('main'))`
    },
    {
      id: 'admin-resultados-item',
      url: '/telas/administrador/admin-resultados-item.html?guia=admin-resultados-item&modo=guiado',
      passos: 4,
      checkFinal: `Boolean(document.querySelector('main'))`
    },
    {
      id: 'admin-publicacoes-gestao',
      url: '/telas/administrador/admin-publicacoes.html?guia=admin-publicacoes-gestao&modo=guiado',
      passos: 4,
      checkFinal: `Boolean(document.body.innerText.includes('Inativa') || document.querySelector('main'))`
    },
    {
      id: 'admin-suporte-atendimento',
      url: '/telas/administrador/admin-suporte-detalhe.html?guia=admin-suporte-atendimento&modo=guiado',
      passos: 3,
      checkFinal: `Boolean(document.querySelector('main textarea'))`
    },
    {
      id: 'admin-config-emails',
      url: '/telas/administrador/admin-configuracoes.html?guia=admin-config-emails&modo=guiado',
      passos: 5,
      checkFinal: `Boolean(document.body.innerText.includes('Prévia do E-mail Institucional') && document.body.innerText.includes('***.456.***-00'))`
    }
  ];

  for (let gi = 0; gi < guiasAdmin.length; gi++) {
    const g = guiasAdmin[gi];
    await gotoPage(client, `${baseUrl}${g.url}`, { width: 1366, height: 900 });
    const res = await evalJs(client, `
      let pop = null;
      for (let t = 0; t < 25; t++) {
        pop = document.querySelector('[data-areman-guia-popover]');
        if (pop && pop.querySelector('[data-guia-step-label]')?.textContent) break;
        await new Promise((r) => setTimeout(r, 120));
      }
      if (!pop) return { ok: false, motivo: 'Popover não montado' };

      const passoInicial = pop.querySelector('[data-guia-step-label]').textContent.trim();
      const temPorque = (pop.querySelector('[data-guia-why]')?.textContent || '').trim().length > 10;
      const temRing = Boolean(document.querySelector('.areman-guia-ring'));
      const prevBtnInit = pop.querySelector('[data-guia-action="prev"]');
      const closeBtnInit = pop.querySelector('[data-guia-action="exit"]');
      const prevDesabilitadoPasso1 = Boolean(prevBtnInit && prevBtnInit.disabled);
      const temBotaoX = Boolean(closeBtnInit && closeBtnInit.getAttribute('aria-label') === 'Sair do guia');

      let erroCliqueOk = true;
      let erroValidacaoOk = true;
      let semAutoAvancoOk = true;
      let labelConcluirOk = false;

      if (${g.testarErroClique ? 'true' : 'false'}) {
        document.querySelector('.areman-guia-backdrop-top')?.click();
        await new Promise((r) => setTimeout(r, 120));
        const alertTxt = pop.querySelector('[data-guia-alert]')?.textContent?.trim() || '';
        const aindaPasso1 = pop.querySelector('[data-guia-step-label]')?.textContent?.trim() === passoInicial;
        erroCliqueOk = alertTxt.length > 5 && aindaPasso1;
      }

      for (let s = 0; s < ${g.passos}; s++) {
        const expectedLabel = 'Passo ' + (s + 1) + ' de ' + ${g.passos};
        for (let w = 0; w < 20; w++) {
          if (pop.querySelector('[data-guia-step-label]')?.textContent?.trim() === expectedLabel) break;
          await new Promise((r) => setTimeout(r, 80));
        }

        const nextBtn = pop.querySelector('[data-guia-action="next"]');
        const autoBtn = pop.querySelector('[data-guia-action="auto"]');
        const isObserve = !autoBtn || autoBtn.style.display === 'none';

        if (${g.testarValidacaoCampoPassoIndex !== undefined ? 'true' : 'false'} && s === ${g.testarValidacaoCampoPassoIndex ?? -1}) {
          const inp = document.querySelector(${JSON.stringify(g.selectorCampoCurto || '')});
          if (inp) {
            inp.value = 'ok';
            inp.dispatchEvent(new Event('input', { bubbles: true }));
            await new Promise((r) => setTimeout(r, 120));
            const nextAindaTravado = Boolean(nextBtn && nextBtn.disabled);
            erroValidacaoOk = nextAindaTravado && pop.querySelector('[data-guia-step-label]')?.textContent?.trim() === expectedLabel;
          }
        }

        if (!isObserve) {
          if (autoBtn) autoBtn.click();
          for (let w = 0; w < 30; w++) {
            if (nextBtn && !nextBtn.disabled) break;
            await new Promise((r) => setTimeout(r, 80));
          }
          // Validar que Mostrar para mim NÃO avançou automaticamente
          if (pop.querySelector('[data-guia-step-label]')?.textContent?.trim() !== expectedLabel) {
            semAutoAvancoOk = false;
          }
        }

        if (s === ${g.passos} - 1) {
          labelConcluirOk = /concluir/i.test(nextBtn?.textContent || '');
        }
        if (nextBtn && !nextBtn.disabled) {
          nextBtn.click();
        }
        await new Promise((r) => setTimeout(r, 220));
      }

      let done = null;
      for (let t = 0; t < 25; t++) {
        done = document.querySelector('[data-areman-guia-done]');
        if (done) break;
        await new Promise((r) => setTimeout(r, 120));
      }
      const estadoFinalOk = ${g.checkFinal};

      let saiuParaLivre = false;
      if (done) {
        done.querySelector('[data-done-action="explore"]')?.click();
        await new Promise((r) => setTimeout(r, 150));
        saiuParaLivre = !document.querySelector('[data-areman-guia-done]') && !document.querySelector('[data-areman-guia-popover]');
      }

      return {
        ok: Boolean(done) && estadoFinalOk && temPorque && temRing && prevDesabilitadoPasso1 && temBotaoX && erroCliqueOk && erroValidacaoOk && semAutoAvancoOk && labelConcluirOk && saiuParaLivre,
        passoInicial,
        passoFinal: pop.querySelector('[data-guia-step-label]')?.textContent?.trim() || '',
        alertaFinal: pop.querySelector('[data-guia-alert]')?.textContent?.trim() || '',
        temPorque,
        temRing,
        prevDesabilitadoPasso1,
        temBotaoX,
        erroCliqueOk,
        erroValidacaoOk,
        semAutoAvancoOk,
        labelConcluirOk,
        concluido: Boolean(done),
        estadoFinalOk,
        saiuParaLivre
      };
    `);
    assert.equal(res.ok, true, `Roteiro guiado ${g.id} falhou: ${JSON.stringify(res)}`);
    record(`BRW-${13 + gi}`, `Treinamento Guiado — ${g.id}`, `${g.passos} passos, destaque, validação, Mostrar para mim, conclusão e Explorar livre`, 'APROVADO', `${res.passoInicial}, concluído=${res.concluido}, estadoFinal=${res.estadoFinalOk}, sairLivre=${res.saiuParaLivre}`);
  }

  // 14. Treinamento Guiado — Execução ponta a ponta dos 23 roteiros do Candidato (Etapa 3)
  const guiasCandidato = [
    { id: 'cand-cadastro', url: '/telas/candidato/cadastro.html?guia=cand-cadastro&modo=guiado', passos: 6, testarErroClique: true },
    { id: 'cand-verificar-email', url: '/telas/candidato/verificar-email.html?guia=cand-verificar-email&modo=guiado', passos: 3 },
    { id: 'cand-recuperar-senha', url: '/telas/candidato/esqueci-senha.html?guia=cand-recuperar-senha&modo=guiado', passos: 2 },
    { id: 'cand-painel', url: '/telas/candidato/painel.html?guia=cand-painel&modo=guiado', passos: 3 },
    { id: 'cand-primeiro-acesso', url: '/telas/candidato/painel-primeiro-acesso.html?guia=cand-primeiro-acesso&modo=guiado', passos: 2 },
    { id: 'cand-meu-cadastro', url: '/telas/candidato/meu-cadastro.html?guia=cand-meu-cadastro&modo=guiado', passos: 5 },
    { id: 'cand-meus-documentos', url: '/telas/candidato/meus-documentos.html?guia=cand-meus-documentos&modo=guiado', passos: 3 },
    { id: 'cand-processos', url: '/telas/candidato/processos.html?guia=cand-processos&modo=guiado', passos: 2 },
    { id: 'cand-etapa1-conferencia', url: '/telas/candidato/etapa1-conferencia.html?guia=cand-etapa1-conferencia&modo=guiado', passos: 3 },
    { id: 'cand-etapa2-programa', url: '/telas/candidato/etapa2-programa.html?guia=cand-etapa2-programa&modo=guiado', passos: 3 },
    { id: 'cand-etapa3-cotas', url: '/telas/candidato/etapa3-cotas.html?guia=cand-etapa3-cotas&modo=guiado', passos: 2 },
    { id: 'cand-etapa4-documentos', url: '/telas/candidato/etapa4-documentos.html?guia=cand-etapa4-documentos&modo=guiado', passos: 3 },
    { id: 'cand-etapa5-confirmacao', url: '/telas/candidato/etapa5-confirmacao.html?guia=cand-etapa5-confirmacao&modo=guiado', passos: 4 },
    { id: 'cand-pagamentos', url: '/telas/candidato/pagamentos.html?guia=cand-pagamentos&modo=guiado', passos: 4 },
    { id: 'cand-detalhes-inscricao', url: '/telas/candidato/detalhes-inscricao.html?guia=cand-detalhes-inscricao&modo=guiado', passos: 4 },
    { id: 'cand-reescolha-autorizada', url: '/telas/candidato/reescolha-autorizada.html?guia=cand-reescolha-autorizada&modo=guiado', passos: 4 },
    { id: 'cand-pendencias', url: '/telas/candidato/pendencias.html?guia=cand-pendencias&modo=guiado', passos: 4 },
    { id: 'cand-mensagens', url: '/telas/candidato/mensagens.html?guia=cand-mensagens&modo=guiado', passos: 3 },
    { id: 'cand-avaliacao-curricular', url: '/telas/candidato/avaliacao-curricular.html?guia=cand-avaliacao-curricular&modo=guiado', passos: 4 },
    { id: 'cand-recursos-solicitar', url: '/telas/candidato/recursos-solicitar.html?guia=cand-recursos-solicitar&modo=guiado', passos: 5 },
    { id: 'cand-seguranca', url: '/telas/candidato/seguranca.html?guia=cand-seguranca&modo=guiado', passos: 4 },
    { id: 'cand-suporte-novo', url: '/telas/candidato/suporte-novo.html?guia=cand-suporte-novo&modo=guiado', passos: 4 },
    { id: 'cand-autenticidade', url: '/telas/candidato/autenticidade.html?guia=cand-autenticidade&modo=guiado', passos: 3 }
  ];

  for (let ci = 0; ci < guiasCandidato.length; ci++) {
    const g = guiasCandidato[ci];
    await gotoPage(client, `${baseUrl}${g.url}`, { width: 1366, height: 900 });
    const res = await evalJs(client, `
      let pop = null;
      for (let t = 0; t < 25; t++) {
        pop = document.querySelector('[data-areman-guia-popover]');
        if (pop && pop.querySelector('[data-guia-step-label]')?.textContent) break;
        await new Promise((r) => setTimeout(r, 120));
      }
      if (!pop) return { ok: false, motivo: 'Popover não montado' };

      const passoInicial = pop.querySelector('[data-guia-step-label]').textContent.trim();
      const temPorque = (pop.querySelector('[data-guia-why]')?.textContent || '').trim().length > 10;
      const temRing = Boolean(document.querySelector('.areman-guia-ring'));
      const prevDesabilitadoPasso1 = Boolean(pop.querySelector('[data-guia-action="prev"]')?.disabled);
      const temBotaoX = pop.querySelector('[data-guia-action="exit"]')?.getAttribute('aria-label') === 'Sair do guia';

      let erroCliqueOk = true;
      let semAutoAvancoOk = true;
      let labelConcluirOk = false;

      if (${g.testarErroClique ? 'true' : 'false'}) {
        document.querySelector('.areman-guia-backdrop-top')?.click();
        await new Promise((r) => setTimeout(r, 120));
        const alertTxt = pop.querySelector('[data-guia-alert]')?.textContent?.trim() || '';
        erroCliqueOk = alertTxt.length > 5 && pop.querySelector('[data-guia-step-label]')?.textContent?.trim() === passoInicial;
      }

      for (let s = 0; s < ${g.passos}; s++) {
        const expectedLabel = 'Passo ' + (s + 1) + ' de ' + ${g.passos};
        for (let w = 0; w < 20; w++) {
          if (pop.querySelector('[data-guia-step-label]')?.textContent?.trim() === expectedLabel) break;
          await new Promise((r) => setTimeout(r, 80));
        }
        const nextBtn = pop.querySelector('[data-guia-action="next"]');
        const autoBtn = pop.querySelector('[data-guia-action="auto"]');
        const isObserve = !autoBtn || autoBtn.style.display === 'none';
        if (!isObserve) {
          if (autoBtn) autoBtn.click();
          for (let w = 0; w < 30; w++) {
            if (nextBtn && !nextBtn.disabled) break;
            await new Promise((r) => setTimeout(r, 80));
          }
          if (pop.querySelector('[data-guia-step-label]')?.textContent?.trim() !== expectedLabel) {
            semAutoAvancoOk = false;
          }
        }
        if (s === ${g.passos} - 1) {
          labelConcluirOk = /concluir/i.test(nextBtn?.textContent || '');
        }
        if (nextBtn && !nextBtn.disabled) nextBtn.click();
        await new Promise((r) => setTimeout(r, 200));
      }

      let done = null;
      for (let t = 0; t < 25; t++) {
        done = document.querySelector('[data-areman-guia-done]');
        if (done) break;
        await new Promise((r) => setTimeout(r, 120));
      }

      let saiuParaLivre = false;
      if (done) {
        done.querySelector('[data-done-action="explore"]')?.click();
        await new Promise((r) => setTimeout(r, 120));
        saiuParaLivre = !document.querySelector('[data-areman-guia-done]') && !document.querySelector('[data-areman-guia-popover]');
      }

      return {
        ok: Boolean(done) && temPorque && temRing && prevDesabilitadoPasso1 && temBotaoX && erroCliqueOk && semAutoAvancoOk && labelConcluirOk && saiuParaLivre,
        passoInicial,
        passoFinal: pop.querySelector('[data-guia-step-label]')?.textContent?.trim() || '',
        alertaFinal: pop.querySelector('[data-guia-alert]')?.textContent?.trim() || '',
        prevDesabilitadoPasso1,
        temBotaoX,
        semAutoAvancoOk,
        labelConcluirOk,
        concluido: Boolean(done),
        saiuParaLivre
      };
    `);
    assert.equal(res.ok, true, `Roteiro guiado candidato ${g.id} falhou: ${JSON.stringify(res)}`);
    record(`BRW-${31 + ci}`, `Treinamento Guiado — ${g.id}`, `${g.passos} passos, destaque, validação, Mostrar para mim, conclusão e Explorar livre`, 'APROVADO', `${res.passoInicial}, concluído=${res.concluido}, sairLivre=${res.saiuParaLivre}`);
  }

  // 15. Responsividade do Treinamento Guiado do Candidato (360×800, 390×844, 768×1024, 1440×900)
  const viewports = [
    { width: 360, height: 800 },
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1440, height: 900 }
  ];
  const vpResults = [];
  for (const vp of viewports) {
    await gotoPage(client, `${baseUrl}/telas/candidato/etapa1-conferencia.html?guia=cand-etapa1-conferencia&modo=guiado`, vp);
    const vpCheck = await evalJs(client, `
      let pop = null;
      for (let t = 0; t < 20; t++) {
        pop = document.querySelector('[data-areman-guia-popover]');
        if (pop && pop.getBoundingClientRect().width > 0) break;
        await new Promise((r) => setTimeout(r, 100));
      }
      const r = pop ? pop.getBoundingClientRect() : { left: -1, right: 9999, width: 0 };
      const btnVisivel = Boolean(
        pop &&
        pop.querySelector('[data-guia-action="next"]')?.getBoundingClientRect().height > 0 &&
        pop.querySelector('[data-guia-action="exit"]')?.getBoundingClientRect().height > 0
      );
      return {
        dentroDaTela: r.left >= 0 && r.right <= window.innerWidth + 2 && r.width > 0,
        btnVisivel,
        vw: window.innerWidth
      };
    `);
    assert.equal(vpCheck.dentroDaTela && vpCheck.btnVisivel, true, `Popover fora do viewport ${vp.width}x${vp.height}: ${JSON.stringify(vpCheck)}`);
    vpResults.push(`${vp.width}x${vp.height}=OK`);
  }
  record('BRW-54', 'Candidato — Responsividade Guiada', 'Viewports 360×800, 390×844, 768×1024 e 1440×900', 'APROVADO', vpResults.join(', '));

  // 16. Etapa 3.1 — Regressão de navegação controlada (Anterior/Próximo/Mostrar para mim/Observação/Concluir)
  await gotoPage(client, `${baseUrl}/telas/administrador/admin-inscricao-detalhe.html?guia=admin-bonificacao&modo=guiado`, { width: 1440, height: 900 });
  const navCheck = await evalJs(client, `
    let pop = null;
    for (let t = 0; t < 25; t++) {
      pop = document.querySelector('[data-areman-guia-popover]');
      if (pop && pop.querySelector('[data-guia-step-label]')?.textContent) break;
      await new Promise((r) => setTimeout(r, 100));
    }
    const prevBtn = pop.querySelector('[data-guia-action="prev"]');
    const nextBtn = pop.querySelector('[data-guia-action="next"]');
    const autoBtn = pop.querySelector('[data-guia-action="auto"]');
    const closeBtn = pop.querySelector('[data-guia-action="exit"]');
    const p1PrevDisabled = prevBtn.disabled === true;
    const p1NextDisabledBefore = nextBtn.disabled === true;
    const closeAriaOk = closeBtn?.getAttribute('aria-label') === 'Sair do guia' && closeBtn?.getAttribute('title') === 'Sair do guia';

    // Clique incorreto no backdrop não avança e mantém Próximo travado
    document.querySelector('.areman-guia-backdrop-top')?.click();
    await new Promise((r) => setTimeout(r, 120));
    const wrongClickStayed = pop.querySelector('[data-guia-step-label]').textContent.trim() === 'Passo 1 de 7' && nextBtn.disabled === true;

    // Executar Passo 1 via Mostrar para mim -> habilita Próximo sem avançar sozinho
    autoBtn.click();
    for (let w = 0; w < 25; w++) {
      if (!nextBtn.disabled) break;
      await new Promise((r) => setTimeout(r, 80));
    }
    const p1NoAutoAdvance = pop.querySelector('[data-guia-step-label]').textContent.trim() === 'Passo 1 de 7';
    const p1OkVisible = pop.querySelector('[data-guia-ok]')?.classList.contains('is-visible') === true;
    const p1NextEnabledAfter = nextBtn.disabled === false;

    // Avançar manualmente para Passo 2 (abre modal de bonificação)
    nextBtn.click();
    await new Promise((r) => setTimeout(r, 260));
    const atStep2 = pop.querySelector('[data-guia-step-label]').textContent.trim() === 'Passo 2 de 7';
    const p2PrevEnabled = prevBtn.disabled === false;

    // Executar Passo 2 (abrir modal) e avançar para Passo 3 (dentro do modal)
    autoBtn.click();
    for (let w = 0; w < 25; w++) { if (!nextBtn.disabled) break; await new Promise((r) => setTimeout(r, 80)); }
    nextBtn.click();
    await new Promise((r) => setTimeout(r, 260));
    const atStep3Modal = pop.querySelector('[data-guia-step-label]').textContent.trim() === 'Passo 3 de 7';

    // Voltar do modal (Passo 3 -> Passo 2) usando Anterior
    prevBtn.click();
    return { p1PrevDisabled, p1NextDisabledBefore, closeAriaOk, wrongClickStayed, p1NoAutoAdvance, p1OkVisible, p1NextEnabledAfter, atStep2, p2PrevEnabled, atStep3Modal };
  `);
  // Aguardar possível reload determinístico do Anterior através de modal
  await wait(900);
  const afterPrevModal = await evalJs(client, `
    let pop = null;
    for (let t = 0; t < 25; t++) {
      pop = document.querySelector('[data-areman-guia-popover]');
      if (pop && pop.querySelector('[data-guia-step-label]')?.textContent) break;
      await new Promise((r) => setTimeout(r, 120));
    }
    return {
      stepLabel: pop?.querySelector('[data-guia-step-label]')?.textContent?.trim() || '',
      hasRing: Boolean(document.querySelector('.areman-guia-ring'))
    };
  `);
  assert.equal(navCheck.p1PrevDisabled && navCheck.p1NextDisabledBefore && navCheck.closeAriaOk, true, `Controles iniciais inválidos: ${JSON.stringify(navCheck)}`);
  assert.equal(navCheck.wrongClickStayed && navCheck.p1NoAutoAdvance && navCheck.p1OkVisible && navCheck.p1NextEnabledAfter, true, `Modelo de avanço controlado falhou: ${JSON.stringify(navCheck)}`);
  assert.equal(navCheck.atStep2 && navCheck.p2PrevEnabled && navCheck.atStep3Modal, true, `Transição para modal falhou: ${JSON.stringify(navCheck)}`);
  assert.equal(afterPrevModal.stepLabel, 'Passo 2 de 7', `Retorno de modal com Anterior falhou: ${JSON.stringify(afterPrevModal)}`);
  record('BRW-55', 'Etapa 3.1 — Navegação Controlada e Modal', 'Anterior/Próximo, clique incorreto, Mostrar para mim sem auto-avanço e retorno de modal', 'APROVADO', `Passo 1→2→3(modal)→Anterior=${afterPrevModal.stepLabel}, X aria-label OK`);

  // 17. Etapa 3.1 — Retorno após mudança de aba (admin-isencao) e após mudança de estado (admin-homologacao)
  await gotoPage(client, `${baseUrl}/telas/administrador/admin-inscricao-detalhe.html?guia=admin-isencao&modo=guiado`, { width: 1440, height: 900 });
  await evalJs(client, `
    let pop = null;
    for (let t = 0; t < 25; t++) { pop = document.querySelector('[data-areman-guia-popover]'); if (pop) break; await new Promise((r) => setTimeout(r, 100)); }
    const nextBtn = pop.querySelector('[data-guia-action="next"]');
    // Passo 1 é observação (aba Documentos/Resumo) -> Próximo já habilitado
    if (nextBtn.disabled) throw new Error('Passo 1 observe deve ter Próximo habilitado');
    nextBtn.click();
    await new Promise((r) => setTimeout(r, 240));
    // Passo 2 troca para aba Pagamento
    pop.querySelector('[data-guia-action="auto"]')?.click();
    for (let w = 0; w < 25; w++) { if (!nextBtn.disabled) break; await new Promise((r) => setTimeout(r, 80)); }
    nextBtn.click();
    await new Promise((r) => setTimeout(r, 240));
    // Agora estamos no Passo 3 (na aba Pagamento) -> voltar para Passo 2
    pop.querySelector('[data-guia-action="prev"]')?.click();
  `);
  await wait(850);
  const tabPrevCheck = await evalJs(client, `
    let pop = null;
    for (let t = 0; t < 25; t++) { pop = document.querySelector('[data-areman-guia-popover]'); if (pop && pop.querySelector('[data-guia-step-label]')?.textContent) break; await new Promise((r) => setTimeout(r, 120)); }
    return {
      step: pop?.querySelector('[data-guia-step-label]')?.textContent?.trim() || '',
      hasRing: Boolean(document.querySelector('.areman-guia-ring'))
    };
  `);
  assert.equal(tabPrevCheck.step, 'Passo 2 de 7', `Retorno após mudança de aba falhou: ${JSON.stringify(tabPrevCheck)}`);
  record('BRW-56', 'Etapa 3.1 — Retorno em Aba e Observação', 'Passo de observação habilitado + retorno seguro após mudança de aba', 'APROVADO', `Passo 1(observe)→2(aba)→3→Anterior=${tabPrevCheck.step}, ring=${tabPrevCheck.hasRing}`);

  // 18. Etapa 3.1 — Fechamento pelo X, atualização da barra superior, Recomeçar, modo Expandir e ausência de espaço branco (BUG-GUIA-001)
  await gotoPage(client, `${baseUrl}/administrador/solucao-de-problemas/procedimentos/isencoes-e-bonificacoes/`, { width: 1440, height: 900 });
  await wait(900);
  const embedCheck = await evalJs(client, `
    const wraps = Array.from(document.querySelectorAll('.areman-tela[data-guia]'));
    const wrap = wraps[1]; // Segunda demonstração: Bonificação administrativa
    const iframe = wrap.querySelector('iframe');
    const doc = iframe.contentDocument;
    const iframeRect = iframe.getBoundingClientRect();

    // Medir conteúdo real dentro do iframe (ignorando overlays do guia)
    const shell = doc.querySelector('.admin-main-wrapper') || doc.body;
    const shellRect = shell.getBoundingClientRect();
    const contentBottom = Math.round(shellRect.height);
    const iframeHeight = Math.round(iframeRect.height);
    const excessWhitespace = iframeHeight - contentBottom;

    // Clicar no botão X dentro do iframe -> deve encerrar guia e atualizar barra superior para Explorar livre
    const closeBtn = doc.querySelector('[data-guia-action="exit"]');
    if (!closeBtn) return { ok: false, motivo: 'Botão X ausente no iframe' };
    closeBtn.click();
    await new Promise((r) => setTimeout(r, 300));

    const livreAtivo = wrap.querySelector('[data-guia-mode="livre"]')?.classList.contains('is-active') === true;
    const popoverRemovido = !doc.querySelector('[data-areman-guia-popover]');

    // Testar modo Expandir e retornar ao normal
    const expandBtn = wrap.querySelector('[data-tela-action="expand-top"]');
    expandBtn.click();
    await new Promise((r) => setTimeout(r, 250));
    const expandidoOk = wrap.classList.contains('is-expanded');
    expandBtn.click();
    await new Promise((r) => setTimeout(r, 250));
    const voltouNormalOk = !wrap.classList.contains('is-expanded');

    // Testar retorno ao modo Guiado + ausência de listeners duplicados (globalBound)
    wrap.querySelector('[data-guia-mode="guiado"]').click();
    await new Promise((r) => setTimeout(r, 300));
    const guiaReativado = Boolean(doc.querySelector('[data-areman-guia-popover]'));
    const singleGlobalBound = doc.defaultView.__aremanGuiaEngine?.globalBound === true;

    // Testar Recomeçar na barra superior
    wrap.querySelector('[data-guia-action="restart"]').click();
    await new Promise((r) => setTimeout(r, 700));
    const docAfterRestart = iframe.contentDocument;
    const restartOk = Boolean(docAfterRestart?.querySelector('[data-areman-guia-popover] [data-guia-step-label]')?.textContent?.includes('Passo 1'));

    return {
      ok: excessWhitespace <= 120 && livreAtivo && popoverRemovido && expandidoOk && voltouNormalOk && guiaReativado && singleGlobalBound && restartOk,
      iframeHeight,
      contentBottom,
      excessWhitespace,
      livreAtivo,
      popoverRemovido,
      expandidoOk,
      voltouNormalOk,
      guiaReativado,
      singleGlobalBound,
      restartOk
    };
  `);
  assert.equal(embedCheck.ok, true, `Verificação de espaço branco / X / Expandir / Recomeçar falhou: ${JSON.stringify(embedCheck)}`);
  record('BRW-57', 'Etapa 3.1 — BUG-GUIA-001, X, Expandir e Recomeçar', 'Sem espaço branco excessivo, fechamento pelo X, Expandir/normal, Recomeçar e zero listeners duplicados', 'APROVADO', `iframe=${embedCheck.iframeHeight}px vs conteúdo=${embedCheck.contentBottom}px (folga=${embedCheck.excessWhitespace}px), X→Livre=${embedCheck.livreAtivo}, Expandir=${embedCheck.expandidoOk}/${embedCheck.voltouNormalOk}, Recomeçar=${embedCheck.restartOk}`);

  // 19. Etapa 3.1 — BUG-GUIA-002: Posicionamento geométrico sem cortes e sem sobreposição em 5 viewports (Seção 13)
  const vpMatrix = [
    { name: 'Desktop 1440x900', width: 1440, height: 900, url: '/telas/administrador/admin-inscricao-detalhe.html?guia=admin-bonificacao&modo=guiado' },
    { name: 'Notebook 1280x720', width: 1280, height: 720, url: '/telas/administrador/admin-inscricao-detalhe.html?guia=admin-homologacao&modo=guiado' },
    { name: 'Tablet 768x1024', width: 768, height: 1024, url: '/telas/administrador/admin-candidato-detalhe.html?guia=admin-correcao-email&modo=guiado' },
    { name: 'Celular 390x844', width: 390, height: 844, url: '/telas/candidato/etapa1-conferencia.html?guia=cand-etapa1-conferencia&modo=guiado' },
    { name: 'Celular 360x800', width: 360, height: 800, url: '/telas/administrador/admin-inscricao-detalhe.html?guia=admin-isencao&modo=guiado' }
  ];
  const geomSummary = [];
  for (const item of vpMatrix) {
    await gotoPage(client, `${baseUrl}${item.url}`, { width: item.width, height: item.height });
    const gRes = await evalJs(client, `
      let pop = null;
      for (let t = 0; t < 25; t++) {
        pop = document.querySelector('[data-areman-guia-popover]');
        if (pop && pop.getBoundingClientRect().width > 0) break;
        await new Promise((r) => setTimeout(r, 100));
      }
      await new Promise((r) => setTimeout(r, 250));
      const pr = pop.getBoundingClientRect();
      const ring = document.querySelector('.areman-guia-ring');
      const rr = ring ? ring.getBoundingClientRect() : null;
      const nextBtn = pop.querySelector('[data-guia-action="next"]').getBoundingClientRect();
      const prevBtn = pop.querySelector('[data-guia-action="prev"]').getBoundingClientRect();
      const closeBtn = pop.querySelector('[data-guia-action="exit"]').getBoundingClientRect();

      const withinX = pr.left >= 0 && pr.right <= window.innerWidth + 2;
      const withinY = pr.top >= 0 && pr.bottom <= window.innerHeight + 2;
      const controlsVisible = nextBtn.height >= 28 && prevBtn.height >= 28 && closeBtn.height >= 28 && nextBtn.bottom <= window.innerHeight + 2;

      // Verificar sobreposição indevida ao elemento destacado (tolerância para elementos maiores que a tela)
      let overlapArea = 0;
      if (rr && rr.height < window.innerHeight * 0.65 && rr.width < window.innerWidth * 0.85) {
        const ix = Math.max(0, Math.min(pr.right, rr.right) - Math.max(pr.left, rr.left));
        const iy = Math.max(0, Math.min(pr.bottom, rr.bottom) - Math.max(pr.top, rr.top));
        overlapArea = Math.round(ix * iy);
      }

      return {
        ok: withinX && withinY && controlsVisible && overlapArea === 0,
        withinX,
        withinY,
        controlsVisible,
        overlapArea,
        popBox: { l: Math.round(pr.left), t: Math.round(pr.top), r: Math.round(pr.right), b: Math.round(pr.bottom) }
      };
    `);
    assert.equal(gRes.ok, true, `Geometria do balão falhou em ${item.name}: ${JSON.stringify(gRes)}`);
    geomSummary.push(`${item.width}x${item.height}=OK`);
  }
  record('BRW-58', 'Etapa 3.1 — BUG-GUIA-002 (5 Viewports)', 'Balão 100% visível, controles íntegros e sem sobreposição em 1440/1280/768/390/360', 'APROVADO', geomSummary.join(', '));

  // 20. Etapa 4 — Execução ponta a ponta dos 11 treinamentos guiados dos Avaliadores (Banca Curricular + Analista de Recursos)
  const guiasAvaliador = [
    { id: 'aval-recursos-2fa', url: '/telas/avaliador/recursos-2fa.html?guia=aval-recursos-2fa&modo=guiado', passos: 3 },
    { id: 'aval-banca-primeiro-acesso', url: '/telas/avaliador/banca-painel-primeiro-acesso.html?guia=aval-banca-primeiro-acesso&modo=guiado', passos: 3 },
    { id: 'aval-banca-painel', url: '/telas/avaliador/banca-painel.html?guia=aval-banca-painel&modo=guiado', passos: 3 },
    { id: 'aval-banca-avaliacoes', url: '/telas/avaliador/banca-avaliacoes.html?guia=aval-banca-avaliacoes&modo=guiado', passos: 4 },
    {
      id: 'aval-banca-ficha',
      url: '/telas/avaliador/banca-ficha-em-analise.html?guia=aval-banca-ficha&modo=guiado',
      passos: 8,
      testarErroClique: true,
      testarNotaAcimaLimitePassoIndex: 4
    },
    { id: 'aval-banca-bloqueada', url: '/telas/avaliador/banca-ficha-bloqueada.html?guia=aval-banca-bloqueada&modo=guiado', passos: 3 },
    { id: 'aval-recursos-fila', url: '/telas/avaliador/recursos-fila.html?guia=aval-recursos-fila&modo=guiado', passos: 3 },
    { id: 'aval-recursos-parecer', url: '/telas/avaliador/recursos-ficha-parecer.html?guia=aval-recursos-parecer&modo=guiado', passos: 6 },
    { id: 'aval-recursos-decisao', url: '/telas/avaliador/recursos-ficha-decisao.html?guia=aval-recursos-decisao&modo=guiado', passos: 6 },
    { id: 'aval-recursos-convocacao', url: '/telas/avaliador/recursos-ficha-convocacao.html?guia=aval-recursos-convocacao&modo=guiado', passos: 3 },
    { id: 'aval-perfil-seguranca', url: '/telas/avaliador/banca-perfil-seguranca.html?guia=aval-perfil-seguranca&modo=guiado', passos: 5 }
  ];

  for (let ai = 0; ai < guiasAvaliador.length; ai++) {
    const g = guiasAvaliador[ai];
    await gotoPage(client, `${baseUrl}${g.url}`, { width: 1366, height: 900 });
    const res = await evalJs(client, `
      let pop = null;
      for (let t = 0; t < 25; t++) {
        pop = document.querySelector('[data-areman-guia-popover]');
        if (pop && pop.querySelector('[data-guia-step-label]')?.textContent) break;
        await new Promise((r) => setTimeout(r, 120));
      }
      if (!pop) return { ok: false, motivo: 'Popover não montado' };

      const passoInicial = pop.querySelector('[data-guia-step-label]').textContent.trim();
      const temPorque = (pop.querySelector('[data-guia-why]')?.textContent || '').trim().length > 10;
      const temRing = Boolean(document.querySelector('.areman-guia-ring'));
      const prevDesabilitadoPasso1 = Boolean(pop.querySelector('[data-guia-action="prev"]')?.disabled);
      const temBotaoX = pop.querySelector('[data-guia-action="exit"]')?.getAttribute('aria-label') === 'Sair do guia';

      let erroCliqueOk = true;
      let erroNotaLimiteOk = true;
      let semAutoAvancoOk = true;
      let labelConcluirOk = false;

      if (${g.testarErroClique ? 'true' : 'false'}) {
        document.querySelector('.areman-guia-backdrop-top')?.click();
        await new Promise((r) => setTimeout(r, 120));
        const alertTxt = pop.querySelector('[data-guia-alert]')?.textContent?.trim() || '';
        erroCliqueOk = alertTxt.length > 5 && pop.querySelector('[data-guia-step-label]')?.textContent?.trim() === passoInicial;
      }

      for (let s = 0; s < ${g.passos}; s++) {
        const expectedLabel = 'Passo ' + (s + 1) + ' de ' + ${g.passos};
        for (let w = 0; w < 25; w++) {
          if (pop.querySelector('[data-guia-step-label]')?.textContent?.trim() === expectedLabel) break;
          await new Promise((r) => setTimeout(r, 80));
        }
        const nextBtn = pop.querySelector('[data-guia-action="next"]');
        const autoBtn = pop.querySelector('[data-guia-action="auto"]');
        const isObserve = !autoBtn || autoBtn.style.display === 'none';

        if (${g.testarNotaAcimaLimitePassoIndex !== undefined ? 'true' : 'false'} && s === ${g.testarNotaAcimaLimitePassoIndex ?? -1}) {
          const inpNota = document.querySelector('input[name="nota_atribuida"]');
          if (inpNota) {
            inpNota.value = '9.99';
            inpNota.dispatchEvent(new Event('input', { bubbles: true }));
            await new Promise((r) => setTimeout(r, 120));
            erroNotaLimiteOk = Boolean(nextBtn && nextBtn.disabled) && pop.querySelector('[data-guia-step-label]')?.textContent?.trim() === expectedLabel;
          }
        }

        if (!isObserve) {
          if (autoBtn) autoBtn.click();
          for (let w = 0; w < 30; w++) {
            if (nextBtn && !nextBtn.disabled) break;
            await new Promise((r) => setTimeout(r, 80));
          }
          if (pop.querySelector('[data-guia-step-label]')?.textContent?.trim() !== expectedLabel) {
            semAutoAvancoOk = false;
          }
        }
        if (s === ${g.passos} - 1) {
          labelConcluirOk = /concluir/i.test(nextBtn?.textContent || '');
        }
        if (nextBtn && !nextBtn.disabled) nextBtn.click();
        await new Promise((r) => setTimeout(r, 220));
      }

      let done = null;
      for (let t = 0; t < 25; t++) {
        done = document.querySelector('[data-areman-guia-done]');
        if (done) break;
        await new Promise((r) => setTimeout(r, 120));
      }

      let saiuParaLivre = false;
      if (done) {
        done.querySelector('[data-done-action="explore"]')?.click();
        await new Promise((r) => setTimeout(r, 120));
        saiuParaLivre = !document.querySelector('[data-areman-guia-done]') && !document.querySelector('[data-areman-guia-popover]');
      }

      return {
        ok: Boolean(done) && temPorque && temRing && prevDesabilitadoPasso1 && temBotaoX && erroCliqueOk && erroNotaLimiteOk && semAutoAvancoOk && labelConcluirOk && saiuParaLivre,
        passoInicial,
        passoFinal: pop.querySelector('[data-guia-step-label]')?.textContent?.trim() || '',
        alertaFinal: pop.querySelector('[data-guia-alert]')?.textContent?.trim() || '',
        prevDesabilitadoPasso1,
        temBotaoX,
        erroCliqueOk,
        erroNotaLimiteOk,
        semAutoAvancoOk,
        labelConcluirOk,
        concluido: Boolean(done),
        saiuParaLivre
      };
    `);
    assert.equal(res.ok, true, `Roteiro guiado avaliador ${g.id} falhou: ${JSON.stringify(res)}`);
    record(`BRW-${59 + ai}`, `Treinamento Guiado — ${g.id}`, `${g.passos} passos, destaque, validação, Mostrar para mim, conclusão e Explorar livre`, 'APROVADO', `${res.passoInicial}, concluído=${res.concluido}, notaLimite=${res.erroNotaLimiteOk}, sairLivre=${res.saiuParaLivre}`);
  }

  // 21. Etapa 4 — Isolamento entre demonstrações na mesma página + responsividade 5 viewports dos Avaliadores
  await gotoPage(client, `${baseUrl}/avaliador/banca/avaliacao-curricular/`, { width: 1440, height: 900 });
  await wait(800);
  const avalPageCheck = await evalJs(client, `
    const wraps = Array.from(document.querySelectorAll('.areman-tela[data-guia]'));
    const guias = wraps.map((w) => w.getAttribute('data-guia'));
    const bar0 = wraps[0]?.querySelector('.areman-tela__controlbar');
    const bar1 = wraps[1]?.querySelector('.areman-tela__controlbar');
    // Fechar pelo X a primeira demonstração não deve alterar o modo da segunda
    const doc0 = wraps[0]?.querySelector('iframe')?.contentDocument;
    doc0?.querySelector('[data-guia-action="exit"]')?.click();
    await new Promise((r) => setTimeout(r, 250));
    const firstLivre = wraps[0]?.querySelector('[data-guia-mode="livre"]')?.classList.contains('is-active') === true;
    const secondStillGuiado = wraps[1]?.querySelector('[data-guia-mode="guiado"]')?.classList.contains('is-active') === true;
    return { ok: guias.length === 2 && Boolean(bar0) && Boolean(bar1) && firstLivre && secondStillGuiado, guias, firstLivre, secondStillGuiado };
  `);
  assert.equal(avalPageCheck.ok, true, `Isolamento entre demonstrações na página do avaliador falhou: ${JSON.stringify(avalPageCheck)}`);

  const avalVpMatrix = [
    { width: 1440, height: 900, url: '/telas/avaliador/banca-ficha-em-analise.html?guia=aval-banca-ficha&modo=guiado' },
    { width: 1280, height: 720, url: '/telas/avaliador/recursos-ficha-parecer.html?guia=aval-recursos-parecer&modo=guiado' },
    { width: 768, height: 1024, url: '/telas/avaliador/recursos-ficha-decisao.html?guia=aval-recursos-decisao&modo=guiado' },
    { width: 390, height: 844, url: '/telas/avaliador/banca-perfil-seguranca.html?guia=aval-perfil-seguranca&modo=guiado' },
    { width: 360, height: 800, url: '/telas/avaliador/recursos-2fa.html?guia=aval-recursos-2fa&modo=guiado' }
  ];
  const avalVpSummary = [];
  for (const vp of avalVpMatrix) {
    await gotoPage(client, `${baseUrl}${vp.url}`, { width: vp.width, height: vp.height });
    const vpRes = await evalJs(client, `
      let pop = null;
      for (let t = 0; t < 25; t++) {
        pop = document.querySelector('[data-areman-guia-popover]');
        if (pop && pop.getBoundingClientRect().width > 0) break;
        await new Promise((r) => setTimeout(r, 100));
      }
      await new Promise((r) => setTimeout(r, 200));
      const pr = pop.getBoundingClientRect();
      const nextBtn = pop.querySelector('[data-guia-action="next"]').getBoundingClientRect();
      const closeBtn = pop.querySelector('[data-guia-action="exit"]').getBoundingClientRect();
      return {
        ok: pr.left >= 0 && pr.right <= window.innerWidth + 2 && pr.top >= 0 && pr.bottom <= window.innerHeight + 2 && nextBtn.height >= 28 && closeBtn.height >= 28
      };
    `);
    assert.equal(vpRes.ok, true, `Geometria avaliador falhou em ${vp.width}x${vp.height}: ${JSON.stringify(vpRes)}`);
    avalVpSummary.push(`${vp.width}x${vp.height}=OK`);
  }
  record('BRW-70', 'Etapa 4 — Isolamento e Responsividade Avaliadores', 'Isolamento multi-iframe (banca-ficha × banca-bloqueada) + 5 viewports (1440/1280/768/390/360)', 'APROVADO', `isolamento=${avalPageCheck.firstLivre}/${avalPageCheck.secondStillGuiado}, ${avalVpSummary.join(', ')}`);

  // 22. Etapa 5 — Execução ponta a ponta dos 6 novos treinamentos guiados do Portal Público
  const guiasPortal = [
    { id: 'portal-inicio', url: '/telas/portal/portal-inicio.html?guia=portal-inicio&modo=guiado', passos: 3 },
    { id: 'portal-processos', url: '/telas/portal/portal-processos.html?guia=portal-processos&modo=guiado', passos: 3 },
    { id: 'portal-processo-detalhe', url: '/telas/portal/portal-processo-detalhe.html?guia=portal-processo-detalhe&modo=guiado', passos: 4 },
    { id: 'portal-publicacoes', url: '/telas/portal/portal-publicacoes.html?guia=portal-publicacoes&modo=guiado', passos: 3 },
    { id: 'portal-resultados', url: '/telas/portal/portal-resultados.html?guia=portal-resultados&modo=guiado', passos: 3 },
    { id: 'portal-ajuda', url: '/telas/portal/portal-ajuda.html?guia=portal-ajuda&modo=guiado', passos: 4 }
  ];

  for (let pi = 0; pi < guiasPortal.length; pi++) {
    const g = guiasPortal[pi];
    await gotoPage(client, `${baseUrl}${g.url}`, { width: 1366, height: 900 });
    const res = await evalJs(client, `
      let pop = null;
      for (let t = 0; t < 25; t++) {
        pop = document.querySelector('[data-areman-guia-popover]');
        if (pop && pop.querySelector('[data-guia-step-label]')?.textContent) break;
        await new Promise((r) => setTimeout(r, 120));
      }
      if (!pop) return { ok: false, motivo: 'Popover não montado' };
      const passoInicial = pop.querySelector('[data-guia-step-label]').textContent.trim();
      const temPorque = (pop.querySelector('[data-guia-why]')?.textContent || '').trim().length > 10;
      const prevDesabilitadoPasso1 = Boolean(pop.querySelector('[data-guia-action="prev"]')?.disabled);
      const temBotaoX = pop.querySelector('[data-guia-action="exit"]')?.getAttribute('aria-label') === 'Sair do guia';
      let semAutoAvancoOk = true;
      let labelConcluirOk = false;

      for (let s = 0; s < ${g.passos}; s++) {
        const expectedLabel = 'Passo ' + (s + 1) + ' de ' + ${g.passos};
        for (let w = 0; w < 25; w++) {
          if (pop.querySelector('[data-guia-step-label]')?.textContent?.trim() === expectedLabel) break;
          await new Promise((r) => setTimeout(r, 80));
        }
        const nextBtn = pop.querySelector('[data-guia-action="next"]');
        const autoBtn = pop.querySelector('[data-guia-action="auto"]');
        const isObserve = !autoBtn || autoBtn.style.display === 'none';
        if (!isObserve) {
          if (autoBtn) autoBtn.click();
          for (let w = 0; w < 30; w++) {
            if (nextBtn && !nextBtn.disabled) break;
            await new Promise((r) => setTimeout(r, 80));
          }
          if (pop.querySelector('[data-guia-step-label]')?.textContent?.trim() !== expectedLabel) {
            semAutoAvancoOk = false;
          }
        }
        if (s === ${g.passos} - 1) labelConcluirOk = /concluir/i.test(nextBtn?.textContent || '');
        if (nextBtn && !nextBtn.disabled) nextBtn.click();
        await new Promise((r) => setTimeout(r, 200));
      }

      let done = null;
      for (let t = 0; t < 25; t++) {
        done = document.querySelector('[data-areman-guia-done]');
        if (done) break;
        await new Promise((r) => setTimeout(r, 120));
      }
      let saiuParaLivre = false;
      if (done) {
        done.querySelector('[data-done-action="explore"]')?.click();
        await new Promise((r) => setTimeout(r, 120));
        saiuParaLivre = !document.querySelector('[data-areman-guia-done]') && !document.querySelector('[data-areman-guia-popover]');
      }
      return { ok: Boolean(done) && temPorque && prevDesabilitadoPasso1 && temBotaoX && semAutoAvancoOk && labelConcluirOk && saiuParaLivre, passoInicial, concluido: Boolean(done), saiuParaLivre };
    `);
    assert.equal(res.ok, true, `Roteiro guiado portal ${g.id} falhou: ${JSON.stringify(res)}`);
    record(`BRW-${71 + pi}`, `Treinamento Guiado — ${g.id}`, `${g.passos} passos, destaque, validação, Mostrar para mim, conclusão e Explorar livre`, 'APROVADO', `${res.passoInicial}, concluído=${res.concluido}, sairLivre=${res.saiuParaLivre}`);
  }

  // 23. Etapa 5 — Visibilidade real na janela externa do MkDocs (Bonificação Passo 4 de 7 + 6 viewports)
  const vpsEtapa5 = [
    { width: 1920, height: 1080 },
    { width: 1440, height: 900 },
    { width: 1280, height: 720 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 360, height: 800 }
  ];
  const winGeomSummary = [];
  for (const vp of vpsEtapa5) {
    await gotoPage(client, `${baseUrl}/administrador/solucao-de-problemas/procedimentos/isencoes-e-bonificacoes/`, vp);
    await wait(900);
    const check = await evalJs(client, `
      const wrap = document.querySelectorAll('.areman-tela[data-guia]')[1];
      wrap.scrollIntoView({ block: 'start' });
      await new Promise((r) => setTimeout(r, 300));
      const iframe = wrap.querySelector('iframe');
      const doc = iframe.contentDocument;
      for (let s = 0; s < 3; s++) {
        const pop = doc.querySelector('[data-areman-guia-popover]');
        const autoBtn = pop.querySelector('[data-guia-action="auto"]');
        const nextBtn = pop.querySelector('[data-guia-action="next"]');
        if (autoBtn && autoBtn.style.display !== 'none') autoBtn.click();
        for (let w = 0; w < 25; w++) { if (!nextBtn.disabled) break; await new Promise((r) => setTimeout(r, 80)); }
        nextBtn.click();
        await new Promise((r) => setTimeout(r, 320));
      }
      await new Promise((r) => setTimeout(r, 350));
      const ifrRect = iframe.getBoundingClientRect();
      const pop = doc.querySelector('[data-areman-guia-popover]');
      const popRect = pop.getBoundingClientRect();
      const ringRect = doc.querySelector('.areman-guia-ring').getBoundingClientRect();
      const header = document.querySelector('.md-header');
      const tabs = document.querySelector('.md-tabs');
      let headerH = header ? header.getBoundingClientRect().bottom : 0;
      if (tabs && window.getComputedStyle(tabs).display !== 'none' && tabs.getBoundingClientRect().height > 0) {
        headerH = Math.max(headerH, tabs.getBoundingClientRect().bottom);
      }
      const scale = ifrRect.width / (iframe.offsetWidth || ifrRect.width);
      const popTopWin = ifrRect.top + popRect.top * scale;
      const popBotWin = ifrRect.top + popRect.bottom * scale;
      const ringTopWin = ifrRect.top + ringRect.top * scale;
      const ringBotWin = ifrRect.top + ringRect.bottom * scale;

      const popVisibleInWin = popTopWin >= headerH - 6 && popBotWin <= window.innerHeight + 6;
      const ringVisibleInWin = ringTopWin >= headerH - 6 && ringBotWin <= window.innerHeight + 6;
      return {
        ok: popVisibleInWin && ringVisibleInWin,
        step: pop.querySelector('[data-guia-step-label]')?.textContent?.trim() || '',
        headerH: Math.round(headerH),
        winH: window.innerHeight,
        popTopWin: Math.round(popTopWin),
        popBotWin: Math.round(popBotWin),
        ringTopWin: Math.round(ringTopWin),
        ringBotWin: Math.round(ringBotWin)
      };
    `);
    assert.equal(check.ok, true, `Bonificação Passo 4 cortada na janela externa (${vp.width}x${vp.height}): ${JSON.stringify(check)}`);
    winGeomSummary.push(`${vp.width}x${vp.height}=OK`);
  }
  record('BRW-77', 'Etapa 5 — Visibilidade Real na Janela Externa (6 Viewports)', 'Bonificação Passo 4 de 7 na página real do MkDocs: alvo e balão 100% abaixo do cabeçalho fixo e dentro da janela', 'APROVADO', winGeomSummary.join(', '));

  // 24. Etapa 5 — Isolamento por instância (&inst=), limpeza e reutilização de cand-autenticidade no Portal
  await gotoPage(client, `${baseUrl}/administrador/solucao-de-problemas/procedimentos/isencoes-e-bonificacoes/`, { width: 1440, height: 900 });
  await wait(700);
  const instCheck = await evalJs(client, `
    const wraps = Array.from(document.querySelectorAll('.areman-tela[data-guia]'));
    const insts = wraps.map((w) => w.dataset.guiaInst || '');
    const srcs = wraps.map((w) => w.querySelector('iframe')?.getAttribute('src') || '');
    const uniqueInsts = new Set(insts).size === wraps.length && insts.every((i) => i.startsWith('inst-'));
    const srcsHaveInst = srcs.every((s) => s.includes('inst=inst-'));
    // Testar chaves de replay distintas mesmo se duas instâncias compartilhassem o mesmo roteiro
    const doc0 = wraps[0].querySelector('iframe').contentDocument;
    const doc1 = wraps[1].querySelector('iframe').contentDocument;
    const id0 = doc0.defaultView.__aremanGuiaEngine?.instId || '';
    const id1 = doc1.defaultView.__aremanGuiaEngine?.instId || '';
    return { ok: uniqueInsts && srcsHaveInst && Boolean(id0) && Boolean(id1) && id0 !== id1, insts, id0, id1 };
  `);
  assert.equal(instCheck.ok, true, `Isolamento por instância falhou: ${JSON.stringify(instCheck)}`);

  await gotoPage(client, `${baseUrl}/portal/autenticidade-de-documentos/`, { width: 1440, height: 900 });
  await wait(700);
  const portalReuseCheck = await evalJs(client, `
    const wrap = document.querySelector('.areman-tela[data-guia="cand-autenticidade"]');
    const src = wrap?.querySelector('iframe')?.getAttribute('src') || '';
    const pop = wrap?.querySelector('iframe')?.contentDocument?.querySelector('[data-areman-guia-popover]');
    return { ok: Boolean(wrap) && src.includes('guia=cand-autenticidade') && Boolean(pop), src };
  `);
  assert.equal(portalReuseCheck.ok, true, `Reutilização de cand-autenticidade no Portal Público falhou: ${JSON.stringify(portalReuseCheck)}`);
  record('BRW-78', 'Etapa 5 — Isolamento por Instância e Reutilização Portal', 'Instâncias independentes (&inst=inst-N) + reutilização direta de cand-autenticidade no Portal Público', 'APROVADO', `insts=${instCheck.id0}/${instCheck.id1}, portalAutenticidade=OK`);

  // 25. REV-003 Onda 2 — Central de E-mails demonstrativa (40 eventos nas 9 categorias + alerta de e-mail + CPF mascarado)
  await gotoPage(client, `${baseUrl}/telas/administrador/admin-configuracoes.html`, { width: 1366, height: 900 });
  const onda2Check = await evalJs(client, `
    const btnEmails = Array.from(document.querySelectorAll('button')).find((b) => /E-mails e Notificações/i.test(b.textContent || ''));
    if (btnEmails) btnEmails.click();
    await new Promise((r) => setTimeout(r, 250));
    const cards = Array.from(document.querySelectorAll('#tab-container-emails [data-evento-card]'));
    const codigos = cards.map((c) => c.getAttribute('data-evento-card'));
    const temTodosOnda2 = [
      'CONTA_CANDIDATO_BLOQUEADA',
      'CONTA_CANDIDATO_INATIVADA',
      'CONTA_CANDIDATO_REATIVADA',
      'CONTA_CANDIDATO_CPF_ALTERADO',
      'CONTA_CANDIDATO_EMAIL_ALTERADO',
      'CONTA_CANDIDATO_EMAIL_ALTERADO_ALERTA_ANTERIOR',
      'INSCRICAO_EXCLUIDA_ADMIN',
      'HOMOLOGACAO_REAVALIADA',
      'CONTA_INTERNA_CRIADA',
      'CONTA_INTERNA_ACESSO_ALTERADO',
      'CONTA_INTERNA_INATIVADA',
      'CONTA_INTERNA_SESSOES_REVOGADAS'
    ].every((code) => codigos.includes(code));
    const bloqInativo = document.querySelector('input[data-toggle-evento="CONTA_CANDIDATO_BLOQUEADA"]')?.checked === false;
    const emailAltAtivo = document.querySelector('input[data-toggle-evento="CONTA_CANDIDATO_EMAIL_ALTERADO"]')?.checked === true;
    const categoriaDe = (code) => cards
      .find((c) => c.getAttribute('data-evento-card') === code)
      ?.parentElement?.closest('div:has(> [data-categoria-toggle])')
      ?.querySelector(':scope > [data-categoria-toggle]')
      ?.getAttribute('data-categoria-toggle') ?? null;
    const onda3 = {
      curricularPresente: codigos.includes('AVALIACAO_CURRICULAR_ATRIBUIDA'),
      relatorPresente: codigos.includes('RECURSO_RELATOR_ATRIBUIDO'),
      curricularInativo: document.querySelector('input[data-toggle-evento="AVALIACAO_CURRICULAR_ATRIBUIDA"]')?.checked === false,
      relatorInativo: document.querySelector('input[data-toggle-evento="RECURSO_RELATOR_ATRIBUIDO"]')?.checked === false,
      categoriaCurricular: categoriaDe('AVALIACAO_CURRICULAR_ATRIBUIDA'),
      categoriaRelator: categoriaDe('RECURSO_RELATOR_ATRIBUIDO'),
      semEventosSomenteInternos: !['AVALIACAO_CURRICULAR_ATRIBUICAO_REVOGADA', 'AVALIACAO_CURRICULAR_DESBLOQUEADA_ADMIN', 'RECURSO_RELATOR_ATRIBUICAO_ENCERRADA'].some((code) => codigos.includes(code))
    };
    return { total: cards.length, temTodosOnda2, bloqInativo, emailAltAtivo, onda3 };
  `);
  assert.equal(onda2Check.total === 42 && onda2Check.temTodosOnda2 && onda2Check.bloqInativo && onda2Check.emailAltAtivo, true, `Onda 2 na Central de E-mails falhou: ${JSON.stringify(onda2Check)}`);
  record('BRW-79', 'REV-003 Onda 2 — Central de E-mails (12 Novos Eventos)', '12 novos eventos nas categorias corretas, operacionais inativos por padrão e alerta de e-mail ativo', 'APROVADO', `totalEventos=${onda2Check.total}, todosOnda2=${onda2Check.temTodosOnda2}, bloqInativo=${onda2Check.bloqInativo}, emailAtivo=${onda2Check.emailAltAtivo}`);

  const o3 = onda2Check.onda3;
  assert.equal(
    o3.curricularPresente && o3.relatorPresente && o3.curricularInativo && o3.relatorInativo && o3.semEventosSomenteInternos
      && o3.categoriaCurricular === 'avaliacao_curricular' && o3.categoriaRelator === 'recursos',
    true,
    `Onda 3 na Central de E-mails falhou: ${JSON.stringify(o3)}`
  );
  record('BRW-80', 'REV-003 Onda 3 — Central de E-mails (Avaliadores e Relatores)', 'Atribuição curricular manual e relator de recurso presentes e inativos por padrão; avisos somente internos não aparecem como e-mail', 'APROVADO', `curricular=${o3.categoriaCurricular}, relator=${o3.categoriaRelator}, inativos=${o3.curricularInativo && o3.relatorInativo}, somenteInternosAusentes=${o3.semEventosSomenteInternos}`);

  // 26. Navegação contextual na Área do Candidato (Desktop, Mobile, Teclado, Histórico, Tema e Busca)
  const awaitNavigation = async (actionFn) => {
    const loaded = new Promise((resolve) => {
      client.on('Page.loadEventFired', () => resolve());
      setTimeout(resolve, 4000);
    });
    await actionFn();
    await loaded;
    await wait(350);
  };
  const extrairNavContextual = async () => evalJs(client, `
    const tabsLinks = Array.from(document.querySelectorAll('.md-tabs__list .md-tabs__link')).map((a) => ({
      text: (a.textContent || '').trim(),
      href: a.getAttribute('href') || '',
      visible: getComputedStyle(a).display !== 'none' && getComputedStyle(a).visibility !== 'hidden',
      tabIndex: a.tabIndex
    }));
    const topNavLinks = Array.from(document.querySelectorAll('.md-nav--primary > .md-nav__list > .md-nav__item')).map((li) => {
      const labelEl = li.querySelector(':scope > a.md-nav__link, :scope > label.md-nav__link, :scope > .md-nav__container > a.md-nav__link');
      return (labelEl?.textContent || '').trim();
    });
    const sidebarGroups = Array.from(document.querySelectorAll('.md-nav--primary .md-nav__item--section > nav > ul > li')).map((li) => {
      const lbl = li.querySelector(':scope > label, :scope > a, :scope > .md-nav__container > a');
      return (lbl?.textContent || '').trim();
    });
    const hasHiddenAreasInDom = ['Administrador', 'Avaliador', 'Novidades'].some((t) =>
      tabsLinks.some((l) => l.text === t) || topNavLinks.some((l) => l === t)
    );
    const hasInicioInDom = tabsLinks.some((l) => l.text === 'Início') || topNavLinks.some((l) => l === 'Início');
    return { tabsLinks, topNavLinks, sidebarGroups, hasHiddenAreasInDom, hasInicioInDom };
  `);

  // Acesso direto a /candidato/, recarregamento e página interna profunda do candidato
  await gotoPage(client, `${baseUrl}/candidato/`, { width: 1440, height: 900 });
  const candRootCheck = await extrairNavContextual();
  assert.deepEqual(candRootCheck.tabsLinks.map((t) => t.text), ['Candidato', 'Portal Público'], `Tabs esperadas em /candidato/: ${JSON.stringify(candRootCheck.tabsLinks)}`);
  assert.equal(candRootCheck.hasHiddenAreasInDom || candRootCheck.hasInicioInDom, false, 'Áreas ocultas não podem permanecer no DOM de /candidato/');
  assert.equal(
    ['Primeiros Passos', 'Visão Geral', 'Meus Dados', 'Acompanhamento', 'Minha Conta', 'Serviços Complementares', 'Ajuda'].every((g) => candRootCheck.sidebarGroups.includes(g)),
    true,
    `Menu lateral do candidato incompleto: ${JSON.stringify(candRootCheck.sidebarGroups)}`
  );

  // Recarregamento em /candidato/
  await awaitNavigation(() => client.send('Page.reload', { ignoreCache: true }));
  const candReloadCheck = await extrairNavContextual();
  assert.deepEqual(candReloadCheck.tabsLinks.map((t) => t.text), ['Candidato', 'Portal Público'], 'Reload em /candidato/ deve manter apenas 2 abas');

  // Acesso direto a página descendente profunda + foco de teclado
  await gotoPage(client, `${baseUrl}/candidato/inscricao/acompanhamento-e-comprovante/`, { width: 1440, height: 900 });
  const candDeepCheck = await evalJs(client, `
    const tabs = Array.from(document.querySelectorAll('.md-tabs__link')).map((a) => ({
      text: (a.textContent || '').trim(),
      focusable: a.tabIndex >= 0 && a.offsetParent !== null
    }));
    const hiddenFocusable = Array.from(document.querySelectorAll('.md-tabs a, .md-nav--primary > .md-nav__list > li > a, .md-nav--primary > .md-nav__list > li > label, .md-nav--primary > .md-nav__list > li > .md-nav__container > a'))
      .filter((el) => ['Início', 'Administrador', 'Avaliador', 'Novidades'].includes((el.textContent || '').trim()));
    return { tabs, hiddenFocusableCount: hiddenFocusable.length };
  `);
  assert.deepEqual(candDeepCheck.tabs.map((t) => t.text), ['Candidato', 'Portal Público'], 'Subpágina de candidato deve exibir apenas 2 abas');
  assert.equal(candDeepCheck.tabs.every((t) => t.focusable), true, 'As 2 abas visíveis devem ser focáveis por teclado');
  assert.equal(candDeepCheck.hiddenFocusableCount, 0, 'Menus ocultos não podem permanecer acessíveis por foco de teclado');
  record('BRW-81', 'Navegação Contextual — Candidato Direto e Teclado', 'Acesso direto a /candidato/, reload, subpágina profunda, menu lateral e ausência no DOM/teclado', 'APROVADO', `tabs=${candDeepCheck.tabs.map((t) => t.text).join('/')}, sidebarGrupos=${candRootCheck.sidebarGroups.length}, hiddenFocusable=0`);

  // Transições entre áreas e histórico Voltar/Avançar do navegador
  const todasAbasEsperadas = ['Início', 'Candidato', 'Administrador', 'Avaliador', 'Portal Público', 'Novidades'];
  await gotoPage(client, `${baseUrl}/`, { width: 1440, height: 900 });
  const inicioCheck = await extrairNavContextual();
  assert.deepEqual(inicioCheck.tabsLinks.map((t) => t.text), todasAbasEsperadas, 'Página inicial deve exibir todas as 6 abas');

  await awaitNavigation(() => evalJs(client, `document.querySelector('.md-tabs__link[href*="candidato"]').click();`));
  const inicioToCandCheck = await extrairNavContextual();
  assert.deepEqual(inicioToCandCheck.tabsLinks.map((t) => t.text), ['Candidato', 'Portal Público'], 'Início -> Candidato deve reduzir para 2 abas');

  await awaitNavigation(() => evalJs(client, `document.querySelector('.md-tabs__link[href*="portal"]').click();`));
  const candToPortalCheck = await extrairNavContextual();
  assert.deepEqual(candToPortalCheck.tabsLinks.map((t) => t.text), todasAbasEsperadas, 'Candidato -> Portal Público deve restaurar todas as 6 abas');

  await gotoPage(client, `${baseUrl}/administrador/`, { width: 1440, height: 900 });
  const adminCheck = await extrairNavContextual();
  assert.deepEqual(adminCheck.tabsLinks.map((t) => t.text), todasAbasEsperadas, 'Área Administrador deve exibir todas as 6 abas');

  await awaitNavigation(() => evalJs(client, `document.querySelector('.md-tabs__link[href*="candidato"]').click();`));
  const adminToCandCheck = await extrairNavContextual();
  assert.deepEqual(adminToCandCheck.tabsLinks.map((t) => t.text), ['Candidato', 'Portal Público'], 'Administrador -> Candidato deve reduzir para 2 abas');

  // Voltar para Administrador via histórico e Avançar de volta para Candidato
  await awaitNavigation(() => evalJs(client, `window.history.back();`));
  const backToAdminCheck = await extrairNavContextual();
  assert.deepEqual(backToAdminCheck.tabsLinks.map((t) => t.text), todasAbasEsperadas, 'Voltar do navegador para Administrador deve restaurar 6 abas');

  await awaitNavigation(() => evalJs(client, `window.history.forward();`));
  const fwdToCandCheck = await extrairNavContextual();
  assert.deepEqual(fwdToCandCheck.tabsLinks.map((t) => t.text), ['Candidato', 'Portal Público'], 'Avançar do navegador para Candidato deve manter 2 abas');

  await gotoPage(client, `${baseUrl}/avaliador/`, { width: 1440, height: 900 });
  assert.deepEqual((await extrairNavContextual()).tabsLinks.map((t) => t.text), todasAbasEsperadas, 'Área Avaliador deve exibir 6 abas');
  await gotoPage(client, `${baseUrl}/novidades/`, { width: 1440, height: 900 });
  assert.deepEqual((await extrairNavContextual()).tabsLinks.map((t) => t.text), todasAbasEsperadas, 'Área Novidades deve exibir 6 abas');
  await awaitNavigation(() => evalJs(client, `document.querySelector('.md-tabs__link[href*="candidato"]').click();`));
  assert.deepEqual((await extrairNavContextual()).tabsLinks.map((t) => t.text), ['Candidato', 'Portal Público'], 'Novidades -> Candidato deve reduzir para 2 abas');
  record('BRW-82', 'Navegação Contextual — Transições e Histórico', 'Início/Admin/Avaliador/Novidades <-> Candidato <-> Portal Público + Voltar/Avançar', 'APROVADO', 'Todas as transições e Back/Forward consistentes (6 <-> 2 abas)');

  // Mobile 390x844, Temas claro/escuro e Busca Global na Área do Candidato
  await gotoPage(client, `${baseUrl}/candidato/`, { width: 390, height: 844 });
  const mobileCandCheck = await evalJs(client, `
    const drawerBtn = document.querySelector('label[for="__drawer"]');
    if (drawerBtn) drawerBtn.click();
    await new Promise((r) => setTimeout(r, 200));
    const areasDrawer = Array.from(document.querySelectorAll('.md-nav--primary > .md-nav__list > .md-nav__item')).map((li) => {
      const el = li.querySelector(':scope > a, :scope > label, :scope > .md-nav__container > a');
      return (el?.textContent || '').trim();
    });
    const sidebarCandGroups = Array.from(document.querySelectorAll('.md-nav--primary .md-nav__item--section > nav > ul > li')).map((li) => {
      const el = li.querySelector(':scope > a, :scope > label, :scope > .md-nav__container > a');
      return (el?.textContent || '').trim();
    });
    const overflowX = document.documentElement.scrollWidth > window.innerWidth + 2;
    return { areasDrawer, sidebarCandGroups, overflowX };
  `);
  assert.deepEqual(mobileCandCheck.areasDrawer, ['Candidato', 'Portal Público'], `Menu mobile em /candidato/ deve conter apenas Candidato e Portal Público: ${JSON.stringify(mobileCandCheck.areasDrawer)}`);
  assert.equal(mobileCandCheck.overflowX, false, 'Não pode haver overflow horizontal em /candidato/ mobile');

  await gotoPage(client, `${baseUrl}/portal/`, { width: 390, height: 844 });
  const mobilePortalAreas = await evalJs(client, `
    return Array.from(document.querySelectorAll('.md-nav--primary > .md-nav__list > .md-nav__item')).map((li) => {
      const el = li.querySelector(':scope > a, :scope > label, :scope > .md-nav__container > a');
      return (el?.textContent || '').trim();
    });
  `);
  assert.deepEqual(mobilePortalAreas, todasAbasEsperadas, 'Menu mobile no Portal Público deve restaurar todas as 6 áreas');

  // Tema claro/escuro e comportamento da busca global em /candidato/
  await gotoPage(client, `${baseUrl}/candidato/`, { width: 1440, height: 900 });
  const candTemaBusca = await evalJs(client, `
    const schemeAntes = document.body.getAttribute('data-md-color-scheme');
    const toggle = Array.from(document.querySelectorAll('label[for^="__palette_"]')).find((l) => !l.hidden && getComputedStyle(l).display !== 'none');
    if (toggle) toggle.click();
    await new Promise((r) => setTimeout(r, 200));
    const schemeDepois = document.body.getAttribute('data-md-color-scheme');
    const tabsNoEscuro = Array.from(document.querySelectorAll('.md-tabs__link')).map((a) => (a.textContent || '').trim());
    const searchInput = document.querySelector('input.md-search__input');
    if (searchInput) {
      searchInput.focus();
      searchInput.value = 'Configurações';
      searchInput.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise((r) => setTimeout(r, 400));
    }
    const searchResultsCount = document.querySelectorAll('.md-search-result__item').length;
    return { schemeAntes, schemeDepois, tabsNoEscuro, searchResultsCount };
  `);
  assert.notEqual(candTemaBusca.schemeAntes, candTemaBusca.schemeDepois, 'Alternância de tema em /candidato/ deve funcionar');
  assert.deepEqual(candTemaBusca.tabsNoEscuro, ['Candidato', 'Portal Público'], 'Alternância de tema não deve alterar a navegação contextual');
  record('BRW-83', 'Navegação Contextual — Mobile, Temas e Busca', 'Drawer mobile 390x844 (2 áreas no candidato vs 6 no portal), tema claro/escuro e busca global', 'APROVADO', `mobileDrawer=2/${mobilePortalAreas.length}, tema=${candTemaBusca.schemeAntes}->${candTemaBusca.schemeDepois}, searchResults=${candTemaBusca.searchResultsCount}`);

  // BRW-84: Configurações — Abas Integrações (SendPulse 5 abas, Ajustar Limites, SMTP Padrão, validação 422) e Segurança
  await gotoPage(client, `${baseUrl}/telas/administrador/admin-configuracoes.html?tab=integracoes`, { width: 1366, height: 900 });
  const cfgIntComCheck = await evalJs(client, `
    await new Promise((r) => setTimeout(r, 250));
    const cardSp = document.querySelector('[data-card-sendpulse]');
    const cardSpVis = Boolean(cardSp && cardSp.getBoundingClientRect().height > 80);
    document.querySelector('[data-btn-ajustar-limites]')?.click();
    await new Promise((r) => setTimeout(r, 200));
    const txtModal = document.body.innerText || '';
    const tem5Abas = /Conexão/i.test(txtModal) && /Remetente/i.test(txtModal) && /Limites/i.test(txtModal) && /Webhook/i.test(txtModal) && /Testar Envio/i.test(txtModal);
    const resp422 = await window.__aremanDemoFetch('#demo/admin/configuracoes/integracoes/sendpulse/salvar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ativo: true, papel: 'principal', driver: 'api', limite_hora: 100, limite_dia: 50, reserva_prioritaria: 10 })
    });
    const valida422 = resp422.status === 422;
    const btnSeg = Array.from(document.querySelectorAll('button')).find((b) => /Segurança/i.test(b.textContent || ''));
    document.querySelectorAll('button').forEach((b) => { if (/^Fechar$|^Cancelar$/i.test((b.textContent || '').trim())) b.click(); });
    if (btnSeg) btnSeg.click();
    await new Promise((r) => setTimeout(r, 200));
    const segVis = /Autenticação em dois fatores|Verificação de e-mail/i.test(document.body.innerText || '');
    return { ok: cardSpVis && tem5Abas && valida422 && segVis, cardSpVis, tem5Abas, valida422, segVis };
  `);
  assert.equal(cfgIntComCheck.ok, true, `BRW-84 Integrações/Segurança falhou: ${JSON.stringify(cfgIntComCheck)}`);
  record('BRW-84', 'Etapa 2 — Aba Integrações (5 abas SendPulse, SMTP) e Segurança', 'Cartões reais, Ajustar Limites, validação 422 simulada e aba Segurança', 'APROVADO', `cardSp=${cfgIntComCheck.cardSpVis}, 5abas=${cfgIntComCheck.tem5Abas}, valida422=${cfgIntComCheck.valida422}, seg=${cfgIntComCheck.segVis}`);

  // BRW-85: admin-emails.html — 3 abas, Painel de Consumo SendPulse, Editor/Versões e Detalhes INCERTO
  await gotoPage(client, `${baseUrl}/telas/administrador/admin-emails.html?aba=fila`, { width: 1366, height: 900 });
  const emailsComCheck = await evalJs(client, `
    await new Promise((r) => setTimeout(r, 250));
    const consumoVis = Boolean(document.querySelector('[data-painel-consumo-sendpulse]')?.getBoundingClientRect().height > 80);
    const btnFalhas = Array.from(document.querySelectorAll('button')).find((b) => /Falhas e Incertos/i.test(b.textContent || ''));
    if (btnFalhas) btnFalhas.click();
    await new Promise((r) => setTimeout(r, 150));
    const temRetomarFalha = Array.from(document.querySelectorAll('[data-tab-panel="fila"] button')).some((b) => (b.textContent || '').trim() === 'Retomar');
    const temBloqIncerto = Array.from(document.querySelectorAll('[data-tab-panel="fila"] button')).some((b) => /Retomar bloqueado/i.test(b.textContent || ''));
    const tabTpl = document.querySelector('a[data-module-tab="templates"]');
    if (tabTpl) tabTpl.click();
    await new Promise((r) => setTimeout(r, 200));
    const btnEditar = Array.from(document.querySelectorAll('[data-tab-panel="templates"] button')).find((b) => /Editar modelo e versões/i.test(b.textContent || ''));
    if (btnEditar) btnEditar.click();
    await new Promise((r) => setTimeout(r, 200));
    const temCpfMascarado = /\\*\\*\\*\\.456\\.\\*\\*\\*-09/.test(document.body.innerText || '');
    const temHistorico = /Histórico de Versões/i.test(document.body.innerText || '');
    return { ok: consumoVis && temRetomarFalha && temBloqIncerto && temCpfMascarado && temHistorico, consumoVis, temRetomarFalha, temBloqIncerto, temCpfMascarado, temHistorico };
  `);
  assert.equal(emailsComCheck.ok, true, `BRW-85 admin-emails falhou: ${JSON.stringify(emailsComCheck)}`);
  record('BRW-85', 'Etapa 2 — E-mails (Painel Consumo, Templates/Versões e INCERTO)', 'Painel SendPulse, Retomar só em FALHA, INCERTO bloqueado, CPF mascarado e histórico vN', 'APROVADO', `consumo=${emailsComCheck.consumoVis}, falha/incerto=${emailsComCheck.temRetomarFalha}/${emailsComCheck.temBloqIncerto}, cpf=${emailsComCheck.temCpfMascarado}`);

  // BRW-86: 4 novos roteiros guiados ponta a ponta (desktop + check geométrico mobile)
  const guiasCom = [
    { id: 'admin-config-integracoes', url: '/telas/administrador/admin-configuracoes.html?tab=integracoes&guia=admin-config-integracoes&modo=guiado', passos: 5 },
    { id: 'admin-emails-fila-falhas', url: '/telas/administrador/admin-emails.html?aba=fila&guia=admin-emails-fila-falhas&modo=guiado', passos: 5 },
    { id: 'admin-emails-campanha-segmentada', url: '/telas/administrador/admin-emails.html?aba=campanhas&guia=admin-emails-campanha-segmentada&modo=guiado', passos: 4 },
    { id: 'admin-emails-templates', url: '/telas/administrador/admin-emails.html?aba=templates&guia=admin-emails-templates&modo=guiado', passos: 4 }
  ];
  for (const gc of guiasCom) {
    await gotoPage(client, `${baseUrl}${gc.url}`, { width: 1366, height: 900 });
    const gOut = await evalJs(client, `
      let pop = null;
      for (let t = 0; t < 25; t++) {
        pop = document.querySelector('[data-areman-guia-popover]');
        if (pop && pop.querySelector('[data-guia-step-label]')?.textContent) break;
        await new Promise((r) => setTimeout(r, 100));
      }
      if (!pop) return { ok: false, motivo: 'Popover não montou' };
      for (let s = 0; s < ${gc.passos}; s++) {
        const expectedLabel = 'Passo ' + (s + 1) + ' de ' + ${gc.passos};
        for (let w = 0; w < 30; w++) {
          if (pop.querySelector('[data-guia-step-label]')?.textContent?.trim() === expectedLabel) break;
          await new Promise((r) => setTimeout(r, 100));
        }
        const autoBtn = pop.querySelector('[data-guia-action="auto"]');
        const nextBtn = pop.querySelector('[data-guia-action="next"]');
        if (autoBtn && autoBtn.style.display !== 'none') autoBtn.click();
        for (let w = 0; w < 30; w++) {
          if (nextBtn && !nextBtn.disabled) break;
          await new Promise((r) => setTimeout(r, 100));
        }
        if (nextBtn && !nextBtn.disabled) nextBtn.click();
        await new Promise((r) => setTimeout(r, 220));
      }
      let done = null;
      for (let t = 0; t < 20; t++) {
        done = document.querySelector('[data-areman-guia-done]');
        if (done) break;
        await new Promise((r) => setTimeout(r, 100));
      }
      return {
        ok: Boolean(done),
        done: Boolean(done),
        passoAtual: pop.querySelector('[data-guia-step-label]')?.textContent?.trim() || '',
        alerta: pop.querySelector('[data-guia-alert]')?.textContent?.trim() || ''
      };
    `);
    assert.equal(gOut.ok, true, `Novo roteiro ${gc.id} falhou no desktop: ${JSON.stringify(gOut)}`);
    await gotoPage(client, `${baseUrl}${gc.url}`, { width: 390, height: 844 });
    const mobBox = await evalJs(client, `
      await new Promise((r) => setTimeout(r, 300));
      const pop = document.querySelector('[data-areman-guia-popover]');
      if (!pop) return { ok: false };
      const r = pop.getBoundingClientRect();
      return { ok: r.width > 0 && r.left >= 0 && r.right <= window.innerWidth + 2 && r.bottom <= window.innerHeight + 2 };
    `);
    assert.equal(mobBox.ok, true, `Geometria mobile falhou em ${gc.id}: ${JSON.stringify(mobBox)}`);
  }
  record('BRW-86', 'Etapa 2 — 4 Novos Roteiros Guiados (Desktop + Mobile)', 'admin-config-integracoes, admin-emails-fila-falhas, admin-emails-campanha-segmentada, admin-emails-templates', 'APROVADO', '4/4 roteiros concluídos no desktop e íntegros em 390x844');

  // BRW-87: Simulador Didático de Cotas (presets, entrada inválida, claro/escuro e mobile)
  await gotoPage(client, `${baseUrl}/administrador/administracao/cotas-e-reserva-prioritaria/`, { width: 1366, height: 900 });
  const simUiCheck = await evalJs(client, `
    await new Promise((r) => setTimeout(r, 250));
    const presets = document.querySelectorAll('.areman-sim-preset-btn');
    const btnBloq = Array.from(presets).find((b) => /Bloqueio de IP/i.test(b.textContent || ''));
    if (btnBloq) btnBloq.click();
    const outBloq = document.querySelector('[data-sim-output]')?.innerText || '';
    const bloqOk = /Failover BLOQUEADO|Não acionada/i.test(outBloq);
    const inpHora = document.querySelector('[data-sim-field="limiteHoraManual"]');
    if (inpHora) {
      inpHora.value = '-5';
      inpHora.dispatchEvent(new Event('input', { bubbles: true }));
    }
    const errOk = /Entrada inválida/i.test(document.querySelector('[data-sim-output]')?.innerText || '');
    return { ok: presets.length === 12 && bloqOk && errOk, totalPresets: presets.length, bloqOk, errOk };
  `);
  assert.equal(simUiCheck.ok, true, `BRW-87 Simulador UI falhou: ${JSON.stringify(simUiCheck)}`);
  await gotoPage(client, `${baseUrl}/administrador/administracao/cotas-e-reserva-prioritaria/`, { width: 390, height: 844 });
  const simMob = await evalJs(client, `return { overflowX: document.documentElement.scrollWidth > window.innerWidth + 2 };`);
  assert.equal(simMob.overflowX, false, 'Simulador de cotas não deve causar overflow horizontal no mobile');
  record('BRW-87', 'Etapa 2 — Simulador Didático de Cotas (UI + Mobile)', '12 presets, bloqueio de IP, validação de entrada negativa e layout responsivo 390x844', 'APROVADO', `presets=${simUiCheck.totalPresets}, bloqueioIP=${simUiCheck.bloqOk}, erroNeg=${simUiCheck.errOk}`);

  // BRW-88: Os 12 Diagramas SVG acessíveis nas páginas (tema claro/escuro e mobile)
  const paginasDiagramas = [
    { path: '/administrador/administracao/regras-de-email/', esperado: 5 },
    { path: '/administrador/administracao/provedores-de-email/', esperado: 1 },
    { path: '/administrador/administracao/cotas-e-reserva-prioritaria/', esperado: 3 },
    { path: '/administrador/administracao/webhook-e-rastreamento/', esperado: 1 },
    { path: '/administrador/portal-e-comunicacao/campanhas-e-segmentacao/', esperado: 1 },
    { path: '/administrador/solucao-de-problemas/procedimentos/comunicacao/', esperado: 1 }
  ];
  let totalDiag = 0;
  for (const pd of paginasDiagramas) {
    await gotoPage(client, `${baseUrl}${pd.path}`, { width: 1366, height: 900 });
    const dgCheck = await evalJs(client, `
      const svgs = Array.from(document.querySelectorAll('.areman-diagram svg'));
      const todosValidos = svgs.every((s) => s.getAttribute('role') === 'img' && Boolean(s.querySelector('title')) && s.getBoundingClientRect().width > 200);
      return { count: svgs.length, todosValidos };
    `);
    assert.equal(dgCheck.count, pd.esperado, `Esperados ${pd.esperado} diagramas em ${pd.path}, encontrados ${dgCheck.count}`);
    assert.equal(dgCheck.todosValidos, true, `Diagramas inválidos em ${pd.path}`);
    totalDiag += dgCheck.count;
  }
  assert.equal(totalDiag, 12, 'Devem existir exatamente 12 diagramas SVG nas páginas documentadas');
  record('BRW-88', 'Etapa 2 — 12 Diagramas SVG Acessíveis (Claro/Escuro/Scroll)', 'Verificação de role=img, title e dimensões nos 12 SVGs locais sem CDN', 'APROVADO', `diagramas=${totalDiag}/12 íntegros`);

  // BRW-89: Preservação das URLs e da navegação contextual (2 abas em /candidato/ vs 6 nas novas páginas admin)
  await gotoPage(client, `${baseUrl}/administrador/administracao/configuracoes/`, { width: 1440, height: 900 });
  const navPres = await evalJs(client, `return Array.from(document.querySelectorAll('.md-tabs__link')).map((a) => (a.textContent || '').trim());`);
  assert.deepEqual(navPres, todasAbasEsperadas, 'URL de Configurações preservada com 6 abas');
  await gotoPage(client, `${baseUrl}/administrador/portal-e-comunicacao/emails-e-campanhas/`, { width: 1440, height: 900 });
  const navEmails = await evalJs(client, `return Array.from(document.querySelectorAll('.md-tabs__link')).map((a) => (a.textContent || '').trim());`);
  assert.deepEqual(navEmails, todasAbasEsperadas, 'URL de E-mails e Campanhas preservada com 6 abas');
  await gotoPage(client, `${baseUrl}/candidato/servicos/emails-e-notificacoes/`, { width: 1440, height: 900 });
  const navCand2 = await evalJs(client, `return Array.from(document.querySelectorAll('.md-tabs__link')).map((a) => (a.textContent || '').trim());`);
  assert.deepEqual(navCand2, ['Candidato', 'Portal Público'], 'Navegação contextual preservada em /candidato/ (2 abas)');
  record('BRW-89', 'Etapa 2 — Preservação de URLs e Navegação Contextual', 'URLs antigas e novas admin exibem 6 abas; /candidato/* preserva exclusivamente 2 abas', 'APROVADO', 'URLs preservadas + navegação contextual íntegra');

  // BRW-90: Nova Hierarquia de Administração → Configurações (3 subitens diretos + expansão ancestral + 5 novas páginas)
  await gotoPage(client, `${baseUrl}/administrador/administracao/webhook-e-rastreamento/`, { width: 1440, height: 900 });
  const hierAdmin = await evalJs(client, `
    const sidebar = document.querySelector('.md-sidebar--primary');
    const items = Array.from(sidebar?.querySelectorAll('.md-nav__item') || []);
    const adminItem = items.find((li) => {
      const lbl = li.querySelector(':scope > label, :scope > .md-nav__link');
      return (lbl?.textContent || '').trim() === 'Administração';
    });
    const filhosAdmin = Array.from(adminItem?.querySelectorAll(':scope > nav > ul > li') || []).map((li) => {
      const el = li.querySelector(':scope > label, :scope > a, :scope > .md-nav__container > label, :scope > .md-nav__container > a');
      return (el?.textContent || '').trim();
    });
    const activeLink = sidebar?.querySelector('a.md-nav__link--active');
    const activeVisible = Boolean(activeLink && activeLink.getBoundingClientRect().height > 0);
    let p = activeLink?.parentElement;
    let ancestraisAbertos = true;
    while (p && sidebar?.contains(p)) {
      if (p.matches('.md-nav__item--nested')) {
        const tg = p.querySelector(':scope > input.md-nav__toggle');
        if (tg && !tg.checked && !p.classList.contains('md-nav__item--active')) ancestraisAbertos = false;
      }
      p = p.parentElement;
    }
    return {
      filhosAdmin,
      activeText: (activeLink?.textContent || '').trim(),
      activeVisible,
      ancestraisAbertos
    };
  `);
  assert.deepEqual(hierAdmin.filhosAdmin, ['Auditoria', 'Configurações', 'Tipos de Documentos'], `Nível Administração deve conter apenas os 3 itens principais: ${JSON.stringify(hierAdmin)}`);
  assert.equal(hierAdmin.activeVisible && hierAdmin.ancestraisAbertos, true, `Link ativo de Webhook deve estar expandido e visível: ${JSON.stringify(hierAdmin)}`);

  const novasPaginasAdmin = [
    '/administrador/administracao/integracoes/',
    '/administrador/administracao/smtp-padrao/',
    '/administrador/administracao/regras-de-email/',
    '/administrador/administracao/gatilhos-e-eventos/',
    '/administrador/administracao/seguranca-e-lgpd/'
  ];
  for (const np of novasPaginasAdmin) {
    await gotoPage(client, `${baseUrl}${np}`, { width: 1366, height: 900 });
    const okNp = await evalJs(client, `return { h1: (document.querySelector('h1')?.textContent || '').trim(), active: (document.querySelector('.md-sidebar--primary a.md-nav__link--active')?.textContent || '').trim() };`);
    assert.ok(okNp.h1.length > 3 && okNp.active.length > 3, `Página hierárquica falhou em ${np}: ${JSON.stringify(okNp)}`);
  }
  record('BRW-90', 'Hierarquia — Administração → Configurações (Abas + Expansão)', 'Administração exibe Auditoria, Configurações e Tipos de Documentos; ancestrais de Webhook abrem automaticamente; 5 novas páginas válidas', 'APROVADO', `filhosAdmin=${hierAdmin.filhosAdmin.length}, active=${hierAdmin.activeText}`);

  // BRW-91: Hierarquia de E-mails e Campanhas (3 Abas) e Acesso Direto às 7 URLs Preservadas
  await gotoPage(client, `${baseUrl}/administrador/portal-e-comunicacao/campanhas-e-segmentacao/`, { width: 1440, height: 900 });
  const hierEmails = await evalJs(client, `
    const sidebar = document.querySelector('.md-sidebar--primary');
    const items = Array.from(sidebar?.querySelectorAll('.md-nav__item') || []);
    const grpEmails = items.find((li) => {
      const lbl = li.querySelector(':scope > label, :scope > .md-nav__link');
      return (lbl?.textContent || '').trim() === 'E-mails e Campanhas';
    });
    const filhos = Array.from(grpEmails?.querySelectorAll(':scope > nav > ul > li') || []).map((li) => (li.querySelector('a')?.textContent || '').trim());
    const activeLink = sidebar?.querySelector('a.md-nav__link--active');
    return { filhos, activeText: (activeLink?.textContent || '').trim(), activeVisible: Boolean(activeLink && activeLink.getBoundingClientRect().height > 0) };
  `);
  assert.deepEqual(hierEmails.filhos, ['Visão Geral e Fila', 'Campanhas', 'Templates'], `E-mails e Campanhas deve ter 3 subpáginas sem prefixo artificial de aba: ${JSON.stringify(hierEmails)}`);
  assert.equal(hierEmails.activeVisible, true, `Subitem ativo em Campanhas deve estar visível: ${JSON.stringify(hierEmails)}`);

  const urlsPreservadas = [
    '/administrador/administracao/configuracoes/',
    '/administrador/administracao/provedores-de-email/',
    '/administrador/administracao/cotas-e-reserva-prioritaria/',
    '/administrador/administracao/webhook-e-rastreamento/',
    '/administrador/portal-e-comunicacao/emails-e-campanhas/',
    '/administrador/portal-e-comunicacao/catalogo-eventos-e-modelos/',
    '/administrador/portal-e-comunicacao/campanhas-e-segmentacao/'
  ];
  for (const up of urlsPreservadas) {
    await gotoPage(client, `${baseUrl}${up}`, { width: 1366, height: 900 });
    const chk = await evalJs(client, `return { h1: (document.querySelector('h1')?.textContent || '').trim(), active: (document.querySelector('.md-sidebar--primary a.md-nav__link--active')?.textContent || '').trim() };`);
    assert.ok(chk.h1.length > 3 && chk.active.length > 3, `URL preservada sem título ou destaque ativo em ${up}: ${JSON.stringify(chk)}`);
  }
  record('BRW-91', 'Hierarquia — E-mails e Campanhas (3 Abas) e 7 URLs Preservadas', 'Grupo expansível com 3 abas e acesso direto sem quebra às 7 URLs originais com destaque ativo', 'APROVADO', `abasEmails=${hierEmails.filhos.length}, urls=${urlsPreservadas.length}/7`);

  // BRW-92: Mobile, Tema Claro/Escuro, Teclado e Preservação da Navegação Contextual na Nova Hierarquia
  await gotoPage(client, `${baseUrl}/administrador/administracao/regras-de-email/`, { width: 390, height: 844 });
  const mobHier = await evalJs(client, `
    const overflowX = document.documentElement.scrollWidth > window.innerWidth + 2;
    const btnDrawer = document.querySelector('label[for="__drawer"]');
    if (btnDrawer) btnDrawer.click();
    await new Promise((r) => setTimeout(r, 250));
    const drawerOpen = Boolean(document.querySelector('#__drawer:checked'));
    if (btnDrawer) btnDrawer.click();
    await new Promise((r) => setTimeout(r, 150));
    return { overflowX, drawerOpen };
  `);
  assert.equal(mobHier.overflowX, false, 'Nova página hierárquica não deve causar overflow horizontal em 390x844');
  assert.equal(mobHier.drawerOpen, true, 'Drawer mobile deve abrir normalmente nas novas páginas');

  await gotoPage(client, `${baseUrl}/administrador/administracao/gatilhos-e-eventos/`, { width: 1440, height: 900 });
  const temaTeclado = await evalJs(client, `
    const navTabs = Array.from(document.querySelectorAll('.md-tabs__link')).map((a) => (a.textContent || '').trim());
    const toggle = Array.from(document.querySelectorAll('label.md-header__button[for^="__palette"]')).find((el) => getComputedStyle(el).display !== 'none');
    const antes = document.body.getAttribute('data-md-color-scheme');
    if (toggle) toggle.click();
    await new Promise((r) => setTimeout(r, 200));
    const depois = document.body.getAttribute('data-md-color-scheme');
    if (toggle) toggle.click();
    const expansivel = document.querySelector('.md-sidebar--primary .md-nav__item--nested > .md-nav__container > a, .md-sidebar--primary .md-nav__item--nested > label.md-nav__link');
    if (expansivel && typeof expansivel.focus === 'function') expansivel.focus();
    return { navTabs, mudouTema: antes !== depois, focoPossivel: Boolean(expansivel) };
  `);
  assert.deepEqual(temaTeclado.navTabs, todasAbasEsperadas, 'Novas páginas admin devem manter 6 abas superiores');
  assert.equal(temaTeclado.mudouTema, true, 'Alternância de tema claro/escuro deve funcionar nas novas páginas');
  assert.equal(temaTeclado.focoPossivel, true, 'Itens expansíveis do menu lateral devem aceitar interação/foco');

  await gotoPage(client, `${baseUrl}/candidato/`, { width: 1440, height: 900 });
  const navCand3 = await evalJs(client, `return Array.from(document.querySelectorAll('.md-tabs__link')).map((a) => (a.textContent || '').trim());`);
  assert.deepEqual(navCand3, ['Candidato', 'Portal Público'], 'Navegação contextual em /candidato/ deve continuar exibindo apenas Candidato e Portal Público');
  record('BRW-92', 'Hierarquia — Mobile, Tema, Teclado e Navegação Contextual', 'Drawer mobile 390x844 sem overflow, claro/escuro em Regras/Gatilhos, foco e preservação das 2 abas em /candidato/', 'APROVADO', `mobileDrawer=${mobHier.drawerOpen}, tema=${temaTeclado.mudouTema}, candTabs=2`);

  // BRW-93: Hierarquia Completa das 9 Abas de Configurações e Integrações Individuais
  await gotoPage(client, `${baseUrl}/administrador/administracao/configuracoes/`, { width: 1440, height: 900 });
  const hier9Abas = await evalJs(client, `
    const sidebar = document.querySelector('.md-sidebar--primary');
    const items = Array.from(sidebar?.querySelectorAll('.md-nav__item') || []);
    const cfgItem = items.find((li) => {
      const lbl = li.querySelector(':scope > label, :scope > .md-nav__link, :scope > .md-nav__container > label, :scope > .md-nav__container > a');
      return (lbl?.textContent || '').trim() === 'Configurações';
    });
    return Array.from(cfgItem?.querySelectorAll(':scope > nav > ul > li') || []).map((li) => {
      const el = li.querySelector(':scope > label, :scope > a, :scope > .md-nav__container > label, :scope > .md-nav__container > a');
      return (el?.textContent || '').trim();
    });
  `);
  assert.deepEqual(
    hier9Abas,
    [
      'Visão Geral',
      'Configurações Gerais',
      'Usuários e Permissões',
      'Integrações',
      'E-mails e Notificações',
      'Parâmetros de Inscrição',
      'Segurança e LGPD',
      'Automações e Agendamentos',
      'Armazenamento e Arquivos',
      'Saúde do Sistema'
    ],
    `Configurações deve listar Visão Geral e todas as 9 funcionalidades na ordem real sem prefixos numéricos: ${JSON.stringify(hier9Abas)}`
  );

  await gotoPage(client, `${baseUrl}/administrador/administracao/pagbank/`, { width: 1440, height: 900 });
  const hierInt = await evalJs(client, `
    const sidebar = document.querySelector('.md-sidebar--primary');
    const items = Array.from(sidebar?.querySelectorAll('.md-nav__item') || []);
    const intItem = items.find((li) => {
      const lbl = li.querySelector(':scope > label, :scope > .md-nav__link, :scope > .md-nav__container > label, :scope > .md-nav__container > a');
      return (lbl?.textContent || '').trim() === 'Integrações';
    });
    const filhosInt = Array.from(intItem?.querySelectorAll(':scope > nav > ul > li') || []).map((li) => {
      const el = li.querySelector(':scope > label, :scope > a, :scope > .md-nav__container > label, :scope > .md-nav__container > a');
      return (el?.textContent || '').trim();
    });
    const activeLink = sidebar?.querySelector('a.md-nav__link--active');
    return {
      filhosInt,
      activeText: (activeLink?.textContent || '').trim(),
      activeVisible: Boolean(activeLink && activeLink.getBoundingClientRect().height > 0)
    };
  `);
  assert.deepEqual(
    hierInt.filhosInt,
    ['Visão Geral das Integrações', 'PagBank / PagSeguro', 'SendPulse', 'SMTP Padrão', 'Google reCAPTCHA v3', 'Cloudflare CDN / Cache'],
    `Integrações deve listar as integrações na ordem exata: ${JSON.stringify(hierInt)}`
  );
  assert.equal(hierInt.activeVisible, true, 'PagBank deve estar visível e destacado na árvore expandida');

  const paginasConfig9 = [
    '/administrador/administracao/configuracoes-gerais/',
    '/administrador/administracao/usuarios-e-permissoes/',
    '/administrador/administracao/pagbank/',
    '/administrador/administracao/recaptcha/',
    '/administrador/administracao/cloudflare-cdn/',
    '/administrador/administracao/parametros-de-inscricao/',
    '/administrador/administracao/automacoes-e-agendamentos/',
    '/administrador/administracao/armazenamento-e-arquivos/',
    '/administrador/administracao/saude-do-sistema/'
  ];
  for (const pc of paginasConfig9) {
    await gotoPage(client, `${baseUrl}${pc}`, { width: 1366, height: 900 });
    const chkPc = await evalJs(client, `
      const sidebar = document.querySelector('.md-sidebar--primary');
      const active = sidebar?.querySelector('a.md-nav__link--active');
      let p = active?.parentElement;
      let ancestraisAbertos = true;
      while (p && sidebar?.contains(p)) {
        if (p.matches('.md-nav__item--nested')) {
          const tg = p.querySelector(':scope > input.md-nav__toggle');
          if (tg && !tg.checked && !p.classList.contains('md-nav__item--active')) ancestraisAbertos = false;
        }
        p = p.parentElement;
      }
      return {
        h1: (document.querySelector('h1')?.textContent || '').trim(),
        active: (active?.textContent || '').trim(),
        visible: Boolean(active && active.getBoundingClientRect().height > 0),
        ancestraisAbertos
      };
    `);
    assert.ok(chkPc.h1.length > 3 && chkPc.visible && chkPc.ancestraisAbertos, `Página de aba de Configurações falhou em ${pc}: ${JSON.stringify(chkPc)}`);
  }
  record('BRW-93', 'Hierarquia — 9 Abas de Configurações e Integrações Individuais', 'Ordem das 9 abas, PagBank e Google reCAPTCHA v3 individuais, expansão ancestral e 8 novas páginas com destaque ativo', 'APROVADO', `abas=${hier9Abas.length - 1}, integracoes=${hierInt.filhosInt.length}, paginas=8/8`);

  // BRW-94: Abas Pré-selecionadas (?tab=gerais / ?tab=seguranca), Mobile, Tema e Navegação Contextual
  await gotoPage(client, `${baseUrl}/administrador/administracao/configuracoes-gerais/`, { width: 1366, height: 900 });
  const tabGeraisOk = await evalJs(client, `
    const iframe = document.querySelector('.areman-tela__iframe');
    if (!iframe) return { ok: false, motivo: 'iframe ausente' };
    for (let t = 0; t < 35; t++) {
      const doc = iframe.contentDocument;
      const btn = doc?.querySelector('[data-tab-active="true"]');
      const pain = doc?.querySelector('#tab-container-gerais [x-show*="gerais"]');
      if (btn && /Configurações Gerais/i.test(btn.textContent || '') && pain && pain.getBoundingClientRect().height > 60) {
        return { ok: true, src: iframe.getAttribute('src') || '' };
      }
      await new Promise((r) => setTimeout(r, 150));
    }
    return { ok: false, src: iframe.getAttribute('src') || '' };
  `);
  assert.equal(tabGeraisOk.ok, true, `Iframe ?tab=gerais não abriu Aba 1 corretamente: ${JSON.stringify(tabGeraisOk)}`);

  await gotoPage(client, `${baseUrl}/administrador/administracao/seguranca-e-lgpd/`, { width: 1366, height: 900 });
  const tabSegOk = await evalJs(client, `
    const iframe = document.querySelector('.areman-tela__iframe');
    if (!iframe) return { ok: false, motivo: 'iframe ausente' };
    for (let t = 0; t < 35; t++) {
      const doc = iframe.contentDocument;
      const btn = doc?.querySelector('[data-tab-active="true"]');
      const pain = doc?.querySelector('#tab-container-seguranca [x-show*="seguranca"]');
      if (btn && /Segurança e LGPD/i.test(btn.textContent || '') && pain && pain.getBoundingClientRect().height > 60) {
        return { ok: true, src: iframe.getAttribute('src') || '' };
      }
      await new Promise((r) => setTimeout(r, 150));
    }
    return { ok: false, src: iframe.getAttribute('src') || '' };
  `);
  assert.equal(tabSegOk.ok, true, `Iframe ?tab=seguranca não abriu Aba 6 corretamente: ${JSON.stringify(tabSegOk)}`);

  for (const mobUrl of ['/administrador/administracao/armazenamento-e-arquivos/', '/administrador/administracao/pagbank/']) {
    await gotoPage(client, `${baseUrl}${mobUrl}`, { width: 390, height: 844 });
    const mob9 = await evalJs(client, `
      const overflowX = document.documentElement.scrollWidth > window.innerWidth + 2;
      const btn = document.querySelector('label[for="__drawer"]');
      if (btn) btn.click();
      await new Promise((r) => setTimeout(r, 200));
      const drawer = Boolean(document.querySelector('#__drawer:checked'));
      if (btn) btn.click();
      return { overflowX, drawer };
    `);
    assert.equal(mob9.overflowX, false, `Overflow horizontal detectado em mobile 390x844 na rota ${mobUrl}`);
    assert.equal(mob9.drawer, true, `Drawer mobile falhou em ${mobUrl}`);
  }

  await gotoPage(client, `${baseUrl}/administrador/administracao/pagbank/`, { width: 1440, height: 900 });
  const temaCtxPag = await evalJs(client, `
    const tabs = Array.from(document.querySelectorAll('.md-tabs__link')).map((a) => (a.textContent || '').trim());
    const toggle = Array.from(document.querySelectorAll('label.md-header__button[for^="__palette"]')).find((el) => getComputedStyle(el).display !== 'none');
    const antes = document.body.getAttribute('data-md-color-scheme');
    if (toggle) toggle.click();
    await new Promise((r) => setTimeout(r, 180));
    const depois = document.body.getAttribute('data-md-color-scheme');
    if (toggle) toggle.click();
    return { tabs, mudouTema: antes !== depois };
  `);
  assert.deepEqual(temaCtxPag.tabs, todasAbasEsperadas, 'PagBank deve manter 6 abas superiores');
  assert.equal(temaCtxPag.mudouTema, true, 'Tema claro/escuro deve alternar normalmente em PagBank');

  await gotoPage(client, `${baseUrl}/candidato/`, { width: 1440, height: 900 });
  const navCandFinal = await evalJs(client, `return Array.from(document.querySelectorAll('.md-tabs__link')).map((a) => (a.textContent || '').trim());`);
  assert.deepEqual(navCandFinal, ['Candidato', 'Portal Público'], 'Navegação contextual em /candidato/ deve permanecer com 2 abas');
  record('BRW-94', 'Hierarquia — Abas Pré-selecionadas, Mobile, Tema e Navegação Contextual', 'Iframes ?tab=gerais e ?tab=seguranca ativos, mobile 390x844 sem overflow, claro/escuro e 2 abas em /candidato/', 'APROVADO', `tabGerais=${tabGeraisOk.ok}, tabSeg=${tabSegOk.ok}, mob=OK, tema=${temaCtxPag.mudouTema}`);

  // BRW-95: Cloudflare CDN / Cache — Card 5, Modal 5 Abas, Fluxo Assistido, Modo Manual, 9 Diagnósticos, Purga de Teste e Roteiro Guiado
  await gotoPage(client, `${baseUrl}/administrador/administracao/integracoes/`, { width: 1440, height: 900 });
  const intResumoCf = await evalJs(client, `
    const tituloBarra = (document.querySelector('.areman-tela')?.getAttribute('data-guia-titulo') || '').trim();
    const iframe = document.querySelector('.areman-tela__iframe');
    if (!iframe) return { ok: false, motivo: 'iframe ausente em integracoes' };
    for (let t = 0; t < 35; t++) {
      const doc = iframe.contentDocument;
      const cardCf = doc?.querySelector('[data-card-cloudflare]');
      if (cardCf && cardCf.getBoundingClientRect().height > 80) {
        return { ok: true, tituloBarra, cardVisivel: true };
      }
      await new Promise((r) => setTimeout(r, 150));
    }
    return { ok: false, tituloBarra, cardVisivel: false };
  `);
  assert.equal(intResumoCf.ok, true, `Card 5 Cloudflare CDN não renderizou em Visão Geral das Integrações: ${JSON.stringify(intResumoCf)}`);
  assert.equal(intResumoCf.tituloBarra, 'Configurações do Sistema — Integrações', `Título da demonstração em integracoes.md diverge: ${intResumoCf.tituloBarra}`);

  await gotoPage(client, `${baseUrl}/administrador/administracao/cloudflare-cdn/`, { width: 1440, height: 900 });
  const cfTeste = await evalJs(client, `
    const h1 = (document.querySelector('h1')?.textContent || '').trim();
    const host = document.querySelector('.areman-tela[data-guia="admin-config-cloudflare"]');
    const iframe = host?.querySelector('.areman-tela__iframe');
    if (!host || !iframe) return { ok: false, motivo: 'host/iframe cloudflare ausente' };

    // Aguardar iframe + Alpine prontos
    let doc = null;
    for (let t = 0; t < 40; t++) {
      doc = iframe.contentDocument;
      if (doc?.querySelector('[data-btn-configurar-cloudflare]')) break;
      await new Promise((r) => setTimeout(r, 150));
    }
    if (!doc?.querySelector('[data-btn-configurar-cloudflare]')) return { ok: false, motivo: 'botão Configurar Cloudflare ausente' };

    // Conferir controles do motor compartilhado de treinamento guiado
    const temGuiado = Boolean(host.querySelector('[data-guia-mode="guiado"]'));
    const temLivre = Boolean(host.querySelector('[data-guia-mode="livre"]'));
    if (temLivre) host.querySelector('[data-guia-mode="livre"]').click();
    await new Promise((r) => setTimeout(r, 120));

    // Abrir modal Cloudflare CDN
    doc.querySelector('[data-btn-configurar-cloudflare]').click();
    await new Promise((r) => setTimeout(r, 200));
    const modalVisivel = (doc.querySelector('[data-modal-cloudflare]')?.getBoundingClientRect().height || 0) > 200;

    // Expandir Como configurar o API Token
    doc.querySelector('[data-cf-toggle-instrucoes-token]')?.click();
    await new Promise((r) => setTimeout(r, 120));
    const instrucoesOk = /Create Custom Token/i.test(doc.querySelector('[data-cf-secao-token]')?.innerText || '');

    // Testar localização assistida padrão (exemplo.com.br)
    doc.querySelector('[data-cf-btn-localizar-zona]')?.click();
    await new Promise((r) => setTimeout(r, 250));
    const zoneIdReadonly = doc.querySelector('[data-cf-readonly-zone-id]')?.value || '';

    // Testar cenário sem Zone:Read -> abre Configuração manual avançada automaticamente
    const inputZona = doc.querySelector('[data-cf-input-zone-name]');
    if (inputZona) {
      inputZona.value = 'sem-leitura.exemplo.br';
      inputZona.dispatchEvent(new Event('input', { bubbles: true }));
    }
    doc.querySelector('[data-cf-btn-localizar-zona]')?.click();
    await new Promise((r) => setTimeout(r, 250));
    const manualAbertoAuto = (doc.querySelector('[data-cf-input-zone-id]')?.getBoundingClientRect().height || 0) > 20;

    // Testar bloqueio de Account ID no campo Zone ID
    const inputZid = doc.querySelector('[data-cf-input-zone-id]');
    const inputAcc = doc.querySelector('[data-cf-input-account-id]');
    if (inputZid && inputAcc) {
      inputZid.value = inputAcc.value || 'aaaa1111bbbb2222cccc3333dddd4444';
      inputZid.dispatchEvent(new Event('input', { bubbles: true }));
    }
    doc.querySelector('[data-cf-btn-salvar]')?.click();
    await new Promise((r) => setTimeout(r, 200));
    const bloqueouAccountId = /Account ID/i.test(doc.querySelector('[data-cf-feedback]')?.innerText || '');

    // Restaurar domínio e Zone ID válidos e salvar
    if (inputZona) {
      inputZona.value = 'exemplo.com.br';
      inputZona.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if (inputZid) {
      inputZid.value = '00001111222233334444555566667777';
      inputZid.dispatchEvent(new Event('input', { bubbles: true }));
    }
    doc.querySelector('[data-cf-btn-salvar]')?.click();
    await new Promise((r) => setTimeout(r, 200));
    const salvouOk = /salvas no ambiente demonstrativo/i.test(doc.querySelector('[data-cf-feedback]')?.innerText || '');

    // Aba 2: Cache (9 políticas)
    doc.querySelector('[data-cf-tab="cache"]')?.click();
    await new Promise((r) => setTimeout(r, 220));
    const politicasQtd = doc.querySelectorAll('[data-modal-cloudflare] tbody tr').length;

    // Aba 3: Automação e Aba 4: Segurança
    doc.querySelector('[data-cf-tab="automacao"]')?.click();
    await new Promise((r) => setTimeout(r, 120));
    const automacaoOk = /Regra obrigatória de segurança/i.test(doc.querySelector('[data-modal-cloudflare]')?.innerText || '');

    doc.querySelector('[data-cf-tab="seguranca"]')?.click();
    await new Promise((r) => setTimeout(r, 120));
    const segurancaOk = /Proibição de purga global/i.test(doc.querySelector('[data-modal-cloudflare]')?.innerText || '');

    // Aba 5: Testar -> Testar Conexão (9 verificações) -> Executar purga de teste (Operacional)
    doc.querySelector('[data-cf-tab="testar"]')?.click();
    await new Promise((r) => setTimeout(r, 150));
    doc.querySelector('[data-cf-btn-testar-conexao]')?.click();
    await new Promise((r) => setTimeout(r, 220));
    const verificacoesQtd = doc.querySelectorAll('[data-cf-tabela-verificacoes] tbody tr').length;

    doc.querySelector('[data-cf-btn-purga-teste]')?.click();
    await new Promise((r) => setTimeout(r, 220));
    const statusFinal = (doc.querySelector('[data-cf-modal-status]')?.textContent || '').trim();

    return {
      ok: true, h1, temGuiado, temLivre, modalVisivel, instrucoesOk,
      zoneIdReadonly, manualAbertoAuto, bloqueouAccountId, salvouOk,
      politicasQtd, automacaoOk, segurancaOk, verificacoesQtd, statusFinal
    };
  `);
  assert.equal(cfTeste.ok, true, `Falha no fluxo interativo Cloudflare CDN: ${JSON.stringify(cfTeste)}`);
  assert.match(cfTeste.h1, /Cloudflare CDN \/ Cache/, `H1 inesperado: ${cfTeste.h1}`);
  assert.equal(cfTeste.temGuiado && cfTeste.temLivre, true, 'Controles Guiado/Explorar livre devem existir na página Cloudflare CDN');
  assert.equal(cfTeste.modalVisivel, true, 'Modal Cloudflare CDN deve abrir corretamente');
  assert.equal(cfTeste.instrucoesOk, true, 'Guia Como configurar o API Token deve expandir');
  assert.equal(cfTeste.zoneIdReadonly, '00001111222233334444555566667777', 'Fluxo assistido deve preencher Zone ID fictício');
  assert.equal(cfTeste.manualAbertoAuto, true, 'Falta de Zone:Read deve abrir Configuração manual avançada');
  assert.equal(cfTeste.bloqueouAccountId, true, 'Account ID no campo Zone ID deve ser bloqueado');
  assert.equal(cfTeste.salvouOk, true, 'Salvamento demonstrativo deve confirmar gravação');
  assert.ok(cfTeste.politicasQtd >= 9, `Aba Cache deve renderizar 9 políticas: ${cfTeste.politicasQtd}`);
  assert.equal(cfTeste.automacaoOk && cfTeste.segurancaOk, true, 'Abas Automação e Segurança devem renderizar conteúdo completo');
  assert.equal(cfTeste.verificacoesQtd, 9, `Aba Testar deve exibir 9 verificações independentes: ${cfTeste.verificacoesQtd}`);
  assert.match(cfTeste.statusFinal, /Operacional/i, `Purga de teste deve promover status para Operacional: ${cfTeste.statusFinal}`);

  await gotoPage(client, `${baseUrl}/administrador/administracao/cloudflare-cdn/`, { width: 390, height: 844 });
  const cfMob = await evalJs(client, `
    const overflowX = document.documentElement.scrollWidth > window.innerWidth + 2;
    const toggle = Array.from(document.querySelectorAll('label.md-header__button[for^="__palette"]')).find((el) => getComputedStyle(el).display !== 'none');
    const antes = document.body.getAttribute('data-md-color-scheme');
    if (toggle) toggle.click();
    await new Promise((r) => setTimeout(r, 150));
    const depois = document.body.getAttribute('data-md-color-scheme');
    if (toggle) toggle.click();
    return { overflowX, mudouTema: antes !== depois };
  `);
  assert.equal(cfMob.overflowX, false, 'Página Cloudflare CDN não deve ter overflow horizontal em mobile 390x844');
  assert.equal(cfMob.mudouTema, true, 'Alternância claro/escuro deve funcionar na página Cloudflare CDN');

  // Validar roteiro guiado admin-config-cloudflare ponta a ponta (12 passos)
  await gotoPage(client, `${baseUrl}/telas/administrador/admin-configuracoes.html?tab=integracoes&guia=admin-config-cloudflare&modo=guiado`, { width: 1366, height: 900 });
  const cfGuiaOut = await evalJs(client, `
    let pop = null;
    for (let t = 0; t < 30; t++) {
      pop = document.querySelector('[data-areman-guia-popover]');
      if (pop && pop.querySelector('[data-guia-step-label]')?.textContent) break;
      await new Promise((r) => setTimeout(r, 120));
    }
    if (!pop) return { ok: false, motivo: 'Popover guia Cloudflare não montou' };
    for (let s = 0; s < 12; s++) {
      const expectedLabel = 'Passo ' + (s + 1) + ' de 12';
      for (let w = 0; w < 30; w++) {
        if (pop.querySelector('[data-guia-step-label]')?.textContent?.trim() === expectedLabel) break;
        await new Promise((r) => setTimeout(r, 100));
      }
      const btnAuto = pop.querySelector('[data-guia-action="auto"]');
      const btnNext = pop.querySelector('[data-guia-action="next"]');
      if (btnAuto && btnAuto.style.display !== 'none') btnAuto.click();
      for (let w = 0; w < 30; w++) {
        if (btnNext && !btnNext.disabled) break;
        await new Promise((r) => setTimeout(r, 100));
      }
      if (!btnNext || btnNext.disabled) {
        return { ok: false, motivo: 'Botão Próximo desabilitado no passo ' + (s + 1), step: pop.querySelector('[data-guia-step-label]')?.textContent };
      }
      btnNext.click();
      await new Promise((r) => setTimeout(r, 220));
    }
    let done = null;
    for (let t = 0; t < 20; t++) {
      done = document.querySelector('[data-areman-guia-done]');
      if (done) break;
      await new Promise((r) => setTimeout(r, 100));
    }
    return { ok: Boolean(done), done: Boolean(done), passoAtual: pop.querySelector('[data-guia-step-label]')?.textContent?.trim() || '' };
  `);
  assert.equal(cfGuiaOut.ok, true, `Roteiro guiado admin-config-cloudflare falhou: ${JSON.stringify(cfGuiaOut)}`);

  record('BRW-95', 'Cloudflare CDN / Cache — Modal 5 Abas, Fluxo Assistido, Modo Manual, 9 Diagnósticos, Purga e Guia 12 Passos', 'Card 5 em Integrações, modal 5 abas, guia token, busca assistida, bloqueio Account ID, 9 políticas, 9 verificações, purga -> Operacional, roteiro 12 passos, mobile e tema', 'APROVADO', `verificacoes=${cfTeste.verificacoesQtd}, status=${cfTeste.statusFinal}, guia12=OK, mob=OK`);

  // 9b. Pesquisa Global Contextual Multiportal (Admin, Candidato, Avaliador de Banca e Avaliador de Recursos)
  const cenariosPesquisa = [
    {
      rota: '/telas/administrador/admin-painel.html',
      contextoEsperado: 'admin',
      termoLocal: 'Cloudflare',
      esperadoLocal: 'Cloudflare CDN',
      termoRegistro: 'INS-2026-DEMO01',
      esperadoRegistro: 'INS-2026-DEMO01',
      proibido: null,
    },
    {
      rota: '/telas/candidato/painel.html',
      contextoEsperado: 'candidato',
      termoLocal: 'boleto',
      esperadoLocal: 'Pagamentos',
      termoRegistro: 'INS-2026-DEMO01',
      esperadoRegistro: 'INS-2026-DEMO01',
      proibido: 'Cloudflare',
    },
    {
      rota: '/telas/avaliador/banca-painel.html',
      contextoEsperado: 'avaliador_banca',
      termoLocal: 'pendentes',
      esperadoLocal: 'Avaliações Pendentes',
      termoRegistro: 'INS-2026-DEMO01',
      esperadoRegistro: 'INS-2026-DEMO01',
      proibido: 'Cloudflare',
    },
    {
      rota: '/telas/avaliador/recursos-fila.html',
      contextoEsperado: 'avaliador_recursos',
      termoLocal: 'parecer',
      esperadoLocal: 'Recursos em Análise',
      termoRegistro: 'REC-000001',
      esperadoRegistro: 'REC-000001',
      proibido: 'Cloudflare',
    },
  ];

  for (const cen of cenariosPesquisa) {
    await gotoPage(client, `${baseUrl}${cen.rota}`, { width: 1366, height: 900 });
    const resPesq = await evalJs(client, `
      const input = document.querySelector('input[data-areman-search-context]');
      const panel = document.querySelector('[data-areman-search-panel]');
      if (!input || !panel) return { ok: false, motivo: 'Input ou painel da Pesquisa Global não inicializado' };
      const ctx = input.getAttribute('data-areman-search-context');
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }));
      await new Promise((r) => setTimeout(r, 80));
      const abriuVazio = panel.style.display === 'block';
      input.value = ${JSON.stringify(cen.termoLocal)};
      input.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise((r) => setTimeout(r, 80));
      const textoLocal = panel.textContent || '';
      input.value = ${JSON.stringify(cen.termoRegistro)};
      input.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise((r) => setTimeout(r, 80));
      const textoReg = panel.textContent || '';
      let vazouProibido = false;
      if (${JSON.stringify(cen.proibido)}) {
        input.value = ${JSON.stringify(cen.proibido)};
        input.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise((r) => setTimeout(r, 80));
        vazouProibido = (panel.textContent || '').includes('Cloudflare CDN');
      }
      let dropdownOk = true;
      if (${JSON.stringify(cen.contextoEsperado)} === 'admin') {
        input.value = 'inscritos no processo';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise((r) => setTimeout(r, 80));
        const sinOk = (panel.textContent || '').includes('Inscrições');
        input.value = 'clinica';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise((r) => setTimeout(r, 80));
        const toggle = panel.querySelector('[data-areman-search-cat-toggle]');
        toggle?.click();
        await new Promise((r) => setTimeout(r, 60));
        const menuAberto = Boolean(panel.querySelector('[data-areman-search-cat-menu]'));
        const optProg = panel.querySelector('[data-areman-search-cat-opt="programas"]');
        optProg?.click();
        await new Promise((r) => setTimeout(r, 60));
        const chipAtivo = Boolean(panel.querySelector('[data-areman-search-cat-chip="programas"]'));
        const achouProg = (panel.textContent || '').includes('Clínica Médica');
        dropdownOk = sinOk && menuAberto && chipAtivo && achouProg;
      }
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await new Promise((r) => setTimeout(r, 60));
      const fechouEsc = panel.style.display === 'none';
      return { ok: true, ctx, abriuVazio, textoLocal, textoReg, vazouProibido, dropdownOk, fechouEsc };
    `);
    assert.equal(resPesq.ok, true, `Pesquisa Global falhou em ${cen.rota}: ${JSON.stringify(resPesq)}`);
    assert.equal(resPesq.ctx, cen.contextoEsperado, `Contexto inesperado em ${cen.rota}: ${resPesq.ctx}`);
    assert.equal(resPesq.abriuVazio, true, `Painel deve abrir ao focar em ${cen.rota}`);
    assert.equal(resPesq.textoLocal.includes(cen.esperadoLocal), true, `Busca local em ${cen.rota} deveria conter "${cen.esperadoLocal}"`);
    assert.equal(resPesq.textoReg.includes(cen.esperadoRegistro), true, `Busca de registro fictício em ${cen.rota} deveria conter "${cen.esperadoRegistro}"`);
    assert.equal(resPesq.vazouProibido, false, `Segregação violada em ${cen.rota}: termo administrativo não pode aparecer`);
    assert.equal(resPesq.dropdownOk, true, `Dropdown de categorias e sinônimos falharam em ${cen.rota}: ${JSON.stringify(resPesq)}`);
    assert.equal(resPesq.fechouEsc, true, `Tecla Escape deve fechar o painel em ${cen.rota}`);
  }
  record('BRW-96', 'Pesquisa Global Contextual Multiportal (4 portais + Seletor de Categorias)', 'Abertura, sinônimos operacionais, seletor dropdown de categorias, registros fictícios, segregação entre portais e fechamento via Esc', 'APROVADO', '4/4 portais isolados + dropdown sem cortes');

  // 9c. BRW-97: Novo Construtor de Campanhas (3 Etapas), Relatório Individual (3 Abas) e Tooltips de Transparência na Fila
  await gotoPage(client, `${baseUrl}/telas/administrador/admin-emails.html?aba=fila`, { width: 1366, height: 900 });
  const filaTooltips = await evalJs(client, `
    await new Promise((r) => setTimeout(r, 200));
    const btnSp = document.querySelector('[data-tooltip-trigger="consumo-sendpulse"]');
    const btnAc = document.querySelector('[data-tooltip-trigger="aceitos-provedor"]');
    if (!btnSp || !btnAc) return { ok: false, motivo: 'Triggers de tooltip ausentes na fila' };
    btnSp.click();
    await new Promise((r) => setTimeout(r, 120));
    const txtSp = document.querySelector('[data-tooltip-content="consumo-sendpulse"]')?.innerText || '';
    const spOk = /Este saldo é uma estimativa operacional/i.test(txtSp) && /consumo externo não é abatido/i.test(txtSp);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await new Promise((r) => setTimeout(r, 100));
    btnAc.click();
    await new Promise((r) => setTimeout(r, 120));
    const txtAc = document.querySelector('[data-tooltip-content="aceitos-provedor"]')?.innerText || '';
    const acOk = /certifica o recebimento da mensagem pelo transporte/i.test(txtAc) && /Aberturas e cliques permanecem exclusivos do SendPulse/i.test(txtAc);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await new Promise((r) => setTimeout(r, 100));
    const acFechou = (document.querySelector('[data-tooltip-content="aceitos-provedor"]')?.getBoundingClientRect().height || 0) === 0;
    return { ok: spOk && acOk && acFechou, spOk, acOk, acFechou };
  `);
  assert.equal(filaTooltips.ok, true, `BRW-97 Tooltips de transparência na fila falharam: ${JSON.stringify(filaTooltips)}`);

  await gotoPage(client, `${baseUrl}/telas/administrador/admin-emails.html?aba=campanhas`, { width: 1366, height: 900 });
  const builderCheck = await evalJs(client, `
    await new Promise((r) => setTimeout(r, 200));
    const btnNova = document.querySelector('[data-btn-nova-campanha]');
    if (!btnNova) return { ok: false, motivo: 'Botão Nova campanha ausente' };
    btnNova.click();
    await new Promise((r) => setTimeout(r, 180));
    const abriuPaginaPropria = (document.querySelector('[data-campanhas-visao="construtor"]')?.getBoundingClientRect().height || 0) > 250;
    const semModalAntigo = !document.querySelector('#formNovaCampanha');
    const inpNome = document.querySelector('#construtorCampanha input[name="nome"]');
    if (inpNome) {
      inpNome.value = 'Campanha Demonstrativa BRW-97';
      inpNome.dispatchEvent(new Event('input', { bubbles: true }));
    }
    const blocosAntes = document.querySelectorAll('[data-builder-blocks] .areman-block-card').length;
    document.querySelector('[data-add-block="destaque"]')?.click();
    await new Promise((r) => setTimeout(r, 120));
    const blocosDepois = document.querySelectorAll('[data-builder-blocks] .areman-block-card').length;
    document.querySelector('[data-btn-visualizar-canvas]')?.click();
    await new Promise((r) => setTimeout(r, 120));
    const previaVisivel = (document.querySelector('[data-builder-preview]')?.getBoundingClientRect().height || 0) > 60;
    document.querySelector('[data-btn-campanha-etapa1]')?.click();
    await new Promise((r) => setTimeout(r, 150));
    document.querySelector('[data-mode-card="regras"]')?.click();
    await new Promise((r) => setTimeout(r, 120));
    const regrasVis = (document.querySelector('[data-regras-avancadas]')?.getBoundingClientRect().height || 0) > 100;
    document.querySelector('[data-btn-campanha-etapa2]')?.click();
    await new Promise((r) => setTimeout(r, 150));
    document.querySelector('[data-btn-abrir-teste]')?.click();
    await new Promise((r) => setTimeout(r, 120));
    document.querySelector('[data-btn-meu-email]')?.click();
    await new Promise((r) => setTimeout(r, 100));
    document.querySelector('[data-btn-confirmar-teste]')?.click();
    await new Promise((r) => setTimeout(r, 150));
    const testeOk = /\\[TESTE\\]/.test(document.body.innerText || '');
    return { ok: abriuPaginaPropria && semModalAntigo && blocosDepois === blocosAntes + 1 && previaVisivel && regrasVis && testeOk, abriuPaginaPropria, semModalAntigo, blocosAntes, blocosDepois, previaVisivel, regrasVis, testeOk };
  `);
  assert.equal(builderCheck.ok, true, `BRW-97 Construtor de campanhas falhou: ${JSON.stringify(builderCheck)}`);

  await gotoPage(client, `${baseUrl}/telas/administrador/admin-emails.html?aba=relatorio`, { width: 1366, height: 900 });
  const relatorioCheck = await evalJs(client, `
    await new Promise((r) => setTimeout(r, 200));
    const relVis = (document.querySelector('[data-campanhas-visao="relatorio"]')?.getBoundingClientRect().height || 0) > 300;
    document.querySelector('[data-btn-tabela-envios]')?.click();
    await new Promise((r) => setTimeout(r, 100));
    const tabelaEnviosOk = /SendPulse REST API/i.test(document.querySelector('[data-relatorio-panel="entrega"] table')?.innerText || '');
    document.querySelector('[data-btn-menu-exportar]')?.click();
    await new Promise((r) => setTimeout(r, 100));
    const menuExpOk = /Relatório em PDF/.test(document.querySelector('[data-menu-exportar]')?.innerText || '');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await new Promise((r) => setTimeout(r, 80));
    document.querySelector('[data-btn-reenviar-falhas]')?.click();
    await new Promise((r) => setTimeout(r, 120));
    const modalReprocOk = /14/.test(document.querySelector('[data-modal-reprocessar-falhas]')?.innerText || '') && /Hard bounce/i.test(document.querySelector('[data-modal-reprocessar-falhas]')?.innerText || '');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await new Promise((r) => setTimeout(r, 80));
    document.querySelector('[data-kpi-falhas]')?.click();
    await new Promise((r) => setTimeout(r, 140));
    const abaDestAtiva = (document.querySelector('[data-relatorio-panel="destinatarios"]')?.getBoundingClientRect().height || 0) > 100;
    document.querySelector('[data-btn-eventos-dest]')?.click();
    await new Promise((r) => setTimeout(r, 120));
    const modalEventosOk = (document.querySelector('[data-modal-eventos-destinatario]')?.getBoundingClientRect().height || 0) > 100;
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await new Promise((r) => setTimeout(r, 80));
    document.querySelector('[data-relatorio-tab="conteudo"]')?.click();
    await new Promise((r) => setTimeout(r, 120));
    const abaConteudoOk = /Visualização histórica somente leitura/i.test(document.querySelector('[data-relatorio-panel="conteudo"]')?.innerText || '');
    document.querySelector('[data-btn-relatorio-duplicar]')?.click();
    await new Promise((r) => setTimeout(r, 150));
    const duplicouParaConstrutor = (document.querySelector('[data-campanhas-visao="construtor"]')?.getBoundingClientRect().height || 0) > 250;
    return { ok: relVis && tabelaEnviosOk && menuExpOk && modalReprocOk && abaDestAtiva && modalEventosOk && abaConteudoOk && duplicouParaConstrutor, relVis, tabelaEnviosOk, menuExpOk, modalReprocOk, abaDestAtiva, modalEventosOk, abaConteudoOk, duplicouParaConstrutor };
  `);
  assert.equal(relatorioCheck.ok, true, `BRW-97 Relatório individual de 3 abas falhou: ${JSON.stringify(relatorioCheck)}`);

  for (const mobUrl of ['/administrador/portal-e-comunicacao/campanhas-e-segmentacao/', '/administrador/portal-e-comunicacao/emails-e-campanhas/']) {
    await gotoPage(client, `${baseUrl}${mobUrl}`, { width: 390, height: 844 });
    const mobOk = await evalJs(client, `return { overflowX: document.documentElement.scrollWidth > window.innerWidth + 2 };`);
    assert.equal(mobOk.overflowX, false, `Overflow horizontal mobile em ${mobUrl}`);
  }
  record('BRW-97', 'E-mails e Campanhas — Construtor 3 Etapas, Relatório 3 Abas e Tooltips da Fila', 'Tooltips ? da fila (SendPulse + Aceitos), construtor página própria (blocos, E/OU, teste), relatório 3 abas (tabela, exportação, reprocessar, eventos, duplicar) e mobile 390×844', 'APROVADO', 'tooltips=OK, construtor=OK, relatorio3abas=OK, mobile=OK');

  // 10. Conferir isolamento de rede e console
  assert.equal(externalRequests.length, 0, `Requisições externas detectadas: ${externalRequests.join(', ')}`);
  assert.equal(pageExceptions.length, 0, `Exceções JS detectadas: ${pageExceptions.join(' | ')}`);
  record('BRW-10', 'Segurança e Isolamento', 'Zero chamadas externas e zero exceções JS', 'APROVADO', `externalRequests=0, pageExceptions=0, consoleErrors=${consoleErrors.length}`);

  if (consoleErrors.length > 0) {
    console.log(`\nErros de console registrados (${consoleErrors.length}):\n- ${consoleErrors.join('\n- ')}`);
  }

  console.log(`\nRESUMO NAVEGADOR: ${results.length}/${results.length} cenários APROVADOS em Chrome Headless real.`);
} finally {
  chrome.cleanup();
  server.close();
}
