/* ===== ABNT Quest — motor de correção =====
   Compara a resposta digitada com a estrutura ABNT esperada e devolve
   um diagnóstico item por item (o que faltou, o que está fora de ordem,
   qual pontuação era esperada e por quê).
*/
(function (root) {
  'use strict';

  /* ---------- normalização ---------- */
  function fold(s) {
    if (s == null) return '';
    s = String(s)
      .replace(/[\u201C\u201D\u201E\u00AB\u00BB]/g, '"')
      .replace(/[\u2018\u2019\u201A]/g, "'")
      .replace(/[\u2013\u2014\u2212]/g, '-')
      .replace(/\u2026/g, '...')
      .replace(/\u00A0/g, ' ')
      .replace(/\r?\n/g, ' ');
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      if (/\s/.test(ch)) { out += ' '; continue; }
      var base = ch.normalize('NFD').charAt(0);
      out += base.toLowerCase();
    }
    return out.replace(/ {2,}/g, ' ').trim();
  }

  function escRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function altRe(alt) {
    var e = escRe(fold(alt));
    e = e.replace(/\\ /g, '\\s*');
    e = e.replace(/\\\./g, '\\.?');
    e = e.replace(/-/g, '[-]');
    return e;
  }

  function findAll(folded, part) {
    var alts = part.alts || (part.text ? [part.text] : []);
    var res = [];
    for (var a = 0; a < alts.length; a++) {
      var re;
      try { re = new RegExp(altRe(alts[a]), 'g'); } catch (e) { continue; }
      var m, guard = 0;
      while ((m = re.exec(folded)) && guard++ < 60) {
        res.push({ index: m.index, end: m.index + m[0].length, text: m[0], alt: alts[a] });
        if (m[0].length === 0) re.lastIndex++;
      }
    }
    res.sort(function (x, y) { return x.index - y.index || y.end - x.end; });
    return res;
  }

  function normGap(s) {
    return String(s).replace(/^\s+|\s+$/g, '');
  }

  /* remove marcas de destaque antes de comparar a estrutura */
  function stripMarks(s) {
    return String(s)
      .replace(/\*\*/g, '')
      .replace(/__/g, '')
      .replace(/(^|[\s(])_([^_\n]+)_(?=[\s.,;:)!\?]|$)/g, '$1$2');
  }

  function asArray(v) {
    if (v == null) return [];
    return Array.isArray(v) ? v : [v];
  }

  /* ---------- destaque (negrito/itálico/sublinhado) ---------- */
  function destaqueSpans(raw) {
    var out = [], m;
    var r1 = /\*\*([^*]+)\*\*/g;
    while ((m = r1.exec(raw))) out.push(m[1]);
    var r2 = /__([^_]+)__/g;
    while ((m = r2.exec(raw))) out.push(m[1]);
    var r3 = /(?:^|[\s(])_([^_\n]+)_(?=[\s.,;:)!\?]|$)/g;
    while ((m = r3.exec(raw))) out.push(m[1]);
    return out;
  }

  function temDestaque(raw, alvo) {
    var alvoF = fold(alvo);
    return destaqueSpans(raw).some(function (s) {
      var f = fold(s);
      return f === alvoF || f.indexOf(alvoF) >= 0 || alvoF.indexOf(f) >= 0;
    });
  }

  /* ---------- verificação principal ---------- */
  function check(raw, spec) {
    var folded = fold(stripMarks(raw));
    var issues = [];
    var erros = 0, avisos = 0, oks = 0;

    function add(tipo, titulo, detalhe) {
      issues.push({ t: tipo, titulo: titulo, detalhe: detalhe || '' });
      if (tipo === 'erro') erros++;
      else if (tipo === 'aviso') avisos++;
      else if (tipo === 'ok') oks++;
    }

    if (!folded) {
      add('erro', 'Resposta vazia', 'Escreva a citação ou a referência antes de corrigir.');
      return result();
    }

    /* início */
    if (spec.inicio) {
      var okIni = asArray(spec.inicio).some(function (x) {
        return folded.indexOf(fold(x)) === 0;
      });
      if (!okIni) {
        add('erro', 'Começo da resposta',
          'A resposta deve começar com ' + (spec.inicioTxt || '“' + asArray(spec.inicio)[0] + '”') + '.');
      } else oks++;
    }

    /* elementos */
    var cursor = 0, prev = null, primeiro = true;
    var partes = spec.partes || [];

    for (var i = 0; i < partes.length; i++) {
      var part = partes[i];
      var label = part.label || ('elemento ' + (i + 1));
      var all = findAll(folded, part);
      var cand = null, foraDeOrdem = false, j;

      for (j = 0; j < all.length; j++) {
        if (all[j].index >= cursor) { cand = all[j]; break; }
      }
      if (!cand && all.length) { cand = all[0]; foraDeOrdem = true; }

      if (!cand) {
        if (part.opcional) continue;
        add('erro', 'Falta: ' + label,
          part.porque || 'Este elemento é obrigatório nesta estrutura da ABNT.');
        continue;
      }

      if (foraDeOrdem) {
        add('erro', label + ' está fora de ordem',
          part.ordem || 'A ABNT define uma ordem fixa para os elementos. Reorganize a resposta.');
      }

      /* separador entre o elemento anterior e este */
      if (prev && !foraDeOrdem) {
        var gap = folded.slice(prev.end, cand.index);
        var seps = asArray(part.sep).map(fold).map(normGap);
        var gapN = normGap(gap);
        var okSep = seps.some(function (s) { return s === gapN; });
        if (!okSep) {
          var esperado = asArray(part.sep)[0];
          var usou = normGap(gap) || '(nada)';
          add('erro', 'Pontuação entre “' + prev.part.label + '” e “' + label + '”',
            (part.sepDica || ('Esperava-se ' + vis(esperado) + '.')) +
            ' Você usou ' + vis(usou) + '.');
        } else oks++;
      }

      /* nada deve vir antes do primeiro elemento */
      if (primeiro && !spec.inicio && !spec.permitePrefixo && cand.index > 0) {
        add('aviso', 'Texto antes do primeiro elemento',
          'A referência começa direto pelo autor (ou pelo título, quando não há autor). Remova “' +
          escapeHtml(raw.slice(0, Math.min(cand.index, 40))) + '…”.');
      }

      /* destaque do título */
      if (part.destaque) {
        var alvo = (part.alts && part.alts[0]) || cand.text;
        if (!temDestaque(raw, alvo)) {
          add('aviso', 'Falta destacar o título',
            'Na ABNT o título é o elemento em destaque (negrito, itálico ou sublinhado). ' +
            'Use **' + alvo + '** para indicar o negrito.');
        } else oks++;
      }

      prev = { end: cand.end, part: part };
      cursor = cand.end;
      primeiro = false;
    }

    /* fim */
    if (spec.fim) {
      var tail = folded;
      var fins = asArray(spec.fim).map(fold);
      var okFim = fins.some(function (x) { return tail.slice(-x.length) === x; });
      if (!okFim && /\.$/.test(tail)) {
        var semPonto = tail.replace(/\.$/, '');
        okFim = fins.some(function (x) {
          return semPonto.slice(-x.length) === x || x === '.';
        });
      }
      if (!okFim) {
        add('erro', 'Fechamento da resposta',
          spec.fimDica || ('A resposta deve terminar com ' + vis(asArray(spec.fim)[0]) + '.'));
      } else oks++;
    }

    /* regras extras */
    (spec.regras || []).forEach(function (r) {
      var ok = false;
      try { ok = !!r.test(raw, folded); } catch (e) { ok = false; }
      if (ok) { oks++; return; }
      add(r.tipo || 'erro', r.titulo, r.detalhe);
    });

    /* avisos informativos definidos no desafio */
    (spec.avisos || []).forEach(function (a) {
      if (a.test && !a.test(raw, folded)) add('info', a.titulo, a.detalhe);
    });

    function result() {
      var score = Math.max(0, Math.min(100, 100 - erros * 13 - avisos * 5));
      return {
        issues: issues,
        erros: erros,
        avisos: avisos,
        oks: oks,
        score: score,
        pass: erros === 0,
        vazio: !folded
      };
    }

    return result();
  }

  function vis(s) {
    s = String(s);
    if (s === '') return 'nada';
    if (/^\s+$/.test(s)) return 'espaço';
    return '“' + escapeHtml(s) + '”';
  }

  /* ---------- utilitários ---------- */
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* modelo com **negrito** -> <strong> */
  function renderModelo(s) {
    var safe = escapeHtml(s);
    safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    safe = safe.replace(/__([^_]+)__/g, '<strong>$1</strong>');
    safe = safe.replace(/(^|[\s(])_([^_\n]+)_(?=[\s.,;:)!\?]|$)/g, '$1<strong>$2</strong>');
    return safe;
  }

  root.ABNT = {
    fold: fold,
    check: check,
    shuffle: shuffle,
    escapeHtml: escapeHtml,
    renderModelo: renderModelo,
    destaqueSpans: destaqueSpans
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = root.ABNT;
})(typeof window !== 'undefined' ? window : globalThis);
