/* ===== Caderno ABNT — interface, correção e progresso ===== */
(function () {
  'use strict';

  var DATA = window.ABNT_DATA;
  var A = window.ABNT;
  var DESAFIOS = DATA.DESAFIOS;
  var TRILHAS = DATA.TRILHAS;
  var GUIA = DATA.GUIA;
  var QUIZ = DESAFIOS.filter(function (d) { return d.tipo === 'quiz'; });

  var app = document.getElementById('app');
  var KEY = 'abntquest.v2';
  var store = load();
  var currentView = 'home';
  var game = null;
  var examTimer = null;
  var guideState = { cat: 'Todos', termo: '' };

  /* ---------------- persistência ---------------- */
  function load() {
    try {
      var raw = localStorage.getItem(KEY) || localStorage.getItem('abntquest.v1');
      if (!raw) return { xp: 0, done: {}, theme: 'light', exam: null };
      var s = JSON.parse(raw);
      s.xp = s.xp || 0;
      s.done = s.done || {};
      s.theme = s.theme === 'dark' ? 'dark' : 'light';
      return s;
    } catch (e) {
      return { xp: 0, done: {}, theme: 'light', exam: null };
    }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {}
  }
  function applyTheme() {
    document.documentElement.dataset.theme = store.theme;
    var b = document.getElementById('themeBtn');
    if (b) b.textContent = store.theme === 'dark' ? 'Tema claro' : 'Tema escuro';
  }
  function addXp(n) {
    store.xp += n;
    var t = document.getElementById('xpTop');
    if (t) t.textContent = store.xp;
    save();
  }

  /* ---------------- utilitários ---------------- */
  function esc(s) { return A.escapeHtml(s); }
  function trilha(id) { return TRILHAS.filter(function (t) { return t.id === id; })[0] || { nome: id }; }
  function desafiosDa(id) {
    return DESAFIOS.filter(function (d) { return id === 'mix' ? true : d.trilha === id; })
      .sort(function (a, b) { return a.nivel - b.nivel || (a.id > b.id ? 1 : -1); });
  }
  function doneCount(id) {
    return desafiosDa(id).filter(function (d) {
      return store.done[d.id] && store.done[d.id].pass;
    }).length;
  }
  function precisao() {
    var ids = Object.keys(store.done);
    if (!ids.length) return 0;
    var soma = ids.reduce(function (a, k) { return a + (store.done[k].score || 0); }, 0);
    return Math.round(soma / ids.length);
  }
  function temProgresso() {
    return store.xp > 0 || Object.keys(store.done).length > 0 || !!store.exam;
  }
  function nivel() { return Math.floor(store.xp / 120) + 1; }

  var TIPOS = {
    texto: 'escrita',
    quiz: 'múltipla escolha',
    ordenar: 'ordenar',
    lacunas: 'pontuação',
    erros: 'caça-erros'
  };
  function tipoLabel(t) { return TIPOS[t] || t; }

  function toast(msg) {
    var t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add('show'); });
    setTimeout(function () {
      t.classList.remove('show');
      setTimeout(function () { t.remove(); }, 300);
    }, 2200);
  }
  function setNav(v) {
    Array.prototype.forEach.call(document.querySelectorAll('#nav button'), function (b) {
      b.classList.toggle('active', b.dataset.nav === v);
    });
  }
  function scrollTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

  /* embaralhamento estável, para o exercício não mudar a cada clique */
  function seededShuffle(arr, seed) {
    var a = arr.slice();
    var s = 0;
    seed = String(seed);
    for (var k = 0; k < seed.length; k++) s = (s * 31 + seed.charCodeAt(k)) >>> 0;
    for (var i = a.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) >>> 0;
      var j = s % (i + 1);
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------------- navegação ---------------- */
  function stopExam() {
    if (examTimer) { clearInterval(examTimer); examTimer = null; }
  }
  function go(view) {
    if (game && !game.finished) {
      var aviso = game.mode === 'exam'
        ? 'A prova está em andamento. Sair e entregar em branco?'
        : 'Você está no meio de uma rodada. Sair e perder o progresso dela?';
      if (!confirm(aviso)) return;
    }
    stopExam();
    game = null;
    currentView = view;
    setNav(view);
    if (view === 'home') renderHome();
    else if (view === 'play') renderChooser();
    else if (view === 'guide') renderGuide();
    else if (view === 'stats') renderStats();
    scrollTop();
  }

  /* ---------------- componentes ---------------- */
  function indexRow(o) {
    return '<button type="button" class="index-item" ' + (o.attr || '') + '>' +
      '<span class="num">' + o.num + '</span>' +
      '<span><h3>' + o.title + '</h3><p>' + o.desc + '</p></span>' +
      '<span class="meter"><span class="pct">' + o.meta + '</span>' +
        (o.pct == null ? '' : '<span class="track"><i style="width:' + o.pct + '%"></i></span>') +
      '</span>' +
      '<span class="arrow">' + (o.arrow || '→') + '</span>' +
      '</button>';
  }

  function trilhaRows() {
    return TRILHAS.map(function (t, i) {
      var lista = desafiosDa(t.id);
      var ok = doneCount(t.id);
      var p = lista.length ? Math.round(ok / lista.length * 100) : 0;
      return indexRow({
        num: '0' + (i + 1),
        title: esc(t.nome),
        desc: esc(t.desc),
        meta: ok + '/' + lista.length + ' · ' + p + '%',
        pct: p,
        attr: 'data-start="' + t.id + '"'
      });
    }).join('');
  }

  function extraRows() {
    var mix = desafiosDa('mix');
    var mixOk = doneCount('mix');
    return indexRow({
      num: '04',
      title: 'Rodada completa',
      desc: 'As três trilhas misturadas, na ordem de dificuldade. Serve como revisão geral.',
      meta: mixOk + '/' + mix.length + ' · ' + Math.round(mixOk / mix.length * 100) + '%',
      pct: Math.round(mixOk / mix.length * 100),
      attr: 'data-start="mix"'
    }) + indexRow({
      num: '05',
      title: 'Prova rápida',
      desc: 'Dez questões de teoria, oito minutos, sem correção durante a prova. O resultado vem no fim.',
      meta: '10 questões · 8 min',
      attr: 'data-exam="1"'
    }) + indexRow({
      num: '06',
      title: 'Guia de consulta',
      desc: 'Vinte e quatro cartões com estrutura, exemplo e os erros que mais aparecem.',
      meta: GUIA.length + ' cartões',
      attr: 'data-guide="1"'
    });
  }

  function playHead(text) {
    var pct = game && game.list ? Math.round(game.i / game.list.length * 100) : 0;
    return '<div class="playbar">' +
      '<button type="button" class="exit" id="quitBtn">← Sair</button>' +
      '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
      '<span class="pos">' + text + '</span>' +
      '</div>';
  }

  function metaLine(ch) {
    return '<div class="exercise-meta">' +
      '<span>' + esc(trilha(ch.trilha).nome) + '</span>' +
      '<span class="type">' + esc(tipoLabel(ch.tipo)) + '</span>' +
      '<span>' + esc(ch.tema) + '</span>' +
      '<span>Nível ' + ch.nivel + '</span>' +
      '</div>';
  }

  function ficha(ch) {
    return (ch.dados || []).map(function (d) {
      return '<div><div class="k">' + esc(d[0]) + '</div><div class="v">' + esc(d[1]) + '</div></div>';
    }).join('');
  }

  /* ---------------- início ---------------- */
  function renderHome() {
    var total = DESAFIOS.length;
    var feitos = Object.keys(store.done).filter(function (k) { return store.done[k].pass; }).length;
    var pct = total ? Math.round(feitos / total * 100) : 0;
    var next = store.xp % 120;

    app.innerHTML =
      '<section class="page">' +
      '<div class="hero">' +
        '<div>' +
          '<span class="kicker">NBR 10520 · NBR 6023 · exercícios comentados</span>' +
          '<h1>Citação e referência <em>se aprendem escrevendo</em>.</h1>' +
          '<p class="lead">Você escreve a chamada ou a referência. O caderno confere elemento por elemento, mostra a pontuação que faltou e explica a regra por trás do erro, sem esconder o que está errado.</p>' +
          '<div class="hero-actions">' +
            '<button type="button" class="btn primary" id="ctaPlay">Começar pelos exercícios</button>' +
            '<button type="button" class="btn quiet" id="ctaGuide">Abrir o guia</button>' +
          '</div>' +
        '</div>' +
        '<aside class="specimen">' +
          '<span class="stamp">NBR 6023</span>' +
          '<div class="label">Referência de livro</div>' +
          '<blockquote>A leitura do mundo precede a leitura da palavra</blockquote>' +
          '<div class="source">FREIRE, Paulo. <b>A importância do ato de ler</b>. São Paulo: Cortez, 1989. p. 11.</div>' +
        '</aside>' +
      '</div>' +

      '<div class="ledger">' +
        '<div><span class="n">' + store.xp + '</span><span class="l">pontos</span>' +
          '<div class="note">Nível ' + nivel() + ' · faltam ' + (120 - next) + ' para o próximo</div></div>' +
        '<div><span class="n">' + feitos + '/' + total + '</span><span class="l">desafios concluídos</span>' +
          '<div class="note">' + pct + '% do caderno</div></div>' +
        '<div><span class="n">' + precisao() + '%</span><span class="l">precisão média</span>' +
          '<div class="note">média dos melhores resultados</div></div>' +
      '</div>' +
      '<div class="save-note">' +
        '<span>Progresso salvo automaticamente neste navegador.</span>' +
        (temProgresso() ? '<button type="button" class="link-danger" id="resetHome">Reiniciar progresso</button>' : '') +
      '</div>' +

      '<div class="section-head" style="margin-top:44px"><h2>Trilhas e modos</h2>' +
      '<span class="aside">' + total + ' exercícios · correção automática</span></div>' +
      '<div class="index">' + trilhaRows() + extraRows() + '</div>' +
      '</section>';

    document.getElementById('ctaPlay').onclick = function () { go('play'); };
    document.getElementById('ctaGuide').onclick = function () { go('guide'); };
    var resetHome = document.getElementById('resetHome');
    if (resetHome) resetHome.onclick = resetProgress;
    bindIndex();
  }

  function bindIndex() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-start]'), function (b) {
      b.onclick = function () { startGame(b.dataset.start); };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-exam]'), function (b) {
      b.onclick = startExam;
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-guide]'), function (b) {
      b.onclick = function () { go('guide'); };
    });
  }

  /* ---------------- escolha ---------------- */
  function renderChooser() {
    app.innerHTML =
      '<section class="page">' +
      '<span class="kicker">Exercícios</span>' +
      '<div class="section-head"><h2>O que você quer treinar?</h2>' +
      '<span class="aside">você escreve · o caderno corrige · a regra é explicada</span></div>' +
      '<div class="index">' + trilhaRows() + extraRows() + '</div>' +
      '<div class="hintbox" style="margin-top:32px">' +
        '<span class="lbl">Antes de começar</span>' +
        'Nos exercícios de escrita, use <code>**texto**</code> para indicar o negrito do título. Os botões acima da caixa inserem aspas, colchetes, <code>et al.</code>, <code>p.</code>, <code>In:</code> e os demais sinais. O que conta é a estrutura e a pontuação.' +
      '</div>' +
      '</section>';
    bindIndex();
  }

  /* ---------------- jogo ---------------- */
  function startGame(trilhaId) {
    var lista = desafiosDa(trilhaId);
    if (!lista.length) return;
    stopExam();
    setNav('play');
    game = {
      trilha: trilhaId,
      list: lista,
      i: 0,
      results: [],
      xp: 0,
      answered: false,
      firstTry: true,
      finished: false
    };
    renderGame();
    scrollTop();
  }

  function renderGame() {
    if (!game || !game.list.length) { go('play'); return; }
    var ch = game.list[game.i];
    var head = playHead((game.i + 1) + ' / ' + game.list.length + ' · ' + game.xp + ' pts');

    if (ch.tipo === 'quiz') renderQuiz(ch, head);
    else if (ch.tipo === 'ordenar') renderOrder(ch, head);
    else if (ch.tipo === 'lacunas') renderGaps(ch, head);
    else if (ch.tipo === 'erros') renderErrors(ch, head);
    else renderText(ch, head);

    var quit = document.getElementById('quitBtn');
    if (quit) quit.onclick = function () { game = null; go('play'); };
  }

  function next() {
    if (game.i >= game.list.length - 1) return finish();
    game.i++;
    game.answered = false;
    game.firstTry = true;
    game.ord = null;
    renderGame();
    scrollTop();
  }

  function mark(ch, pass, score, raw, extra) {
    var rec = store.done[ch.id] || { pass: false, score: 0, tries: 0 };
    rec.tries++;
    if (score > rec.score) rec.score = score;
    rec.pass = rec.pass || pass;
    store.done[ch.id] = rec;
    save();
    game.results[game.i] = {
      id: ch.id, pass: pass, score: score, raw: raw || '', detail: extra || ''
    };
  }

  function reward(ch, pass, erros) {
    var xp = pass ? (8 + ch.nivel * 3) : (erros <= 2 ? 4 : 2);
    game.xp += xp;
    addXp(xp);
  }

  function nextActions() {
    return '<div class="actions"><span class="grow"></span>' +
      '<button type="button" class="btn primary" id="nextBtn">' +
      (game.i === game.list.length - 1 ? 'Ver resultado' : 'Próximo') + ' →</button></div>';
  }

  function bindNext() {
    var b = document.getElementById('nextBtn');
    if (b) b.onclick = next;
  }

  /* ---------- texto ---------- */
  function renderText(ch, head) {
    var trecho = ch.trecho
      ? '<blockquote class="trecho"><span class="lbl">Trecho a citar</span>' + esc(ch.trecho) + '</blockquote>'
      : '';

    app.innerHTML = '<section class="page">' + head +
      '<article class="sheet">' + metaLine(ch) +
        '<h1 class="prompt">' + (ch.trilha === 'referencias' ? 'Monte a referência' : 'Monte a citação') + '</h1>' +
        '<p class="instructions">' + esc(ch.enunciado) + '</p>' +
        trecho +
        '<div class="ficha">' + ficha(ch) + '</div>' +
        '<div class="editor">' +
          '<div class="tools" id="tools"></div>' +
          '<textarea class="answer" id="answer" spellcheck="false" placeholder="Digite a ' +
            (ch.trilha === 'referencias' ? 'referência' : 'citação') + ' completa…"></textarea>' +
        '</div>' +
        '<div id="hintSlot"></div>' +
        '<div class="actions">' +
          '<button type="button" class="btn quiet" id="hintBtn">Ver estrutura</button>' +
          '<span class="grow"></span>' +
          '<button type="button" class="btn primary" id="checkBtn">Corrigir</button>' +
        '</div>' +
        '<div id="feedback"></div>' +
      '</article></section>';

    bindEditor(ch);
  }

  function bindEditor(ch) {
    var ta = document.getElementById('answer');
    var toolsEl = document.getElementById('tools');
    var tools = [
      ['B', '**texto**', 'negrito (envolve o texto em **)'],
      ['“ ”', '"texto"', 'aspas'],
      ['[ ]', '[texto]', 'colchetes'],
      ['[...]', '[...]', 'supressão'],
      ['[sic]', '[sic]', 'sic'],
      ['et al.', 'et al.', 'et al.'],
      ['p.', 'p. 10', 'página'],
      ['In:', 'In:', 'In'],
      ['apud', 'apud', 'apud'],
      ['Disponível em:', 'Disponível em: ', 'disponível em'],
      ['Acesso em:', 'Acesso em: ', 'acesso em']
    ];

    toolsEl.innerHTML = tools.map(function (t, i) {
      return '<button type="button" class="tool' + (i === 0 ? ' b' : '') + '" data-tool="' + i + '" title="' + esc(t[2]) + '">' + esc(t[0]) + '</button>';
    }).join('');

    Array.prototype.forEach.call(toolsEl.querySelectorAll('[data-tool]'), function (b) {
      b.onclick = function () {
        var t = tools[+b.dataset.tool];
        insertAtCursor(ta, t[1]);
      };
    });

    document.getElementById('hintBtn').onclick = function () {
      var slot = document.getElementById('hintSlot');
      if (slot.innerHTML) { slot.innerHTML = ''; return; }
      slot.innerHTML = '<div class="hintbox"><span class="lbl">Estrutura esperada</span><code>' +
        A.renderModelo(ch.estrutura || '') + '</code></div>';
    };

    document.getElementById('checkBtn').onclick = submitText;
    ta.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        submitText();
      }
    });
    ta.focus();

    function submitText() {
      if (game.answered) return;
      var raw = ta.value.trim();
      if (!raw) { toast('Escreva sua resposta antes de corrigir.'); ta.focus(); return; }

      var res = A.check(raw, ch);
      game.answered = true;

      if (game.firstTry) {
        reward(ch, res.pass, res.erros);
        game.firstTry = false;
      }
      /* registra também as tentativas seguintes, para o progresso não ficar preso em “em revisão” */
      mark(ch, res.pass, res.score, raw);
      renderTextFeedback(res, ch, ta);
    }
  }

  function insertAtCursor(ta, text) {
    var s = ta.selectionStart, e = ta.selectionEnd, v = ta.value;
    if (text === '**texto**') {
      var sel = v.slice(s, e) || 'texto';
      ta.value = v.slice(0, s) + '**' + sel + '**' + v.slice(e);
      ta.selectionStart = s + 2;
      ta.selectionEnd = s + 2 + sel.length;
    } else if (text === '"texto"') {
      var q = v.slice(s, e) || 'texto';
      ta.value = v.slice(0, s) + '"' + q + '"' + v.slice(e);
      ta.selectionStart = s + 1;
      ta.selectionEnd = s + 1 + q.length;
    } else {
      ta.value = v.slice(0, s) + text + v.slice(e);
      ta.selectionStart = ta.selectionEnd = s + text.length;
    }
    ta.focus();
  }

  function renderTextFeedback(res, ch, ta) {
    var cls = res.erros ? 'err' : (res.avisos ? 'warn' : 'ok');
    var titulo = res.erros ? 'Vamos ajustar' : (res.avisos ? 'Falta um detalhe' : 'Estrutura correta');
    var sub = res.erros
      ? (res.erros + (res.erros > 1 ? ' pontos para corrigir' : ' ponto para corrigir'))
      : (res.avisos ? 'A estrutura está certa; o aviso é de formatação.' : 'A resposta segue a ABNT.');

    var itens = res.issues.filter(function (i) { return i.t !== 'ok'; });
    var lista = itens.map(function (i) {
      var tag = i.t === 'erro' ? 'erro' : (i.t === 'aviso' ? 'aviso' : 'nota');
      return '<li class="note ' + i.t + '"><span class="tag">' + tag + '</span><div>' +
        '<div class="t">' + esc(i.titulo) + '</div>' +
        '<div class="d">' + i.detalhe + '</div></div></li>';
    }).join('');

    if (!lista) {
      lista = '<li class="note ok"><span class="tag">ok</span><div>' +
        '<div class="t">Todos os elementos conferem</div>' +
        '<div class="d">Estrutura, ordem e pontuação estão de acordo com a ABNT.</div></div></li>';
    }

    var fb = document.getElementById('feedback');
    fb.innerHTML =
      '<div class="correction">' +
        '<div class="correction-head"><h3>' + titulo + '</h3>' +
          '<span class="score">' + res.score + '/100</span></div>' +
        '<div class="correction-sub">' + sub + '</div>' +
        '<ul class="notes">' + lista + '</ul>' +
        '<div class="model"><div class="lbl">Resposta modelo</div>' +
          '<div class="txt">' + A.renderModelo(ch.modelo) + '</div></div>' +
        '<div class="comment">' + A.renderModelo(ch.explicacao) + '</div>' +
      '</div>' +
      '<div class="actions">' +
        '<button type="button" class="btn quiet" id="retryBtn">Tentar de novo</button>' +
        '<span class="grow"></span>' +
        '<button type="button" class="btn primary" id="nextBtn">' +
          (game.i === game.list.length - 1 ? 'Ver resultado' : 'Próximo') + ' →</button>' +
      '</div>';

    document.getElementById('retryBtn').onclick = function () {
      game.answered = false;
      fb.innerHTML = '';
      ta.disabled = false;
      ta.focus();
      ta.setSelectionRange(ta.value.length, ta.value.length);
    };
    document.getElementById('nextBtn').onclick = next;

    if (ta) ta.disabled = true;
    setTimeout(function () {
      try { fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
    }, 60);
  }

  /* ---------- múltipla escolha ---------- */
  function renderQuiz(ch, head) {
    app.innerHTML = '<section class="page">' + head +
      '<article class="sheet">' + metaLine(ch) +
        '<h1 class="prompt">' + esc(ch.enunciado) + '</h1>' +
        '<p class="instructions">Escolha uma alternativa. A explicação aparece depois da resposta.</p>' +
        '<div class="options" id="opts">' +
          ch.opcoes.map(function (o, i) {
            return '<button type="button" class="opt" data-i="' + i + '"><span class="letter">' +
              String.fromCharCode(65 + i) + '</span><span>' + esc(o) + '</span></button>';
          }).join('') +
        '</div>' +
        '<div id="feedback"></div>' +
      '</article></section>';

    var opts = document.getElementById('opts');
    Array.prototype.forEach.call(opts.querySelectorAll('.opt'), function (b) {
      b.onclick = function () {
        if (game.answered) return;
        game.answered = true;
        var i = +b.dataset.i;
        var acertou = i === ch.correta;

        Array.prototype.forEach.call(opts.querySelectorAll('.opt'), function (o, k) {
          o.classList.add('locked');
          if (k === ch.correta) o.classList.add('correct');
          else if (k === i) o.classList.add('wrong');
          else o.classList.add('dim');
        });

        if (game.firstTry) {
          reward(ch, acertou, acertou ? 0 : 1);
          game.firstTry = false;
          mark(ch, acertou, acertou ? 100 : 40, ch.opcoes[i], 'Resposta correta: ' + ch.opcoes[ch.correta]);
        }

        var fb = document.getElementById('feedback');
        fb.innerHTML =
          '<div class="correction">' +
            '<div class="correction-head"><h3>' + (acertou ? 'Resposta correta' : 'Não é essa') + '</h3>' +
              '<span class="score">' + (acertou ? '100' : '40') + '/100</span></div>' +
            '<div class="correction-sub">' + (acertou ? 'Você identificou a regra.' : 'A alternativa correta está marcada em verde.') + '</div>' +
            '<div class="comment">' + A.renderModelo(ch.porque) + '</div>' +
          '</div>' + nextActions();
        bindNext();
      };
    });
  }

  /* ---------- ordenar ---------- */
  function renderOrder(ch, head) {
    if (!game.ord) {
      var idx = ch.blocos.map(function (_, i) { return i; });
      var pool = seededShuffle(idx, ch.id);
      if (pool.join(',') === idx.join(',')) pool = pool.slice(1).concat(pool[0]);
      game.ord = { placed: new Array(ch.blocos.length).fill(null), pool: pool };
    }

    app.innerHTML = '<section class="page">' + head +
      '<article class="sheet">' + metaLine(ch) +
        '<h1 class="prompt">' + esc(ch.enunciado) + '</h1>' +
        '<p class="instructions">' + esc(ch.instrucao) + '</p>' +
        '<div class="order-zone">' +
          '<div class="zone-label"><span>Sua sequência</span><span id="orderCount"></span></div>' +
          '<div class="slots" id="slots"></div>' +
        '</div>' +
        '<div class="order-zone">' +
          '<div class="zone-label"><span>Blocos</span><span>clique para inserir</span></div>' +
          '<div class="pool" id="pool"></div>' +
        '</div>' +
        '<div class="actions">' +
          '<button type="button" class="btn quiet" id="clearBtn">Limpar</button>' +
          '<span class="grow"></span>' +
          '<button type="button" class="btn primary" id="checkBtn">Conferir</button>' +
        '</div>' +
        '<div id="feedback"></div>' +
      '</article></section>';

    var slotsEl = document.getElementById('slots');
    var poolEl = document.getElementById('pool');
    var countEl = document.getElementById('orderCount');

    function paint() {
      var placedCount = 0;
      slotsEl.innerHTML = ch.blocos.map(function (_, i) {
        var k = game.ord.placed[i];
        if (k == null) return '<div class="slot empty">—</div>';
        placedCount++;
        return '<button type="button" class="slot" data-slot="' + i + '">' +
          '<span class="n">' + (i + 1) + '</span><span>' + A.renderModelo(ch.blocos[k]) + '</span></button>';
      }).join('');

      poolEl.innerHTML = game.ord.pool.map(function (k) {
        var used = game.ord.placed.indexOf(k) >= 0;
        return '<button type="button" class="chip' + (used ? ' used' : '') + '" data-chip="' + k + '">' +
          A.renderModelo(ch.blocos[k]) + '</button>';
      }).join('');

      countEl.textContent = placedCount + '/' + ch.blocos.length;

      if (!game.answered) {
        Array.prototype.forEach.call(slotsEl.querySelectorAll('[data-slot]'), function (b) {
          b.onclick = function () {
            game.ord.placed[+b.dataset.slot] = null;
            paint();
          };
        });
        Array.prototype.forEach.call(poolEl.querySelectorAll('[data-chip]'), function (b) {
          b.onclick = function () {
            var k = +b.dataset.chip;
            var vaga = game.ord.placed.indexOf(null);
            if (vaga < 0) return;
            game.ord.placed[vaga] = k;
            paint();
          };
        });
      }
    }

    document.getElementById('clearBtn').onclick = function () {
      if (game.answered) return;
      game.ord.placed = new Array(ch.blocos.length).fill(null);
      paint();
    };

    document.getElementById('checkBtn').onclick = function () {
      if (game.answered) return;
      if (game.ord.placed.indexOf(null) >= 0) {
        toast('Ainda faltam blocos. Complete a sequência antes de conferir.');
        return;
      }
      game.answered = true;
      var acertos = 0;
      var erros = [];
      game.ord.placed.forEach(function (k, i) {
        if (k === i) acertos++;
        else erros.push(i);
      });
      var score = Math.round(acertos / ch.blocos.length * 100);
      var pass = acertos === ch.blocos.length;

      Array.prototype.forEach.call(slotsEl.querySelectorAll('[data-slot]'), function (b) {
        var i = +b.dataset.slot;
        var ok = game.ord.placed[i] === i;
        b.classList.add(ok ? 'pos-ok' : 'pos-bad');
        b.insertAdjacentHTML('beforeend', '<span class="mark">' + (ok ? '✓' : '✗') + '</span>');
      });

      if (game.firstTry) {
        reward(ch, pass, erros.length);
        game.firstTry = false;
        mark(ch, pass, score, game.ord.placed.map(function (k) { return ch.blocos[k]; }).join(' '),
          pass ? '' : 'Ordem correta: ' + ch.blocos.join(' '));
      }

      var notas = erros.map(function (i) {
        return '<li class="note erro"><span class="tag">posição ' + (i + 1) + '</span><div>' +
          '<div class="t">Bloco fora de lugar</div>' +
          '<div class="d">Você colocou “' + esc(ch.blocos[game.ord.placed[i]]) +
          '”. Aqui deveria entrar “' + esc(ch.blocos[i]) + '”.</div></div></li>';
      }).join('');

      if (!notas) {
        notas = '<li class="note ok"><span class="tag">ok</span><div>' +
          '<div class="t">Sequência completa</div><div class="d">Todos os blocos estão na posição correta.</div></div></li>';
      }

      var fb = document.getElementById('feedback');
      fb.innerHTML =
        '<div class="correction">' +
          '<div class="correction-head"><h3>' + (pass ? 'Sequência correta' : 'Sequência fora de ordem') + '</h3>' +
            '<span class="score">' + score + '/100</span></div>' +
          '<div class="correction-sub">' + acertos + ' de ' + ch.blocos.length + ' blocos na posição certa.</div>' +
          '<ul class="notes">' + notas + '</ul>' +
          '<div class="model"><div class="lbl">Sequência modelo</div>' +
            '<div class="txt">' + ch.blocos.map(A.renderModelo).join(' ') + '</div></div>' +
          '<div class="comment">' + A.renderModelo(ch.explicacao) + '</div>' +
        '</div>' + nextActions();
      paint();
      bindNext();
    };

    paint();
  }

  /* ---------- lacunas ---------- */
  function renderGaps(ch, head) {
    var html = '';
    ch.pecas.forEach(function (p) {
      if (p.t) html += A.renderModelo(p.t);
      if (p.g) {
        var g = ch.gaps[p.g];
        var opcoes = seededShuffle(g.opcoes, ch.id + p.g);
        html += '<select class="gap-select" data-g="' + p.g + '" aria-label="pontuação">' +
          '<option value="">…</option>' +
          opcoes.map(function (o) { return '<option value="' + esc(o) + '">' + esc(o) + '</option>'; }).join('') +
          '</select>';
      }
      html += ' ';
    });

    app.innerHTML = '<section class="page">' + head +
      '<article class="sheet">' + metaLine(ch) +
        '<h1 class="prompt">' + esc(ch.enunciado) + '</h1>' +
        '<p class="instructions">' + esc(ch.instrucao) + '</p>' +
        '<div class="gap-text">' + html + '</div>' +
        '<div class="actions"><span class="grow"></span>' +
          '<button type="button" class="btn primary" id="checkBtn">Conferir</button></div>' +
        '<div id="feedback"></div>' +
      '</article></section>';

    document.getElementById('checkBtn').onclick = function () {
      if (game.answered) return;
      var total = 0, acertos = 0, faltando = 0;
      var notas = [];

      Object.keys(ch.gaps).forEach(function (gid) {
        total++;
        var sel = document.querySelector('.gap-select[data-g="' + gid + '"]');
        var g = ch.gaps[gid];
        if (!sel.value) faltando++;
        var ok = sel.value === g.resp;
        if (ok) acertos++;
        sel.classList.add(ok ? 'good' : 'bad');
        notas.push('<div class="' + (ok ? 'good' : 'bad') + '">' +
          (ok ? '✓ ' : '✗ ') + '<b>' + esc(g.resp) + '</b> — ' + esc(g.porque) +
          (ok ? '' : ' Você escolheu “' + esc(sel.value || 'nada') + '”.') + '</div>');
      });

      if (faltando) {
        toast('Ainda há espaços sem pontuação. Preencha todos antes de conferir.');
        Array.prototype.forEach.call(document.querySelectorAll('.gap-select'), function (s) { s.classList.remove('good', 'bad'); });
        return;
      }

      game.answered = true;
      var score = total ? Math.round(acertos / total * 100) : 0;
      var pass = acertos === total;

      Array.prototype.forEach.call(document.querySelectorAll('.gap-select'), function (s) { s.disabled = true; });

      if (game.firstTry) {
        reward(ch, pass, total - acertos);
        game.firstTry = false;
        mark(ch, pass, score, Array.prototype.map.call(document.querySelectorAll('.gap-select'), function (s) { return s.value; }).join(' '),
          pass ? '' : 'Pontuação correta: ' + Object.keys(ch.gaps).map(function (g) { return ch.gaps[g].resp; }).join(' '));
      }

      var fb = document.getElementById('feedback');
      fb.innerHTML =
        '<div class="correction">' +
          '<div class="correction-head"><h3>' + (pass ? 'Pontuação correta' : 'Pontuação a ajustar') + '</h3>' +
            '<span class="score">' + score + '/100</span></div>' +
          '<div class="correction-sub">' + acertos + ' de ' + total + ' espaços certos.</div>' +
          '<div class="gap-why">' + notas.join('') + '</div>' +
          '<div class="comment">' + A.renderModelo(ch.explicacao) + '</div>' +
        '</div>' + nextActions();
      bindNext();
    };
  }

  /* ---------- caça-erros ---------- */
  function renderErrors(ch, head) {
    app.innerHTML = '<section class="page">' + head +
      '<article class="sheet">' + metaLine(ch) +
        '<h1 class="prompt">' + esc(ch.enunciado) + '</h1>' +
        '<p class="instructions">' + esc(ch.instrucao) + '</p>' +
        '<div class="seg-text" id="segText">' +
          ch.segmentos.map(function (s, i) {
            return '<button type="button" class="seg" data-seg="' + i + '">' + esc(s.t) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="actions"><span class="grow"></span>' +
          '<button type="button" class="btn primary" id="checkBtn">Conferir marcações</button></div>' +
        '<div id="feedback"></div>' +
      '</article></section>';

    var segText = document.getElementById('segText');
    Array.prototype.forEach.call(segText.querySelectorAll('.seg'), function (b) {
      b.onclick = function () {
        if (game.answered) return;
        b.classList.toggle('sel');
      };
    });

    document.getElementById('checkBtn').onclick = function () {
      if (game.answered) return;
      game.answered = true;
      var totalErros = ch.segmentos.filter(function (s) { return s.erro; }).length;
      var hits = 0, misses = 0, extras = 0;

      Array.prototype.forEach.call(segText.querySelectorAll('.seg'), function (b) {
        var i = +b.dataset.seg;
        var s = ch.segmentos[i];
        var selected = b.classList.contains('sel');
        b.classList.add('locked');
        if (s.erro && selected) { hits++; b.classList.add('hit'); }
        else if (s.erro && !selected) { misses++; b.classList.add('miss'); }
        else if (!s.erro && selected) { extras++; b.classList.add('extra'); }
        b.disabled = true;
      });

      var score = totalErros ? Math.max(0, Math.round((hits - extras) / totalErros * 100)) : 0;
      var pass = hits === totalErros && extras === 0;

      var notas = '';
      ch.segmentos.forEach(function (s) {
        if (!s.erro) return;
        notas += '<li class="note erro"><span class="tag">erro</span><div>' +
          '<div class="t">“' + esc(s.t.trim()) + '”</div>' +
          '<div class="d">' + esc(s.porque) + '</div></div></li>';
      });
      if (extras) {
        notas += '<li class="note aviso"><span class="tag">aviso</span><div>' +
          '<div class="t">Trecho correto marcado por engano</div>' +
          '<div class="d">' + extras + ' trecho(s) que não tinham erro foram marcados. Marcar demais também conta como erro.</div></div></li>';
      }

      if (game.firstTry) {
        reward(ch, pass, misses + extras);
        game.firstTry = false;
        mark(ch, pass, score,
          ch.segmentos.map(function (s) { return s.t; }).join(''),
          pass ? '' : 'Havia ' + totalErros + ' erro(s); você encontrou ' + hits + '.');
      }

      var fb = document.getElementById('feedback');
      fb.innerHTML =
        '<div class="correction">' +
          '<div class="correction-head"><h3>' + (pass ? 'Todos os erros encontrados' : 'Ainda há o que marcar') + '</h3>' +
            '<span class="score">' + score + '/100</span></div>' +
          '<div class="correction-sub">' + hits + ' de ' + totalErros + ' erros marcados' +
            (extras ? ' · ' + extras + ' marcação(ões) indevida(s)' : '') + '.</div>' +
          '<ul class="notes">' + notas + '</ul>' +
          '<div class="model"><div class="lbl">Resposta correta</div>' +
            '<div class="txt">' + A.renderModelo(ch.modelo || ch.explicacao) + '</div></div>' +
          '<div class="comment">' + A.renderModelo(ch.explicacao) + '</div>' +
        '</div>' + nextActions();
      bindNext();
    };
  }

  /* ---------------- prova rápida ---------------- */
  function startExam() {
    if (game && !game.finished) {
      if (!confirm('Você está no meio de uma atividade. Começar a prova e perder o que fez?')) return;
    }
    stopExam();
    setNav('play');
    game = {
      mode: 'exam',
      list: A.shuffle(QUIZ).slice(0, 10),
      answers: {},
      started: Date.now(),
      duration: 8 * 60,
      finished: false
    };
    renderExam();
    scrollTop();
  }

  function examRemaining() {
    return Math.max(0, game.duration - Math.floor((Date.now() - game.started) / 1000));
  }

  function clockText(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function renderExam() {
    var qs = game.list.map(function (q, idx) {
      return '<div class="exam-q" data-q="' + q.id + '">' +
        '<div class="exam-q-head"><span class="quiz-num">' + (idx + 1) + '</span>' +
          '<h3>' + esc(q.enunciado) + '</h3></div>' +
        '<div class="options">' +
          q.opcoes.map(function (o, i) {
            return '<button type="button" class="opt" data-q="' + q.id + '" data-i="' + i + '">' +
              '<span class="letter">' + String.fromCharCode(65 + i) + '</span><span>' + esc(o) + '</span></button>';
          }).join('') +
        '</div></div>';
    }).join('');

    app.innerHTML = '<section class="page">' +
      '<div class="playbar"><button type="button" class="exit" id="quitBtn">← Sair</button>' +
        '<div class="bar"><i style="width:100%"></i></div>' +
        '<span class="pos">Prova rápida · 10 questões</span></div>' +
      '<article class="sheet">' +
        '<div class="exercise-meta"><span>Teoria</span><span class="type">prova rápida</span>' +
          '<span>10 questões</span><span>8 minutos</span></div>' +
        '<h1 class="prompt">Dez questões. Oito minutos.</h1>' +
        '<p class="instructions">Não há correção durante a prova. Marque uma alternativa por questão e entregue quando terminar. Ao esgotar o tempo, a prova é entregue automaticamente.</p>' +
        '<div class="exam-note">' +
          '<p>O resultado mostra o gabarito e a explicação de cada questão. Você pode refazer com outro sorteio.</p>' +
          '<div class="clock" id="examClock">08:00</div>' +
        '</div>' +
        '<div class="exam-list">' + qs + '</div>' +
        '<div class="actions"><span class="grow"></span>' +
          '<button type="button" class="btn primary" id="submitExam">Entregar prova</button></div>' +
      '</article></section>';

    document.getElementById('quitBtn').onclick = function () { game = null; go('play'); };

    Array.prototype.forEach.call(document.querySelectorAll('.exam-q .opt'), function (b) {
      b.onclick = function () {
        if (game.finished) return;
        var qid = b.dataset.q;
        game.answers[qid] = +b.dataset.i;
        var wrap = b.closest('.exam-q');
        Array.prototype.forEach.call(wrap.querySelectorAll('.opt'), function (o) { o.classList.remove('chosen'); });
        b.classList.add('chosen');
      };
    });

    document.getElementById('submitExam').onclick = function () { submitExam(false); };

    function tick() {
      var left = examRemaining();
      var clock = document.getElementById('examClock');
      if (clock) {
        clock.textContent = clockText(left);
        clock.classList.toggle('late', left <= 60);
      }
      if (left <= 0) submitExam(true);
    }
    tick();
    examTimer = setInterval(tick, 1000);
  }

  function submitExam(auto) {
    if (!game || game.finished) return;
    var emBranco = game.list.filter(function (q) { return game.answers[q.id] == null; }).length;
    if (!auto && emBranco && !confirm('Você deixou ' + emBranco + ' questão(ões) em branco. Entregar assim?')) return;

    stopExam();
    game.finished = true;
    var acertos = game.list.filter(function (q) { return game.answers[q.id] === q.correta; }).length;
    var pct = Math.round(acertos / game.list.length * 100);

    if (!store.exam) store.exam = { best: 0, last: 0, tries: 0 };
    store.exam.tries = (store.exam.tries || 0) + 1;
    store.exam.last = pct;
    store.exam.best = Math.max(store.exam.best || 0, pct);
    save();

    var linhas = game.list.map(function (q, idx) {
      var marcada = game.answers[q.id];
      var ok = marcada === q.correta;
      var sua = marcada == null ? '—' : String.fromCharCode(65 + marcada);
      var certa = String.fromCharCode(65 + q.correta);
      return '<tr>' +
        '<td class="no">' + (idx + 1) + '</td>' +
        '<td><strong>' + esc(q.tema) + '</strong>' +
          '<div class="your">' + esc(q.enunciado) + '</div>' +
          '<details><summary>ver explicação</summary><div class="model-cell">' + esc(q.porque) + '</div></details></td>' +
        '<td class="res ' + (ok ? 'ok' : 'bad') + '">' + sua + '</td>' +
        '<td class="res">' + certa + '</td>' +
        '<td class="res ' + (ok ? 'ok' : 'bad') + '">' + (ok ? 'certa' : 'errada') + '</td>' +
        '</tr>';
    }).join('');

    app.innerHTML = '<section class="page">' +
      '<span class="kicker">Prova rápida · resultado</span>' +
      '<div class="grade-row">' +
        '<div class="grade">' + pct + '<small>%</small></div>' +
        '<p class="grade-txt">' + (pct >= 80 ? 'A teoria está firme. Use as trilhas de escrita para treinar a mão.' :
          pct >= 60 ? 'Você já domina boa parte das regras. Revise o que errou e refaça a prova.' :
          'Vale voltar ao guia e às trilhas antes de repetir a prova.') + '</p>' +
        '<div class="grade-stats">' +
          '<div><b>' + acertos + '/' + game.list.length + '</b>acertos</div>' +
          '<div><b>' + pct + '%</b>aproveitamento</div>' +
          '<div><b>' + (store.exam.best || 0) + '%</b>melhor resultado</div>' +
        '</div>' +
      '</div>' +
      '<div class="section-head"><h2>Gabarito comentado</h2><span class="aside">' +
        (emBranco ? emBranco + ' em branco' : 'todas respondidas') + '</span></div>' +
      '<table class="sheet-table"><thead><tr><th>#</th><th>Questão</th><th>Sua</th><th>Certa</th><th>Resultado</th></tr></thead>' +
      '<tbody>' + linhas + '</tbody></table>' +
      '<div class="actions" style="justify-content:center;margin-top:26px">' +
        '<button type="button" class="btn" id="examHome">Início</button>' +
        '<button type="button" class="btn primary" id="examAgain">Nova prova</button>' +
      '</div>' +
      '</section>';

    document.getElementById('examHome').onclick = function () { go('home'); };
    document.getElementById('examAgain').onclick = startExam;
    scrollTop();
  }

  /* ---------------- resultado ---------------- */
  function finish() {
    game.finished = true;
    var total = game.list.length;
    var acertos = game.results.filter(function (r) { return r && r.pass; }).length;
    var pct = Math.round(acertos / total * 100);
    var errados = game.results.filter(function (r) { return r && !r.pass; });

    var linhas = game.results.map(function (r, idx) {
      if (!r) return '';
      var ch = DESAFIOS.filter(function (d) { return d.id === r.id; })[0];
      if (!ch) return '';
      return '<tr>' +
        '<td class="no">' + (idx + 1) + '</td>' +
        '<td><strong>' + esc(ch.tema) + '</strong>' +
          '<div class="your">' + esc(ch.id) + ' · ' + esc(tipoLabel(ch.tipo)) + '</div>' +
          (r.pass ? '' : '<details><summary>ver resposta modelo</summary>' +
            '<div class="model-cell">' + A.renderModelo(modeloDe(ch)) + '</div></details>') +
        '</td>' +
        '<td class="res ' + (r.pass ? 'ok' : 'bad') + '">' + (r.pass ? 'certa' : 'errada') + '</td>' +
        '<td class="res">' + r.score + '</td>' +
        '</tr>';
    }).join('');

    app.innerHTML = '<section class="page">' +
      '<span class="kicker">Resultado da rodada</span>' +
      '<div class="grade-row">' +
        '<div class="grade">' + pct + '<small>%</small></div>' +
        '<p class="grade-txt">' + (pct === 100 ? 'Rodada limpa: todos os exercícios passaram pela correção.' :
          pct >= 70 ? 'Bom resultado. Os erros abaixo têm explicação e resposta modelo.' :
          pct >= 40 ? 'Dá para firmar a base: revise os erros e refaça só eles.' :
          'Vale voltar ao guia antes de repetir. O importante é entender a pontuação, não decorar.') + '</p>' +
        '<div class="grade-stats">' +
          '<div><b>' + acertos + '/' + total + '</b>acertos</div>' +
          '<div><b>+' + game.xp + '</b>pontos na rodada</div>' +
          '<div><b>' + store.xp + '</b>pontos no total</div>' +
        '</div>' +
      '</div>' +
      '<div class="section-head"><h2>Revisão</h2><span class="aside">' + errados.length + ' para refazer</span></div>' +
      '<table class="sheet-table"><thead><tr><th>#</th><th>Exercício</th><th>Resultado</th><th>Nota</th></tr></thead>' +
      '<tbody>' + linhas + '</tbody></table>' +
      '<div class="actions" style="justify-content:center;margin-top:26px">' +
        '<button type="button" class="btn" id="homeBtn">Início</button>' +
        (errados.length ? '<button type="button" class="btn" id="redoWrong">Refazer os ' + errados.length + ' erros</button>' : '') +
        '<button type="button" class="btn primary" id="againBtn">Jogar outra vez</button>' +
      '</div>' +
      '</section>';

    document.getElementById('homeBtn').onclick = function () { go('home'); };
    document.getElementById('againBtn').onclick = function () { startGame(game.trilha); };
    if (errados.length) {
      document.getElementById('redoWrong').onclick = function () {
        game = {
          trilha: game.trilha,
          list: errados.map(function (r) { return DESAFIOS.filter(function (d) { return d.id === r.id; })[0]; }),
          i: 0, results: [], xp: 0, answered: false, firstTry: true, finished: false
        };
        renderGame();
        scrollTop();
      };
    }
    scrollTop();
  }

  function modeloDe(ch) {
    if (ch.modelo) return ch.modelo;
    if (ch.tipo === 'ordenar') return ch.blocos.join(' ');
    if (ch.tipo === 'lacunas') {
      return ch.pecas.map(function (p) {
        return (p.t || '') + (p.g ? ch.gaps[p.g].resp : '');
      }).join(' ');
    }
    if (ch.tipo === 'quiz') return ch.opcoes[ch.correta];
    return ch.explicacao || '';
  }

  /* ---------------- guia ---------------- */
  function renderGuide(cat, termo) {
    if (cat !== undefined) guideState.cat = cat;
    if (termo !== undefined) guideState.termo = termo;
    cat = guideState.cat;
    termo = guideState.termo || '';
    var termoF = termo.toLowerCase();
    var cats = ['Todos'].concat(GUIA.map(function (g) { return g.cat; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));

    var lista = GUIA.filter(function (g) {
      var okCat = cat === 'Todos' || g.cat === cat;
      var texto = (g.titulo + ' ' + g.resumo + ' ' + JSON.stringify(g.blocos)).toLowerCase();
      return okCat && (!termoF || texto.indexOf(termoF) >= 0);
    });

    var cards = lista.map(function (g, idx) {
      var blocos = g.blocos.map(function (b) {
        if (b.ul) {
          return '<div><h4>' + esc(b.h) + '</h4><ul>' +
            b.ul.map(function (li) { return '<li>' + li + '</li>'; }).join('') + '</ul></div>';
        }
        if (b.ex) {
          return '<div><h4>' + esc(b.h) + '</h4><div class="example">' +
            b.ex.replace(/\n/g, '<br>') + '</div></div>';
        }
        if (b.t === 'warn') {
          return '<div class="warning"><strong>Atenção.</strong> ' + b.c + '</div>';
        }
        return '<div><h4>' + esc(b.h) + '</h4><p>' + b.p + '</p></div>';
      }).join('');

      return '<details class="guide-entry" data-gid="' + esc(g.id) + '"><summary>' +
        '<span class="gnum">' + (idx + 1 < 10 ? '0' : '') + (idx + 1) + '</span>' +
        '<span><span class="gtit">' + esc(g.titulo) + '</span>' +
          '<span class="gsub">' + esc(g.resumo) + '</span></span>' +
        '<span class="gcat">' + esc(g.cat) + '</span>' +
        '<span class="chev">▸</span>' +
        '</summary><div class="guide-body">' + blocos + '</div></details>';
    }).join('');

    app.innerHTML = '<section class="page">' +
      '<span class="kicker">Consulta</span>' +
      '<div class="section-head"><h2>Guia de ABNT</h2>' +
      '<span class="aside">' + GUIA.length + ' cartões · estrutura, exemplo e erro comum</span></div>' +
      '<div class="guide-tools">' +
        '<label class="search"><span class="tag">busca</span>' +
          '<input id="gsearch" type="search" placeholder="apud, edição, jornal, filme, et al…" value="' + esc(termo) + '"></label>' +
        '<div class="filters" id="gfilters">' + cats.map(function (c) {
          return '<button type="button" data-cat="' + esc(c) + '" class="' + (c === cat ? 'active' : '') + '">' + esc(c) + '</button>';
        }).join('') + '</div>' +
      '</div>' +
      '<div>' + (cards || '<p class="muted">Nada encontrado para essa busca.</p>') + '</div>' +
      '</section>';

    var input = document.getElementById('gsearch');
    var timer;
    input.oninput = function () {
      var v = input.value;
      clearTimeout(timer);
      timer = setTimeout(function () {
        renderGuide(cat, v);
        var novo = document.getElementById('gsearch');
        if (novo) { novo.focus(); novo.setSelectionRange(v.length, v.length); }
      }, 220);
    };
    Array.prototype.forEach.call(document.querySelectorAll('#gfilters button'), function (b) {
      b.onclick = function () { renderGuide(b.dataset.cat, input.value); };
    });
  }

  /* ---------------- progresso ---------------- */
  function renderStats() {
    var total = DESAFIOS.length;
    var feitos = Object.keys(store.done).filter(function (k) { return store.done[k].pass; }).length;
    var porTrilha = TRILHAS.map(function (t) {
      var lista = desafiosDa(t.id);
      var ok = doneCount(t.id);
      var p = lista.length ? Math.round(ok / lista.length * 100) : 0;
      return '<div class="prow"><span class="nm">' + esc(t.nome) + '</span>' +
        '<span class="track"><i style="width:' + p + '%"></i></span>' +
        '<span class="pc">' + ok + '/' + lista.length + '</span>' +
        '<span class="st ' + (p >= 80 ? 'ok' : p >= 40 ? 'mid' : 'no') + '">' + p + '%</span></div>';
    }).join('');

    var tipos = {};
    DESAFIOS.forEach(function (d) { tipos[d.tipo] = (tipos[d.tipo] || 0) + 1; });
    var ordemTipos = ['texto', 'quiz', 'ordenar', 'lacunas', 'erros'];
    var porTipo = ordemTipos.filter(function (t) { return tipos[t]; }).map(function (t) {
      var ok = DESAFIOS.filter(function (d) { return d.tipo === t && store.done[d.id] && store.done[d.id].pass; }).length;
      return '<div class="prow"><span class="nm">' + esc(tipoLabel(t)) + '</span>' +
        '<span class="track"><i style="width:' + (ok / tipos[t] * 100) + '%"></i></span>' +
        '<span class="pc">' + ok + '/' + tipos[t] + '</span></div>';
    }).join('');

    var lista = DESAFIOS.slice().sort(function (a, b) {
      return (a.trilha + a.id > b.trilha + b.id ? 1 : -1);
    }).map(function (d) {
      var r = store.done[d.id];
      var estado = r && r.pass ? 'concluído' : (r ? 'em revisão' : 'não feito');
      return '<tr><td class="no">' + esc(d.id) + '</td>' +
        '<td><strong>' + esc(d.tema) + '</strong><div class="your">' + esc(tipoLabel(d.tipo)) + '</div></td>' +
        '<td class="res ' + (r && r.pass ? 'ok' : '') + '">' + estado + '</td>' +
        '<td class="res">' + (r ? r.score : '—') + '</td></tr>';
    }).join('');

    app.innerHTML = '<section class="page">' +
      '<span class="kicker">Progresso salvo neste navegador</span>' +
      '<div class="section-head"><h2>Seu progresso</h2>' +
      '<span class="aside">nível ' + nivel() + ' · ' + store.xp + ' pontos · precisão média ' + precisao() + '%</span></div>' +
      '<div class="ledger" style="margin-bottom:36px">' +
        '<div><span class="n">' + feitos + '/' + total + '</span><span class="l">desafios</span></div>' +
        '<div><span class="n">' + store.xp + '</span><span class="l">pontos</span></div>' +
        '<div><span class="n">' + (store.exam ? (store.exam.best || 0) + '%' : '—') + '</span><span class="l">melhor prova</span></div>' +
      '</div>' +
      '<div class="panels">' +
        '<div class="panel"><h3>Por trilha</h3>' + porTrilha + '</div>' +
        '<div class="panel"><h3>Por tipo de exercício</h3>' + porTipo + '</div>' +
      '</div>' +
      '<div class="section-head" style="margin-top:40px"><h2>Exercício a exercício</h2>' +
        '<span class="aside">' + feitos + ' concluídos</span></div>' +
      '<table class="sheet-table"><thead><tr><th>#</th><th>Exercício</th><th>Estado</th><th>Nota</th></tr></thead>' +
      '<tbody>' + lista + '</tbody></table>' +
      '<div class="tools-row">' +
        '<button type="button" class="btn small" id="exportBtn">Exportar progresso</button>' +
        '<button type="button" class="btn small" id="importBtn">Importar progresso</button>' +
        '<input type="file" id="importFile" class="file-input" accept="application/json,.json">' +
        '<button type="button" class="btn small danger" id="resetBtn">Reiniciar progresso</button>' +
      '</div>' +
      '</section>';

    document.getElementById('exportBtn').onclick = function () {
      var blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'caderno-abnt-progresso.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      toast('Progresso exportado.');
    };

    document.getElementById('importBtn').onclick = function () {
      document.getElementById('importFile').click();
    };
    document.getElementById('importFile').onchange = function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var s = JSON.parse(reader.result);
          if (!s || typeof s !== 'object' || typeof s.done !== 'object') throw new Error('formato');
          store = {
            xp: s.xp || 0,
            done: s.done || {},
            theme: s.theme === 'dark' ? 'dark' : 'light',
            exam: s.exam || null
          };
          save();
          applyTheme();
          document.getElementById('xpTop').textContent = store.xp;
          renderStats();
          toast('Progresso importado.');
        } catch (err) {
          toast('Arquivo inválido.');
        }
      };
      reader.readAsText(f);
    };

    document.getElementById('resetBtn').onclick = resetProgress;
  }

  function resetProgress() {
    if (!confirm('Reiniciar o progresso? Isso apaga os pontos e os resultados de todos os exercícios.')) return;
    stopExam();
    game = null;
    store = { xp: 0, done: {}, theme: store.theme, exam: null };
    save();
    var top = document.getElementById('xpTop');
    if (top) top.textContent = '0';
    currentView = 'home';
    setNav('home');
    renderHome();
    toast('Progresso reiniciado.');
    scrollTop();
  }

  /* ---------------- inicialização ---------------- */
  document.getElementById('nav').addEventListener('click', function (e) {
    var b = e.target.closest('[data-nav]');
    if (b) go(b.dataset.nav);
  });
  document.querySelector('.brand').addEventListener('click', function (e) {
    e.preventDefault();
    go('home');
  });
  document.getElementById('themeBtn').onclick = function () {
    store.theme = store.theme === 'dark' ? 'light' : 'dark';
    save();
    applyTheme();
  };

  applyTheme();
  document.getElementById('xpTop').textContent = store.xp;
  renderHome();

  /* gancho de leitura para testes */
  window.ABNTQ = {
    get game() { return game; },
    get store() { return store; },
    get view() { return currentView; },
    goto: function (id) {
      var ch = DESAFIOS.filter(function (d) { return d.id === id; })[0];
      if (!ch) return false;
      stopExam();
      setNav('play');
      game = {
        trilha: ch.trilha, list: [ch], i: 0, results: [],
        xp: 0, answered: false, firstTry: true, finished: false
      };
      renderGame();
      scrollTop();
      return true;
    }
  };
})();
