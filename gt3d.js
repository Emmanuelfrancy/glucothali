/* © 2026 Emmanuel Francis — GlucoThali. All rights reserved. */
import * as THREE from './three.module.min.js';

(function () {
  'use strict';
  const GT3D = { hero: false, chart: null, ready: false };
  window.GT3D = GT3D;

  function hasWebGL() {
    try {
      const c = document.createElement('canvas');
      return !!(c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl'));
    } catch (e) { return false; }
  }
  const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function makeLabel(text) {
    const canvas = document.createElement('canvas');
    canvas.width = 256; canvas.height = 64;
    const ctx = canvas.getContext('2d');
    ctx.font = 'bold 40px "DM Sans", system-ui, sans-serif';
    ctx.fillStyle = '#22130F';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, 128, 32);
    const tex = new THREE.CanvasTexture(canvas);
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(1.6, 0.4, 1);
    return sp;
  }

  function sizeRenderer(renderer, canvas) {
    const w = Math.max(1, canvas.clientWidth || canvas.width || 320);
    const h = Math.max(1, canvas.clientHeight || canvas.height || 240);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    return { w, h };
  }

  function buildHero() {
    const canvas = document.getElementById('hero3d');
    if (!canvas || !hasWebGL()) return false;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true }); }
    catch (e) { return false; }
    const { w, h } = sizeRenderer(renderer, canvas);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    camera.position.set(0, 2.6, 6.2); camera.lookAt(0, 0.6, 0);
    scene.add(new THREE.AmbientLight(0xfff2dc, 0.7));
    const key = new THREE.DirectionalLight(0xffb627, 1.1); key.position.set(3, 5, 4); scene.add(key);
    const fill = new THREE.DirectionalLight(0xc8304a, 0.35); fill.position.set(-4, 2, -2); scene.add(fill);
    const root = new THREE.Group(); scene.add(root);

    const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.0, 0.18, 48), new THREE.MeshStandardMaterial({ color: 0xfff3dc, roughness: 0.35, metalness: 0.05 }));
    plate.position.y = 0; root.add(plate);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.06, 12, 48), new THREE.MeshStandardMaterial({ color: 0xf26b1d, roughness: 0.4, metalness: 0.2 }));
    rim.rotation.x = Math.PI / 2; rim.position.y = 0.09; root.add(rim);

    const bowlGeo = new THREE.CylinderGeometry(0.42, 0.34, 0.22, 24);
    const bowlMat = new THREE.MeshStandardMaterial({ color: 0xfffbf3, roughness: 0.3 });
    const bowlColors = [0x1b8a5a, 0xd98a00, 0xc8304a, 0x0e6b4f];
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const b = new THREE.Mesh(bowlGeo, bowlMat.clone());
      b.position.set(Math.cos(a) * 1.15, 0.2, Math.sin(a) * 1.15);
      b.material.color.setHex(bowlColors[i]);
      root.add(b);
    }

    const base = 95, peakRise = 39;
    const pts = [];
    for (let t = 0; t <= 180; t++) {
      const r = peakRise * Math.exp(-Math.pow((t - 45) / 28, 2));
      const v = base + r;
      const x = (t / 180) * 4.6 - 2.3;
      const y = 0.6 + (v - 60) * 0.025;
      const z = Math.sin(t / 30) * 0.05;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 120, 0.09, 12, false), new THREE.MeshStandardMaterial({ color: 0xffb627, emissive: 0xff8a2b, emissiveIntensity: 0.6, roughness: 0.25 }));
    root.add(tube);

    const gpts = pts.map(p => new THREE.Vector3(p.x, p.y - 0.35, p.z + 0.15));
    const gcurve = new THREE.CatmullRomCurve3(gpts);
    const ghost = new THREE.Mesh(new THREE.TubeGeometry(gcurve, 120, 0.05, 10, false), new THREE.MeshStandardMaterial({ color: 0x9b8b84, transparent: true, opacity: 0.55, roughness: 0.6 }));
    root.add(ghost);

    const px = (45 / 180) * 4.6 - 2.3;
    const py = 0.6 + (base + peakRise - 60) * 0.025;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.035, 12, 32), new THREE.MeshStandardMaterial({ color: 0xffb627, emissive: 0xffb627, emissiveIntensity: 0.9 }));
    ring.position.set(px, py, 0); ring.rotation.x = Math.PI / 2; root.add(ring);
    const peakDot = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 16), new THREE.MeshStandardMaterial({ color: 0xffb627, emissive: 0xffb627, emissiveIntensity: 1 }));
    peakDot.position.set(px, py, 0); root.add(peakDot);

    const orbGeo = new THREE.SphereGeometry(0.12, 16, 16);
    const orbMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffd9a8, emissiveIntensity: 0.5 });
    for (let i = 0; i < 5; i++) {
      const o = new THREE.Mesh(orbGeo, orbMat.clone());
      const a = (i / 5) * Math.PI * 2;
      o.position.set(Math.cos(a) * 2.6, 1.6 + (i % 2) * 0.6, Math.sin(a) * 2.6);
      root.add(o);
    }

    let dragging = false, lastX = 0, lastY = 0, rotX = 0.15, rotY = 0;
    canvas.style.cursor = 'grab';
    function onDown(e) { dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.style.cursor = 'grabbing'; if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId); }
    function onMove(e) {
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      rotY += dx * 0.008; rotX += dy * 0.008;
      rotX = Math.max(-0.6, Math.min(0.6, rotX));
    }
    function onUp() { dragging = false; canvas.style.cursor = 'grab'; }
    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    let raf = null, visible = true;
    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible && raf === null) loop();
      if (!visible && raf !== null) { cancelAnimationFrame(raf); raf = null; }
    }, { threshold: 0.05 });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      const { w: nw, h: nh } = sizeRenderer(renderer, canvas);
      camera.aspect = nw / nh; camera.updateProjectionMatrix();
    });
    ro.observe(canvas);

    let t0 = performance.now();
    function loop() {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const dt = (performance.now() - t0) / 1000; t0 = performance.now();
      if (!dragging && !reduced) rotY += dt * 0.18;
      root.rotation.y = rotY; root.rotation.x = rotX;
      if (!reduced) ring.scale.setScalar(1 + Math.sin(performance.now() / 600) * 0.12);
      renderer.render(scene, camera);
    }
    loop();
    GT3D.hero = true;
    return true;
  }

  function buildChart() {
    const canvas = document.getElementById('chart3dCanvas');
    const wrap = document.getElementById('chart3d');
    if (!canvas || !wrap || !hasWebGL()) return null;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true }); }
    catch (e) { return null; }
    const { w, h } = sizeRenderer(renderer, canvas);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    camera.position.set(0, 4.2, 9.5); camera.lookAt(0, 1.6, 0);
    scene.add(new THREE.AmbientLight(0xfff2dc, 0.6));
    const key = new THREE.DirectionalLight(0xffb627, 0.9); key.position.set(4, 6, 5); scene.add(key);

    const grid = new THREE.GridHelper(18, 18, 0x75615a, 0x75615a);
    grid.material.opacity = 0.18; grid.material.transparent = true;
    grid.position.y = 0; scene.add(grid);

    const zones = [
      { from: 0, to: 140, color: 0x1b8a5a, opacity: 0.08 },
      { from: 140, to: 180, color: 0xd98a00, opacity: 0.10 },
      { from: 180, to: 260, color: 0xd33a2c, opacity: 0.09 }
    ];
    zones.forEach(z => {
      const h0 = (z.from - 60) * 0.05;
      const h1 = (z.to - 60) * 0.05;
      const geo = new THREE.PlaneGeometry(18, Math.max(0.01, h1 - h0));
      const mat = new THREE.MeshBasicMaterial({ color: z.color, transparent: true, opacity: z.opacity, side: THREE.DoubleSide, depthWrite: false });
      const m = new THREE.Mesh(geo, mat);
      m.position.set(0, (h0 + h1) / 2, -4);
      scene.add(m);
    });

    const dyn = new THREE.Group(); scene.add(dyn);

    let rotY = 0, rotX = 0.25, dragging = false, lastX = 0, lastY = 0, autoSpin = !reduced;
    canvas.style.cursor = 'grab';
    function onDown(e) { dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.style.cursor = 'grabbing'; autoSpin = false; if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId); }
    function onMove(e) {
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      rotY += dx * 0.008; rotX += dy * 0.008;
      rotX = Math.max(-0.9, Math.min(0.9, rotX));
    }
    function onUp() { dragging = false; canvas.style.cursor = 'grab'; }
    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    canvas.addEventListener('dblclick', () => { rotX = 0.25; rotY = 0; autoSpin = !reduced; });

    function clearDyn() {
      while (dyn.children.length) {
        const o = dyn.children.pop();
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          if (Array.isArray(o.material)) o.material.forEach(m => m.dispose && m.dispose());
          else if (o.material.dispose) o.material.dispose();
        }
      }
    }

    function render(cur, base, showBase) {
      clearDyn();
      if (!cur || cur.peakRise < 0.5) return;
      const pts = [];
      for (let t = 0; t <= 180; t++) {
        const v = cur.curve[t];
        const x = (t / 180) * 18 - 9;
        const y = (v - 60) * 0.05;
        pts.push(new THREE.Vector3(x, y, 0));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 180, 0.12, 12, false), new THREE.MeshStandardMaterial({ color: 0xffb627, emissive: 0xff8a2b, emissiveIntensity: 0.5, roughness: 0.3 }));
      dyn.add(tube);

      const baseY = (cur.baseline - 60) * 0.05;
      const shape = new THREE.Shape();
      shape.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i].x, pts[i].y);
      for (let i = pts.length - 1; i >= 0; i--) shape.lineTo(pts[i].x, baseY);
      shape.closePath();
      const curtain = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({ color: 0xf26b1d, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false }));
      curtain.position.z = -0.01;
      dyn.add(curtain);

      const fpts = [new THREE.Vector3(-9, baseY, 0), new THREE.Vector3(9, baseY, 0)];
      const fgeo = new THREE.BufferGeometry().setFromPoints(fpts);
      const fline = new THREE.Line(fgeo, new THREE.LineDashedMaterial({ color: 0x22130f, dashSize: 0.2, gapSize: 0.15, opacity: 0.5, transparent: true }));
      fline.computeLineDistances();
      dyn.add(fline);

      if (showBase && base) {
        const bpts = [];
        for (let t = 0; t <= 180; t++) {
          const v = base.curve[t];
          bpts.push(new THREE.Vector3((t / 180) * 18 - 9, (v - 60) * 0.05, 0.15));
        }
        const bgeo = new THREE.BufferGeometry().setFromPoints(bpts);
        const bline = new THREE.Line(bgeo, new THREE.LineDashedMaterial({ color: 0x9b8b84, dashSize: 0.25, gapSize: 0.18, opacity: 0.85, transparent: true }));
        bline.computeLineDistances();
        dyn.add(bline);
      }

      const pIdx = cur.peakTime;
      const pX = (pIdx / 180) * 18 - 9;
      const pY = (cur.peakValue - 60) * 0.05;
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 16), new THREE.MeshStandardMaterial({ color: 0xffb627, emissive: 0xffb627, emissiveIntensity: 1 }));
      sphere.position.set(pX, pY, 0); dyn.add(sphere);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.04, 12, 32), new THREE.MeshStandardMaterial({ color: 0xffb627, emissive: 0xffb627, emissiveIntensity: 0.8, transparent: true, opacity: 0.7 }));
      ring.position.set(pX, pY, 0); ring.rotation.x = Math.PI / 2; dyn.add(ring);

      const nowLbl = makeLabel('now');
      nowLbl.position.set(-9, -0.6, 0); dyn.add(nowLbl);
      const endLbl = makeLabel('180 min');
      endLbl.position.set(9, -0.6, 0); dyn.add(endLbl);
      const peakLbl = makeLabel('+' + Math.round(cur.peakRise));
      peakLbl.position.set(pX, pY + 0.9, 0); dyn.add(peakLbl);
    }

    function setVisible(v) { if (wrap) wrap.hidden = !v; }
    function resetView() { rotX = 0.25; rotY = 0; autoSpin = !reduced; }

    let raf = null, visible = true;
    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible && raf === null) loop();
      if (!visible && raf !== null) { cancelAnimationFrame(raf); raf = null; }
    }, { threshold: 0.05 });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      const { w: nw, h: nh } = sizeRenderer(renderer, canvas);
      camera.aspect = nw / nh; camera.updateProjectionMatrix();
    });
    ro.observe(canvas);

    let t0 = performance.now();
    function loop() {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const dt = (performance.now() - t0) / 1000; t0 = performance.now();
      if (autoSpin && !dragging && !reduced) rotY += dt * 0.25;
      dyn.rotation.y = rotY; dyn.rotation.x = rotX;
      renderer.render(scene, camera);
    }
    loop();

    const ctrl = { canvas, render, setVisible, resetView, dispose: () => { io.disconnect(); ro.disconnect(); } };
    GT3D.chart = ctrl;
    GT3D.updateChart = (cur, base, showBase) => ctrl.render(cur, base, showBase);
    GT3D.setChartVisible = (v) => ctrl.setVisible(v);
    GT3D.resetChart = () => ctrl.resetView();
    return ctrl;
  }

  function init() {
    try { buildHero(); } catch (e) { console.warn('hero 3d failed', e); }
    try { buildChart(); } catch (e) { console.warn('chart 3d failed', e); }
    GT3D.ready = true;
    try { window.dispatchEvent(new CustomEvent('gt3d-ready', { detail: { hero: GT3D.hero, chart: !!GT3D.chart } })); }
    catch (e) { window.dispatchEvent(new Event('gt3d-ready')); }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    setTimeout(init, 0);
  }
})();
