#!/usr/bin/env node
/**
 * Testes automatizados do Manual AREMAN:
 * 1. Executa adaptador-tela.js em sandbox isolada (CEP local, upload local sem rede).
 * 2. Verifica que TODOS os <iframe src="..."> em site/**\/*.html resolvem para telas reais existentes.
 * 3. Verifica que cada tela em site/telas/candidato/*.html usa app.css oficial, Alpine local e adaptador local.
 * 4. Verifica o índice de pesquisa e compatibilidade com subdiretório /serem-manual/.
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

// Testa upload simulado 100% local
const xhr = sandbox.window.__aremanDemoXhr();
let loaded = false;
xhr.addEventListener('load', () => { loaded = true; });
xhr.send(null);
assert.equal(loaded, true, 'Upload simulado deve concluir sem chamada de rede');
assert.equal(JSON.parse(xhr.responseText).sucesso, true);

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
const telasDir = path.join(SITE, 'telas', 'candidato');
const telasFiles = fs.readdirSync(telasDir).filter((f) => f.endsWith('.html'));
assert.ok(telasFiles.length >= 13, `Esperadas >= 13 telas reais reproduzidas (encontradas: ${telasFiles.length})`);

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  assert.ok(!/(?:href|src)="\/(?:assets|telas)\//.test(html), `Path absoluto de raiz encontrado em ${file}`);

  const isTela = file.startsWith(telasDir);
  if (isTela) {
    assert.ok(html.includes('../../assets/sistema/app.css'), `Tela ${path.basename(file)} deve carregar app.css oficial`);
    assert.ok(html.includes('../../assets/telas/adaptador-tela.js'), `Tela ${path.basename(file)} deve carregar adaptador-tela.js`);
    assert.ok(html.includes('../../assets/js/vendor/alpine.min.js'), `Tela ${path.basename(file)} deve carregar Alpine local`);
    assert.ok(!/browser-logger-active|name="_token"|recaptcha/i.test(html), `Tela ${path.basename(file)} não pode conter tokens ou scripts privados`);
  } else {
    const matches = [...html.matchAll(/<iframe[^>]+src="([^"]+)"/g)];
    for (const m of matches) {
      iframeCount++;
      const resolved = path.resolve(path.dirname(file), m[1]);
      assert.ok(fs.existsSync(resolved), `Iframe quebrado em ${file}: ${m[1]} -> ${resolved}`);
    }
  }
}

assert.ok(iframeCount >= 12, `Esperados >= 12 iframes integrados nas páginas (encontrados: ${iframeCount})`);

// 3. Validar índice de busca do MkDocs
const searchIndexPath = path.join(SITE, 'search', 'search_index.json');
assert.ok(fs.existsSync(searchIndexPath), 'Índice de busca deve existir');
const searchData = JSON.parse(fs.readFileSync(searchIndexPath, 'utf8'));
const allText = searchData.docs.map((d) => `${d.title} ${d.text}`).join(' ').toLowerCase();
for (const termo of ['isenção', 'cotas', 'boleto', 'comprovante', 'bonificações', 'reescolha', 'pagbank']) {
  assert.ok(allText.includes(termo), `Termo '${termo}' deve estar indexado na pesquisa`);
}

console.log(`OK — Testes concluídos: ${telasFiles.length} telas reais sanitizadas, ${iframeCount} iframes resolvidos, ${searchData.docs.length} entradas no índice de busca.`);
