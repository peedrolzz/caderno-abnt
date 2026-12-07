/* ===== Desafios: CITAÇÕES (NBR 10520:2002) ===== */
(function (root) {
  'use strict';

  var CIT = [

    /* ---------- 1. Direta curta, 1 autor ---------- */
    {
      id: 'c01', trilha: 'citacoes', tipo: 'texto', tema: 'Direta curta', nivel: 1,
      enunciado: 'Escreva a citação direta curta do trecho, no sistema autor-data, entre parênteses.',
      trecho: 'A leitura do mundo precede a leitura da palavra.',
      dados: [['Autor', 'Paulo Freire'], ['Obra', 'A importância do ato de ler (1989)'], ['Página', '11']],
      estrutura: '“trecho” (SOBRENOME, ano, p. página).',
      modelo: '"A leitura do mundo precede a leitura da palavra" (FREIRE, 1989, p. 11).',
      partes: [
        { label: 'Trecho transcrito', alts: ['A leitura do mundo precede a leitura da palavra'], sep: '' },
        { label: 'Autor', alts: ['FREIRE'], sep: ['" (', '"('],
          sepDica: 'A citação fecha as aspas, dá um espaço e abre o parêntese — sem ponto antes das aspas.' },
        { label: 'Ano', alts: ['1989'], sep: ', ' },
        { label: 'Página', alts: ['p. 11'], sep: ', ' }
      ],
      inicio: '"', inicioTxt: 'aspas duplas (")',
      fim: [')', ').'],
      explicacao: 'Citação direta curta: transcrição literal entre aspas duplas, no corpo do texto, com autor, ano e página. O ponto final vai depois do parêntese.'
    },

    /* ---------- 2. Direta curta, 2 autores ---------- */
    {
      id: 'c02', trilha: 'citacoes', tipo: 'texto', tema: 'Dois autores', nivel: 2,
      enunciado: 'Escreva a citação direta curta da obra com dois autores.',
      trecho: 'O professor é um pesquisador de sua própria prática.',
      dados: [['Autores', 'João Silva; Maria Souza'], ['Ano', '2020'], ['Página', '33']],
      estrutura: '“trecho” (AUTOR1; AUTOR2, ano, p. página).',
      modelo: '"O professor é um pesquisador de sua própria prática" (SILVA; SOUZA, 2020, p. 33).',
      partes: [
        { label: 'Trecho transcrito', alts: ['O professor é um pesquisador de sua própria prática'], sep: '' },
        { label: '1º autor', alts: ['SILVA'], sep: ['" (', '"('] },
        { label: '2º autor', alts: ['SOUZA'], sep: '; ', sepDica: 'Autores são separados por ponto e vírgula (; ).' },
        { label: 'Ano', alts: ['2020'], sep: ', ' },
        { label: 'Página', alts: ['p. 33'], sep: ', ' }
      ],
      inicio: '"', fim: [')', ').'],
      explicacao: 'Com dois autores, a chamada usa ponto e vírgula entre os sobrenomes: (SILVA; SOUZA, 2020, p. 33).'
    },

    /* ---------- 3. Direta curta, 3 autores ---------- */
    {
      id: 'c03', trilha: 'citacoes', tipo: 'texto', tema: 'Três autores', nivel: 2,
      enunciado: 'Escreva a citação direta curta da obra com três autores.',
      trecho: 'Ensinar exige rigorosidade metódica.',
      dados: [['Autores', 'João Silva; Maria Souza; Pedro Lima'], ['Ano', '2020'], ['Página', '45']],
      estrutura: '“trecho” (AUTOR1; AUTOR2; AUTOR3, ano, p. página).',
      modelo: '"Ensinar exige rigorosidade metódica" (SILVA; SOUZA; LIMA, 2020, p. 45).',
      partes: [
        { label: 'Trecho transcrito', alts: ['Ensinar exige rigorosidade metódica'], sep: '' },
        { label: '1º autor', alts: ['SILVA'], sep: ['" (', '"('] },
        { label: '2º autor', alts: ['SOUZA'], sep: '; ' },
        { label: '3º autor', alts: ['LIMA'], sep: '; ' },
        { label: 'Ano', alts: ['2020'], sep: ', ' },
        { label: 'Página', alts: ['p. 45'], sep: ', ' }
      ],
      inicio: '"', fim: [')', ').'],
      explicacao: 'Até três autores, todos aparecem na chamada, separados por ponto e vírgula. Apenas a partir do quarto autor usa-se “et al.”.'
    },

    /* ---------- 4. Mais de 3 autores ---------- */
    {
      id: 'c04', trilha: 'citacoes', tipo: 'texto', tema: 'Mais de 3 autores', nivel: 2,
      enunciado: 'A obra tem quatro autores. Escreva a citação usando a regra dos mais de três autores.',
      trecho: 'A tecnologia transforma a sala de aula.',
      dados: [['Autores', 'João Almeida; Carla Barros; Diego Costa; Elisa Moraes'], ['Ano', '2020'], ['Página', '12']],
      estrutura: '“trecho” (PRIMEIRO AUTOR et al., ano, p. página).',
      modelo: '"A tecnologia transforma a sala de aula" (ALMEIDA et al., 2020, p. 12).',
      partes: [
        { label: 'Trecho transcrito', alts: ['A tecnologia transforma a sala de aula'], sep: '' },
        { label: '1º autor', alts: ['ALMEIDA'], sep: ['" (', '"('] },
        { label: 'Expressão et al.', alts: ['et al.'], sep: ' ', sepDica: 'Escreva “et al.” logo após o primeiro autor.' },
        { label: 'Ano', alts: ['2020'], sep: ', ' },
        { label: 'Página', alts: ['p. 12'], sep: ', ' }
      ],
      inicio: '"', fim: [')', ').'],
      regras: [
        {
          test: function (raw, f) { return !/barros|costa|moraes/.test(f); },
          titulo: 'Autores demais na chamada',
          detalhe: 'Com mais de três autores, a chamada traz apenas o primeiro seguido de “et al.”.'
        },
        {
          test: function (raw, f) { return /et\s*al/.test(f); },
          titulo: 'Falta o “et al.”',
          detalhe: 'Acrescente a expressão “et al.” após o sobrenome do primeiro autor.'
        },
        {
          test: function (raw, f) { return /et\s*al\./.test(f); },
          titulo: 'Ponto final em “et al.”',
          detalhe: 'A expressão latina é abreviada com ponto: “et al.”.'
        }
      ],
      explicacao: 'Mais de três autores: primeiro autor + et al. Os demais não aparecem na chamada nem na referência.'
    },

    /* ---------- 5. Indireta ---------- */
    {
      id: 'c05', trilha: 'citacoes', tipo: 'texto', tema: 'Indireta (paráfrase)', nivel: 1,
      enunciado: 'Escreva a chamada de uma citação indireta (paráfrase) da obra, no formato entre parênteses. A página é opcional.',
      dados: [['Autor', 'Paulo Freire'], ['Obra', 'A importância do ato de ler (1989)']],
      estrutura: '(SOBRENOME, ano)',
      modelo: '(FREIRE, 1989)',
      partes: [
        { label: 'Autor', alts: ['FREIRE'], sep: '' },
        { label: 'Ano', alts: ['1989'], sep: ', ' }
      ],
      inicio: '(', fim: ')',
      regras: [
        {
          test: function (raw) { return raw.indexOf('"') === -1 && raw.indexOf('“') === -1; },
          titulo: 'Citação indireta não leva aspas',
          detalhe: 'Na paráfrase você usa suas próprias palavras. Aspas só existem na citação direta.'
        }
      ],
      explicacao: 'Citação indireta: você reescreve a ideia com suas palavras e indica autor e ano. A página é opcional — mas recomenda-se quando a informação é específica.'
    },

    /* ---------- 6. Autor desconhecido ---------- */
    {
      id: 'c06', trilha: 'citacoes', tipo: 'texto', tema: 'Autor desconhecido', nivel: 2,
      enunciado: 'O documento não tem autor. Escreva a chamada usando a primeira palavra do título.',
      dados: [['Título', 'Diagnóstico da educação brasileira'], ['Ano', '2021']],
      estrutura: '(PRIMEIRAPALAVRA..., ano)',
      modelo: '(DIAGNÓSTICO..., 2021)',
      partes: [
        { label: 'Entrada pelo título', alts: ['DIAGNÓSTICO...'], sep: '' },
        { label: 'Ano', alts: ['2021'], sep: ', ' }
      ],
      inicio: '(', fim: ')',
      regras: [
        {
          test: function (raw, f) { return /\.\.\./.test(f); },
          titulo: 'Faltam as reticências',
          detalhe: 'Sem autor, usa-se a primeira palavra do título em maiúsculas seguida de reticências: (DIAGNÓSTICO..., 2021).'
        },
        {
          test: function (raw, f) { return !/autor desconhecido|anônimo|anonimo/.test(f); },
          titulo: 'Não invente autor',
          detalhe: 'A entrada é o título — nunca “AUTOR DESCONHECIDO”.'
        }
      ],
      explicacao: 'Autor desconhecido: a chamada começa pela primeira palavra do título, em maiúsculas, seguida de reticências. A referência também entra pelo título.'
    },

    /* ---------- 7. Autor entidade ---------- */
    {
      id: 'c07', trilha: 'citacoes', tipo: 'texto', tema: 'Autor entidade', nivel: 1,
      enunciado: 'A obra é do IBGE. Escreva a chamada usando a sigla da instituição.',
      dados: [['Entidade', 'Instituto Brasileiro de Geografia e Estatística'], ['Sigla', 'IBGE'], ['Obra', 'Censo demográfico 2010 (2012)']],
      estrutura: '(SIGLA, ano)',
      modelo: '(IBGE, 2012)',
      partes: [
        { label: 'Sigla da entidade', alts: ['IBGE'], sep: '' },
        { label: 'Ano', alts: ['2012'], sep: ', ' }
      ],
      inicio: '(', fim: ')',
      explicacao: 'Autor entidade: instituições e órgãos são autores. Na primeira menção pode-se escrever o nome por extenso seguido da sigla — “Instituto Brasileiro de Geografia e Estatística (IBGE, 2012)” — e, depois, apenas (IBGE, 2012).'
    },

    /* ---------- 8. Autor evento ---------- */
    {
      id: 'c08', trilha: 'citacoes', tipo: 'texto', tema: 'Autor evento', nivel: 2,
      enunciado: 'A citação é dos anais de um congresso. Escreva a chamada com o evento como autor.',
      dados: [['Evento', 'Congresso Brasileiro de Educação'], ['Edição', '12ª'], ['Ano', '2021']],
      estrutura: '(NOME DO EVENTO, ano)',
      modelo: '(CONGRESSO BRASILEIRO DE EDUCAÇÃO, 2021)',
      partes: [
        { label: 'Nome do evento', alts: ['CONGRESSO BRASILEIRO DE EDUCAÇÃO'], sep: '' },
        { label: 'Ano', alts: ['2021'], sep: ', ' }
      ],
      inicio: '(', fim: ')',
      explicacao: 'O nome do evento funciona como autor e é grafado em maiúsculas. A edição do evento não entra na chamada — apenas na referência.'
    },

    /* ---------- 9. Citação de citação (apud) ---------- */
    {
      id: 'c09', trilha: 'citacoes', tipo: 'texto', tema: 'Citação de citação', nivel: 3,
      enunciado: 'Você não teve acesso à obra de Santos (2006) e a conhece por meio do livro de Lüdke (2001, p. 20). Escreva a chamada com “apud”.',
      dados: [['Autor original (não consultado)', 'Santos, 2006'], ['Autor consultado', 'Lüdke, 2001'], ['Página', '20']],
      estrutura: '(AUTOR ORIGINAL, ano apud AUTOR CONSULTADO, ano, p. página)',
      modelo: '(SANTOS, 2006 apud LÜDKE, 2001, p. 20)',
      partes: [
        { label: 'Autor original', alts: ['SANTOS'], sep: '' },
        { label: 'Ano do original', alts: ['2006'], sep: ', ' },
        { label: 'Expressão apud', alts: ['apud'], sep: ' ', sepDica: 'Depois do ano do original vem “apud” (sem vírgula antes).' },
        { label: 'Autor consultado', alts: ['LÜDKE'], sep: ' ' },
        { label: 'Ano do consultado', alts: ['2001'], sep: ', ' },
        { label: 'Página', alts: ['p. 20'], sep: ', ' }
      ],
      inicio: '(', fim: ')',
      explicacao: 'Citação de citação: (AUTOR ORIGINAL, ano apud AUTOR CONSULTADO, ano, p.). Nas referências entra apenas a obra consultada — no caso, LÜDKE (2001).'
    },

    /* ---------- 10. Autor fora do texto ---------- */
    {
      id: 'c10', trilha: 'citacoes', tipo: 'texto', tema: 'Autor fora do texto', nivel: 2,
      enunciado: 'Escreva a chamada com o autor FORA dos parênteses (formato autor (ano, p.)) para a obra de Freire, 1989, p. 11.',
      dados: [['Autor', 'Paulo Freire'], ['Ano', '1989'], ['Página', '11']],
      estrutura: 'Sobrenome (ano, p. página)',
      modelo: 'Freire (1989, p. 11)',
      partes: [
        { label: 'Autor', alts: ['Freire'], sep: '' },
        { label: 'Ano', alts: ['1989'], sep: ' (' },
        { label: 'Página', alts: ['p. 11'], sep: ', ' }
      ],
      fim: ')',
      permitePrefixo: true,
      explicacao: 'O autor pode aparecer fora dos parênteses, integrado à frase: “Freire (1989, p. 11) afirma que…”. O ano e a página continuam entre parênteses.'
    },

    /* ---------- 11. [sic] ---------- */
    {
      id: 'c11', trilha: 'citacoes', tipo: 'texto', tema: 'Uso de [sic]', nivel: 3,
      enunciado: 'O trecho original traz o erro “concientização”. Transcreva-o fielmente e sinalize com [sic].',
      trecho: 'A concientização é o caminho.',
      dados: [['Autor', 'Paulo Freire'], ['Ano', '2019'], ['Página', '12']],
      estrutura: '“trecho com o erro [sic]” (AUTOR, ano, p. página).',
      modelo: '"A concientização [sic] é o caminho" (FREIRE, 2019, p. 12).',
      partes: [
        { label: 'Início do trecho', alts: ['A concientização'], sep: '' },
        { label: '[sic]', alts: ['[sic]'], sep: ' ', sepDica: 'O [sic] vem logo depois do termo, entre colchetes.' },
        { label: 'Resto do trecho', alts: ['é o caminho'], sep: ' ' },
        { label: 'Autor', alts: ['FREIRE'], sep: ['" (', '"('] },
        { label: 'Ano', alts: ['2019'], sep: ', ' },
        { label: 'Página', alts: ['p. 12'], sep: ', ' }
      ],
      inicio: '"', fim: [')', ').'],
      explicacao: '[sic] sinaliza que o erro ou estranheza está no original — você não o corrigiu. Ele vem entre colchetes, imediatamente após o termo.'
    },

    /* ---------- 12. Supressão ---------- */
    {
      id: 'c12', trilha: 'citacoes', tipo: 'texto', tema: 'Supressão', nivel: 2,
      enunciado: 'Suprima a parte intermediária do trecho e sinalize a supressão com [...].',
      trecho: 'A educação, para ser libertadora, transforma a sociedade.',
      dados: [['Autor', 'Paulo Freire'], ['Ano', '2019'], ['Página', '12'], ['Manter', '“A educação” … “transforma a sociedade”']],
      estrutura: '“A educação [...] transforma a sociedade” (AUTOR, ano, p. página).',
      modelo: '"A educação [...] transforma a sociedade" (FREIRE, 2019, p. 12).',
      partes: [
        { label: 'Primeira parte', alts: ['A educação'], sep: '' },
        { label: 'Supressão', alts: ['[...]'], sep: ' ' },
        { label: 'Segunda parte', alts: ['transforma a sociedade'], sep: ' ' },
        { label: 'Autor', alts: ['FREIRE'], sep: ['" (', '"('] },
        { label: 'Ano', alts: ['2019'], sep: ', ' },
        { label: 'Página', alts: ['p. 12'], sep: ', ' }
      ],
      inicio: '"', fim: [')', ').'],
      explicacao: 'Supressão: quando você corta parte do texto original, marque o corte com [...]. Nunca junte as partes como se o texto fosse contínuo.'
    },

    /* ---------- 13. Grifo nosso ---------- */
    {
      id: 'c13', trilha: 'citacoes', tipo: 'texto', tema: 'Ênfase (grifo)', nivel: 3,
      enunciado: 'Transcreva o trecho destacando a palavra “transforma” (destaque seu) e indique a autoria do grifo.',
      trecho: 'A educação transforma a sociedade.',
      dados: [['Autor', 'Paulo Freire'], ['Ano', '2019'], ['Página', '12'], ['Destaque', 'palavra “transforma”']],
      estrutura: '“A educação **transforma** a sociedade” (AUTOR, ano, p. página, grifo nosso).',
      modelo: '"A educação **transforma** a sociedade" (FREIRE, 2019, p. 12, grifo nosso).',
      partes: [
        { label: 'Início do trecho', alts: ['A educação'], sep: '' },
        { label: 'Palavra destacada', alts: ['transforma'], sep: ' ', destaque: true },
        { label: 'Resto do trecho', alts: ['a sociedade'], sep: ' ' },
        { label: 'Autor', alts: ['FREIRE'], sep: ['" (', '"('] },
        { label: 'Ano', alts: ['2019'], sep: ', ' },
        { label: 'Página', alts: ['p. 12'], sep: ', ' },
        { label: 'Indicação do grifo', alts: ['grifo nosso'], sep: ', ' }
      ],
      inicio: '"', fim: [')', ').'],
      regras: [
        {
          test: function (raw, f) { return /grifo nosso/.test(f); },
          titulo: 'Falta “grifo nosso”',
          detalhe: 'Como o destaque foi feito por você, indique “grifo nosso” ao final da chamada.'
        }
      ],
      explicacao: 'Se o destaque é seu, use “grifo nosso”; se já estava no original, “grifo do autor”. A indicação entra ao final da chamada, depois da página.'
    },

    /* ---------- 14. Interpolação ---------- */
    {
      id: 'c14', trilha: 'citacoes', tipo: 'texto', tema: 'Interpolação', nivel: 3,
      enunciado: 'Acrescente [no Brasil] para dar sentido ao trecho, usando a interpolação.',
      trecho: 'A educação transforma a sociedade.',
      dados: [['Autor', 'Paulo Freire'], ['Ano', '2019'], ['Página', '12']],
      estrutura: '“A educação [no Brasil] transforma a sociedade” (AUTOR, ano, p. página).',
      modelo: '"A educação [no Brasil] transforma a sociedade" (FREIRE, 2019, p. 12).',
      partes: [
        { label: 'Início do trecho', alts: ['A educação'], sep: '' },
        { label: 'Interpolação', alts: ['[no Brasil]'], sep: ' ' },
        { label: 'Resto do trecho', alts: ['transforma a sociedade'], sep: ' ' },
        { label: 'Autor', alts: ['FREIRE'], sep: ['" (', '"('] },
        { label: 'Ano', alts: ['2019'], sep: ', ' },
        { label: 'Página', alts: ['p. 12'], sep: ', ' }
      ],
      inicio: '"', fim: [')', ').'],
      explicacao: 'Interpolação (ou acréscimo): palavras ou comentários seus dentro da citação vão entre colchetes, para deixar claro que não são do autor original.'
    },

    /* ---------- 15. ! e ? ---------- */
    {
      id: 'c15', trilha: 'citacoes', tipo: 'texto', tema: 'Sinais ! e ?', nivel: 2,
      enunciado: 'Transcreva o trecho que termina com exclamação, mantendo o sinal e a pontuação correta.',
      trecho: 'Viva a educação!',
      dados: [['Autor', 'Paulo Freire'], ['Ano', '2019'], ['Página', '12']],
      estrutura: '“trecho!” (AUTOR, ano, p. página).',
      modelo: '"Viva a educação!" (FREIRE, 2019, p. 12).',
      partes: [
        { label: 'Trecho com exclamação', alts: ['Viva a educação!'], sep: '' },
        { label: 'Autor', alts: ['FREIRE'], sep: ['" (', '"('] },
        { label: 'Ano', alts: ['2019'], sep: ', ' },
        { label: 'Página', alts: ['p. 12'], sep: ', ' }
      ],
      inicio: '"', fim: [')', ').'],
      regras: [
        {
          test: function (raw, f) { return !/!\s*\./.test(f); },
          titulo: 'Ponto depois da exclamação',
          detalhe: 'Quando a citação termina com ! ou ?, não se acrescenta ponto final dentro das aspas. O sinal já encerra a frase.'
        }
      ],
      explicacao: 'Sinais de exclamação e interrogação são mantidos como no original. Não se acrescenta ponto final depois deles — o ponto da frase vai depois do parêntese da fonte.'
    },

    /* ---------- 16. Grifo do autor ---------- */
    {
      id: 'c16', trilha: 'citacoes', tipo: 'texto', tema: 'Grifo do autor', nivel: 3,
      enunciado: 'O destaque em “transforma” JÁ EXISTIA no original. Transcreva o trecho e indique corretamente a autoria do grifo.',
      trecho: 'A educação transforma a sociedade.',
      dados: [['Autor', 'Paulo Freire'], ['Ano', '2019'], ['Página', '12'], ['Destaque', 'já presente no original']],
      estrutura: '“A educação **transforma** a sociedade” (AUTOR, ano, p. página, grifo do autor).',
      modelo: '"A educação **transforma** a sociedade" (FREIRE, 2019, p. 12, grifo do autor).',
      partes: [
        { label: 'Início do trecho', alts: ['A educação'], sep: '' },
        { label: 'Palavra destacada', alts: ['transforma'], sep: ' ', destaque: true },
        { label: 'Resto do trecho', alts: ['a sociedade'], sep: ' ' },
        { label: 'Autor', alts: ['FREIRE'], sep: ['" (', '"('] },
        { label: 'Ano', alts: ['2019'], sep: ', ' },
        { label: 'Página', alts: ['p. 12'], sep: ', ' },
        { label: 'Indicação do grifo', alts: ['grifo do autor'], sep: ', ',
          porque: 'Como o destaque já estava no original, a indicação é “grifo do autor” — e não “grifo nosso”.' }
      ],
      inicio: '"', fim: [')', ').'],
      regras: [
        {
          test: function (raw, f) { return !/grifo nosso/.test(f); },
          titulo: 'Grifo nosso não se aplica',
          detalhe: '“Grifo nosso” é usado quando o destaque foi feito por você. Aqui o negrito já existia no original: use “grifo do autor”.'
        }
      ],
      explicacao: 'Se o destaque já estava no original, escreve-se “grifo do autor”. “Grifo nosso” fica para quando o destaque foi acrescentado por você.'
    }

  ];

  root.ABNT_CIT = CIT;
  if (typeof module !== 'undefined' && module.exports) module.exports = CIT;
})(typeof window !== 'undefined' ? window : globalThis);
