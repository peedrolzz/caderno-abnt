/* Testes do conteúdo: modelos, estrutura dos exercícios e casos negativos. */
const path = require('path');
require(path.join(__dirname, '..', 'js', 'data-cit.js'));
require(path.join(__dirname, '..', 'js', 'data-ref.js'));
require(path.join(__dirname, '..', 'js', 'data-quiz.js'));
require(path.join(__dirname, '..', 'js', 'data-guia.js'));
require(path.join(__dirname, '..', 'js', 'data-treino.js'));
require(path.join(__dirname, '..', 'js', 'data-extra.js'));
const DATA = require(path.join(__dirname, '..', 'js', 'data.js'));
const ABNT = require(path.join(__dirname, '..', 'js', 'engine.js'));

let fail = 0, pass = 0;
const tipos = ['texto', 'quiz', 'ordenar', 'lacunas', 'erros'];
const ids = new Set();
const contagem = {};

function erro(msg) { fail++; console.log('  [FALHOU] ' + msg); }

/* ---------- integridade do conteúdo ---------- */
console.log('--- Estrutura dos exercícios ---');
for (const ch of DATA.DESAFIOS) {
  contagem[ch.tipo] = (contagem[ch.tipo] || 0) + 1;
  if (!ch.id) erro('exercício sem id: ' + JSON.stringify(ch).slice(0, 80));
  if (ids.has(ch.id)) erro('id repetido: ' + ch.id);
  ids.add(ch.id);
  if (!tipos.includes(ch.tipo)) erro(ch.id + ': tipo desconhecido (' + ch.tipo + ')');
  if (!ch.trilha || !['citacoes', 'referencias', 'teoria'].includes(ch.trilha)) {
    erro(ch.id + ': trilha inválida (' + ch.trilha + ')');
  }
  if (typeof ch.nivel !== 'number' || ch.nivel < 1 || ch.nivel > 3) {
    erro(ch.id + ': nível inválido');
  }
  if (!ch.tema || !ch.enunciado) erro(ch.id + ': falta tema ou enunciado');

  if (ch.tipo === 'quiz') {
    if (!Array.isArray(ch.opcoes) || ch.opcoes.length < 2) erro(ch.id + ': opções insuficientes');
    if (!Number.isInteger(ch.correta) || !ch.opcoes[ch.correta]) erro(ch.id + ': índice da resposta inválido');
    if (!ch.porque) erro(ch.id + ': quiz sem explicação');
  }

  if (ch.tipo === 'ordenar') {
    if (!Array.isArray(ch.blocos) || ch.blocos.length < 2) erro(ch.id + ': blocos insuficientes');
    if (!ch.instrucao || !ch.explicacao) erro(ch.id + ': ordenar sem instrução ou explicação');
  }

  if (ch.tipo === 'lacunas') {
    if (!Array.isArray(ch.pecas) || !ch.gaps) erro(ch.id + ': lacunas sem peças ou gabarito');
    const usados = new Set();
    (ch.pecas || []).forEach(p => {
      if (!p.g) return;
      usados.add(p.g);
      const g = ch.gaps[p.g];
      if (!g) return erro(ch.id + ': lacuna ' + p.g + ' sem gabarito');
      if (!Array.isArray(g.opcoes) || !g.opcoes.includes(g.resp)) {
        erro(ch.id + ': resposta de ' + p.g + ' não está entre as opções');
      }
      if (!g.porque) erro(ch.id + ': lacuna ' + p.g + ' sem explicação');
    });
    Object.keys(ch.gaps || {}).forEach(g => {
      if (!usados.has(g)) erro(ch.id + ': gabarito ' + g + ' não aparece nas peças');
    });
  }

  if (ch.tipo === 'erros') {
    if (!Array.isArray(ch.segmentos) || ch.segmentos.length < 2) erro(ch.id + ': segmentos insuficientes');
    const comErro = (ch.segmentos || []).filter(s => s.erro);
    if (!comErro.length) erro(ch.id + ': nenhum segmento marcado como erro');
    comErro.forEach(s => { if (!s.porque) erro(ch.id + ': erro sem justificativa'); });
    if (!ch.modelo) erro(ch.id + ': caça-erros sem resposta modelo');
  }
}
console.log('  ' + DATA.DESAFIOS.length + ' exercícios · ' + JSON.stringify(contagem));
console.log('  ' + DATA.GUIA.length + ' cartões de guia');
if (!fail) console.log('  OK: ids, trilhas, níveis e gabaritos');

