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
      const resolved = path.resolve(path.dirname(file), m[1]);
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
  'faixa de avisos', 'central de ajuda', 'inscrições em breve', 'política de privacidade', 'navegação pelo celular'
]) {
  assert.ok(allText.includes(termo), `Termo '${termo}' deve estar indexado na pesquisa`);
}

console.log(`OK — Testes concluídos: ${telasCandidatoFiles.length} telas candidato + ${telasAvaliadorFiles.length} telas avaliador + ${telasAdminFiles.length} telas administrador + ${telasPortalFiles.length} telas portal público sanitizadas, ${iframeCount} iframes resolvidos, ${searchData.docs.length} entradas no índice de busca.`);
