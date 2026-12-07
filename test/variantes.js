/* Variantes realistas: respostas que DEVEM passar. */
const path = require('path');
require(path.join(__dirname, '..', 'js', 'data-cit.js'));
require(path.join(__dirname, '..', 'js', 'data-ref.js'));
require(path.join(__dirname, '..', 'js', 'data-quiz.js'));
require(path.join(__dirname, '..', 'js', 'data-guia.js'));
require(path.join(__dirname, '..', 'js', 'data-treino.js'));
require(path.join(__dirname, '..', 'js', 'data-extra.js'));
const DATA = require(path.join(__dirname, '..', 'js', 'data.js'));
const ABNT = require(path.join(__dirname, '..', 'js', 'engine.js'));

const devePassar = [
  ['r01', 'MEDEIROS, Martha. _Doidas e santas_. Porto Alegre: L&PM, 2008.', 'itálico com _'],
  ['r02', 'LAKATOS, Eva Maria; MARCONI, Marina de Andrade. **Fundamentos de metodologia científica**. 5. ed. São Paulo: Atlas, 2003.', 'edição com ponto final'],
  ['r03', 'SOUZA, Ana Paula; LIMA, Carlos Eduardo; PEREIRA, Mariana. **Práticas pedagógicas inovadoras**. 2. ed. Curitiba: Intersaberes, 2020.', 'modelo'],
  ['r07', 'LÜDKE, Menga. O professor e a pesquisa. In: ANDRÉ, Marli (Org.). **O papel da pesquisa na formação e na prática dos professores**. Campinas: Papirus, 2001. p. 11-25.', 'Org. maiúsculo'],
  ['r09', 'SILVA, João Pedro. Inteligência artificial na educação. **Revista Educação e Tecnologia**, São Paulo, v. 12, n. 2, p. 1-15, 2022. Disponível em: https://www.revistaeducacao.com.br/ia. Acesso em: 5 dez. 2026.', 'modelo'],
  ['c01', '“A leitura do mundo precede a leitura da palavra” (FREIRE, 1989, p. 11).', 'aspas tipográficas'],
  ['c01', '"A leitura do mundo precede a leitura da palavra" (FREIRE, 1989, p. 11)', 'sem ponto final'],
  ['c03', '“Ensinar exige rigorosidade metódica” (SILVA; SOUZA; LIMA, 2020, p. 45).', '3 autores'],
  ['c05', '(FREIRE, 1989)', 'indireta simples'],
  ['c06', '(DIAGNÓSTICO..., 2021)', 'desconhecido'],
  ['c07', '(IBGE, 2012)', 'entidade'],
  ['c08', '(CONGRESSO BRASILEIRO DE EDUCAÇÃO, 2021)', 'evento'],
  ['c09', '(SANTOS, 2006 apud LÜDKE, 2001, p. 20)', 'apud'],
  ['c10', 'Freire (1989, p. 11)', 'autor fora'],
  ['c11', '“A concientização [sic] é o caminho” (FREIRE, 2019, p. 12).', 'sic'],
  ['c12', '“A educação [...] transforma a sociedade” (FREIRE, 2019, p. 12).', 'supressão'],
  ['c13', '“A educação **transforma** a sociedade” (FREIRE, 2019, p. 12, grifo nosso).', 'grifo'],
  ['c14', '“A educação [no Brasil] transforma a sociedade” (FREIRE, 2019, p. 12).', 'interpolação'],
  ['c15', '“Viva a educação!” (FREIRE, 2019, p. 12).', 'exclamação']
];

const deveFalhar = [
  ['r02', 'LAKATOS, Eva Maria; MARCONI, Marina de Andrade. Fundamentos de metodologia científica. 5ª ed. São Paulo: Atlas, 2003.', 'edição com ª'],
  ['r05', 'AUTOR DESCONHECIDO. Diagnóstico da educação brasileira. Brasília, DF: INEP, 2021.', 'autor inventado'],
  ['r07', 'LÜDKE, Menga. O professor e a pesquisa. ANDRÉ, Marli (org.). O papel da pesquisa na formação e na prática dos professores. Campinas: Papirus, 2001. p. 11-25.', 'sem In:'],
  ['c02', '"O professor é um pesquisador de sua própria prática" (SILVA, SOUZA, 2020, p. 33).', 'autores com vírgula'],
  ['c04', '"A tecnologia transforma a sala de aula" (ALMEIDA et al, 2020, p. 12).', 'et al sem ponto'],
  ['c10', 'Freire, 1989, p. 11', 'sem parênteses'],
  ['c11', '"A conscientização [sic] é o caminho" (FREIRE, 2019, p. 12).', 'corrigiu o erro'],
  ['c13', '"A educação transforma a sociedade" (FREIRE, 2019, p. 12).', 'sem destaque e sem grifo nosso']
];

let fail = 0;
function run(list, esperadoPassar) {
  for (const [id, txt, rotulo] of list) {
    const ch = DATA.DESAFIOS.find(c => c.id === id);
    const r = ABNT.check(txt, ch);
    const ok = esperadoPassar ? r.pass : !r.pass;
    if (!ok) {
      fail++;
      console.log(`FALHA  ${id} [${rotulo}] esperado=${esperadoPassar ? 'passar' : 'falhar'} erros=${r.erros} avisos=${r.avisos}`);
      for (const i of r.issues) if (i.t !== 'ok') console.log('        ' + i.t + ': ' + i.titulo + ' — ' + i.detalhe);
    } else {
      console.log(`ok     ${id} [${rotulo}] erros=${r.erros} avisos=${r.avisos} score=${r.score}`);
    }
  }
}

console.log('--- devem passar ---');
run(devePassar, true);
console.log('--- devem falhar ---');
run(deveFalhar, false);
console.log(fail ? `\n${fail} caso(s) divergente(s)` : '\nTodos os casos bateram.');
process.exit(fail ? 1 : 0);