/* ---------- modelos de escrita ---------- */
console.log('\n--- Modelos de escrita ---');
for (const ch of DATA.DESAFIOS) {
  if (ch.tipo !== 'texto') continue;
  const r = ABNT.check(ch.modelo, ch);
  if (!r.pass) {
    fail++;
    console.log('\n[FALHOU] ' + ch.id + ' (' + ch.tema + ')');
    for (const i of r.issues) {
      if (i.t !== 'ok') console.log('   ' + i.t + ': ' + i.titulo + ' — ' + i.detalhe);
    }
  } else {
    pass++;
  }
}
console.log('  modelos aprovados: ' + pass);

/* ---------- destaque ausente continua sendo aviso ---------- */
{
  const ch = DATA.DESAFIOS.find(c => c.id === 'r01');
  const r = ABNT.check('MEDEIROS, Martha. Doidas e santas. Porto Alegre: L&PM, 2008.', ch);
  const ok = r.pass && r.avisos >= 1;
  console.log((ok ? 'OK ' : 'PROBLEMA') + '  r01 sem destaque -> passa com aviso (avisos:' + r.avisos + ', score:' + r.score + ')');
  if (!ok) fail++;
}

/* ---------- casos negativos ---------- */
const casosNegativos = [
  ['r01', 'MEDEIROS, Martha Doidas e santas. Porto Alegre: L&PM, 2008.', 'sem ponto após autor'],
  ['r02', 'LAKATOS, Eva Maria; MARCONI, Marina de Andrade. Fundamentos de metodologia científica. 5ª ed. São Paulo: Atlas, 2003.', 'edição com ª'],
  ['r04', 'ALMEIDA, João; BARROS, Carla; COSTA, Diego; MORAES, Elisa. Metodologia aplicada. Curitiba: Intersaberes, 2020.', '4 autores listados'],
  ['c01', '"A leitura do mundo precede a leitura da palavra." (FREIRE, 1989, p. 11).', 'ponto antes das aspas'],
  ['c04', '"A tecnologia transforma a sala de aula" (ALMEIDA; BARROS; COSTA; MORAES, 2020, p. 12).', '4 autores na citação'],
  ['c06', '(DIAGNÓSTICO, 2021)', 'sem reticências'],
  ['c09', '(SANTOS, 2006, apud LÜDKE, 2001, p. 20)', 'vírgula antes de apud'],
  ['c15', '"Viva a educação!." (FREIRE, 2019, p. 12).', 'ponto após exclamação'],
  ['c17', '"A educação não transforma o mundo. A educação transforma as pessoas. As pessoas transformam o mundo." (FREIRE, 2019, p. 12).', 'citação longa com aspas'],
  ['r19', 'VILLA-LOBOS, Heitor. **Bachianas brasileiras nº 5**. Rio de Janeiro: Vitale, 1945. 1 CD (8 p.).', 'suporte errado na partitura'],
  ['r20', 'ORGANIZAÇÃO MUNDIAL DA SAÚDE. **Saúde mental na escola**. Genebra: OMS, 2021.', 'documento online sem endereço']
];

console.log('\n--- Casos negativos (espera-se erro) ---');
for (const [id, txt, rotulo] of casosNegativos) {
  const ch = DATA.DESAFIOS.find(c => c.id === id);
  const r = ABNT.check(txt, ch);
  const ok = !r.pass;
  console.log((ok ? 'OK ' : 'PROBLEMA') + '  ' + id + ' ' + rotulo + '  -> erros:' + r.erros + ' avisos:' + r.avisos + ' score:' + r.score);
  if (!ok) {
    fail++;
    console.log('   ' + txt);
    for (const i of r.issues) if (i.t !== 'ok') console.log('   ' + i.t + ': ' + i.titulo + ' — ' + i.detalhe);
  }
}

console.log('\nModelos aprovados: ' + pass + ' | falhas: ' + fail);
process.exit(fail ? 1 : 0);
