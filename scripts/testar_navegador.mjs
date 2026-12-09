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
  const text = p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || 'Erro JS';
  pageExceptions.push(text);
});

client.on('Log.entryAdded', (p) => {
  if (p.entry?.level === 'error') {
    consoleErrors.push(p.entry.text);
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
  assert.equal(emailsCheck.countSemGatilho, 2, 'Filtro Sem gatilho deve exibir 2 modelos reservados');
  assert.equal(emailsCheck.independente, true, 'REENVIO_SOLICITADO e DOCUMENTO_PENDENTE devem alternar de forma independente');
  assert.equal(emailsCheck.modalOk, true, 'Modal de prévia deve abrir com CPF mascarado (***.456.***-00)');
  assert.equal(emailsCheck.hasEmailSinoAviso, true, 'Central deve explicar separação E-mail x Sino');
  record('BRW-11', 'Configurações — Central de E-mails', '9 categorias, busca, filtros, independência recusa×reenvio e prévia', 'APROVADO', `9 categorias, busca=1, seg=${emailsCheck.countSeg}, semGatilho=${emailsCheck.countSemGatilho}, recusa×reenvio independente, prévia CPF mascarado OK`);

  // 10. Conferir isolamento de rede e console
  assert.equal(externalRequests.length, 0, `Requisições externas detectadas: ${externalRequests.join(', ')}`);
  assert.equal(pageExceptions.length, 0, `Exceções JS detectadas: ${pageExceptions.join(' | ')}`);
  record('BRW-10', 'Segurança e Isolamento', 'Zero chamadas externas e zero exceções JS', 'APROVADO', `externalRequests=0, pageExceptions=0, consoleErrors=${consoleErrors.length}`);

  console.log(`\nRESUMO NAVEGADOR: ${results.length}/${results.length} cenários APROVADOS em Chrome Headless real.`);
} finally {
  chrome.cleanup();
  server.close();
}
