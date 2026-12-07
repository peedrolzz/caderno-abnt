/* ===== Guia de estudo — citações (NBR 10520) e referências (NBR 6023) ===== */
(function (root) {
  'use strict';

  var GUIA = [
    {
      id: 'sistemas', cat: 'Fundamentos',
      titulo: 'Sistemas de chamada: autor-data e numérico',
      resumo: 'Como o leitor descobre de onde veio a informação.',
      blocos: [
        { h: 'O que é', p: 'A NBR 10520 define dois sistemas de chamada no texto. O mais usado em trabalhos acadêmicos é o <strong>autor-data</strong>: sobrenome do autor, ano e, quando houver citação direta, a página. O sistema <strong>numérico</strong> usa uma numeração que remete a uma lista de referências ou a notas de rodapé.' },
        { h: 'Autor-data (o mais comum)', ex: '(SILVA, 2020, p. 15)  ·  Silva (2020, p. 15) afirmou que…' },
        { h: 'Numérico', ex: 'Segundo a norma, a citação deve ser indicada… ¹\n\n¹ SILVA, J. <strong>Título</strong>. São Paulo: Atlas, 2020. p. 15.' },
        { h: 'Regra de ouro', p: 'Escolha <strong>um</strong> sistema e mantenha-o em todo o trabalho. Nunca misture autor-data com numeração no mesmo texto.' },
        { t: 'warn', c: '<strong>Fora do texto</strong> = citação colocada em nota de rodapé. No sistema autor-data ela é exceção; o padrão é a chamada no corpo do texto, entre parênteses.' }
      ]
    },
    {
      id: 'direta-curta', cat: 'Citações',
      titulo: 'Citação direta curta (até 3 linhas)',
      resumo: 'Transcrição literal, no corpo do texto, entre aspas duplas.',
      blocos: [
        { h: 'Como fazer', p: 'Transcreva exatamente o trecho do autor, <strong>entre aspas duplas</strong>, no próprio parágrafo, e indique autor, ano e página ao final.' },
        { h: 'Exemplo', ex: '“A leitura do mundo precede a leitura da palavra” (FREIRE, 1989, p. 11).' },
        { h: 'Pontuação', p: 'Quando a citação encerra a frase, o ponto final vem <strong>depois</strong> do parêntese. Não se coloca ponto antes das aspas de fechamento.' },
        { t: 'warn', c: 'Aspas <strong>duplas</strong> para a citação. Aspas simples só aparecem quando existe uma citação dentro de outra citação.' }
      ]
    },
    {
      id: 'direta-longa', cat: 'Citações',
      titulo: 'Citação direta longa (mais de 3 linhas)',
      resumo: 'Bloco recuado, sem aspas, com fonte menor.',
      blocos: [
        { h: 'Formatação', ul: [
          'Recuo de <strong>4 cm</strong> da margem esquerda;',
          'Fonte <strong>menor</strong> que a do texto (10 ou 11);',
          'Espaçamento <strong>simples</strong>;',
          '<strong>Sem aspas</strong>;',
          'Indicação da fonte ao final, entre parênteses.'
        ]},
        { h: 'Exemplo', ex: 'A educação não transforma o mundo. A educação transforma as pessoas. As pessoas transformam o mundo.\n\n(FREIRE, 2019, p. 12)' },
        { t: 'warn', c: 'Citação longa <strong>não</strong> leva aspas. Se você colocou aspas em um bloco recuado, está errado.' }
      ]
    },
    {
      id: 'indireta', cat: 'Citações',
      titulo: 'Citação indireta (paráfrase)',
      resumo: 'Você explica a ideia do autor com suas palavras.',
      blocos: [
        { h: 'Como fazer', p: 'Reescreva a ideia sem copiar as palavras do autor. <strong>Não use aspas.</strong> Indique autor e ano; a página é <strong>opcional</strong> (recomendada quando a ideia é específica).' },
        { h: 'Exemplo', ex: 'Freire (1989) defende que a leitura do mundo antecede a leitura da palavra.\n\nA leitura do mundo antecede a leitura da palavra (FREIRE, 1989).' },
        { t: 'warn', c: 'Paráfrase não é “copiar trocando uma palavra”. Se você manteve a estrutura e o vocabulário do original, é citação direta e precisa de aspas e página.' }
      ]
    },
    {
      id: 'apud', cat: 'Citações',
      titulo: 'Citação de citação (apud)',
      resumo: 'Você cita um autor que só conhece por meio de outro.',
      blocos: [
        { h: 'Quando usar', p: 'Só quando você <strong>não teve acesso ao documento original</strong>. O “apud” significa “citado por”.' },
        { h: 'Formato', ex: '(SANTOS, 2006 apud LÜDKE, 2001, p. 20)\n\nSegundo Santos (2006 apud LÜDKE, 2001, p. 20), …' },
        { h: 'Quem entra nas referências?', p: 'Apenas a obra que você <strong>realmente consultou</strong> — no exemplo, LÜDKE (2001). O original (SANTOS, 2006) aparece só na chamada.' },
        { t: 'warn', c: 'O uso excessivo de apud é mal visto academicamente. Sempre que possível, vá à fonte original.' }
      ]
    },
    {
      id: 'supressao', cat: 'Citações',
      titulo: 'Supressão, interpolação e [sic]',
      resumo: 'Os três colchetes que você precisa dominar.',
      blocos: [
        { h: 'Supressão', p: 'Quando você corta parte do trecho original, sinalize com <strong>[...]</strong> (ou […]).', ex: '“A educação [...] transforma as pessoas” (FREIRE, 2019, p. 12).' },
        { h: 'Interpolação / acréscimo', p: 'Quando você precisa <strong>acrescentar</strong> uma palavra ou comentário para dar sentido, use colchetes.', ex: '“A educação [no Brasil] transforma as pessoas” (FREIRE, 2019, p. 12).' },
        { h: '[sic]', p: 'Quando o original traz um erro ou estranheza e você precisa mantê-lo, transcreva e sinalize com <strong>[sic]</strong> logo após o termo.', ex: '“A concientização [sic] é o caminho” (FREIRE, 2019, p. 12).' },
        { t: 'warn', c: '<strong>[sic]</strong> não corrige o erro: ele avisa ao leitor que o erro está no original. Corrigir sem avisar é alterar a fonte.' }
      ]
    },
    {
      id: 'sinais', cat: 'Citações',
      titulo: 'Ênfase, ! e ? — sinais e convenções',
      resumo: 'Grifo nosso, exclamação, interrogação e aspas.',
      blocos: [
        { h: 'Grifo (negrito/itálico)', p: 'Se o destaque <strong>já existia</strong> no original, escreva <code>grifo do autor</code>. Se foi <strong>você</strong> quem destacou, escreva <code>grifo nosso</code>.', ex: '“A educação <strong>transforma</strong> as pessoas” (FREIRE, 2019, p. 12, grifo nosso).' },
        { h: '! e ?', p: 'Mantenha o sinal do original dentro das aspas. Se a citação termina com <strong>!</strong> ou <strong>?</strong>, <strong>não</strong> acrescente ponto final.', ex: '“Viva a educação!” (FREIRE, 2019, p. 12)' },
        { h: 'Aspas', p: 'Duplas para a citação. Simples para uma citação dentro da citação.', ex: '“Freire dizia que ‘a leitura do mundo precede a leitura da palavra’” (SILVA, 2020, p. 8).' },
        { t: 'warn', c: 'Nunca “conserte” a pontuação do autor dentro de uma citação direta. Se precisar alterar, use colchetes e explique.' }
      ]
    },
    {
      id: 'autores', cat: 'Citações',
      titulo: 'Autores: 1, 2, 3 e mais de 3',
      resumo: 'Quando listar todos e quando usar et al.',
      blocos: [
        { h: 'Regra', ul: [
          '<strong>1 autor:</strong> (SILVA, 2020)',
          '<strong>2 autores:</strong> (SILVA; SOUZA, 2020) — separados por ponto e vírgula;',
          '<strong>3 autores:</strong> (SILVA; SOUZA; LIMA, 2020);',
          '<strong>Mais de 3:</strong> (SILVA et al., 2020) — primeiro autor + et al.'
        ]},
        { h: 'Nas referências', p: 'Vale a mesma regra: até três autores são listados; com quatro ou mais, usa-se o primeiro seguido de <strong>et al.</strong>' },
        { h: 'Exemplo', ex: '(ALMEIDA et al., 2020, p. 33)' },
        { t: 'warn', c: '<strong>et al.</strong> é uma expressão latina (et alii = “e outros”). Escreva com ponto final e sem itálico obrigatório.' }
      ]
    },
    {
      id: 'autor-especial', cat: 'Citações',
      titulo: 'Autor desconhecido, entidade e evento',
      resumo: 'Nem todo autor é uma pessoa física.',
      blocos: [
        { h: 'Autor desconhecido', p: 'A entrada é pela <strong>primeira palavra do título</strong>, em maiúsculas, seguida de reticências.', ex: '(DIAGNÓSTICO..., 2021)' },
        { h: 'Autor entidade', p: 'Instituições, empresas e órgãos públicos são autores. Na primeira citação pode-se dar o nome por extenso seguido da sigla; depois, só a sigla.', ex: 'Instituto Brasileiro de Geografia e Estatística (IBGE, 2012)\n\n(IBGE, 2012)' },
        { h: 'Autor evento', p: 'Congressos, seminários e encontros também são autores — o nome do evento entra em maiúsculas.', ex: '(CONGRESSO BRASILEIRO DE EDUCAÇÃO, 2021)' },
        { t: 'warn', c: 'Não invente “AUTOR DESCONHECIDO” nem “ANÔNIMO”. Usa-se o título.' }
      ]
    },
    {
      id: 'ref-livro', cat: 'Referências',
      titulo: 'Livro e indicação de edição',
      resumo: 'A estrutura base de toda referência.',
      blocos: [
        { h: 'Estrutura', ex: 'SOBRENOME, Nome. <strong>Título</strong>: subtítulo. Edição. Local: Editora, ano.' },
        { h: 'Exemplo', ex: 'MEDEIROS, Martha. <strong>Doidas e santas</strong>. Porto Alegre: L&PM, 2008.' },
        { h: 'Edição', p: 'A edição é indicada a partir da segunda, no formato <code>2. ed.</code> (com ponto e espaço, sem “ª”). A primeira edição não precisa ser indicada.' },
        { h: 'Destaque', p: 'O <strong>título</strong> é o único elemento em destaque (negrito, itálico ou sublinhado — escolha um e mantenha).' },
        { t: 'warn', c: 'Erros clássicos: usar “2ª ed.”, esquecer o local, trocar os dois-pontos por vírgula entre local e editora.' }
      ]
    },
    {
      id: 'ref-capitulo', cat: 'Referências',
      titulo: 'Capítulo ou parte de livro',
      resumo: 'Quando o autor do capítulo não é o autor do livro.',
      blocos: [
        { h: 'Estrutura', ex: 'SOBRENOME, Nome. Título do capítulo. In: SOBRENOME, Nome (org.). <strong>Título do livro</strong>. Local: Editora, ano. p. inicial-final.' },
        { h: 'Exemplo', ex: 'LÜDKE, Menga. O professor e a pesquisa. In: ANDRÉ, Marli (org.). <strong>O papel da pesquisa na formação e na prática dos professores</strong>. Campinas: Papirus, 2001. p. 11-25.' },
        { h: 'Detalhes', ul: [
          'O título do capítulo <strong>não</strong> recebe destaque; o do livro, sim;',
          '<strong>In:</strong> separa o capítulo da obra completa;',
          'Indique as páginas do capítulo ao final.'
        ]},
        { t: 'warn', c: 'Se o capítulo for do mesmo autor do livro, a referência é do livro inteiro — não se usa “In:”.' }
      ]
    },
    {
      id: 'ref-periodico', cat: 'Referências',
      titulo: 'Artigo de periódico (revista científica)',
      resumo: 'Volume, número, páginas e ano.',
      blocos: [
        { h: 'Estrutura', ex: 'SOBRENOME, Nome. Título do artigo. <strong>Título da Revista</strong>, Local, v. 24, n. 3, p. 45-67, 2019.' },
        { h: 'Exemplo', ex: 'SOUZA, Maria Aparecida. Letramento digital na escola. <strong>Revista Brasileira de Educação</strong>, Rio de Janeiro, v. 24, n. 3, p. 45-67, 2019.' },
        { h: 'Atenção', p: 'O título do <strong>artigo</strong> fica sem destaque; o título da <strong>revista</strong> fica em destaque.' },
        { t: 'warn', c: 'Volume é <code>v.</code>, número é <code>n.</code>, páginas são <code>p.</code> — todos em minúsculas, com ponto.' }
      ]
    },
    {
      id: 'ref-revista-eletronica', cat: 'Referências',
      titulo: 'Revista eletrônica / artigo online',
      resumo: 'Disponível em + Acesso em.',
      blocos: [
        { h: 'Estrutura', ex: 'SOBRENOME, Nome. Título do artigo. <strong>Título da Revista</strong>, Local, v. 12, n. 2, p. 1-15, 2022. Disponível em: URL. Acesso em: 5 dez. 2026.' },
        { h: 'Exemplo', ex: 'SILVA, João Pedro. Inteligência artificial na educação. <strong>Revista Educação e Tecnologia</strong>, São Paulo, v. 12, n. 2, p. 1-15, 2022. Disponível em: https://www.revistaeducacao.com.br/ia. Acesso em: 5 dez. 2026.' },
        { h: 'Datas', p: 'O “Acesso em:” é a data em que <strong>você</strong> consultou o material: dia, mês abreviado com ponto e ano.' },
        { t: 'warn', c: 'Se houver DOI, ele pode substituir a URL. O “Acesso em” não é obrigatório quando o documento é impresso.' }
      ]
    },
    {
      id: 'ref-jornal', cat: 'Referências',
      titulo: 'Artigo de jornal',
      resumo: 'Data, caderno e página.',
      blocos: [
        { h: 'Estrutura', ex: 'SOBRENOME, Nome. Título do artigo. <strong>Nome do Jornal</strong>, Local, data. Caderno, página.' },
        { h: 'Exemplo', ex: 'FREIRE, Paulo. A escola pública que queremos. <strong>Folha de S.Paulo</strong>, São Paulo, 12 mar. 2019. Opinião, p. A3.' },
        { h: 'Detalhes', ul: [
          'O nome do jornal é o elemento em destaque;',
          'A data vem antes do caderno;',
          'Use mês abreviado em minúsculas com ponto: <code>mar.</code>, <code>dez.</code>'
        ]},
        { t: 'warn', c: 'Jornal não tem volume nem número. Não invente “v. 1, n. 2” em artigo de jornal.' }
      ]
    },
    {
      id: 'ref-evento', cat: 'Referências',
      titulo: 'Trabalho apresentado em evento',
      resumo: 'In: EVENTO … Anais.',
      blocos: [
        { h: 'Estrutura', ex: 'SOBRENOME, Nome. Título do trabalho. In: NOME DO EVENTO, edição., ano, Local. <strong>Anais</strong> [...]. Local: Editora, ano. p. inicial-final.' },
        { h: 'Exemplo', ex: 'SANTOS, Ana Clara. Gamificação no ensino superior. In: CONGRESSO BRASILEIRO DE EDUCAÇÃO, 12., 2021, São Paulo. <strong>Anais</strong> [...]. São Paulo: EDUF, 2021. p. 100-115.' },
        { h: 'Evento online', p: 'Acrescente <code>Disponível em: … Acesso em: …</code> ao final, como em qualquer documento eletrônico.' },
        { t: 'warn', c: 'O nome do evento fica em MAIÚSCULAS e a edição vem logo depois, no formato <code>12.,</code>.' }
      ]
    },
    {
      id: 'ref-tese', cat: 'Referências',
      titulo: 'Monografia, dissertação e tese',
      resumo: 'Número de folhas, tipo, instituição.',
      blocos: [
        { h: 'Estrutura', ex: 'SOBRENOME, Nome. <strong>Título</strong>. Ano. 145 f. Tese (Doutorado em Educação) – Universidade de São Paulo, São Paulo, 2020.' },
        { h: 'Exemplo', ex: 'OLIVEIRA, Rafael. <strong>Formação docente e tecnologia</strong>. 2020. 145 f. Tese (Doutorado em Educação) – Universidade de São Paulo, São Paulo, 2020.' },
        { h: 'Detalhes', ul: [
          'O tipo varia: <strong>Monografia</strong>, <strong>Dissertação</strong> ou <strong>Tese</strong>;',
          'Entre parênteses vai o curso/área;',
          'Use <strong>f.</strong> para folhas;',
          'Traço (<code>–</code>) entre a titulação e a instituição.'
        ]},
        { t: 'warn', c: 'O número de páginas/folhas vem <strong>após o ano</strong>, e o ano se repete no final.' }
      ]
    },
    {
      id: 'ref-ebook', cat: 'Referências',
      titulo: 'E-book',
      resumo: 'Livro digital: mesma base + indicação do suporte.',
      blocos: [
        { h: 'Estrutura', ex: 'SOBRENOME, Nome. <strong>Título</strong>. Local: Editora, ano. E-book.' },
        { h: 'Exemplo', ex: 'KENSKI, Vani Moreira. <strong>Educação e tecnologias</strong>: o novo ritmo da informação. 8. ed. Campinas: Papirus, 2012. E-book.' },
        { h: 'Com DOI ou URL', ex: 'SOBRENOME, Nome. <strong>Título</strong>. Local: Editora, ano. E-book. DOI: 10.0000/xxxx.' },
        { t: 'warn', c: 'Indique o suporte (E-book) ou o DOI/URL. Sem isso, a referência parece a de um livro impresso.' }
      ]
    },
    {
      id: 'ref-iconografico', cat: 'Referências',
      titulo: 'Documento iconográfico',
      resumo: 'Fotografias, gravuras, pinturas, cartazes.',
      blocos: [
        { h: 'Estrutura', ex: 'SOBRENOME, Nome. <strong>Título da imagem</strong>. Ano. 1 fotografia, color.' },
        { h: 'Exemplo', ex: 'SALGADO, Sebastião. <strong>Trabalhadores</strong>. 1993. 1 fotografia, p&b.' },
        { h: 'Detalhes', ul: [
          'Indique a quantidade e o tipo: <code>1 fotografia</code>, <code>1 gravura</code>, <code>1 pintura</code>;',
          'Indique a cor: <code>color.</code> ou <code>p&b</code>;',
          'Se estiver online, acrescente <code>Disponível em: … Acesso em: …</code>.'
        ]},
        { t: 'warn', c: 'A imagem tem título e autor próprios. Não referencie o site onde você a encontrou como se fosse o autor.' }
      ]
    },
    {
      id: 'ref-legislacao', cat: 'Referências',
      titulo: 'Legislação e documentos oficiais',
      resumo: 'Leis, decretos e publicações de órgãos públicos.',
      blocos: [
        { h: 'Legislação', ex: 'BRASIL. Lei nº 9.394, de 20 de dezembro de 1996. Estabelece as diretrizes e bases da educação nacional. <strong>Diário Oficial da União</strong>: seção 1, Brasília, DF, 23 dez. 1996.' },
        { h: 'Documento oficial', ex: 'BRASIL. Ministério da Educação. <strong>Base Nacional Comum Curricular</strong>. Brasília, DF: MEC, 2018.' },
        { h: 'Detalhes', ul: [
          'O país/órgão é o autor: <code>BRASIL</code>, <code>BRASIL. Ministério da Educação</code>;',
          'Lei: número, data e ementa;',
          'Publicação: nome do veículo em destaque, seção, local e data.'
        ]},
        { t: 'warn', c: 'Não use “BRASIL. Lei 9394/96”. A referência exige o número, a data por extenso e a ementa.' }
      ]
    },
    {
      id: 'erros', cat: 'Fundamentos',
      titulo: 'Os 10 erros mais comuns',
      resumo: 'Passe os olhos antes de entregar o trabalho.',
      blocos: [
        { h: 'Lista', ul: [
          'Colocar ponto final antes das aspas: <code>“texto.” (AUTOR, 2020)</code>;',
          'Usar “2ª ed.” em vez de <code>2. ed.</code>;',
          'Trocar “:” por “,” entre local e editora: <code>São Paulo, Atlas</code>;',
          'Listar 4 autores em vez de usar <code>et al.</code>;',
          'Destacar o título do artigo em vez do título da revista;',
          'Esquecer o “Disponível em / Acesso em” em documento online;',
          'Usar aspas em citação longa (bloco recuado);',
          'Corrigir o texto do autor sem avisar com <code>[sic]</code>;',
          'Usar apud sem indicar corretamente quem foi consultado;',
          'Misturar autor-data com citação numérica no mesmo trabalho.'
        ]}
      ]
    }
  ];

  root.ABNT_GUIA = GUIA;
  if (typeof module !== 'undefined' && module.exports) module.exports = GUIA;
})(typeof window !== 'undefined' ? window : globalThis);
