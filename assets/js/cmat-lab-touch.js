/* =========================================================================
   CMAT — Lab Gráfico CMAT (Interação: Ponteiro, Toque, Pinça & Trackpad)
   100% offline • Padrão IIFE (compatível com file://, HTTP e PWA)
   ========================================================================= */
(function (global) {
  'use strict';

  function mount(api) {
    var stage = api.stage;
    var P = api.P;
    var G = api.G;
    var activePointers = {};
    var dragState = null;

    function stagePos(ev) {
      var r = stage.getBoundingClientRect();
      return { x: ev.clientX - r.left, y: ev.clientY - r.top };
    }

    stage.addEventListener('pointerdown', function (ev) {
      if (ev.target.closest('.lg-zoom-dock,.lg-axis-pills,.lg-sidebar-toggle,.lg-kbd-fab,.lg-desmos-kbd,.lg-alg-view,.lg-canvas-3d,.lg-active-tool-pill,.lg-grid-popover,.lg-export-menu')) return;
      var vp = api.getVp();
      var ui = api.getUi();
      ui.openColorId = null;
      stage.setPointerCapture(ev.pointerId);
      var pos = stagePos(ev);
      activePointers[ev.pointerId] = pos;

      var ids = Object.keys(activePointers);
      if (ids.length === 2) {
        var a = activePointers[ids[0]], b = activePointers[ids[1]];
        dragState = {
          kind: 'pinch',
          dist: Math.max(10, Math.hypot(b.x - a.x, b.y - a.y)),
          midX: (a.x + b.x) * 0.5,
          midY: (a.y + b.y) * 0.5
        };
        return;
      }

      var w = vp.s2w(pos.x, pos.y);
      var panMode = api.isSpaceDown() || ev.button === 1;

      if (panMode) {
        dragState = { kind: 'pan', lastX: pos.x, lastY: pos.y, moved: false };
        stage.style.cursor = 'grabbing';
        return;
      }

      if (ui.tool === 'move') {
        var isTouchDown = ev.pointerType === 'touch';
        var hitNot = vp.hitTestNotable(pos.x, pos.y, isTouchDown ? 26 : 16);
        if (hitNot) {
          vp.data.selectedNotable = hitNot;
          vp.requestRender();
          return;
        }
        var hitPt = vp.hitTestPoint(pos.x, pos.y, isTouchDown ? 22 : undefined);
        if (hitPt && (hitPt.type === 'point' || hitPt.type === 'point_on_object')) {
          dragState = { kind: 'point', point: hitPt, moved: false };
          stage.style.cursor = 'grabbing';
          return;
        }
        dragState = {
          kind: 'pan',
          lastX: pos.x,
          lastY: pos.y,
          moved: false,
          downPos: pos,
          tapTol: isTouchDown ? 10 : 4,
          pointerType: ev.pointerType || 'mouse'
        };
        stage.style.cursor = 'grabbing';
      } else {
        api.handleToolClick(pos.x, pos.y, w.x, w.y);
      }
    });

    stage.addEventListener('pointermove', function (ev) {
      var vp = api.getVp();
      var ui = api.getUi();
      var state = api.getState();
      var pos = stagePos(ev);
      var w = vp.s2w(pos.x, pos.y);
      var coordsEl = document.getElementById('lg-cursor-coords');
      if (coordsEl) {
        coordsEl.textContent = '(' + P.fmtNum(w.x, 2) + '; ' + P.fmtNum(w.y, 2) + ')';
      }

      if (activePointers[ev.pointerId]) activePointers[ev.pointerId] = pos;

      if (dragState && dragState.kind === 'pinch') {
        var ids = Object.keys(activePointers);
        if (ids.length === 2) {
          var a = activePointers[ids[0]], b = activePointers[ids[1]];
          var nd = Math.max(10, Math.hypot(b.x - a.x, b.y - a.y));
          var mx = (a.x + b.x) * 0.5, my = (a.y + b.y) * 0.5;
          var rawRatio = nd / dragState.dist;
          var smoothRatio = Math.max(0.84, Math.min(1.18, Math.pow(rawRatio, 0.85)));
          vp.zoomAt(mx, my, smoothRatio, 'both');
          vp.panBy(mx - dragState.midX, my - dragState.midY);
          dragState.dist = nd;
          dragState.midX = mx;
          dragState.midY = my;
        }
        return;
      }

      if (dragState && dragState.kind === 'point') {
        if (dragState.point.type === 'point_on_object') {
          var host = state.geometry.find(function (x) { return x.id === dragState.point.target; });
          if (host && host.computed) {
            if (host.type === 'circle' || host.type === 'circle3') {
              dragState.point.t = Math.atan2(w.y - host.computed.cy, w.x - host.computed.cx);
            } else {
              var hdx = host.computed.x2 - host.computed.x1, hdy = host.computed.y2 - host.computed.y1;
              var hl2 = hdx * hdx + hdy * hdy;
              var nt = hl2 > 1e-6 ? ((w.x - host.computed.x1) * hdx + (w.y - host.computed.y1) * hdy) / hl2 : 0.5;
              if (host.type === 'segment') nt = Math.max(0, Math.min(1, nt));
              dragState.point.t = nt;
            }
          }
        } else {
          var sn = vp.snapCoord(w.x, w.y, false);
          dragState.point.x = sn.x;
          dragState.point.y = sn.y;
        }
        dragState.moved = true;
        G.recompute(state.geometry);
        api.refreshGeomLatexFast();
        vp.requestRender();
        return;
      }

      if (dragState && dragState.kind === 'pan') {
        var dx = pos.x - dragState.lastX;
        var dy = pos.y - dragState.lastY;
        var totalMove = dragState.downPos ? Math.hypot(pos.x - dragState.downPos.x, pos.y - dragState.downPos.y) : Math.hypot(dx, dy);
        if (totalMove > (dragState.tapTol || 4)) dragState.moved = true;
        if (dragState.moved) {
          dragState.lastX = pos.x;
          dragState.lastY = pos.y;
          vp.panBy(dx, dy);
        }
        return;
      }

      // Hover feedback (desktop)
      var hp = vp.hitTestPoint(pos.x, pos.y);
      vp.data.hoverPointId = hp ? hp.id : null;
      var hn = vp.hitTestNotable(pos.x, pos.y, 15);
      vp.data.hoveredNotable = hn || null;
      if (ui.tool === 'move') {
        var hcHover = hn || hp || vp.hitTestCurve(pos.x, pos.y, 12);
        stage.style.cursor = hcHover ? 'pointer' : 'grab';
      }
      if (ui.tool !== 'move' && ui.pendingIds.length) {
        vp.data.previewWorld = vp.snapCoord(w.x, w.y, false);
      } else {
        vp.data.previewWorld = null;
      }
      var hg = (ui.tool === 'intersection' || ui.tool === 'measure' || ui.tool === 'parallel' || ui.tool === 'perpendicular')
        ? vp.hitTestGeom(pos.x, pos.y, 14) : null;
      vp.data.hoverGeomId = hg ? hg.id : null;
      vp.requestRender();
    });

    var endPointer = function (ev) {
      var vp = api.getVp();
      var ui = api.getUi();
      delete activePointers[ev.pointerId];
      if (dragState) {
        if (dragState.kind === 'point' && dragState.moved) {
          api.renderGeometryList();
          api.pushHistory();
        } else if (dragState.kind === 'pan' && !dragState.moved && dragState.downPos) {
          var p = dragState.downPos;
          var isTouchTap = dragState.pointerType === 'touch';
          var hitNotTap = vp.hitTestNotable(p.x, p.y, isTouchTap ? 28 : 16);
          if (hitNotTap) {
            vp.data.selectedNotable = hitNotTap;
            vp.requestRender();
          } else {
            var hitCurve = vp.hitTestCurve(p.x, p.y, isTouchTap ? 24 : 15);
            ui.selectedCurveId = hitCurve ? hitCurve.id : null;
            vp.data.selectedCurveId = ui.selectedCurveId;
            vp.data.selectedNotable = null;
            api.recomputeNotablePoints();
            api.renderExpressions();
            vp.requestRender();
          }
        } else if (dragState.kind === 'pan' && dragState.moved) {
          api.recomputeNotablePoints();
          vp.requestRender();
        }
      }
      dragState = null;
      stage.style.cursor = ui.tool === 'move' ? 'grab' : 'crosshair';
    };

    stage.addEventListener('pointerup', endPointer);
    stage.addEventListener('pointercancel', endPointer);

    stage.addEventListener('wheel', function (ev) {
      var vp = api.getVp();
      var state = api.getState();
      if (state.mode === 'alg' || (ev.target && ev.target.closest('.lg-alg-view'))) return;
      ev.preventDefault();
      var pos = stagePos(ev);

      if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) {
        var clampedDelta = Math.max(-60, Math.min(60, ev.deltaY));
        var zFactor = ev.deltaMode === 0
          ? Math.exp(-clampedDelta * 0.0095)
          : (ev.deltaY < 0 ? 1.08 : 1 / 1.08);
        var mode = ev.shiftKey ? 'x' : (ev.altKey ? 'y' : 'both');
        if (mode !== 'both' && state.settings.lockAspect) {
          state.settings.lockAspect = false;
          vp.lockAspect = false;
          api.syncSettingButtons();
        }
        vp.zoomAt(pos.x, pos.y, zFactor, mode);
        return;
      }

      var looksLikeTrackpad = ev.deltaMode === 0 && (Math.abs(ev.deltaX) > 0 || Math.abs(ev.deltaY) < 40);
      if (looksLikeTrackpad) {
        vp.panBy(-ev.deltaX, -ev.deltaY);
        return;
      }

      var factor = ev.deltaY < 0 ? 1.08 : 1 / 1.08;
      vp.zoomAt(pos.x, pos.y, factor, 'both');
    }, { passive: false });
  }

  global.CMAT_LAB_TOUCH = { mount: mount };
})(window);
