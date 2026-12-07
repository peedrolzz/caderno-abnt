/* ===== Desafios: REFERÊNCIAS (NBR 6023:2018) ===== */
(function (root) {
  'use strict';

  var REF = [

    /* ---------- 1. Livro ---------- */
    {
      id: 'r01', trilha: 'referencias', tipo: 'texto', tema: 'Livro', nivel: 1,
      enunciado: 'Elabore a referência do livro a seguir, conforme a NBR 6023.',
      dados: [
        ['Autor', 'Martha Medeiros'],
        ['Título', 'Doidas e santas'],
        ['Local', 'Porto Alegre'],
        ['Editora', 'L&PM'],
        ['Ano', '2008']
      ],
      estrutura: 'SOBRENOME, Nome. **Título**. Local: Editora, ano.',
      modelo: 'MEDEIROS, Martha. **Doidas e santas**. Porto Alegre: L&PM, 2008.',
      partes: [
        { label: 'Autor', alts: ['MEDEIROS, Martha'], sep: '' },
        { label: 'Título', alts: ['Doidas e santas'], sep: '. ', destaque: true },
        { label: 'Local', alts: ['Porto Alegre'], sep: '. ' },
        { label: 'Editora', alts: ['L&PM'], sep: ': ' },
        { label: 'Ano', alts: ['2008'], sep: ', ' }
      ],
      fim: '.',
      explicacao: 'Livro: autor em CAIXA ALTA no sobrenome, ponto, título em destaque, ponto, local, dois-pontos, editora, vírgula e ano. Toda referência termina com ponto final.'
    },

    /* ---------- 2. Livro, 2 autores, edição ---------- */
    {
      id: 'r02', trilha: 'referencias', tipo: 'texto', tema: 'Livro + edição', nivel: 2,
      enunciado: 'Elabore a referência do livro, com dois autores e indicação de edição.',
      dados: [
        ['1º autor', 'Eva Maria Lakatos'],
        ['2º autor', 'Marina de Andrade Marconi'],
        ['Título', 'Fundamentos de metodologia científica'],
        ['Edição', '5ª edição'],
        ['Local', 'São Paulo'],
        ['Editora', 'Atlas'],
        ['Ano', '2003']
      ],
      estrutura: 'AUTOR 1; AUTOR 2. **Título**. N. ed. Local: Editora, ano.',
      modelo: 'LAKATOS, Eva Maria; MARCONI, Marina de Andrade. **Fundamentos de metodologia científica**. 5. ed. São Paulo: Atlas, 2003.',
      partes: [
        { label: '1º autor', alts: ['LAKATOS, Eva Maria'], sep: '' },
        { label: '2º autor', alts: ['MARCONI, Marina de Andrade'], sep: '; ', sepDica: 'Autores são separados por ponto e vírgula (; ).' },
        { label: 'Título', alts: ['Fundamentos de metodologia científica'], sep: '. ', destaque: true },
        { label: 'Edição', alts: ['5. ed'], sep: '. ', sepDica: 'A edição vem depois do título, no formato “5. ed.”.' },
        { label: 'Local', alts: ['São Paulo'], sep: '. ', sepDica: 'Depois da edição vem um ponto e o local.' },
        { label: 'Editora', alts: ['Atlas'], sep: ': ', sepDica: 'Entre local e editora usam-se dois-pontos (: ).' },
        { label: 'Ano', alts: ['2003'], sep: ', ', sepDica: 'Entre editora e ano usa-se vírgula (, ).' }
      ],
      fim: '.',
      explicacao: 'Com dois autores, ambos aparecem separados por ponto e vírgula. A edição é indicada a partir da segunda, no formato “5. ed.” — nunca “5ª ed.”.'
    },

    /* ---------- 3. Livro, 3 autores ---------- */
    {
      id: 'r03', trilha: 'referencias', tipo: 'texto', tema: 'Livro + 3 autores', nivel: 2,
      enunciado: 'Elabore a referência do livro com três autores.',
      dados: [
        ['Autores', 'Ana Paula Souza; Carlos Eduardo Lima; Mariana Pereira'],
        ['Título', 'Práticas pedagógicas inovadoras'],
        ['Edição', '2ª edição'],
        ['Local', 'Curitiba'],
        ['Editora', 'Intersaberes'],
        ['Ano', '2020']
      ],
      estrutura: 'AUTOR 1; AUTOR 2; AUTOR 3. **Título**. N. ed. Local: Editora, ano.',
      modelo: 'SOUZA, Ana Paula; LIMA, Carlos Eduardo; PEREIRA, Mariana. **Práticas pedagógicas inovadoras**. 2. ed. Curitiba: Intersaberes, 2020.',
      partes: [
        { label: '1º autor', alts: ['SOUZA, Ana Paula'], sep: '' },
        { label: '2º autor', alts: ['LIMA, Carlos Eduardo'], sep: '; ' },
        { label: '3º autor', alts: ['PEREIRA, Mariana'], sep: '; ' },
        { label: 'Título', alts: ['Práticas pedagógicas inovadoras'], sep: '. ', destaque: true },
        { label: 'Edição', alts: ['2. ed'], sep: '. ' },
        { label: 'Local', alts: ['Curitiba'], sep: '. ' },
        { label: 'Editora', alts: ['Intersaberes'], sep: ': ' },
        { label: 'Ano', alts: ['2020'], sep: ', ' }
      ],
      fim: '.',
      explicacao: 'Até três autores, todos são listados — separados por ponto e vírgula. A partir do quarto, usa-se “et al.”.'
    },

    /* ---------- 4. Livro, 4 autores -> et al. ---------- */
    {
      id: 'r04', trilha: 'referencias', tipo: 'texto', tema: 'Mais de 3 autores', nivel: 2,
      enunciado: 'A obra tem quatro autores. Elabore a referência usando a regra dos mais de três autores.',
      dados: [
        ['Autores', 'João Almeida; Carla Barros; Diego Costa; Elisa Moraes'],
        ['Título', 'Metodologia aplicada'],
        ['Local', 'Curitiba'],
        ['Editora', 'Intersaberes'],
        ['Ano', '2020']
      ],
      estrutura: 'PRIMEIRO AUTOR et al. **Título**. Local: Editora, ano.',
      modelo: 'ALMEIDA, João et al. **Metodologia aplicada**. Curitiba: Intersaberes, 2020.',
      partes: [
        { label: '1º autor', alts: ['ALMEIDA, João'], sep: '' },
        { label: 'Expressão et al.', alts: ['et al'], sep: ' ', sepDica: 'Escreva “et al.” logo após o primeiro autor.' },
        { label: 'Título', alts: ['Metodologia aplicada'], sep: '. ', destaque: true },
        { label: 'Local', alts: ['Curitiba'], sep: '. ' },
        { label: 'Editora', alts: ['Intersaberes'], sep: ': ' },
        { label: 'Ano', alts: ['2020'], sep: ', ' }
      ],
      fim: '.',
      regras: [
        {
          test: function (raw, f) { return !/barros|costa|moraes/.test(f); },
          titulo: 'Autores demais',
          detalhe: 'Com quatro ou mais autores, a ABNT indica apenas o primeiro seguido de “et al.”. Não liste os demais.'
        },
        {
          test: function (raw, f) { return /et\s*al/.test(f); },
          titulo: 'Falta o “et al.”',
          detalhe: 'Use a expressão latina “et al.” (e outros) após o primeiro autor.'
        }
      ],
      explicacao: 'Com mais de três autores, lista-se somente o primeiro, seguido de “et al.”. A regra vale tanto nas citações quanto nas referências.'
    },

    /* ---------- 5. Autor desconhecido ---------- */
    {
      id: 'r05', trilha: 'referencias', tipo: 'texto', tema: 'Autor desconhecido', nivel: 2,
      enunciado: 'O documento não tem autor identificado. Monte a referência corretamente.',
      dados: [
        ['Título', 'Diagnóstico da educação brasileira'],
        ['Local', 'Brasília, DF'],
        ['Editora', 'INEP'],
        ['Ano', '2021']
      ],
      estrutura: 'PRIMEIRAPALAVRA do título… Local: Editora, ano.',
      modelo: 'DIAGNÓSTICO da educação brasileira. Brasília, DF: INEP, 2021.',
      partes: [
        { label: 'Entrada pelo título', alts: ['DIAGNÓSTICO da educação brasileira'], sep: '' },
        { label: 'Local', alts: ['Brasília, DF'], sep: '. ' },
        { label: 'Editora', alts: ['INEP'], sep: ': ' },
        { label: 'Ano', alts: ['2021'], sep: ', ' }
      ],
      fim: '.',
      regras: [
        {
          test: function (raw, f) { return !/autor desconhecido|anônimo|anonimo/.test(f); },
          titulo: 'Não invente autor',
          detalhe: 'Quando não há autor, a entrada é o título — nunca “AUTOR DESCONHECIDO” ou “ANÔNIMO”.'
        }
      ],
      explicacao: 'Sem autor, a referência começa pelo título: a primeira palavra vai em maiúsculas. O título não se repete depois, porque ele já ocupa o lugar do autor.'
    },

    /* ---------- 6. Autor entidade ---------- */
    {
      id: 'r06', trilha: 'referencias', tipo: 'texto', tema: 'Autor entidade', nivel: 1,
      enunciado: 'A obra é institucional. Monte a referência com o órgão como autor.',
      dados: [
        ['Autor', 'Instituto Brasileiro de Geografia e Estatística (IBGE)'],
        ['Título', 'Censo demográfico 2010'],
        ['Local', 'Rio de Janeiro'],
        ['Editora', 'IBGE'],
        ['Ano', '2012']
      ],
      estrutura: 'NOME DA ENTIDADE. **Título**. Local: Editora, ano.',
      modelo: 'INSTITUTO BRASILEIRO DE GEOGRAFIA E ESTATÍSTICA. **Censo demográfico 2010**. Rio de Janeiro: IBGE, 2012.',
      partes: [
        { label: 'Entidade', alts: ['INSTITUTO BRASILEIRO DE GEOGRAFIA E ESTATÍSTICA'], sep: '' },
        { label: 'Título', alts: ['Censo demográfico 2010'], sep: '. ', destaque: true },
        { label: 'Local', alts: ['Rio de Janeiro'], sep: '. ' },
        { label: 'Editora', alts: ['IBGE'], sep: ': ' },
        { label: 'Ano', alts: ['2012'], sep: ', ' }
      ],
      fim: '.',
      explicacao: 'Instituições são autores. Na referência, o nome da entidade entra em maiúsculas, como se fosse o sobrenome. Nas citações, pode-se usar a sigla após a primeira menção por extenso.'
    },

    /* ---------- 7. Capítulo de livro ---------- */
    {
      id: 'r07', trilha: 'referencias', tipo: 'texto', tema: 'Capítulo de livro', nivel: 3,
      enunciado: 'Monte a referência do capítulo escrito por Menga Lüdke dentro do livro organizado por Marli André.',
      dados: [
        ['Autor do capítulo', 'Menga Lüdke'],
        ['Título do capítulo', 'O professor e a pesquisa'],
        ['Organizadora', 'Marli André'],
        ['Título do livro', 'O papel da pesquisa na formação e na prática dos professores'],
        ['Local', 'Campinas'],
        ['Editora', 'Papirus'],
        ['Ano', '2001'],
        ['Páginas', '11 a 25']
      ],
      estrutura: 'AUTOR. Título do capítulo. In: ORGANIZADOR (org.). **Título do livro**. Local: Editora, ano. p. 11-25.',
      modelo: 'LÜDKE, Menga. O professor e a pesquisa. In: ANDRÉ, Marli (org.). **O papel da pesquisa na formação e na prática dos professores**. Campinas: Papirus, 2001. p. 11-25.',
      partes: [
        { label: 'Autor do capítulo', alts: ['LÜDKE, Menga'], sep: '' },
        { label: 'Título do capítulo', alts: ['O professor e a pesquisa'], sep: '. ', destaque: false },
        { label: 'Conector In:', alts: ['In:'], sep: '. ', sepDica: 'Antes do “In:” vai ponto e espaço.' },
        { label: 'Organizador', alts: ['ANDRÉ, Marli (org.)'], sep: ' ', sepDica: 'Depois de “In:” vem um espaço e o organizador.' },
        { label: 'Título do livro', alts: ['O papel da pesquisa na formação e na prática dos professores'], sep: '. ', destaque: true },
        { label: 'Local', alts: ['Campinas'], sep: '. ' },
        { label: 'Editora', alts: ['Papirus'], sep: ': ' },
        { label: 'Ano', alts: ['2001'], sep: ', ' },
        { label: 'Páginas', alts: ['p. 11-25'], sep: '. ', sepDica: 'As páginas do capítulo vêm depois do ano, separadas por ponto.' }
      ],
      fim: '.',
      explicacao: 'No capítulo de livro, só o título do livro fica em destaque. O “In:” liga a parte ao todo, e as páginas do capítulo fecham a referência.'
    },

    /* ---------- 8. Artigo de periódico ---------- */
    {
      id: 'r08', trilha: 'referencias', tipo: 'texto', tema: 'Artigo de periódico', nivel: 2,
      enunciado: 'Elabore a referência do artigo publicado em revista científica impressa.',
      dados: [
        ['Autor', 'Maria Aparecida Souza'],
        ['Título do artigo', 'Letramento digital na escola'],
        ['Revista', 'Revista Brasileira de Educação'],
        ['Local', 'Rio de Janeiro'],
        ['Volume', '24'],
        ['Número', '3'],
        ['Páginas', '45 a 67'],
        ['Ano', '2019']
      ],
      estrutura: 'AUTOR. Título do artigo. **Revista**, Local, v. 24, n. 3, p. 45-67, 2019.',
      modelo: 'SOUZA, Maria Aparecida. Letramento digital na escola. **Revista Brasileira de Educação**, Rio de Janeiro, v. 24, n. 3, p. 45-67, 2019.',
      partes: [
        { label: 'Autor', alts: ['SOUZA, Maria Aparecida'], sep: '' },
        { label: 'Título do artigo', alts: ['Letramento digital na escola'], sep: '. ', destaque: false },
        { label: 'Título da revista', alts: ['Revista Brasileira de Educação'], sep: '. ', destaque: true },
        { label: 'Local', alts: ['Rio de Janeiro'], sep: ', ', sepDica: 'Entre a revista e o local usa-se vírgula.' },
        { label: 'Volume', alts: ['v. 24'], sep: ', ' },
        { label: 'Número', alts: ['n. 3'], sep: ', ' },
        { label: 'Páginas', alts: ['p. 45-67'], sep: ', ' },
        { label: 'Ano', alts: ['2019'], sep: ', ' }
      ],
      fim: '.',
      explicacao: 'No artigo de periódico, o título do artigo fica sem destaque e o título da revista fica em destaque. Volume, número e páginas usam v., n. e p. em minúsculas.'
    },

    /* ---------- 9. Revista eletrônica ---------- */
    {
      id: 'r09', trilha: 'referencias', tipo: 'texto', tema: 'Revista eletrônica', nivel: 2,
      enunciado: 'Elabore a referência do artigo publicado em revista eletrônica.',
      dados: [
        ['Autor', 'João Pedro Silva'],
        ['Título do artigo', 'Inteligência artificial na educação'],
        ['Revista', 'Revista Educação e Tecnologia'],
        ['Local', 'São Paulo'],
        ['Volume', '12'],
        ['Número', '2'],
        ['Páginas', '1 a 15'],
        ['Ano', '2022'],
        ['Endereço', 'https://www.revistaeducacao.com.br/ia'],
        ['Acesso', '5 de dezembro de 2026']
      ],
      estrutura: 'AUTOR. Título. **Revista**, Local, v. 12, n. 2, p. 1-15, 2022. Disponível em: URL. Acesso em: 5 dez. 2026.',
      modelo: 'SILVA, João Pedro. Inteligência artificial na educação. **Revista Educação e Tecnologia**, São Paulo, v. 12, n. 2, p. 1-15, 2022. Disponível em: https://www.revistaeducacao.com.br/ia. Acesso em: 5 dez. 2026.',
      partes: [
        { label: 'Autor', alts: ['SILVA, João Pedro'], sep: '' },
        { label: 'Título do artigo', alts: ['Inteligência artificial na educação'], sep: '. ', destaque: false },
        { label: 'Título da revista', alts: ['Revista Educação e Tecnologia'], sep: '. ', destaque: true },
        { label: 'Local', alts: ['São Paulo'], sep: ', ' },
        { label: 'Volume', alts: ['v. 12'], sep: ', ' },
        { label: 'Número', alts: ['n. 2'], sep: ', ' },
        { label: 'Páginas', alts: ['p. 1-15'], sep: ', ' },
        { label: 'Ano', alts: ['2022'], sep: ', ' },
        { label: 'Disponível em', alts: ['Disponível em'], sep: '. ', sepDica: 'Depois do ano, ponto e “Disponível em:”.' },
        { label: 'Endereço (URL)', alts: ['https://www.revistaeducacao.com.br/ia'], sep: ': ' },
        { label: 'Acesso em', alts: ['Acesso em'], sep: '. ', sepDica: 'Depois da URL, ponto e “Acesso em:”.' },
        { label: 'Data de acesso', alts: ['5 dez. 2026'], sep: ': ' }
      ],
      fim: '.',
      explicacao: 'Documento online sempre leva “Disponível em: URL” e “Acesso em: data”. O mês é abreviado em minúsculas com ponto (dez.) e a data completa termina com ponto.'
    },

    /* ---------- 10. Artigo de jornal ---------- */
    {
      id: 'r10', trilha: 'referencias', tipo: 'texto', tema: 'Artigo de jornal', nivel: 2,
      enunciado: 'Elabore a referência do artigo de jornal.',
      dados: [
        ['Autor', 'Paulo Freire'],
        ['Título do artigo', 'A escola pública que queremos'],
        ['Jornal', 'Folha de S.Paulo'],
        ['Local', 'São Paulo'],
        ['Data', '12 de março de 2019'],
        ['Caderno', 'Opinião'],
        ['Página', 'A3']
      ],
      estrutura: 'AUTOR. Título. **Jornal**, Local, 12 mar. 2019. Caderno, p. A3.',
      modelo: 'FREIRE, Paulo. A escola pública que queremos. **Folha de S.Paulo**, São Paulo, 12 mar. 2019. Opinião, p. A3.',
      partes: [
        { label: 'Autor', alts: ['FREIRE, Paulo'], sep: '' },
        { label: 'Título do artigo', alts: ['A escola pública que queremos'], sep: '. ', destaque: false },
        { label: 'Nome do jornal', alts: ['Folha de S.Paulo'], sep: '. ', destaque: true },
        { label: 'Local', alts: ['São Paulo'], sep: ', ' },
        { label: 'Data', alts: ['12 mar. 2019'], sep: ', ' },
        { label: 'Caderno', alts: ['Opinião'], sep: '. ', sepDica: 'Depois da data, ponto e o caderno.' },
        { label: 'Página', alts: ['p. A3'], sep: ', ' }
      ],
      fim: '.',
      explicacao: 'Artigo de jornal não tem volume nem número: usa data, caderno e página. O nome do jornal é o elemento em destaque.'
    },

    /* ---------- 11. Trabalho em evento (online) ---------- */
    {
      id: 'r11', trilha: 'referencias', tipo: 'texto', tema: 'Evento (online)', nivel: 3,
      enunciado: 'Elabore a referência do trabalho apresentado em congresso e publicado nos anais online.',
      dados: [
        ['Autor', 'Ana Clara Santos'],
        ['Título do trabalho', 'Gamificação no ensino superior'],
        ['Evento', 'Congresso Brasileiro de Educação'],
        ['Edição do evento', '12ª'],
        ['Ano do evento', '2021'],
        ['Local do evento', 'São Paulo'],
        ['Publicação', 'Anais'],
        ['Editora', 'EDUF'],
        ['Páginas', '100 a 115'],
        ['Endereço', 'https://anais.example.com/artigo'],
        ['Acesso', '5 de dezembro de 2026']
      ],
      estrutura: 'AUTOR. Título. In: EVENTO, 12., 2021, Local. **Anais** [...]. Local: Editora, ano. p. 100-115. Disponível em: … Acesso em: …',
      modelo: 'SANTOS, Ana Clara. Gamificação no ensino superior. In: CONGRESSO BRASILEIRO DE EDUCAÇÃO, 12., 2021, São Paulo. **Anais** [...]. São Paulo: EDUF, 2021. p. 100-115. Disponível em: https://anais.example.com/artigo. Acesso em: 5 dez. 2026.',
      partes: [
        { label: 'Autor', alts: ['SANTOS, Ana Clara'], sep: '' },
        { label: 'Título do trabalho', alts: ['Gamificação no ensino superior'], sep: '. ', destaque: false },
        { label: 'Conector In:', alts: ['In:'], sep: '. ' },
        { label: 'Nome do evento', alts: ['CONGRESSO BRASILEIRO DE EDUCAÇÃO'], sep: ' ', sepDica: 'O nome do evento vem em MAIÚSCULAS, depois de “In:”.' },
        { label: 'Edição do evento', alts: ['12.'], sep: ', ' },
        { label: 'Ano do evento', alts: ['2021'], sep: ', ' },
        { label: 'Local do evento', alts: ['São Paulo'], sep: ', ' },
        { label: 'Publicação', alts: ['Anais'], sep: '. ', destaque: true },
        { label: 'Expressão [...]', alts: ['[...]'], sep: ' ' },
        { label: 'Local da publicação', alts: ['São Paulo'], sep: '. ' },
        { label: 'Editora', alts: ['EDUF'], sep: ': ' },
        { label: 'Ano', alts: ['2021'], sep: ', ' },
        { label: 'Páginas', alts: ['p. 100-115'], sep: '. ' },
        { label: 'Disponível em', alts: ['Disponível em'], sep: '. ' },
        { label: 'Endereço (URL)', alts: ['https://anais.example.com/artigo'], sep: ': ' },
        { label: 'Acesso em', alts: ['Acesso em'], sep: '. ' },
        { label: 'Data de acesso', alts: ['5 dez. 2026'], sep: ': ' }
      ],
      fim: '.',
      explicacao: 'Trabalho de evento: autor do trabalho, título, “In:”, nome do evento em maiúsculas, edição, ano e local; depois o título da publicação (Anais) em destaque e os dados de publicação. Se for online, acrescente Disponível em / Acesso em.'
    },

    /* ---------- 12. Tese ---------- */
    {
      id: 'r12', trilha: 'referencias', tipo: 'texto', tema: 'Tese', nivel: 3,
      enunciado: 'Elabore a referência da tese de doutorado.',
      dados: [
        ['Autor', 'Rafael Oliveira'],
        ['Título', 'Formação docente e tecnologia'],
        ['Ano', '2020'],
        ['Folhas', '145'],
        ['Tipo', 'Tese (Doutorado em Educação)'],
        ['Instituição', 'Universidade de São Paulo'],
        ['Local', 'São Paulo']
      ],
      estrutura: 'AUTOR. **Título**. Ano. 145 f. Tese (Doutorado em Educação) – Universidade, Local, ano.',
      modelo: 'OLIVEIRA, Rafael. **Formação docente e tecnologia**. 2020. 145 f. Tese (Doutorado em Educação) – Universidade de São Paulo, São Paulo, 2020.',
      partes: [
        { label: 'Autor', alts: ['OLIVEIRA, Rafael'], sep: '' },
        { label: 'Título', alts: ['Formação docente e tecnologia'], sep: '. ', destaque: true },
        { label: 'Ano', alts: ['2020'], sep: '. ' },
        { label: 'Folhas', alts: ['145 f'], sep: '. ', sepDica: 'Depois do ano vem o número de folhas, no formato “145 f.”.', },
        { label: 'Tipo e área', alts: ['Tese (Doutorado em Educação)'], sep: '. ' },
        { label: 'Instituição', alts: ['Universidade de São Paulo'], sep: ' – ', sepDica: 'Entre a titulação e a instituição usa-se travessão com espaços ( – ).' },
        { label: 'Local', alts: ['São Paulo'], sep: ', ' },
        { label: 'Ano final', alts: ['2020'], sep: ', ' }
      ],
      fim: '.',
      explicacao: 'Tese, dissertação e monografia: título em destaque, ano, número de folhas (f.), tipo entre parênteses, travessão, instituição, local e ano de novo.'
    },

    /* ---------- 13. E-book ---------- */
    {
      id: 'r13', trilha: 'referencias', tipo: 'texto', tema: 'E-book', nivel: 2,
      enunciado: 'Elabore a referência do e-book.',
      dados: [
        ['Autor', 'Vani Moreira Kenski'],
        ['Título', 'Educação e tecnologias'],
        ['Subtítulo', 'o novo ritmo da informação'],
        ['Edição', '8ª'],
        ['Local', 'Campinas'],
        ['Editora', 'Papirus'],
        ['Ano', '2012'],
        ['Suporte', 'E-book']
      ],
      estrutura: 'AUTOR. **Título**: subtítulo. N. ed. Local: Editora, ano. E-book.',
      modelo: 'KENSKI, Vani Moreira. **Educação e tecnologias**: o novo ritmo da informação. 8. ed. Campinas: Papirus, 2012. E-book.',
      partes: [
        { label: 'Autor', alts: ['KENSKI, Vani Moreira'], sep: '' },
        { label: 'Título', alts: ['Educação e tecnologias'], sep: '. ', destaque: true },
        { label: 'Subtítulo', alts: ['o novo ritmo da informação'], sep: ': ', sepDica: 'Entre título e subtítulo usam-se dois-pontos.' },
        { label: 'Edição', alts: ['8. ed'], sep: '. ' },
        { label: 'Local', alts: ['Campinas'], sep: '. ' },
        { label: 'Editora', alts: ['Papirus'], sep: ': ' },
        { label: 'Ano', alts: ['2012'], sep: ', ' },
        { label: 'Suporte', alts: ['E-book'], sep: '. ' }
      ],
      fim: '.',
      explicacao: 'O e-book segue a estrutura do livro e acrescenta a indicação do suporte (“E-book”) ou o DOI/URL ao final. O subtítulo acompanha o título depois de dois-pontos.'
    },

    /* ---------- 14. Iconográfico ---------- */
    {
      id: 'r14', trilha: 'referencias', tipo: 'texto', tema: 'Documento iconográfico', nivel: 2,
      enunciado: 'Elabore a referência da fotografia.',
      dados: [
        ['Autor', 'Sebastião Salgado'],
        ['Título', 'Trabalhadores'],
        ['Ano', '1993'],
        ['Tipo', '1 fotografia'],
        ['Cor', 'preto e branco (p&b)']
      ],
      estrutura: 'AUTOR. **Título**. Ano. 1 fotografia, p&b.',
      modelo: 'SALGADO, Sebastião. **Trabalhadores**. 1993. 1 fotografia, p&b.',
      partes: [
        { label: 'Autor', alts: ['SALGADO, Sebastião'], sep: '' },
        { label: 'Título', alts: ['Trabalhadores'], sep: '. ', destaque: true },
        { label: 'Ano', alts: ['1993'], sep: '. ' },
        { label: 'Tipo', alts: ['1 fotografia'], sep: '. ' },
        { label: 'Cor', alts: ['p&b'], sep: ', ' }
      ],
      fim: '.',
      explicacao: 'Documento iconográfico indica a quantidade e o tipo de imagem (1 fotografia, 1 gravura, 1 pintura) e se é colorida (color.) ou preto e branco (p&b).'
    },

    /* ---------- 15. Legislação ---------- */
    {
      id: 'r15', trilha: 'referencias', tipo: 'texto', tema: 'Legislação', nivel: 3,
      enunciado: 'Elabore a referência da lei federal.',
      dados: [
        ['País', 'Brasil'],
        ['Norma', 'Lei nº 9.394, de 20 de dezembro de 1996'],
        ['Ementa', 'Estabelece as diretrizes e bases da educação nacional'],
        ['Publicação', 'Diário Oficial da União'],
        ['Seção', 'seção 1'],
        ['Local', 'Brasília, DF'],
        ['Data', '23 de dezembro de 1996']
      ],
      estrutura: 'BRASIL. Lei nº 9.394, de 20 de dezembro de 1996. Ementa. **Diário Oficial da União**: seção 1, Brasília, DF, 23 dez. 1996.',
      modelo: 'BRASIL. Lei nº 9.394, de 20 de dezembro de 1996. Estabelece as diretrizes e bases da educação nacional. **Diário Oficial da União**: seção 1, Brasília, DF, 23 dez. 1996.',
      partes: [
        { label: 'País', alts: ['BRASIL'], sep: '' },
        { label: 'Norma', alts: ['Lei nº 9.394'], sep: '. ' },
        { label: 'Data da lei', alts: ['de 20 de dezembro de 1996'], sep: ', ' },
        { label: 'Ementa', alts: ['Estabelece as diretrizes e bases da educação nacional'], sep: '. ' },
        { label: 'Veículo oficial', alts: ['Diário Oficial da União'], sep: '. ', destaque: true },
        { label: 'Seção', alts: ['seção 1'], sep: ': ' },
        { label: 'Local', alts: ['Brasília, DF'], sep: ', ' },
        { label: 'Data de publicação', alts: ['23 dez. 1996'], sep: ', ' }
      ],
      fim: '.',
      explicacao: 'Legislação: país (em maiúsculas), número e data da norma, ementa, veículo oficial em destaque, seção, local e data de publicação.'
    },

    /* ---------- 16. Documento oficial ---------- */
    {
      id: 'r16', trilha: 'referencias', tipo: 'texto', tema: 'Documento oficial', nivel: 2,
      enunciado: 'Elabore a referência do documento oficial publicado pelo Ministério da Educação.',
      dados: [
        ['País', 'Brasil'],
        ['Órgão', 'Ministério da Educação'],
        ['Título', 'Base Nacional Comum Curricular'],
        ['Local', 'Brasília, DF'],
        ['Editor/Órgão', 'MEC'],
        ['Ano', '2018']
      ],
      estrutura: 'BRASIL. Ministério da Educação. **Título**. Local: Órgão, ano.',
      modelo: 'BRASIL. Ministério da Educação. **Base Nacional Comum Curricular**. Brasília, DF: MEC, 2018.',
      partes: [
        { label: 'País', alts: ['BRASIL'], sep: '' },
        { label: 'Órgão', alts: ['Ministério da Educação'], sep: '. ' },
        { label: 'Título', alts: ['Base Nacional Comum Curricular'], sep: '. ', destaque: true },
        { label: 'Local', alts: ['Brasília, DF'], sep: '. ' },
        { label: 'Órgão editor', alts: ['MEC'], sep: ': ' },
        { label: 'Ano', alts: ['2018'], sep: ', ' }
      ],
      fim: '.',
      explicacao: 'Documento oficial: país em maiúsculas, órgão responsável, título em destaque, local, órgão editor e ano. Na posição de editor, usa-se a sigla do órgão (MEC), como no exemplo.'
    },

    /* ---------- 17. Evento como autor ---------- */
    {
      id: 'r17', trilha: 'referencias', tipo: 'texto', tema: 'Evento como autor', nivel: 3,
      enunciado: 'A publicação é dos anais do evento (o evento é o autor). Monte a referência.',
      dados: [
        ['Evento', 'Congresso Brasileiro de Biblioteconomia'],
        ['Edição', '24ª'],
        ['Ano', '2019'],
        ['Local', 'Curitiba'],
        ['Publicação', 'Anais'],
        ['Editora', 'FEBAB']
      ],
      estrutura: 'NOME DO EVENTO, 24., 2019, Local. **Anais** [...]. Local: Editora, ano.',
      modelo: 'CONGRESSO BRASILEIRO DE BIBLIOTECONOMIA, 24., 2019, Curitiba. **Anais** [...]. Curitiba: FEBAB, 2019.',
      partes: [
        { label: 'Evento', alts: ['CONGRESSO BRASILEIRO DE BIBLIOTECONOMIA'], sep: '' },
        { label: 'Edição', alts: ['24.'], sep: ', ' },
        { label: 'Ano', alts: ['2019'], sep: ', ' },
        { label: 'Local', alts: ['Curitiba'], sep: ', ' },
        { label: 'Publicação', alts: ['Anais'], sep: '. ', destaque: true },
        { label: 'Expressão [...]', alts: ['[...]'], sep: ' ' },
        { label: 'Local da publicação', alts: ['Curitiba'], sep: '. ' },
        { label: 'Editora', alts: ['FEBAB'], sep: ': ' },
        { label: 'Ano final', alts: ['2019'], sep: ', ' }
      ],
      fim: '.',
      explicacao: 'Quando o evento é o autor, ele abre a referência em maiúsculas, seguido de edição, ano e local. Depois vem o título da publicação (Anais) em destaque e os dados de publicação.'
    }

  ];

  root.ABNT_REF = REF;
  if (typeof module !== 'undefined' && module.exports) module.exports = REF;
})(typeof window !== 'undefined' ? window : globalThis);
