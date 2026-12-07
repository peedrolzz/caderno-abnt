/* ===== Junta os dados do caderno ===== */
(function (root) {
  'use strict';

  function arr(v) { return Array.isArray(v) ? v : []; }

  var GUIA = arr(root.ABNT_GUIA).concat(arr(root.ABNT_GUIA_EXTRA));
  var REF = arr(root.ABNT_REF);
  var CIT = arr(root.ABNT_CIT);
  var QUIZ = arr(root.ABNT_QUIZ).concat(arr(root.ABNT_QUIZ_EXTRA));
  var EXTRA = arr(root.ABNT_EXTRA);
  var ORDENAR = arr(root.ABNT_ORDENAR);
  var LACUNAS = arr(root.ABNT_LACUNAS);
  var ERROS = arr(root.ABNT_ERROS);

  var DESAFIOS = [].concat(CIT, REF, EXTRA, QUIZ, ORDENAR, LACUNAS, ERROS);

  var TRILHAS = [
    {
      id: 'citacoes',
      nome: 'Citações no texto',
      desc: 'Direta curta e longa, paráfrase, apud, [sic], supressão, grifo e a regra dos mais de três autores.'
    },
    {
      id: 'referencias',
      nome: 'Referências',
      desc: 'Livro, capítulo, periódico, jornal, evento, tese, e-book, legislação, audiovisual e documento online.'
    },
    {
      id: 'teoria',
      nome: 'Teoria e pegadinhas',
      desc: 'Formatação, pontuação, destaque, ordem dos elementos e as convenções que mais derrubam em prova.'
    }
  ];

  var DATA = {
    GUIA: GUIA,
    DESAFIOS: DESAFIOS,
    TRILHAS: TRILHAS
  };

  root.ABNT_DATA = DATA;
  if (typeof module !== 'undefined' && module.exports) module.exports = DATA;
})(typeof window !== 'undefined' ? window : globalThis);
