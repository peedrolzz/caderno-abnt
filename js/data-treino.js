/* ===== Exercícios de treino: ordenar, completar pontuação e achar erros ===== */
(function (root) {
  'use strict';

  /* ------------------------------------------------------------------
     ORDENAR — o estudante monta a sequência clicando nos blocos.
     A ordem do array `blocos` é a resposta correta.
  ------------------------------------------------------------------ */
  var ORDENAR = [

    {
      id: 'o01', trilha: 'referencias', tipo: 'ordenar', tema: 'Ordem do livro', nivel: 1,
      enunciado: 'Monte a referência do livro.',
      instrucao: 'Clique nos blocos na ordem em que eles devem aparecer na referência.',
      blocos: [
        'MEDEIROS, Martha.',
        '**Doidas e santas**.',
        'Porto Alegre:',
        'L&PM,',
        '2008.'
      ],
      explicacao: 'Livro: autor, título em destaque, local, dois-pontos, editora, vírgula e ano. O ponto final encerra a referência.'
    },

    {
      id: 'o02', trilha: 'referencias', tipo: 'ordenar', tema: 'Ordem do capítulo', nivel: 2,
      enunciado: 'Monte a referência do capítulo de livro.',
      instrucao: 'O capítulo tem autor próprio e vai dentro de uma obra organizada. Ordene os blocos.',
      blocos: [
        'LÜDKE, Menga.',
        'O professor e a pesquisa.',
        'In:',
        'ANDRÉ, Marli (org.).',
        '**O papel da pesquisa na formação e na prática dos professores**.',
        'Campinas:',
        'Papirus,',
        '2001.',
        'p. 11-25.'
      ],
      explicacao: 'Primeiro o capítulo (autor, título, ponto). Depois “In:” e a obra completa (organizador, título em destaque, local, editora, ano). As páginas do capítulo fecham a referência.'
    },

    {
      id: 'o03', trilha: 'referencias', tipo: 'ordenar', tema: 'Ordem do evento', nivel: 2,
      enunciado: 'Monte a referência do trabalho publicado em anais.',
      instrucao: 'Comece pelo autor do trabalho. O evento entra depois do “In:”.',
      blocos: [
        'SANTOS, Ana Clara.',
        'Gamificação no ensino superior.',
        'In:',
        'CONGRESSO BRASILEIRO DE EDUCAÇÃO,',
        '12.,',
        '2021,',
        'São Paulo.',
        '**Anais** [...].',
        'São Paulo:',
        'EDUF,',
        '2021.',
        'p. 100-115.'
      ],
      explicacao: 'Trabalho de evento: autor e título do trabalho; “In:” + nome do evento em maiúsculas, edição, ano e local; título da publicação em destaque; dados de publicação; páginas.'
    },

    {
      id: 'o04', trilha: 'citacoes', tipo: 'ordenar', tema: 'Ordem do apud', nivel: 3,
      enunciado: 'Monte a citação de citação (apud).',
      instrucao: 'Você não consultou Santos (2006); conhece a ideia pelo livro de Lüdke (2001, p. 20).',
      blocos: [
        '(SANTOS,',
        '2006',
        'apud LÜDKE,',
        '2001,',
        'p. 20)'
      ],
      explicacao: 'A ordem é sempre (autor original, ano apud autor consultado, ano, página). Quem vai para as referências é apenas a obra consultada: LÜDKE (2001).'
    },

    {
      id: 'o05', trilha: 'referencias', tipo: 'ordenar', tema: 'Ordem da revista eletrônica', nivel: 3,
      enunciado: 'Monte a referência do artigo de revista eletrônica.',
      instrucao: 'Observe a ordem dos dados de publicação e o fecho com “Disponível em” e “Acesso em”.',
      blocos: [
        'SILVA, João Pedro.',
        'Inteligência artificial na educação.',
        '**Revista Educação e Tecnologia**,',
        'São Paulo,',
        'v. 12,',
        'n. 2,',
        'p. 1-15,',
        '2022.',
        'Disponível em: https://www.revistaeducacao.com.br/ia.',
        'Acesso em: 5 dez. 2026.'
      ],
      explicacao: 'Artigo de periódico: autor, título do artigo (sem destaque), revista em destaque, local, volume, número, páginas e ano. Em documento online, acrescentam-se o endereço e a data de acesso.'
    },

    {
      id: 'o06', trilha: 'referencias', tipo: 'ordenar', tema: 'Ordem alfabética', nivel: 2,
      enunciado: 'Ordene as referências como elas devem aparecer na lista final do trabalho.',
      instrucao: 'A lista é organizada em ordem alfabética pelo sobrenome do autor.',
      blocos: [
        'ALMEIDA, João. **Metodologia aplicada**. Curitiba: Intersaberes, 2020.',
        'FREIRE, Paulo. **A importância do ato de ler**. São Paulo: Cortez, 1989.',
        'SILVA, João Pedro. **Educação e tecnologia**. São Paulo: Atlas, 2022.',
        'SOUZA, Maria Aparecida. **Letramento digital**. Rio de Janeiro: FGV, 2019.'
      ],
      explicacao: 'A lista de referências segue a ordem alfabética do primeiro sobrenome: ALMEIDA, FREIRE, SILVA, SOUZA. Não se ordena por título nem por ano.'
    }

  ];

  /* ------------------------------------------------------------------
     LACUNAS — o estudante escolhe a pontuação de cada espaço.
  ------------------------------------------------------------------ */
  var LACUNAS = [

    {
      id: 'l01', trilha: 'referencias', tipo: 'lacunas', tema: 'Pontuação do livro', nivel: 1,
      enunciado: 'Escolha a pontuação correta em cada espaço.',
      instrucao: 'Referência de livro.',
      pecas: [
        { t: 'MEDEIROS, Martha' }, { g: 'g1' },
        { t: '**Doidas e santas**' }, { g: 'g2' },
        { t: 'Porto Alegre' }, { g: 'g3' },
        { t: 'L&PM' }, { g: 'g4' },
        { t: '2008' }, { g: 'g5' }
      ],
      gaps: {
        g1: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto após o autor.' },
        g2: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto após o título.' },
        g3: { resp: ':', opcoes: ['.', ':', ',', ';'], porque: 'Dois-pontos entre local e editora.' },
        g4: { resp: ',', opcoes: ['.', ':', ',', ';'], porque: 'Vírgula entre editora e ano.' },
        g5: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'A referência termina com ponto final.' }
      },
      explicacao: 'Livro: autor. Título. Local: Editora, ano. Só o título recebe destaque.'
    },

    {
      id: 'l02', trilha: 'referencias', tipo: 'lacunas', tema: 'Pontuação do capítulo', nivel: 2,
      enunciado: 'Escolha a pontuação correta em cada espaço.',
      instrucao: 'Referência de capítulo de livro.',
      pecas: [
        { t: 'LÜDKE, Menga' }, { g: 'g1' },
        { t: 'O professor e a pesquisa' }, { g: 'g2' },
        { t: 'In: ANDRÉ, Marli (org.)' }, { g: 'g3' },
        { t: '**O papel da pesquisa na formação e na prática dos professores**' }, { g: 'g4' },
        { t: 'Campinas' }, { g: 'g5' },
        { t: 'Papirus' }, { g: 'g6' },
        { t: '2001' }, { g: 'g7' },
        { t: 'p. 11-25' }, { g: 'g8' }
      ],
      gaps: {
        g1: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto após o autor do capítulo.' },
        g2: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto após o título do capítulo, antes do “In:”.' },
        g3: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto após o organizador da obra.' },
        g4: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto após o título do livro.' },
        g5: { resp: ':', opcoes: ['.', ':', ',', ';'], porque: 'Dois-pontos entre local e editora.' },
        g6: { resp: ',', opcoes: ['.', ':', ',', ';'], porque: 'Vírgula entre editora e ano.' },
        g7: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto antes das páginas do capítulo.' },
        g8: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'A referência termina com ponto final.' }
      },
      explicacao: 'No capítulo, o título do capítulo não é destacado; o título do livro é. As páginas do capítulo vêm depois do ano.'
    },

    {
      id: 'l03', trilha: 'referencias', tipo: 'lacunas', tema: 'Pontuação do periódico', nivel: 2,
      enunciado: 'Escolha a pontuação correta em cada espaço.',
      instrucao: 'Referência de artigo de revista científica.',
      pecas: [
        { t: 'SOUZA, Maria Aparecida' }, { g: 'g1' },
        { t: 'Letramento digital na escola' }, { g: 'g2' },
        { t: '**Revista Brasileira de Educação**' }, { g: 'g3' },
        { t: 'Rio de Janeiro' }, { g: 'g4' },
        { t: 'v. 24' }, { g: 'g5' },
        { t: 'n. 3' }, { g: 'g6' },
        { t: 'p. 45-67' }, { g: 'g7' },
        { t: '2019' }, { g: 'g8' }
      ],
      gaps: {
        g1: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto após o autor.' },
        g2: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto após o título do artigo.' },
        g3: { resp: ',', opcoes: ['.', ':', ',', ';'], porque: 'Vírgula entre o título da revista e o local.' },
        g4: { resp: ',', opcoes: ['.', ':', ',', ';'], porque: 'Vírgula entre local e volume.' },
        g5: { resp: ',', opcoes: ['.', ':', ',', ';'], porque: 'Vírgula entre volume e número.' },
        g6: { resp: ',', opcoes: ['.', ':', ',', ';'], porque: 'Vírgula entre número e páginas.' },
        g7: { resp: ',', opcoes: ['.', ':', ',', ';'], porque: 'Vírgula entre páginas e ano.' },
        g8: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'A referência termina com ponto final.' }
      },
      explicacao: 'No artigo de periódico, todos os dados de publicação são separados por vírgula; o ponto final encerra a referência.'
    },

    {
      id: 'l04', trilha: 'referencias', tipo: 'lacunas', tema: 'Pontuação do e-book', nivel: 2,
      enunciado: 'Escolha a pontuação correta em cada espaço.',
      instrucao: 'Referência de e-book com subtítulo.',
      pecas: [
        { t: 'KENSKI, Vani Moreira' }, { g: 'g1' },
        { t: '**Educação e tecnologias**' }, { g: 'g2' },
        { t: 'o novo ritmo da informação' }, { g: 'g3' },
        { t: '8. ed' }, { g: 'g4' },
        { t: 'Campinas' }, { g: 'g5' },
        { t: 'Papirus' }, { g: 'g6' },
        { t: '2012' }, { g: 'g7' },
        { t: 'E-book' }, { g: 'g8' }
      ],
      gaps: {
        g1: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto após o autor.' },
        g2: { resp: ':', opcoes: ['.', ':', ',', ';'], porque: 'Dois-pontos entre título e subtítulo.' },
        g3: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto após o subtítulo.' },
        g4: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto após a edição.' },
        g5: { resp: ':', opcoes: ['.', ':', ',', ';'], porque: 'Dois-pontos entre local e editora.' },
        g6: { resp: ',', opcoes: ['.', ':', ',', ';'], porque: 'Vírgula entre editora e ano.' },
        g7: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto antes da indicação do suporte.' },
        g8: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'A referência termina com ponto final.' }
      },
      explicacao: 'O subtítulo acompanha o título depois de dois-pontos. A indicação “E-book” entra no fim, separada por ponto.'
    },

    {
      id: 'l05', trilha: 'referencias', tipo: 'lacunas', tema: 'Pontuação da legislação', nivel: 3,
      enunciado: 'Escolha a pontuação correta em cada espaço.',
      instrucao: 'Referência de lei publicada no Diário Oficial.',
      pecas: [
        { t: 'BRASIL' }, { g: 'g1' },
        { t: 'Lei nº 9.394' }, { g: 'g2' },
        { t: 'de 20 de dezembro de 1996' }, { g: 'g3' },
        { t: 'Estabelece as diretrizes e bases da educação nacional' }, { g: 'g4' },
        { t: '**Diário Oficial da União**' }, { g: 'g5' },
        { t: 'seção 1' }, { g: 'g6' },
        { t: 'Brasília, DF' }, { g: 'g7' },
        { t: '23 dez. 1996' }, { g: 'g8' }
      ],
      gaps: {
        g1: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto após o país (autor).' },
        g2: { resp: ',', opcoes: ['.', ':', ',', ';'], porque: 'Vírgula entre o número da lei e a data.' },
        g3: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto após a data da norma, antes da ementa.' },
        g4: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto após a ementa.' },
        g5: { resp: ':', opcoes: ['.', ':', ',', ';'], porque: 'Dois-pontos entre o veículo oficial e a seção.' },
        g6: { resp: ',', opcoes: ['.', ':', ',', ';'], porque: 'Vírgula entre a seção e o local.' },
        g7: { resp: ',', opcoes: ['.', ':', ',', ';'], porque: 'Vírgula entre local e data de publicação.' },
        g8: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'A referência termina com ponto final.' }
      },
      explicacao: 'Legislação: país, número e data da norma, ementa, veículo oficial em destaque, seção, local e data de publicação.'
    },

    {
      id: 'l06', trilha: 'referencias', tipo: 'lacunas', tema: 'Pontuação da tese', nivel: 3,
      enunciado: 'Escolha a pontuação correta em cada espaço.',
      instrucao: 'Referência de tese de doutorado.',
      pecas: [
        { t: 'OLIVEIRA, Rafael' }, { g: 'g1' },
        { t: '**Formação docente e tecnologia**' }, { g: 'g2' },
        { t: '2020' }, { g: 'g3' },
        { t: '145 f' }, { g: 'g4' },
        { t: 'Tese (Doutorado em Educação)' }, { g: 'g5' },
        { t: 'Universidade de São Paulo' }, { g: 'g6' },
        { t: 'São Paulo' }, { g: 'g7' },
        { t: '2020' }, { g: 'g8' }
      ],
      gaps: {
        g1: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto após o autor.' },
        g2: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto após o título.' },
        g3: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto após o ano.' },
        g4: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'Ponto após o número de folhas.' },
        g5: { resp: '–', opcoes: ['.', '–', ',', ':'], porque: 'Travessão entre a titulação e a instituição.' },
        g6: { resp: ',', opcoes: ['.', ':', ',', ';'], porque: 'Vírgula entre instituição e local.' },
        g7: { resp: ',', opcoes: ['.', ':', ',', ';'], porque: 'Vírgula entre local e ano.' },
        g8: { resp: '.', opcoes: ['.', ':', ',', ';'], porque: 'A referência termina com ponto final.' }
      },
      explicacao: 'Tese: título em destaque, ano, número de folhas (f.), tipo entre parênteses, travessão, instituição, local e ano de novo.'
    }

  ];

  /* ------------------------------------------------------------------
     ACHAR ERROS — o estudante marca os trechos errados.
  ------------------------------------------------------------------ */
  var ERROS = [

    {
      id: 'e01', trilha: 'referencias', tipo: 'erros', tema: 'Erros na referência', nivel: 2,
      enunciado: 'Marque todos os trechos com erro nesta referência.',
      instrucao: 'Clique nos trechos que precisam de correção. Depois, confira o comentário de cada um.',
      segmentos: [
        { t: 'LAKATOS, Eva Maria; MARCONI, Marina de Andrade. ' },
        { t: 'Fundamentos de metodologia científica. ', erro: true, porque: 'O título do livro deve estar em destaque (negrito, itálico ou sublinhado).' },
        { t: '2ª ed. ', erro: true, porque: 'A ABNT usa “2. ed.”, com ponto e sem o indicador ordinal “ª”.' },
        { t: 'São Paulo' },
        { t: ', ', erro: true, porque: 'Entre local e editora usam-se dois-pontos (:).' },
        { t: 'Atlas' },
        { t: ', ' },
        { t: '2003', erro: true, porque: 'Falta o ponto final que encerra a referência.' }
      ],
      modelo: 'LAKATOS, Eva Maria; MARCONI, Marina de Andrade. **Fundamentos de metodologia científica**. 5. ed. São Paulo: Atlas, 2003.',
      explicacao: 'A referência correta é: LAKATOS, Eva Maria; MARCONI, Marina de Andrade. **Fundamentos de metodologia científica**. 5. ed. São Paulo: Atlas, 2003.'
    },

    {
      id: 'e02', trilha: 'citacoes', tipo: 'erros', tema: 'Erros na citação', nivel: 2,
      enunciado: 'Marque os trechos com erro nesta citação direta.',
      instrucao: 'É uma citação direta de uma obra de Paulo Freire, publicada em 1989, página 11.',
      segmentos: [
        { t: '“A leitura do mundo precede a leitura da palavra' },
        { t: '.” ', erro: true, porque: 'Não se coloca ponto antes das aspas de fechamento quando a fonte vem em seguida. O ponto da frase fica depois do parêntese.' },
        { t: '(FREIRE, 1989)', erro: true, porque: 'Citação direta exige a página: (FREIRE, 1989, p. 11).' },
        { t: '.' }
      ],
      modelo: '“A leitura do mundo precede a leitura da palavra” (FREIRE, 1989, p. 11).',
      explicacao: 'Forma correta: “A leitura do mundo precede a leitura da palavra” (FREIRE, 1989, p. 11).'
    },

    {
      id: 'e03', trilha: 'referencias', tipo: 'erros', tema: 'Erros no documento online', nivel: 3,
      enunciado: 'Marque os trechos com erro nesta referência de artigo eletrônico.',
      instrucao: 'O artigo foi consultado na internet em 5 de dezembro de 2026.',
      segmentos: [
        { t: 'SILVA, João Pedro. Inteligência artificial na educação. ' },
        { t: 'Revista Educação e Tecnologia', erro: true, porque: 'O título da revista é o elemento em destaque; aqui ele está sem negrito.' },
        { t: ', São Paulo, v. 12, n. 2, p. 1-15, 2022. ' },
        { t: 'Acesso em: 5 de dezembro de 2026.', erro: true, porque: 'Faltam o endereço (“Disponível em: URL”) e o padrão abreviado da data: “Acesso em: 5 dez. 2026”.' }
      ],
      modelo: 'SILVA, João Pedro. Inteligência artificial na educação. **Revista Educação e Tecnologia**, São Paulo, v. 12, n. 2, p. 1-15, 2022. Disponível em: https://www.revistaeducacao.com.br/ia. Acesso em: 5 dez. 2026.',
      explicacao: 'Documento online: título da revista em destaque, dados de publicação, “Disponível em: URL” e “Acesso em: dia mês abreviado. ano”.'
    },

    {
      id: 'e04', trilha: 'citacoes', tipo: 'erros', tema: 'Erros no apud', nivel: 3,
      enunciado: 'Marque os trechos com erro nesta citação de citação.',
      instrucao: 'A ideia é de Santos (2006), mas você só a conhece pelo livro de Lüdke (2001, p. 20).',
      segmentos: [
        { t: '(' },
        { t: 'LÜDKE, 2001', erro: true, porque: 'A ordem é (autor original apud autor consultado). Lüdke é a obra consultada e deve vir depois do “apud”.' },
        { t: ' apud ' },
        { t: 'SANTOS, 2006', erro: true, porque: 'Santos é o autor original e deve vir antes do “apud”.' },
        { t: ', p. 20)' }
      ],
      modelo: '(SANTOS, 2006 apud LÜDKE, 2001, p. 20)',
      explicacao: 'Forma correta: (SANTOS, 2006 apud LÜDKE, 2001, p. 20). Nas referências entra apenas LÜDKE (2001).'
    },

    {
      id: 'e05', trilha: 'citacoes', tipo: 'erros', tema: 'Erros com et al.', nivel: 2,
      enunciado: 'Marque os trechos com erro nesta citação.',
      instrucao: 'A obra tem quatro autores: Almeida, Barros, Costa e Moraes. A citação é da página 12.',
      segmentos: [
        { t: '“A tecnologia transforma a sala de aula” (' },
        { t: 'ALMEIDA; BARROS; COSTA', erro: true, porque: 'Com mais de três autores, usa-se apenas o primeiro seguido de “et al.”. Listar três e omitir o quarto está errado.' },
        { t: ', 2020' },
        { t: ')', erro: true, porque: 'Citação direta exige a página: (ALMEIDA et al., 2020, p. 12).' }
      ],
      modelo: '“A tecnologia transforma a sala de aula” (ALMEIDA et al., 2020, p. 12).',
      explicacao: 'Forma correta: “A tecnologia transforma a sala de aula” (ALMEIDA et al., 2020, p. 12).'
    }

  ];

  root.ABNT_ORDENAR = ORDENAR;
  root.ABNT_LACUNAS = LACUNAS;
  root.ABNT_ERROS = ERROS;
})(typeof window !== 'undefined' ? window : globalThis);
