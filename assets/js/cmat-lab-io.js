/* =========================================================================
   CMAT — Lab Gráfico CMAT (Exportação PNG Alta Res / SVG Vetorial, JSON & Link)
   100% offline • Padrão IIFE (compatível com file://, HTTP e PWA)
   - Link compartilhável comprimido via deflate-raw (CompressionStream)
     com fallback automático para base64url puro (retrocompatível com #aula=...)
   - Exportação PNG em alta resolução (2× / 3×) com marca d'água CMAT
   - Exportação SVG vetorial real (grade, eixos, curvas, histogramas, boxplots,
     geometria dinâmica e marca d'água CMAT - Prof. Pedro Ivo Brasil)
   ========================================================================= */
(function (global) {
  'use strict';

  var WATERMARK = 'CMAT - Prof. Pedro Ivo Brasil';

  /* ---------------- Base64url UTF-8 & Compressão ---------------- */
  function bytesToB64Url(bytes) {
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function b64UrlToBytes(str) {
    var b64 = String(str || '').replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    var bin = atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function utf8Encode(str) {
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(str);
    }
    var utf8 = unescape(encodeURIComponent(str));
    var out = new Uint8Array(utf8.length);
    for (var i = 0; i < utf8.length; i++) out[i] = utf8.charCodeAt(i);
    return out;
  }

  function utf8Decode(bytes) {
    if (typeof TextDecoder !== 'undefined') {
      return new TextDecoder().decode(bytes);
    }
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return decodeURIComponent(escape(bin));
  }

  function encodeSharePayloadSync(jsonStr) {
    return bytesToB64Url(utf8Encode(String(jsonStr || '')));
  }

  function decodeSharePayloadSync(token) {
    var t = String(token || '').replace(/^#?(?:aula|state)=/, '').trim();
    if (!t || t.indexOf('z.') === 0) return null;
    try {
      return utf8Decode(b64UrlToBytes(t));
    } catch (_) {
      return null;
    }
  }

  function streamTransform(bytes, StreamCtor, format) {
    return new Promise(function (resolve, reject) {
      try {
        var cs = new StreamCtor(format);
        var writer = cs.writable.getWriter();
        var reader = cs.readable.getReader();
        var chunks = [];
        var total = 0;
        var pump = function () {
          return reader.read().then(function (res) {
            if (res.done) {
              var merged = new Uint8Array(total);
              var off = 0;
              for (var i = 0; i < chunks.length; i++) {
                merged.set(chunks[i], off);
                off += chunks[i].length;
              }
              resolve(merged);
              return;
            }
            chunks.push(res.value);
            total += res.value.length;
            return pump();
          });
        };
        writer.write(bytes);
        writer.close();
        pump().catch(reject);
      } catch (err) {
        reject(err);
      }
    });
  }

  function encodeSharePayload(jsonStr) {
    var raw = String(jsonStr || '');
    var plainTok = encodeSharePayloadSync(raw);
    if (typeof CompressionStream === 'undefined') {
      return Promise.resolve(plainTok);
    }
    return streamTransform(utf8Encode(raw), CompressionStream, 'deflate-raw')
      .then(function (compressed) {
        var zTok = 'z.' + bytesToB64Url(compressed);
        return zTok.length < plainTok.length ? zTok : plainTok;
      })
      .catch(function () { return plainTok; });
  }

  function decodeSharePayload(rawHash) {
    var t = String(rawHash || '').replace(/^#?(?:aula|state)=/, '').trim();
    if (!t) return Promise.resolve(null);
    if (t.indexOf('z.') === 0) {
      if (typeof DecompressionStream === 'undefined') return Promise.resolve(null);
      try {
        var compBytes = b64UrlToBytes(t.slice(2));
        return streamTransform(compBytes, DecompressionStream, 'deflate-raw')
          .then(function (out) { return utf8Decode(out); })
          .catch(function () { return null; });
      } catch (_) {
        return Promise.resolve(null);
      }
    }
    return Promise.resolve(decodeSharePayloadSync(t));
  }

  /* ---------------- JSON Save / Load ---------------- */
  function saveJSON(snapshotObj, filename) {
    var blob = new Blob([JSON.stringify(snapshotObj, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename || 'aula-lab-grafico-cmat.json';
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 500);
  }

  function loadJSONFile(file, onOk, onErr) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(reader.result);
        if (onOk) onOk(parsed);
      } catch (err) {
        if (onErr) onErr(err);
      }
    };
    reader.onerror = function () {
      if (onErr) onErr(new Error('Falha ao ler arquivo'));
    };
    reader.readAsText(file);
  }

  /* ---------------- Exportação SVG Vetorial ---------------- */
  function escXml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function niceStep(scalePx, targetPx) {
    var raw = (targetPx || 76) / Math.max(1e-6, scalePx);
    var p10 = Math.pow(10, Math.floor(Math.log10(raw)));
    var f = raw / p10;
    if (f < 1.5) return p10;
    if (f < 3.5) return 2 * p10;
    if (f < 7.5) return 5 * p10;
    return 10 * p10;
  }

  function fmtTick(v, piAxis) {
    if (Math.abs(v) < 1e-10) return '0';
    if (piAxis) {
      var k = v / Math.PI;
      var rk = Math.round(k * 4) / 4;
      if (Math.abs(k - rk) < 1e-4) {
        var num = Math.round(rk * 4);
        var den = 4;
        var g = 1;
        for (var i = 2; i <= 4; i++) { if (num % i === 0 && den % i === 0) g = i; }
        num /= g; den /= g;
        if (den === 1) return (num === 1 ? '' : (num === -1 ? '-' : num)) + 'π';
        return (num === 1 ? '' : (num === -1 ? '-' : num)) + 'π/' + den;
      }
    }
    var s = Number(v.toPrecision(6)).toString();
    return s.replace('.', ',');
  }

  function dashAttr(lineStyle) {
    if (lineStyle === 'dash') return ' stroke-dasharray="7 5"';
    if (lineStyle === 'dot') return ' stroke-dasharray="2 5"';
    if (lineStyle === 'dashdot') return ' stroke-dasharray="10 4 2 4"';
    return '';
  }

  function buildSvgString(vp, P) {
    var w = Math.max(300, Math.round(vp.width || 800));
    var h = Math.max(200, Math.round(vp.height || 500));
    var b = vp.getBounds();
    var proj = !!vp.projectorMode;
    var out = [];
    out.push('<?xml version="1.0" encoding="UTF-8"?>');
    out.push('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">');
    out.push('<rect width="' + w + '" height="' + h + '" fill="#FAFAFA"/>');
    out.push('<defs><clipPath id="cmat-plot-clip"><rect x="0" y="0" width="' + w + '" height="' + h + '"/></clipPath></defs>');

    var stepX = vp.piAxis ? Math.PI / 2 : niceStep(vp.scaleX, proj ? 92 : 76);
    var stepY = niceStep(vp.scaleY, proj ? 92 : 76);
    if (vp.piAxis && stepX * vp.scaleX < 52) stepX = Math.PI;

    // 1) Subgrade & Grade
    var gs = vp.gridSettings || vp;
    if (gs.showGrid !== false && gs.showMinorGrid) {
      var subX = stepX / 5, subY = stepY / 5;
      var minorPaths = [];
      for (var mx = Math.floor(b.xMin / subX) * subX; mx <= b.xMax + subX; mx += subX) {
        var spx = vp.w2s(mx, 0).x;
        minorPaths.push('M' + spx.toFixed(1) + ',0V' + h);
      }
      for (var my = Math.floor(b.yMin / subY) * subY; my <= b.yMax + subY; my += subY) {
        var spy = vp.w2s(0, my).y;
        minorPaths.push('M0,' + spy.toFixed(1) + 'H' + w);
      }
      out.push('<path d="' + minorPaths.join('') + '" stroke="#CBD5E1" stroke-width="0.6" stroke-opacity="0.7" fill="none"/>');
    }
    if (gs.showGrid !== false) {
      var gridPaths = [];
      for (var gx = Math.floor(b.xMin / stepX) * stepX; gx <= b.xMax + stepX; gx += stepX) {
        var px = vp.w2s(gx, 0).x;
        gridPaths.push('M' + px.toFixed(1) + ',0V' + h);
      }
      for (var gy = Math.floor(b.yMin / stepY) * stepY; gy <= b.yMax + stepY; gy += stepY) {
        var py = vp.w2s(0, gy).y;
        gridPaths.push('M0,' + py.toFixed(1) + 'H' + w);
      }
      out.push('<path d="' + gridPaths.join('') + '" stroke="#E2E8F0" stroke-width="1" fill="none"/>');
    }

    // 2) Eixos e números
    var orig = vp.w2s(0, 0);
    if (gs.showAxes !== false) {
      var axisW = proj ? 2.2 : 1.4;
      if (orig.y >= 0 && orig.y <= h) {
        out.push('<line x1="0" y1="' + orig.y.toFixed(1) + '" x2="' + w + '" y2="' + orig.y.toFixed(1) + '" stroke="#334155" stroke-width="' + axisW + '"/>');
      }
      if (orig.x >= 0 && orig.x <= w) {
        out.push('<line x1="' + orig.x.toFixed(1) + '" y1="0" x2="' + orig.x.toFixed(1) + '" y2="' + h + '" stroke="#334155" stroke-width="' + axisW + '"/>');
      }
    }
    if (gs.showNumbers !== false) {
      var fontSize = proj ? 13 : 11;
      out.push('<g font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="' + fontSize + '" fill="#475569">');
      var txY = Math.max(14, Math.min(h - 6, orig.y + fontSize + 4));
      for (var nx = Math.floor(b.xMin / stepX) * stepX; nx <= b.xMax + stepX; nx += stepX) {
        if (Math.abs(nx) < stepX * 1e-4) continue;
        var sx = vp.w2s(nx, 0).x;
        if (sx < 14 || sx > w - 14) continue;
        out.push('<text x="' + sx.toFixed(1) + '" y="' + txY.toFixed(1) + '" text-anchor="middle">' + escXml(fmtTick(nx, vp.piAxis)) + '</text>');
      }
      var tyX = Math.max(24, Math.min(w - 8, orig.x - 6));
      for (var ny = Math.floor(b.yMin / stepY) * stepY; ny <= b.yMax + stepY; ny += stepY) {
        if (Math.abs(ny) < stepY * 1e-4) continue;
        var sy = vp.w2s(0, ny).y;
        if (sy < 12 || sy > h - 12) continue;
        out.push('<text x="' + tyX.toFixed(1) + '" y="' + (sy + 4).toFixed(1) + '" text-anchor="end">' + escXml(fmtTick(ny, false)) + '</text>');
      }
      out.push('</g>');
    }

    // 3) Curvas, tabelas, histogramas e boxplots (clipados na viewport)
    out.push('<g clip-path="url(#cmat-plot-clip)">');
    var exprs = (vp.data && vp.data.expressions) || [];
    var params = (vp.data && vp.data.params) || {};
    var evOpts = { angleMode: vp.angleMode || 'rad', userFuncs: (vp.data && vp.data.userFuncs) || {} };
    var hasRasterOnly = false;

    for (var ei = 0; ei < exprs.length; ei++) {
      var item = exprs[ei];
      if (!item || !item.visible) continue;
      var color = item.color || '#2563eb';
      var lw = (item.lineWidth || 2.5) + (proj ? 1.1 : 0);
      var alpha = typeof item.opacity === 'number' ? item.opacity : 1;

      if (item.type === 'table') {
        var rows = item.rows || [];
        var stt = P && P.tableStats ? P.tableStats(rows) : null;
        // Histograma vetorial (valores Y)
        if (item.showHistogram && stt && stt.bins && stt.bins.length) {
          out.push('<g opacity="0.45">');
          for (var bi = 0; bi < stt.bins.length; bi++) {
            var bn = stt.bins[bi];
            var pBL = vp.w2s(bn.x0, 0);
            var pTR = vp.w2s(bn.x1, bn.count);
            var rx = Math.min(pBL.x, pTR.x), ry = Math.min(pBL.y, pTR.y);
            var rw = Math.abs(pTR.x - pBL.x), rh = Math.abs(pTR.y - pBL.y);
            out.push('<rect x="' + rx.toFixed(1) + '" y="' + ry.toFixed(1) + '" width="' + rw.toFixed(1) + '" height="' + rh.toFixed(1) + '" fill="' + escXml(color) + '" stroke="#ffffff" stroke-width="1.2"/>');
          }
          out.push('</g>');
        }
        // Polígono de frequências vetorial
        if (item.showFreqPolygon && stt && stt.bins && stt.bins.length) {
          var fp = stt.bins.map(function (bn, idx) {
            var spF = vp.w2s(bn.mid !== undefined ? bn.mid : 0.5 * (bn.x0 + bn.x1), bn.count);
            return (idx === 0 ? 'M' : 'L') + spF.x.toFixed(1) + ',' + spF.y.toFixed(1);
          }).join('');
          out.push('<path d="' + fp + '" fill="none" stroke="' + escXml(color) + '" stroke-width="' + (lw).toFixed(1) + '"/>');
        }
        // Boxplot vetorial (valores Y desenhados horizontalmente, empilhados quando há 2+)
        if (item.showBoxplot && stt) {
          var boxIdx = 0;
          for (var bxi = 0; bxi < ei; bxi++) {
            if (exprs[bxi] && exprs[bxi].type === 'table' && exprs[bxi].visible && exprs[bxi].showBoxplot) boxIdx++;
          }
          var boxCy = Math.max(40, Math.min(h - 46, vp.w2s(0, 0).y - 26 - boxIdx * 54));
          var bh = 24;
          var xMinW = vp.w2s(stt.whiskerLowY, 0).x;
          var xQ1 = vp.w2s(stt.q1Y, 0).x;
          var xQ2 = vp.w2s(stt.q2Y, 0).x;
          var xQ3 = vp.w2s(stt.q3Y, 0).x;
          var xMaxW = vp.w2s(stt.whiskerHighY, 0).x;
          out.push('<g stroke="' + escXml(color) + '" stroke-width="2" fill="none">');
          out.push('<line x1="' + xMinW.toFixed(1) + '" y1="' + boxCy.toFixed(1) + '" x2="' + xQ1.toFixed(1) + '" y2="' + boxCy.toFixed(1) + '"/>');
          out.push('<line x1="' + xQ3.toFixed(1) + '" y1="' + boxCy.toFixed(1) + '" x2="' + xMaxW.toFixed(1) + '" y2="' + boxCy.toFixed(1) + '"/>');
          out.push('<line x1="' + xMinW.toFixed(1) + '" y1="' + (boxCy - bh * 0.35).toFixed(1) + '" x2="' + xMinW.toFixed(1) + '" y2="' + (boxCy + bh * 0.35).toFixed(1) + '"/>');
          out.push('<line x1="' + xMaxW.toFixed(1) + '" y1="' + (boxCy - bh * 0.35).toFixed(1) + '" x2="' + xMaxW.toFixed(1) + '" y2="' + (boxCy + bh * 0.35).toFixed(1) + '"/>');
          out.push('<rect x="' + xQ1.toFixed(1) + '" y="' + (boxCy - bh * 0.5).toFixed(1) + '" width="' + Math.max(1, xQ3 - xQ1).toFixed(1) + '" height="' + bh + '" fill="' + escXml(color) + '" fill-opacity="0.22"/>');
          out.push('<line x1="' + xQ2.toFixed(1) + '" y1="' + (boxCy - bh * 0.5).toFixed(1) + '" x2="' + xQ2.toFixed(1) + '" y2="' + (boxCy + bh * 0.5).toFixed(1) + '" stroke-width="2.6"/>');
          if (stt.outliersY && stt.outliersY.length) {
            for (var oi = 0; oi < stt.outliersY.length; oi++) {
              var ox = vp.w2s(stt.outliersY[oi], 0).x;
              out.push('<circle cx="' + ox.toFixed(1) + '" cy="' + boxCy.toFixed(1) + '" r="4" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/>');
            }
          }
          out.push('</g>');
        }
        // Regressão
        var reg = null;
        if (P) {
          if (item.regression === 'linear') reg = P.linearRegression(rows);
          else if (item.regression === 'quadratic') reg = P.quadraticRegression(rows);
          else if (item.regression === 'exponential') reg = P.exponentialRegression(rows);
          else if (item.regression === 'cubic') reg = P.cubicRegression(rows);
        }
        if (reg) {
          var rPts = [];
          var rSteps = 260, rdx = (b.xMax - b.xMin) / rSteps;
          for (var ri = 0; ri <= rSteps; ri++) {
            var rxv = b.xMin + ri * rdx;
            var ryv = reg.fn(rxv);
            if (!isFinite(ryv)) continue;
            var rsp = vp.w2s(rxv, ryv);
            if (rsp.y < -h * 4 || rsp.y > h * 5) continue;
            rPts.push((rPts.length ? 'L' : 'M') + rsp.x.toFixed(1) + ',' + rsp.y.toFixed(1));
          }
          if (rPts.length) out.push('<path d="' + rPts.join('') + '" fill="none" stroke="' + escXml(color) + '" stroke-width="' + lw.toFixed(1) + '"' + dashAttr(item.lineStyle) + '/>');
        }
        // Pontos scatter
        if (item.showPoints !== false) {
          var pr = proj ? 6.5 : 5;
          for (var pi = 0; pi < rows.length; pi++) {
            var rp = rows[pi];
            if (!isFinite(rp.x) || !isFinite(rp.y)) continue;
            var sp = vp.w2s(rp.x, rp.y);
            out.push('<circle cx="' + sp.x.toFixed(1) + '" cy="' + sp.y.toFixed(1) + '" r="' + pr + '" fill="' + escXml(color) + '" stroke="#ffffff" stroke-width="1.8"/>');
          }
        }
        continue;
      }

      if (!item.parsed || !P) continue;
      if (item.parsed.kind === 'explicit') {
        var samples = Math.min(900, Math.max(360, w));
        var dx = (b.xMax - b.xMin) / samples;
        var dParts = [];
        var pen = false, prevY = NaN;
        for (var xi = 0; xi <= samples; xi++) {
          var x = b.xMin + xi * dx;
          var y = P.evalParsedAt(item.parsed, x, params, evOpts);
          if (!isFinite(y) || Math.abs(y) > (b.yMax - b.yMin) * 8) { pen = false; prevY = NaN; continue; }
          var p2 = vp.w2s(x, y);
          if (pen && isFinite(prevY) && Math.abs(y - prevY) > (b.yMax - b.yMin) * 1.4) pen = false;
          dParts.push((pen ? 'L' : 'M') + p2.x.toFixed(1) + ',' + p2.y.toFixed(1));
          pen = true; prevY = y;
        }
        if (dParts.length) {
          out.push('<path d="' + dParts.join('') + '" fill="none" stroke="' + escXml(color) + '" stroke-width="' + lw.toFixed(1) + '" stroke-opacity="' + alpha + '" stroke-linecap="round" stroke-linejoin="round"' + dashAttr(item.lineStyle) + '/>');
        }
      } else if (item.parsed.kind === 'explicit_x') {
        var ySamples = Math.min(720, Math.max(320, h));
        var dy = (b.yMax - b.yMin) / ySamples;
        var xdParts = [];
        var xPen = false, prevX = NaN;
        for (var yi = 0; yi <= ySamples; yi++) {
          var yv = b.yMin + yi * dy;
          var xv = P.evalParsedAt(item.parsed, yv, params, evOpts);
          if (!isFinite(xv) || Math.abs(xv) > (b.xMax - b.xMin) * 8) { xPen = false; prevX = NaN; continue; }
          var xp = vp.w2s(xv, yv);
          if (xPen && isFinite(prevX) && Math.abs(xv - prevX) > (b.xMax - b.xMin) * 1.4) xPen = false;
          xdParts.push((xPen ? 'L' : 'M') + xp.x.toFixed(1) + ',' + xp.y.toFixed(1));
          xPen = true; prevX = xv;
        }
        if (xdParts.length) {
          out.push('<path d="' + xdParts.join('') + '" fill="none" stroke="' + escXml(color) + '" stroke-width="' + lw.toFixed(1) + '" stroke-opacity="' + alpha + '"' + dashAttr(item.lineStyle) + '/>');
        }
      } else if (item.parsed.kind === 'point') {
        var pxv = P.evalAst(item.parsed.astX, params, evOpts);
        var pyv = P.evalAst(item.parsed.astY, params, evOpts);
        if (isFinite(pxv) && isFinite(pyv)) {
          var psp = vp.w2s(pxv, pyv);
          out.push('<circle cx="' + psp.x.toFixed(1) + '" cy="' + psp.y.toFixed(1) + '" r="' + (proj ? 6.5 : 5) + '" fill="' + escXml(color) + '" stroke="#ffffff" stroke-width="2"/>');
        }
      } else if (item.parsed.kind === 'parametric' || item.parsed.kind === 'polar') {
        var tMin = item.parsed.kind === 'polar' ? 0 : (item.parsed.tMin != null ? item.parsed.tMin : -10);
        var tMax = item.parsed.kind === 'polar' ? Math.PI * 2 : (item.parsed.tMax != null ? item.parsed.tMax : 10);
        var tSteps = 500, dt = (tMax - tMin) / tSteps;
        var pd = [], pPen = false;
        for (var ti = 0; ti <= tSteps; ti++) {
          var tv = tMin + ti * dt;
          var pScope = Object.assign({}, params);
          var cx, cy;
          if (item.parsed.kind === 'polar') {
            pScope.theta = tv;
            var rr = P.evalAst(item.parsed.astR, pScope, evOpts);
            cx = rr * Math.cos(tv); cy = rr * Math.sin(tv);
          } else {
            pScope.t = tv;
            cx = P.evalAst(item.parsed.astX, pScope, evOpts);
            cy = P.evalAst(item.parsed.astY, pScope, evOpts);
          }
          if (!isFinite(cx) || !isFinite(cy)) { pPen = false; continue; }
          var pp = vp.w2s(cx, cy);
          pd.push((pPen ? 'L' : 'M') + pp.x.toFixed(1) + ',' + pp.y.toFixed(1));
          pPen = true;
        }
        if (pd.length) out.push('<path d="' + pd.join('') + '" fill="none" stroke="' + escXml(color) + '" stroke-width="' + lw.toFixed(1) + '" stroke-opacity="' + alpha + '"' + dashAttr(item.lineStyle) + '/>');
      } else if (item.parsed.kind === 'implicit' && (item.parsed.ast || (item.parsed.lhsAst && item.parsed.rhsAst))) {
        // Marching squares 100% vetorial para curvas implícitas!
        var cols = 120, rowsM = Math.max(70, Math.round(120 * (h / w)));
        var stepMX = (b.xMax - b.xMin) / cols, stepMY = (b.yMax - b.yMin) / rowsM;
        var grid = new Array(rowsM + 1);
        for (var mr = 0; mr <= rowsM; mr++) {
          var yM = b.yMin + mr * stepMY;
          grid[mr] = new Float64Array(cols + 1);
          for (var mc = 0; mc <= cols; mc++) {
            var xM = b.xMin + mc * stepMX;
            var scM = Object.assign({ x: xM, y: yM }, params);
            grid[mr][mc] = item.parsed.ast
              ? P.evalAst(item.parsed.ast, scM, evOpts)
              : (P.evalAst(item.parsed.lhsAst, scM, evOpts) - P.evalAst(item.parsed.rhsAst, scM, evOpts));
          }
        }
        var interp = function (v1, v2) {
          var d = v2 - v1;
          return Math.abs(d) < 1e-12 ? 0.5 : Math.max(0, Math.min(1, -v1 / d));
        };
        var impSegs = [];
        for (var rI = 0; rI < rowsM; rI++) {
          for (var cI = 0; cI < cols; cI++) {
            var v00 = grid[rI][cI], v10 = grid[rI][cI + 1], v11 = grid[rI + 1][cI + 1], v01 = grid[rI + 1][cI];
            if (!isFinite(v00) || !isFinite(v10) || !isFinite(v11) || !isFinite(v01)) continue;
            var code = (v00 > 0 ? 1 : 0) | (v10 > 0 ? 2 : 0) | (v11 > 0 ? 4 : 0) | (v01 > 0 ? 8 : 0);
            if (code === 0 || code === 15) continue;
            var x0 = b.xMin + cI * stepMX, y0 = b.yMin + rI * stepMY;
            var eB = { x: x0 + interp(v00, v10) * stepMX, y: y0 };
            var eR = { x: x0 + stepMX, y: y0 + interp(v10, v11) * stepMY };
            var eT = { x: x0 + interp(v01, v11) * stepMX, y: y0 + stepMY };
            var eL = { x: x0, y: y0 + interp(v00, v01) * stepMY };
            var pairs = [];
            if (code === 1 || code === 14) pairs.push([eB, eL]);
            else if (code === 2 || code === 13) pairs.push([eB, eR]);
            else if (code === 3 || code === 12) pairs.push([eL, eR]);
            else if (code === 4 || code === 11) pairs.push([eR, eT]);
            else if (code === 6 || code === 9) pairs.push([eB, eT]);
            else if (code === 7 || code === 8) pairs.push([eL, eT]);
            else if (code === 5) { pairs.push([eB, eR]); pairs.push([eL, eT]); }
            else if (code === 10) { pairs.push([eB, eL]); pairs.push([eR, eT]); }
            for (var piM = 0; piM < pairs.length; piM++) {
              var sA = vp.w2s(pairs[piM][0].x, pairs[piM][0].y);
              var sB = vp.w2s(pairs[piM][1].x, pairs[piM][1].y);
              impSegs.push('M' + sA.x.toFixed(1) + ',' + sA.y.toFixed(1) + 'L' + sB.x.toFixed(1) + ',' + sB.y.toFixed(1));
            }
          }
        }
        if (impSegs.length) {
          out.push('<path d="' + impSegs.join('') + '" fill="none" stroke="' + escXml(color) + '" stroke-width="' + lw.toFixed(1) + '" stroke-opacity="' + alpha + '" stroke-linecap="round"' + dashAttr(item.lineStyle) + '/>');
        }
      } else if (item.parsed.kind === 'implicit' || item.parsed.kind === 'inequality_y' || item.parsed.kind === 'inequality_x' || item.parsed.kind === 'inequality_implicit') {
        hasRasterOnly = true;
      }
    }

    // Fallback limpo: se houver implícitas ou inequações, incorpora camada raster do canvas por baixo dos vetores
    if (hasRasterOnly && vp.canvas && typeof vp.canvas.toDataURL === 'function') {
      try {
        var dataUrl = vp.canvas.toDataURL('image/png');
        out.splice(3, 0, '<image href="' + dataUrl + '" x="0" y="0" width="' + w + '" height="' + h + '" opacity="0.96"/>');
      } catch (_) {}
    }
    out.push('</g>');

    // 4) Camada SVG dinâmica (geometria: pontos, segmentos, polígonos, ângulos, círculos)
    if (vp.svg && vp.svg.innerHTML) {
      out.push('<g id="cmat-geometry-layer">' + vp.svg.innerHTML + '</g>');
    }

    // 5) Marca d'água CMAT padronizada
    out.push('<text x="' + (w - 12) + '" y="' + (h - 10) + '" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-size="11" font-weight="600" fill="rgba(71, 85, 105, 0.72)">' + escXml(WATERMARK) + '</text>');
    out.push('</svg>');
    return out.join('\n');
  }

  function exportSVG(vp, P, filename) {
    var svgStr = buildSvgString(vp, P);
    var blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename || 'lab-grafico-cmat.svg';
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 500);
    return svgStr;
  }

  function exportPNGHiRes(vp, vp3d, mode, scale, filename) {
    var s = Math.max(1, Math.min(4, Number(scale) || 2));
    if (mode === '3d' && vp3d && typeof vp3d.exportPNG === 'function') {
      vp3d.exportPNG(filename || 'lab-grafico-3d-cmat.png', s);
    } else if (vp && typeof vp.exportPNG === 'function') {
      vp.exportPNG(filename || 'lab-grafico-cmat.png', s);
    }
  }

  /* ---------------- Modal Compartilhar (Link Comprimido + QR) ---------------- */
  function openShareModal(snapshotStr) {
    var urlInp = document.getElementById('lg-share-url');
    var qrBox = document.getElementById('lg-qr-box');
    var modal = document.getElementById('lg-share-modal');
    if (!urlInp || !qrBox || !modal) return;
    var base = window.location.href.split('#')[0];
    var renderUrl = function (tok) {
      var url = base + '#aula=' + tok;
      urlInp.value = url;
      qrBox.innerHTML = '';
      if (global.CFIS_QR && typeof global.CFIS_QR.renderCanvas === 'function' && url.length <= 260) {
        var qCanvas = document.createElement('canvas');
        try {
          global.CFIS_QR.renderCanvas(qCanvas, url, 200);
          qCanvas.style.borderRadius = '8px';
          qCanvas.style.border = '1px solid #e2e8f0';
          qrBox.appendChild(qCanvas);
        } catch (_) {
          qrBox.innerHTML = '<div class="lg-empty-hint">Cena longa para QR Code — copie o link comprimido abaixo ou salve em <strong>.json</strong>.</div>';
        }
      } else {
        qrBox.innerHTML = '<div class="lg-empty-hint">Link comprimido pronto (' + url.length + ' chars) — copie abaixo ou salve em <strong>.json</strong>.</div>';
      }
    };
    renderUrl(encodeSharePayloadSync(snapshotStr));
    modal.classList.add('open');
    encodeSharePayload(snapshotStr).then(renderUrl);
  }

  global.CMAT_LAB_IO = {
    WATERMARK: WATERMARK,
    encodeSharePayloadSync: encodeSharePayloadSync,
    decodeSharePayloadSync: decodeSharePayloadSync,
    encodeSharePayload: encodeSharePayload,
    decodeSharePayload: decodeSharePayload,
    saveJSON: saveJSON,
    loadJSONFile: loadJSONFile,
    buildSvgString: buildSvgString,
    exportSVG: exportSVG,
    exportPNGHiRes: exportPNGHiRes,
    openShareModal: openShareModal
  };
})(window);
