/* ===== Teoria e pegadinhas: questões de múltipla escolha ===== */
(function (root) {
  'use strict';

  var QUIZ = [

    {
      id: 'q01', trilha: 'teoria', tipo: 'quiz', tema: 'Direta curta', nivel: 1,
      enunciado: 'Uma citação direta de até três linhas deve aparecer:',
      opcoes: [
        'Em parágrafo próprio, com recuo de 4 cm e fonte menor, sem aspas.',
        'No corpo do texto, entre aspas duplas, com autor, ano e página.',
        'Somente em nota de rodapé, entre aspas simples.',
        'Em itálico e sem aspas, com recuo de 2 cm.'
      ],
      correta: 1,
      porque: 'Até três linhas: citação no corpo do texto, entre aspas duplas, com autor, ano e página. Recuo de 4 cm e fonte menor são para citações com mais de três linhas.'
    },

    {
      id: 'q02', trilha: 'teoria', tipo: 'quiz', tema: 'Direta longa', nivel: 1,
      enunciado: 'Qual é a formatação correta de uma citação direta com mais de três linhas?',
      opcoes: [
        'Entre aspas duplas, no corpo do texto, com fonte igual à do texto.',
        'Recuo de 4 cm, fonte menor, espaçamento simples e sem aspas.',
        'Recuo de 2 cm, negrito e aspas simples.',
        'Em nota de rodapé, com aspas duplas.'
      ],
      correta: 1,
      porque: 'Citação longa: recuo de 4 cm da margem esquerda, fonte menor (10 ou 11), espaçamento simples, sem aspas, com a fonte indicada ao final. Nunca se usam aspas no bloco recuado.'
    },

    {
      id: 'q03', trilha: 'teoria', tipo: 'quiz', tema: 'Indireta', nivel: 1,
      enunciado: 'Sobre a citação indireta (paráfrase), é correto afirmar:',
      opcoes: [
        'Exige aspas duplas e página obrigatória.',
        'Dispensa a indicação de autor e ano.',
        'Não usa aspas, indica autor e ano, e a página é opcional.',
        'Só pode ser feita em nota de rodapé.'
      ],
      correta: 2,
      porque: 'Na paráfrase você reescreve a ideia com suas palavras: sem aspas, com autor e ano. A página é opcional, mas recomendada quando a informação é específica.'
    },

    {
      id: 'q04', trilha: 'teoria', tipo: 'quiz', tema: 'Apud', nivel: 2,
      enunciado: 'Quando se usa a expressão “apud” em uma citação?',
      opcoes: [
        'Sempre que a obra tiver mais de três autores.',
        'Quando você não teve acesso ao documento original e o cita por meio de outra obra.',
        'Para indicar que o trecho foi traduzido por você.',
        'Para substituir o “et al.” em citações longas.'
      ],
      correta: 1,
      porque: '“Apud” significa “citado por”: você cita um autor que conhece apenas pela obra de outro. Nas referências entra somente a obra consultada.'
    },

    {
      id: 'q05', trilha: 'teoria', tipo: 'quiz', tema: 'Supressão', nivel: 1,
      enunciado: 'Como se indica a supressão de parte de uma citação?',
      opcoes: [
        'Com parênteses e reticências: (...)',
        'Com colchetes e reticências: [...]',
        'Com asteriscos: ***',
        'Com a expressão [sic]'
      ],
      correta: 1,
      porque: 'A supressão é indicada por [...]. Parênteses com reticências não são o padrão da ABNT. [sic] serve para outro objetivo: sinalizar erro do original.'
    },

    {
      id: 'q06', trilha: 'teoria', tipo: 'quiz', tema: '[sic]', nivel: 2,
      enunciado: 'Você encontrou um erro de grafia no texto original que precisa citar. O que fazer?',
      opcoes: [
        'Corrigir o erro silenciosamente.',
        'Corrigir o erro e avisar em nota de rodapé.',
        'Transcrever o erro e sinalizar com [sic] logo após o termo.',
        'Suprimir a palavra errada com [...].'
      ],
      correta: 2,
      porque: '[sic] avisa ao leitor que o erro está no original. Você mantém a transcrição fiel e sinaliza — não corrige nem apaga.'
    },

    {
      id: 'q07', trilha: 'teoria', tipo: 'quiz', tema: 'Grifo', nivel: 2,
      enunciado: 'Você destacou uma palavra com negrito dentro de uma citação. Como indicar isso?',
      opcoes: [
        'grifo do autor',
        'grifo nosso',
        'destaque pessoal',
        'negrito meu'
      ],
      correta: 1,
      porque: 'Se o destaque foi feito por você, use “grifo nosso”. Se já existia no original, use “grifo do autor”. A indicação vai ao final da chamada.'
    },

    {
      id: 'q08', trilha: 'teoria', tipo: 'quiz', tema: '! e ?', nivel: 2,
      enunciado: 'Uma citação direta termina com ponto de exclamação. O que fazer com a pontuação?',
      opcoes: [
        'Substituir o ! por ponto final.',
        'Manter o ! e não acrescentar ponto final.',
        'Manter o ! e acrescentar ponto final depois dele.',
        'Remover o ! e deixar a frase sem pontuação.'
      ],
      correta: 1,
      porque: 'Mantém-se o sinal do original e não se acrescenta ponto final. O ponto da frase, se houver, vem depois do parêntese da fonte.'
    },

    {
      id: 'q09', trilha: 'teoria', tipo: 'quiz', tema: 'Autores', nivel: 1,
      enunciado: 'Uma obra tem quatro autores. Como fica a chamada no texto?',
      opcoes: [
        'Todos os quatro sobrenomes, separados por vírgula.',
        'Os três primeiros e “et al.”',
        'Apenas o primeiro sobrenome seguido de “et al.”',
        'Os dois primeiros e “et al.”'
      ],
      correta: 2,
      porque: 'Com mais de três autores, usa-se apenas o primeiro seguido de “et al.” — tanto na citação quanto na referência.'
    },

    {
      id: 'q10', trilha: 'teoria', tipo: 'quiz', tema: 'Autor desconhecido', nivel: 2,
      enunciado: 'Um documento não tem autor identificado. Como ele entra na citação?',
      opcoes: [
        '(AUTOR DESCONHECIDO, 2021)',
        '(ANÔNIMO, 2021)',
        '(DIAGNÓSTICO..., 2021) — primeira palavra do título e reticências',
        '(S. A., 2021)'
      ],
      correta: 2,
      porque: 'Sem autor, a entrada é a primeira palavra do título em maiúsculas, seguida de reticências. A referência também começa pelo título.'
    },

    {
      id: 'q11', trilha: 'teoria', tipo: 'quiz', tema: 'Entidade', nivel: 2,
      enunciado: 'Na primeira citação de uma instituição como o IBGE, qual é a forma mais completa e correta?',
      opcoes: [
        'Apenas (IBGE, 2012), sempre.',
        'Instituto Brasileiro de Geografia e Estatística (IBGE, 2012) e, depois, (IBGE, 2012).',
        '(INSTITUTO BRASILEIRO DE GEOGRAFIA E ESTATÍSTICA, 2012), sempre por extenso.',
        '(I. B. G. E., 2012)'
      ],
      correta: 1,
      porque: 'Na primeira menção, pode-se escrever o nome por extenso seguido da sigla; nas seguintes, usa-se apenas a sigla. A referência traz o nome da entidade em maiúsculas.'
    },

    {
      id: 'q12', trilha: 'teoria', tipo: 'quiz', tema: 'Edição', nivel: 1,
      enunciado: 'Como se indica a segunda edição de um livro na referência?',
      opcoes: [
        '2ª ed.',
        '2. ed.',
        '2ed',
        'ed. 2'
      ],
      correta: 1,
      porque: 'A ABNT usa “2. ed.” — número, ponto, espaço, “ed.” e ponto. Não se usa o indicador ordinal “ª”.'
    },

    {
      id: 'q13', trilha: 'teoria', tipo: 'quiz', tema: 'Livro', nivel: 1,
      enunciado: 'Qual é a ordem correta dos elementos na referência de um livro?',
      opcoes: [
        'Título. Autor. Local: Editora, ano.',
        'SOBRENOME, Nome. Título. Local: Editora, ano.',
        'SOBRENOME, Nome. Local: Editora. Título, ano.',
        'Autor. Ano. Título. Editora: Local.'
      ],
      correta: 1,
      porque: 'Livro: autor (sobrenome em maiúsculas), título em destaque, local, dois-pontos, editora, vírgula e ano.'
    },

    {
      id: 'q14', trilha: 'teoria', tipo: 'quiz', tema: 'Periódico', nivel: 2,
      enunciado: 'Em um artigo de revista científica, qual elemento recebe o destaque (negrito ou itálico)?',
      opcoes: [
        'O título do artigo.',
        'O nome dos autores.',
        'O título da revista.',
        'O volume e o número.'
      ],
      correta: 2,
      porque: 'O título do artigo fica sem destaque; o título da revista — a publicação que contém o artigo — é o elemento em destaque.'
    },

    {
      id: 'q15', trilha: 'teoria', tipo: 'quiz', tema: 'Evento', nivel: 2,
      enunciado: 'Na referência de um trabalho publicado em anais, o que vem depois do título do trabalho?',
      opcoes: [
        'Editora: Local, ano.',
        'In: NOME DO EVENTO, edição., ano, Local.',
        'Disponível em: URL.',
        'p. inicial-final, ano.'
      ],
      correta: 1,
      porque: 'O “In:” liga o trabalho ao evento: In: NOME DO EVENTO, edição., ano, Local. Depois vem o título da publicação (Anais) em destaque.'
    },

    {
      id: 'q16', trilha: 'teoria', tipo: 'quiz', tema: 'Tese', nivel: 2,
      enunciado: 'Na referência de uma tese, o que significa “145 f.”?',
      opcoes: [
        'O ano da defesa.',
        'O número de folhas da tese.',
        'A página citada.',
        'O volume da obra.'
      ],
      correta: 1,
      porque: '“f.” significa folhas. Em teses, dissertações e monografias indica-se o número de folhas após o ano.'
    },

    {
      id: 'q17', trilha: 'teoria', tipo: 'quiz', tema: 'Evento autor', nivel: 2,
      enunciado: 'Quando o próprio evento é o autor da publicação (anais), como a referência começa?',
      opcoes: [
        'Pelos organizadores, em minúsculas.',
        'Pelo nome do evento, em maiúsculas, seguido de edição, ano e local.',
        'Pela editora, seguida do ano.',
        'Pelo título dos anais, em destaque.'
      ],
      correta: 1,
      porque: 'Evento como autor: nome em maiúsculas, edição, ano e local; depois o título da publicação (Anais) em destaque e os dados de publicação.'
    },

    {
      id: 'q18', trilha: 'teoria', tipo: 'quiz', tema: 'Apud', nivel: 3,
      enunciado: 'Em uma citação com “apud”, qual obra deve aparecer na lista de referências?',
      opcoes: [
        'A obra original, que você não consultou.',
        'As duas obras: a original e a consultada.',
        'Apenas a obra que você realmente consultou.',
        'Nenhuma das duas.'
      ],
      correta: 2,
      porque: 'Nas referências entra somente a obra consultada. A obra original aparece apenas na chamada, antes do “apud”.'
    },

    {
      id: 'q19', trilha: 'teoria', tipo: 'quiz', tema: 'Interpolação', nivel: 2,
      enunciado: 'Você precisa acrescentar uma palavra sua dentro de uma citação para dar sentido ao trecho. Como fazer?',
      opcoes: [
        'Entre parênteses, em itálico.',
        'Entre colchetes: [palavra].',
        'Entre aspas simples: “palavra”.',
        'Sem nenhuma marcação.'
      ],
      correta: 1,
      porque: 'Acréscimos e comentários seus dentro da citação vão entre colchetes, para deixar claro que não fazem parte do original.'
    },

    {
      id: 'q20', trilha: 'teoria', tipo: 'quiz', tema: 'Aspas', nivel: 2,
      enunciado: 'Como se indica uma citação dentro de outra citação?',
      opcoes: [
        'Com aspas duplas dentro de aspas duplas.',
        'Com aspas simples dentro das aspas duplas.',
        'Com negrito.',
        'Com colchetes.'
      ],
      correta: 1,
      porque: 'A citação principal usa aspas duplas; a citação que já estava dentro dela usa aspas simples.'
    },

    {
      id: 'q21', trilha: 'teoria', tipo: 'quiz', tema: 'Fora do texto', nivel: 2,
      enunciado: 'O que é uma citação “fora do texto”?',
      opcoes: [
        'Uma citação feita em nota de rodapé.',
        'Uma citação sem autor.',
        'Uma citação com mais de três linhas.',
        'Uma citação traduzida.'
      ],
      correta: 0,
      porque: 'Citação fora do texto é a que aparece em nota de rodapé, normalmente no sistema numérico. No sistema autor-data, a chamada fica no corpo do texto.'
    },

    {
      id: 'q22', trilha: 'teoria', tipo: 'quiz', tema: 'Pontuação', nivel: 1,
      enunciado: 'Em “... segundo a norma” (SILVA, 2020, p. 15), onde fica o ponto final da frase?',
      opcoes: [
        'Antes das aspas de fechamento.',
        'Dentro do parêntese, após o ano.',
        'Depois do parêntese da fonte.',
        'Não se usa ponto final.'
      ],
      correta: 2,
      porque: 'O ponto final da frase vem depois do parêntese da fonte: “...” (SILVA, 2020, p. 15). Não se coloca ponto antes das aspas de fechamento.'
    }

  ];

  root.ABNT_QUIZ = QUIZ;
  if (typeof module !== 'undefined' && module.exports) module.exports = QUIZ;
})(typeof window !== 'undefined' ? window : globalThis);
