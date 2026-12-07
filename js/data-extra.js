/* ===== Conteúdo complementar: audiovisual, partitura, página institucional ===== */
(function (root) {
  'use strict';

  /* ------------------------------------------------------------------
     DESAFIOS DE ESCRITA
  ------------------------------------------------------------------ */
  var EXTRA = [

    {
      id: 'c17', trilha: 'citacoes', tipo: 'texto', tema: 'Direta longa', nivel: 2,
      enunciado: 'Transcreva o trecho como citação longa. Aqui, escreva o bloco sem aspas e com a fonte ao final — o recuo de 4 cm e a fonte menor são aplicados no editor de texto.',
      trecho: 'A educação não transforma o mundo. A educação transforma as pessoas. As pessoas transformam o mundo.',
      dados: [
        ['Autor', 'Paulo Freire'],
        ['Ano', '2019'],
        ['Página', '12'],
        ['Formatação', 'recuo de 4 cm · fonte menor · sem aspas']
      ],
      estrutura: 'Trecho transcrito, sem aspas. (AUTOR, ano, p. página).',
      modelo: 'A educação não transforma o mundo. A educação transforma as pessoas. As pessoas transformam o mundo. (FREIRE, 2019, p. 12).',
      partes: [
        { label: 'Trecho transcrito', alts: ['A educação não transforma o mundo. A educação transforma as pessoas. As pessoas transformam o mundo'], sep: '' },
        { label: 'Autor', alts: ['FREIRE'], sep: ['. (', '.('], sepDica: 'A fonte vem ao final do bloco, entre parênteses, depois de um ponto.' },
        { label: 'Ano', alts: ['2019'], sep: ', ' },
        { label: 'Página', alts: ['p. 12'], sep: ', ' }
      ],
      fim: [')', ').'],
      regras: [
        {
          test: function (raw) { return raw.indexOf('"') === -1 && raw.indexOf('“') === -1 && raw.indexOf('”') === -1; },
          titulo: 'Citação longa não leva aspas',
          detalhe: 'O bloco recuado dispensa aspas. A fonte entra entre parênteses ao final.'
        }
      ],
      explicacao: 'Citação com mais de três linhas: recuo de 4 cm, fonte menor, espaçamento simples, sem aspas. A indicação da fonte fica ao final, entre parênteses.'
    },

    {
      id: 'r18', trilha: 'referencias', tipo: 'texto', tema: 'Filme (audiovisual)', nivel: 3,
      enunciado: 'Elabore a referência do filme, indicando a direção e o suporte.',
      dados: [
        ['Direção', 'Walter Salles'],
        ['Título', 'Central do Brasil'],
        ['Produção', 'Globo Filmes'],
        ['Local', 'Rio de Janeiro'],
        ['Ano', '1998'],
        ['Suporte', '1 DVD (115 min)'],
        ['Som', 'son.'],
        ['Cor', 'color.']
      ],
      estrutura: 'DIRETOR (dir.). **Título**. Local: Produtora, ano. 1 DVD (115 min), son., color.',
      modelo: 'SALLES, Walter (dir.). **Central do Brasil**. Rio de Janeiro: Globo Filmes, 1998. 1 DVD (115 min), son., color.',
      partes: [
        { label: 'Direção', alts: ['SALLES, Walter (dir.)'], sep: '' },
        { label: 'Título', alts: ['Central do Brasil'], sep: '. ', destaque: true },
        { label: 'Local', alts: ['Rio de Janeiro'], sep: '. ' },
        { label: 'Produtora', alts: ['Globo Filmes'], sep: ': ' },
        { label: 'Ano', alts: ['1998'], sep: ', ' },
        { label: 'Suporte e duração', alts: ['1 DVD (115 min)'], sep: '. ' },
        { label: 'Som', alts: ['son.'], sep: ', ' },
        { label: 'Cor', alts: ['color.'], sep: ', ' }
      ],
      fim: '.',
      explicacao: 'Documento audiovisual: direção, título em destaque, local, produtora, ano e indicação do suporte com duração. “son.” e “color.” descrevem som e cor.'
    },

    {
      id: 'r19', trilha: 'referencias', tipo: 'texto', tema: 'Partitura', nivel: 3,
      enunciado: 'Elabore a referência da partitura impressa.',
      dados: [
        ['Compositor', 'Heitor Villa-Lobos'],
        ['Título', 'Bachianas brasileiras nº 5'],
        ['Local', 'Rio de Janeiro'],
        ['Editora', 'Vitale'],
        ['Ano', '1945'],
        ['Suporte', '1 partitura (8 p.)']
      ],
      estrutura: 'COMPOSITOR. **Título**. Local: Editora, ano. 1 partitura (N p.).',
      modelo: 'VILLA-LOBOS, Heitor. **Bachianas brasileiras nº 5**. Rio de Janeiro: Vitale, 1945. 1 partitura (8 p.).',
      partes: [
        { label: 'Compositor', alts: ['VILLA-LOBOS, Heitor'], sep: '' },
        { label: 'Título', alts: ['Bachianas brasileiras nº 5'], sep: '. ', destaque: true },
        { label: 'Local', alts: ['Rio de Janeiro'], sep: '. ' },
        { label: 'Editora', alts: ['Vitale'], sep: ': ' },
        { label: 'Ano', alts: ['1945'], sep: ', ' },
        { label: 'Suporte', alts: ['1 partitura (8 p.)'], sep: '. ' }
      ],
      fim: '.',
      explicacao: 'Partitura: compositor como autor, título em destaque, local, editora, ano e a indicação “1 partitura (N p.)”. O mesmo vale para disco, CD e outros documentos musicais, com o suporte correspondente.'
    },

    {
      id: 'r20', trilha: 'referencias', tipo: 'texto', tema: 'Página institucional', nivel: 2,
      enunciado: 'Elabore a referência da página institucional consultada na internet.',
      dados: [
        ['Autor', 'Organização Mundial da Saúde (OMS)'],
        ['Título', 'Saúde mental na escola'],
        ['Local', 'Genebra'],
        ['Editor', 'OMS'],
        ['Ano', '2021'],
        ['Endereço', 'https://www.who.int/mental-health'],
        ['Acesso', '5 de dezembro de 2026']
      ],
      estrutura: 'ENTIDADE. **Título**. Local: Editor, ano. Disponível em: URL. Acesso em: 5 dez. 2026.',
      modelo: 'ORGANIZAÇÃO MUNDIAL DA SAÚDE. **Saúde mental na escola**. Genebra: OMS, 2021. Disponível em: https://www.who.int/mental-health. Acesso em: 5 dez. 2026.',
      partes: [
        { label: 'Entidade', alts: ['ORGANIZAÇÃO MUNDIAL DA SAÚDE'], sep: '' },
        { label: 'Título', alts: ['Saúde mental na escola'], sep: '. ', destaque: true },
        { label: 'Local', alts: ['Genebra'], sep: '. ' },
        { label: 'Editor', alts: ['OMS'], sep: ': ' },
        { label: 'Ano', alts: ['2021'], sep: ', ' },
        { label: 'Disponível em', alts: ['Disponível em'], sep: '. ' },
        { label: 'Endereço (URL)', alts: ['https://www.who.int/mental-health'], sep: ': ' },
        { label: 'Acesso em', alts: ['Acesso em'], sep: '. ' },
        { label: 'Data de acesso', alts: ['5 dez. 2026'], sep: ': ' }
      ],
      fim: '.',
      explicacao: 'Página institucional segue a estrutura de documento online: entidade como autora, título em destaque, local, editor, ano, “Disponível em: URL” e “Acesso em: data”.'
    }

  ];

  /* ------------------------------------------------------------------
     TEORIA COMPLEMENTAR
  ------------------------------------------------------------------ */
  var QUIZ_EXTRA = [

    {
      id: 'q23', trilha: 'teoria', tipo: 'quiz', tema: 'Sistema numérico', nivel: 2,
      enunciado: 'No sistema numérico de chamada, o que aparece no corpo do texto?',
      opcoes: [
        'O sobrenome do autor e o ano.',
        'Um número que remete à lista de referências ou à nota de rodapé.',
        'A página e o título da obra.',
        'A primeira palavra do título.'
      ],
      correta: 1,
      porque: 'No sistema numérico, a chamada é um número (sobrescrito ou entre parênteses) que remete à lista de referências ou às notas. O sistema autor-data usa sobrenome, ano e página.'
    },

    {
      id: 'q24', trilha: 'teoria', tipo: 'quiz', tema: 'Lista de referências', nivel: 1,
      enunciado: 'Como se organiza a lista final de referências?',
      opcoes: [
        'Pela ordem em que as obras foram citadas no texto.',
        'Em ordem alfabética pelo sobrenome do primeiro autor.',
        'Pelo ano de publicação, do mais antigo ao mais recente.',
        'Pelo título da obra, em ordem alfabética.'
      ],
      correta: 1,
      porque: 'A lista de referências é alfabética pelo sobrenome do primeiro autor (ou pelo título, quando não há autor). Não se ordena pela ordem de citação.'
    },

    {
      id: 'q25', trilha: 'teoria', tipo: 'quiz', tema: 'Audiovisual', nivel: 2,
      enunciado: 'Na referência de um filme, qual elemento recebe o destaque?',
      opcoes: [
        'O nome do diretor.',
        'O título do filme.',
        'O nome da produtora.',
        'O suporte (DVD, Blu-ray).'
      ],
      correta: 1,
      porque: 'Como em toda referência, o título é o elemento em destaque. O diretor entra como autor e o suporte (1 DVD, 115 min) é indicado ao final.'
    },

    {
      id: 'q26', trilha: 'teoria', tipo: 'quiz', tema: 'Documento sem data', nivel: 2,
      enunciado: 'Um documento online não informa a data de publicação. Como registrar isso na referência?',
      opcoes: [
        '[s.d.]',
        '2026',
        'Sem data',
        '(n.d.)'
      ],
      correta: 0,
      porque: 'Quando a data não é identificada, usa-se [s.d.] — abreviação de “sem data” — entre colchetes, no lugar do ano.'
    },

    {
      id: 'q27', trilha: 'teoria', tipo: 'quiz', tema: 'Partitura', nivel: 3,
      enunciado: 'Na referência de uma partitura, o que se indica ao final?',
      opcoes: [
        'O número de páginas ou o tipo de documento: “1 partitura (8 p.)”.',
        'O ISBN da edição.',
        'O nome do intérprete.',
        'A duração da execução.'
      ],
      correta: 0,
      porque: 'Documentos musicais indicam o suporte ao final: “1 partitura (8 p.)”, “1 disco (LP)”, “1 CD”. Isso diferencia a partitura de um livro comum.'
    },

    {
      id: 'q28', trilha: 'teoria', tipo: 'quiz', tema: 'Direta longa', nivel: 2,
      enunciado: 'Em uma citação longa, a fonte é indicada:',
      opcoes: [
        'Entre aspas, no início do bloco.',
        'Ao final do bloco, entre parênteses.',
        'Obrigatoriamente em nota de rodapé.',
        'No título da seção.'
      ],
      correta: 1,
      porque: 'O bloco recuado dispensa aspas e recebe a fonte ao final, entre parênteses: (AUTOR, ano, p. página). O recuo e a fonte menor são formatação, não texto.'
    },

    {
      id: 'q29', trilha: 'teoria', tipo: 'quiz', tema: 'Capítulo', nivel: 2,
      enunciado: 'Na referência de um capítulo de livro, qual título NÃO recebe destaque?',
      opcoes: [
        'O título do livro.',
        'O título do capítulo.',
        'O título da coleção, quando houver.',
        'O título do periódico, quando o capítulo for publicado em revista.'
      ],
      correta: 1,
      porque: 'O título do capítulo fica sem destaque; o título do livro que o contém é o elemento em destaque. O “In:” faz essa ligação.'
    },

    {
      id: 'q30', trilha: 'teoria', tipo: 'quiz', tema: 'Jornal', nivel: 2,
      enunciado: 'Em uma referência de artigo de jornal, qual dado NÃO deve aparecer?',
      opcoes: [
        'O caderno.',
        'A página.',
        'O volume e o número.',
        'A data de publicação.'
      ],
      correta: 2,
      porque: 'Artigo de jornal usa data, caderno e página. Volume e número são dados de periódico científico, não de jornal.'
    }

  ];

  /* ------------------------------------------------------------------
     CARTÕES DE GUIA COMPLEMENTARES
  ------------------------------------------------------------------ */
  var GUIA_EXTRA = [

    {
      id: 'ref-audiovisual', cat: 'Referências',
      titulo: 'Filme, vídeo e documento audiovisual',
      resumo: 'Direção, título, produtora, ano e suporte.',
      blocos: [
        { h: 'Estrutura', ex: 'DIRETOR (dir.). <strong>Título</strong>. Local: Produtora, ano. 1 DVD (duração), son., color.' },
        { h: 'Exemplo', ex: 'SALLES, Walter (dir.). <strong>Central do Brasil</strong>. Rio de Janeiro: Globo Filmes, 1998. 1 DVD (115 min), son., color.' },
        { h: 'Detalhes', ul: [
          'A direção ocupa o lugar do autor, com a indicação <code>(dir.)</code>;',
          'O título do filme é o elemento em destaque;',
          'Indique o suporte e a duração: <code>1 DVD (115 min)</code>;',
          '“son.” e “color.” descrevem som e cor.'
        ]},
        { t: 'warn', c: 'Vídeo de plataforma online também pede <code>Disponível em: … Acesso em: …</code>. Não confunda o canal que publicou com a produtora do filme.' }
      ]
    },

    {
      id: 'ref-partitura', cat: 'Referências',
      titulo: 'Partitura e documento musical',
      resumo: 'Compositor, título, editora e suporte.',
      blocos: [
        { h: 'Estrutura', ex: 'COMPOSITOR. <strong>Título</strong>. Local: Editora, ano. 1 partitura (N p.).' },
        { h: 'Exemplo', ex: 'VILLA-LOBOS, Heitor. <strong>Bachianas brasileiras nº 5</strong>. Rio de Janeiro: Vitale, 1945. 1 partitura (8 p.).' },
        { h: 'Outros suportes', ul: [
          '<code>1 disco (LP)</code>, <code>1 CD</code>, <code>1 DVD</code>;',
          'Para gravação, o intérprete pode entrar após o compositor;',
          'Se for partitura digital, acrescente o endereço e a data de acesso.'
        ]},
        { t: 'warn', c: 'Música não é livro: o suporte (“1 partitura”, “1 CD”) faz parte da referência e não deve ser omitido.' }
      ]
    },

    {
      id: 'ref-site', cat: 'Referências',
      titulo: 'Página institucional e site',
      resumo: 'Autor entidade, título, endereço e data de acesso.',
      blocos: [
        { h: 'Estrutura', ex: 'ENTIDADE. <strong>Título da página</strong>. Local: Editor, ano. Disponível em: URL. Acesso em: dia mês abreviado. ano.' },
        { h: 'Exemplo', ex: 'ORGANIZAÇÃO MUNDIAL DA SAÚDE. <strong>Saúde mental na escola</strong>. Genebra: OMS, 2021. Disponível em: https://www.who.int/mental-health. Acesso em: 5 dez. 2026.' },
        { h: 'Sem data', p: 'Se a página não informa data, use <code>[s.d.]</code> no lugar do ano. Se a data for provável, use <code>[2021?]</code>.' },
        { t: 'warn', c: 'Não use o nome do site como autor se a página tem uma instituição responsável. E sempre registre a data em que você consultou.' }
      ]
    },

    {
      id: 'ref-resenha', cat: 'Referências',
      titulo: 'Resenha',
      resumo: 'A resenha tem autor próprio e indica a obra resenhada.',
      blocos: [
        { h: 'Estrutura', ex: 'AUTOR DA RESENHA. Título da resenha. <strong>Título do periódico</strong>, Local, v. N, n. N, p. inicial-final, ano. Resenha da obra: AUTOR DA OBRA. <strong>Título da obra</strong>. Local: Editora, ano.' },
        { h: 'Exemplo', ex: 'SOUZA, Maria. A escola e suas contradições. <strong>Revista Educação</strong>, São Paulo, v. 5, n. 1, p. 90-92, 2021. Resenha da obra: SILVA, João. <strong>Educação e poder</strong>. São Paulo: Atlas, 2020.' },
        { h: 'Atenção', p: 'O título da resenha não recebe destaque; o título do periódico e o título da obra resenhada recebem.' },
        { t: 'warn', c: 'Não confunda resenha com o artigo resenhado: quem assina a resenha é o autor da resenha, não o autor do livro.' }
      ]
    }

  ];

  root.ABNT_EXTRA = EXTRA;
  root.ABNT_QUIZ_EXTRA = QUIZ_EXTRA;
  root.ABNT_GUIA_EXTRA = GUIA_EXTRA;
})(typeof window !== 'undefined' ? window : globalThis);
