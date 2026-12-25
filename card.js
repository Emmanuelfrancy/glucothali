/* © 2026 Emmanuel Francis — GlucoThali. All rights reserved. Do not copy or reuse without written permission. Contact: emmanuelfrancis2909@gmail.com */
/* GlucoThali — share card renderer (Canvas 2D) */
(function () {
  const SERIF = '"Fraunces", Georgia, "Times New Roman", serif';
  const SANS = '"DM Sans", system-ui, "Segoe UI", sans-serif';
  const DARK_RATING = { low:'#6FE3A8', medium:'#FFC24A', high:'#FF7A6B' };
  const CREAM = '#FFF6E6';
  const HEADLINE = {
    low: 'Gentle on your sugar.', medium: 'A clear wave. Worth a tweak.', high: 'A big surge. Swap something.'
  };

  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }
  function setFont(ctx, weight, size, family, style) {
    ctx.font = (style ? style + ' ' : '') + weight + ' ' + size + 'px ' + family;
  }
  function text(ctx, str, x, y, weight, size, family, color, align, style, maxW) {
    setFont(ctx, weight, size, family, style);
    ctx.fillStyle = color || CREAM;
    ctx.textAlign = align || 'left';
    ctx.textBaseline = 'alphabetic';
    if (maxW) ctx.fillText(str, x, y, maxW); else ctx.fillText(str, x, y);
  }
  /* Word-wrap, returns the lines used. Truncates with … if it runs past maxLines. */
  function wrap(ctx, str, maxWidth, maxLines) {
    const words = String(str).split(/\s+/);
    const lines = [];
    let line = '';
    for (let i = 0; i < words.length; i++) {
      const test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width <= maxWidth || !line) { line = test; }
      else { lines.push(line); line = words[i]; }
    }
    if (line) lines.push(line);
    if (lines.length > maxLines) {
      const cut = lines.slice(0, maxLines);
      let last = cut[maxLines - 1];
      while (last.length > 1 && ctx.measureText(last + '…').width > maxWidth) last = last.slice(0, -1);
      cut[maxLines - 1] = last.replace(/[\s,]+$/, '') + '…';
      return cut;
    }
    return lines;
  }

  function drawLogo(ctx, cx, cy, r) {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = '#F26B1D'; ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, r * 0.66, 0, Math.PI * 2); ctx.fillStyle = '#FFF3DC'; ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.58, cy + r * 0.16);
    ctx.bezierCurveTo(cx - r * 0.34, cy + r * 0.06, cx - r * 0.26, cy - r * 0.44, cx, cy - r * 0.44);
    ctx.bezierCurveTo(cx + r * 0.26, cy - r * 0.44, cx + r * 0.34, cy + r * 0.06, cx + r * 0.58, cy + r * 0.16);
    ctx.strokeStyle = '#C8304A'; ctx.lineWidth = r * 0.18; ctx.lineCap = 'round'; ctx.stroke();
  }

  function background(ctx, W, H, scale) {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#2A101B'); g.addColorStop(0.55, '#1F0C14'); g.addColorStop(1, '#170910');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    let rg = ctx.createRadialGradient(W * 0.98, H * 0.02, 0, W * 0.98, H * 0.02, W * 0.72);
    rg.addColorStop(0, 'rgba(242,107,29,.42)'); rg.addColorStop(0.5, 'rgba(200,48,74,.16)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
    rg = ctx.createRadialGradient(W * 0.02, H * 1.0, 0, W * 0.02, H * 1.0, W * 0.7);
    rg.addColorStop(0, 'rgba(200,48,74,.32)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

    // thali rings
    ctx.save();
    ctx.strokeStyle = 'rgba(255,246,230,.12)'; ctx.lineWidth = 2 * scale;
    for (let i = 0; i < 3; i++) {
      ctx.setLineDash(i === 1 ? [10 * scale, 12 * scale] : []);
      ctx.beginPath();
      ctx.arc(W * 0.94, H * 0.06, (150 + i * 78) * scale, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
    // soft dot texture
    ctx.fillStyle = 'rgba(255,246,230,.05)';
    for (let i = 0; i < 70; i++) {
      const x = (i * 197.3) % W, y = (i * 331.7 + 40) % H;
      ctx.beginPath(); ctx.arc(x, y, 1.6 * scale, 0, Math.PI * 2); ctx.fill();
    }
  }

  /* Chart panel drawn into the rect (x, y, w, h). */
  function chartPanel(ctx, x, y, w, h, data, scale) {
    const cur = data.cur, base = data.base;
    const showBase = data.activeCount > 0 && Math.abs(base.peakRise - cur.peakRise) > 0.6;

    roundRect(ctx, x, y, w, h, 34 * scale);
    ctx.fillStyle = 'rgba(255,246,230,.065)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,246,230,.14)'; ctx.lineWidth = 2 * scale; ctx.stroke();

    const padL = 88 * scale, padR = 38 * scale, padT = 58 * scale, padB = 62 * scale;
    const px = x + padL, py = y + padT, pw = w - padL - padR, ph = h - padT - padB;

    let maxVal = 0;
    for (let i = 0; i <= 180; i++) maxVal = Math.max(maxVal, cur.curve[i], showBase ? base.curve[i] : 0);
    const yMin = 60;
    const yMax = Math.max(200, Math.ceil((maxVal + 24) / 20) * 20);
    const X = (t) => px + (t / 180) * pw;
    const Y = (v) => py + ph - ((v - yMin) / (yMax - yMin)) * ph;

    // bands
    const bands = [[yMin, 140, 'rgba(60,190,130,.10)'], [140, 180, 'rgba(255,182,39,.08)'], [180, yMax, 'rgba(230,80,60,.10)']];
    bands.forEach(([a, b, col]) => {
      const top = Y(Math.min(b, yMax)), bottom = Y(Math.max(a, yMin));
      if (bottom > top) { ctx.fillStyle = col; ctx.fillRect(px, Math.max(py, top), pw, Math.min(py + ph, bottom) - Math.max(py, top)); }
    });

    // horizontal grid + y labels
    const yTicks = [80, 120, 140, 180, 220].filter(v => v > yMin && v <= yMax);
    ctx.lineWidth = 1.5 * scale;
    yTicks.forEach(v => {
      ctx.strokeStyle = v === 140 || v === 180 ? 'rgba(255,246,230,.2)' : 'rgba(255,246,230,.09)';
      ctx.setLineDash(v === 140 ? [6 * scale, 6 * scale] : []);
      ctx.beginPath(); ctx.moveTo(px, Y(v)); ctx.lineTo(px + pw, Y(v)); ctx.stroke();
      text(ctx, String(v), px - 14 * scale, Y(v) + 7 * scale, 500, 21 * scale, SANS, 'rgba(255,246,230,.48)', 'right');
    });
    ctx.setLineDash([]);

    // x ticks (wider spacing on narrow / wide-format panels so labels never collide)
    const dense = pw < 560 * scale;
    const ticks = dense ? [0, 60, 120, 180] : [0, 30, 60, 90, 120, 150, 180];
    const tickLabel = (t) => t === 0 ? 'now' : dense ? (t === 60 ? '1 hr' : t === 120 ? '2 hrs' : '3 hrs') : t + 'm';
    ticks.forEach(t => {
      ctx.strokeStyle = 'rgba(255,246,230,.08)'; ctx.lineWidth = 1.5 * scale;
      ctx.beginPath(); ctx.moveTo(X(t), py); ctx.lineTo(X(t), py + ph); ctx.stroke();
      text(ctx, tickLabel(t), X(t), py + ph + 36 * scale, 500, 21 * scale, SANS, 'rgba(255,246,230,.52)', 'center');
    });

    // baseline (fasting) dotted line
    ctx.strokeStyle = 'rgba(255,246,230,.35)'; ctx.lineWidth = 2 * scale; ctx.setLineDash([3 * scale, 7 * scale]);
    ctx.beginPath(); ctx.moveTo(px, Y(cur.baseline)); ctx.lineTo(px + pw, Y(cur.baseline)); ctx.stroke();
    ctx.setLineDash([]);
    text(ctx, 'before meal ' + cur.baseline, px + pw - 6 * scale, Math.min(py + ph - 8 * scale, Y(cur.baseline) + 26 * scale), 600, 19 * scale, SANS, 'rgba(255,246,230,.55)', 'right');

    function pathFor(curve) {
      ctx.beginPath();
      for (let t = 0; t <= 180; t += 2) {
        const cx = X(t), cy = Y(curve[t]);
        if (t === 0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
      }
    }
    // area
    pathFor(cur.curve);
    ctx.lineTo(X(180), py + ph); ctx.lineTo(X(0), py + ph); ctx.closePath();
    const ag = ctx.createLinearGradient(0, py, 0, py + ph);
    ag.addColorStop(0, 'rgba(255,182,39,.46)'); ag.addColorStop(0.55, 'rgba(242,107,29,.16)'); ag.addColorStop(1, 'rgba(242,107,29,0)');
    ctx.fillStyle = ag; ctx.fill();

    // before-swaps curve
    if (showBase) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,246,230,.42)'; ctx.lineWidth = 3.5 * scale; ctx.setLineDash([11 * scale, 10 * scale]); ctx.lineCap = 'round';
      pathFor(base.curve); ctx.stroke();
      ctx.restore();
    }

    // current curve
    const sg = ctx.createLinearGradient(px, 0, px + pw, 0);
    sg.addColorStop(0, '#FFD166'); sg.addColorStop(0.6, '#FFA02E'); sg.addColorStop(1, '#FF6B2C');
    ctx.save();
    ctx.strokeStyle = sg; ctx.lineWidth = 8 * scale; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(255,150,40,.5)'; ctx.shadowBlur = 18 * scale;
    pathFor(cur.curve); ctx.stroke();
    ctx.restore();

    // peak marker + value pill
    const pxx = X(cur.peakTime), pyy = Y(cur.peakValue);
    ctx.beginPath(); ctx.arc(pxx, pyy, 25 * scale, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,182,39,.22)'; ctx.fill();
    ctx.beginPath(); ctx.arc(pxx, pyy, 11 * scale, 0, Math.PI * 2); ctx.fillStyle = '#FFD166'; ctx.fill();
    ctx.lineWidth = 4 * scale; ctx.strokeStyle = '#2a101c'; ctx.stroke();

    const label = '+' + Math.round(cur.peakRise) + ' mg/dL';
    setFont(ctx, 700, 24 * scale, SANS);
    const tw = ctx.measureText(label).width + 28 * scale;
    let lx = pxx - tw / 2;
    lx = Math.max(px + 4 * scale, Math.min(px + pw - tw - 4 * scale, lx));
    let ly = pyy - 44 * scale - 34 * scale;
    ly = Math.max(py + 2 * scale, ly);
    roundRect(ctx, lx, ly, tw, 44 * scale, 22 * scale);
    ctx.fillStyle = '#FFB627'; ctx.fill();
    text(ctx, label, lx + tw / 2, ly + 31 * scale, 700, 24 * scale, SANS, '#22130F', 'center');

    // legend
    const legY = py + ph + 36 * scale;
    // (uses the same row as x labels on the right side, so keep it empty — legend sits outside instead)
  }

  function footer(ctx, W, H, scale, dark) {
    const y = H - 46 * scale;
    ctx.strokeStyle = 'rgba(255,246,230,.12)'; ctx.lineWidth = 1.5 * scale;
    ctx.beginPath(); ctx.moveTo(56 * scale, y - 30 * scale); ctx.lineTo(W - 56 * scale, y - 30 * scale); ctx.stroke();
    text(ctx, 'Educational estimate · not medical advice', 60 * scale, y, 500, 21 * scale, SANS, 'rgba(255,246,230,.5)', 'left');
    text(ctx, 'GlucoThali', W - 60 * scale, y, 800, 23 * scale, SERIF, 'rgba(255,246,230,.8)', 'right');
  }

  /* ---------- portrait 1080 x 1350 ---------- */
  function drawPortrait(ctx, W, H, data, scale) {
    background(ctx, W, H, scale);
    const pad = 72 * scale;
    const maxW = W - pad * 2;

    // header
    drawLogo(ctx, pad + 26 * scale, 90 * scale, 26 * scale);
    text(ctx, 'GlucoThali', pad + 66 * scale, 101 * scale, 800, 35 * scale, SERIF, CREAM);
    if (data.author) {
      setFont(ctx, 800, 35 * scale, SERIF);
      const brandW = ctx.measureText('GlucoThali').width;
      text(ctx, 'by ' + data.author, pad + 66 * scale + brandW + 14 * scale, 100 * scale, 500, 21 * scale, SANS, 'rgba(255,246,230,.62)');
    }
    setFont(ctx, 700, 21 * scale, SANS);
    const tag = 'SUGAR REPORT';
    const tagW = ctx.measureText(tag).width + 34 * scale;
    roundRect(ctx, W - pad - tagW, 70 * scale, tagW, 42 * scale, 21 * scale);
    ctx.fillStyle = 'rgba(255,246,230,.12)'; ctx.fill();
    text(ctx, tag, W - pad - tagW / 2, 98 * scale, 700, 21 * scale, SANS, '#FFD9A8', 'center');

    // meal title
    setFont(ctx, 800, 84 * scale, SERIF);
    const titleLines = wrap(ctx, data.title, maxW, 2);
    let y = 208 * scale;
    titleLines.forEach((ln, i) => text(ctx, ln, pad, y + i * 90 * scale, 800, 84 * scale, SERIF, CREAM));
    y += (titleLines.length - 1) * 90 * scale;

    // subtitle
    y += 46 * scale;
    text(ctx, data.sub, pad, y, 500, 27 * scale, SANS, 'rgba(255,246,230,.66)', 'left', null, maxW);

    // rating + big peak number (label shrinks so it never touches the number)
    y += 96 * scale;
    const rc = DARK_RATING[data.cur.rating.key] || '#FFC24A';
    const big = '+' + Math.round(data.cur.peakRise);
    setFont(ctx, 900, 118 * scale, SERIF);
    const bigW = ctx.measureText(big).width;
    setFont(ctx, 600, 23 * scale, SANS);
    const riseW = ctx.measureText('peak rise').width;
    setFont(ctx, 700, 26 * scale, SANS);
    const unitW = ctx.measureText('mg/dL').width;
    const blockW = bigW + 14 * scale + Math.max(riseW, unitW);
    const labelText = data.cur.rating.label.toUpperCase();
    let labelSize = 64 * scale;
    const availLabelW = W - pad * 2 - blockW - 24 * scale - 66 * scale;
    setFont(ctx, 900, labelSize, SERIF);
    while (labelSize > 38 * scale && ctx.measureText(labelText).width > availLabelW) {
      labelSize -= 2 * scale;
      setFont(ctx, 900, labelSize, SERIF);
    }
    text(ctx, data.cur.rating.emoji, pad, y, 600, 46 * scale, SANS, CREAM);
    text(ctx, labelText, pad + 66 * scale, y, 900, labelSize, SERIF, rc);
    // big number right aligned
    text(ctx, big, W - pad, y + 4 * scale, 900, 118 * scale, SERIF, '#FFB627', 'right');
    text(ctx, 'mg/dL', W - pad - bigW - 14 * scale, y, 700, 26 * scale, SANS, 'rgba(255,246,230,.7)', 'right');
    text(ctx, 'peak rise', W - pad - bigW - 14 * scale, y - 36 * scale, 600, 23 * scale, SANS, 'rgba(255,246,230,.6)', 'right');

    y += 46 * scale;
    text(ctx, HEADLINE[data.cur.rating.key] || '', pad, y, 500, 27 * scale, SANS, 'rgba(255,246,230,.72)', 'left');
    const sub2 = '≈ ' + data.kcal + ' kcal  ·  peaks at ' + data.cur.peakTime + ' min  ·  after 2 hrs: ' + data.cur.at120 + ' mg/dL';
    y += 38 * scale;
    text(ctx, sub2, pad, y, 500, 25 * scale, SANS, 'rgba(255,246,230,.55)', 'left');

    // chart
    const panelTop = y + 40 * scale;
    const footerTop = H - 116 * scale;
    const foodsBlockH = 116 * scale;
    const panelH = footerTop - foodsBlockH - panelTop - 8 * scale;
    chartPanel(ctx, 48 * scale, panelTop, W - 96 * scale, panelH, data, scale);

    // what was on the plate
    let fy = panelTop + panelH + 52 * scale;
    setFont(ctx, 600, 28 * scale, SANS);
    const foodLines = wrap(ctx, data.foodsLine, W - 120 * scale, 2);
    foodLines.forEach((ln, i) => text(ctx, ln, pad, fy + i * 38 * scale, 600, 28 * scale, SANS, 'rgba(255,246,230,.9)'));
    fy += (foodLines.length - 1) * 38 * scale;

    // swaps line
    fy += 40 * scale;
    if (data.activeCount > 0) {
      const sign = data.savedPct > 0 ? '−' : '+';
      const msg = '✓ ' + data.activeCount + (data.activeCount === 1 ? ' smart swap' : ' smart swaps') + ' applied  ·  peak ' + sign + Math.abs(data.savedPct) + '%  ·  ' + data.cur.rating.label.toLowerCase();
      text(ctx, msg, pad, fy, 700, 27 * scale, SANS, '#8CE6B8', 'left', null, maxW);
    } else {
      text(ctx, 'No swaps yet. Tap “Swap it” and flatten this curve.', pad, fy, 500, 26 * scale, SANS, 'rgba(255,246,230,.55)', 'left', null, maxW);
    }

    footer(ctx, W, H, scale);
  }

  /* ---------- wide 1200 x 630 ---------- */
  function drawWide(ctx, W, H, data, scale) {
    background(ctx, W, H, scale);
    const pad = 54 * scale;

    drawLogo(ctx, pad + 22 * scale, 66 * scale, 22 * scale);
    text(ctx, 'GlucoThali', pad + 56 * scale, 75 * scale, 800, 29 * scale, SERIF, CREAM);
    if (data.author) {
      setFont(ctx, 800, 29 * scale, SERIF);
      const brandW = ctx.measureText('GlucoThali').width;
      text(ctx, 'by ' + data.author, pad + 56 * scale + brandW + 12 * scale, 74 * scale, 500, 18 * scale, SANS, 'rgba(255,246,230,.62)');
    }
    text(ctx, 'SUGAR REPORT', W - pad, 74 * scale, 700, 19 * scale, SANS, '#FFD9A8', 'right');

    // right chart panel
    const cx = 620 * scale, cy = 104 * scale, cw = W - cx - pad, ch = 432 * scale;
    chartPanel(ctx, cx, cy, cw, ch, data, scale);

    // left column — laid out top to bottom so 1-line and 2-line titles both fit cleanly
    const leftW = cx - pad - 24 * scale;
    const TITLE = 60 * scale, LH = 64 * scale;
    setFont(ctx, 800, TITLE, SERIF);
    const titleLines = wrap(ctx, data.title, leftW, 2);
    let y = 156 * scale;
    titleLines.forEach((ln, i) => text(ctx, ln, pad, y + i * LH, 800, TITLE, SERIF, CREAM));
    y += (titleLines.length - 1) * LH;

    y += 38 * scale;
    text(ctx, data.sub, pad, y, 500, 21 * scale, SANS, 'rgba(255,246,230,.66)', 'left', null, leftW);

    y += 64 * scale;
    const rc = DARK_RATING[data.cur.rating.key] || '#FFC24A';
    text(ctx, data.cur.rating.emoji, pad, y, 600, 34 * scale, SANS, CREAM);
    text(ctx, data.cur.rating.label.toUpperCase(), pad + 48 * scale, y, 900, 44 * scale, SERIF, rc);
    y += 36 * scale;
    text(ctx, '+' + Math.round(data.cur.peakRise) + ' mg/dL peak at ' + data.cur.peakTime + ' min', pad, y, 600, 22 * scale, SANS, 'rgba(255,246,230,.72)');
    y += 30 * scale;
    text(ctx, 'after 2 hrs: ' + data.cur.at120 + ' mg/dL  ·  ≈ ' + data.kcal + ' kcal', pad, y, 500, 20 * scale, SANS, 'rgba(255,246,230,.55)');

    // foods + swaps (one line each, truncated if long)
    y += 44 * scale;
    setFont(ctx, 600, 20 * scale, SANS);
    const foodsOne = wrap(ctx, data.foodsLine, leftW, 1)[0] || '';
    text(ctx, foodsOne, pad, y, 600, 20 * scale, SANS, 'rgba(255,246,230,.88)');
    y += 30 * scale;
    if (data.activeCount > 0) {
      const sign = data.savedPct > 0 ? '−' : '+';
      const swapLine = '✓ ' + data.activeCount + ' smart swap' + (data.activeCount === 1 ? '' : 's') + '  ·  peak ' + sign + Math.abs(data.savedPct) + '%';
      text(ctx, swapLine, pad, y, 700, 21 * scale, SANS, '#8CE6B8', 'left', null, leftW);
    } else {
      text(ctx, 'No swaps yet. Tap “Swap it” and flatten this curve.', pad, y, 500, 20 * scale, SANS, 'rgba(255,246,230,.55)', 'left', null, leftW);
    }

    text(ctx, 'Educational estimate · not medical advice', pad, H - 34 * scale, 500, 16 * scale, SANS, 'rgba(255,246,230,.45)', 'left');
    text(ctx, 'GlucoThali', W - pad, H - 34 * scale, 800, 18 * scale, SERIF, 'rgba(255,246,230,.75)', 'right');
  }

  function draw(canvas, data) {
    const wide = data.format === 'wide';
    const W = wide ? 1200 : 1080;
    const H = wide ? 630 : 1350;
    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;
    const ctx = canvas.getContext('2d');
    const scale = W / 1080;
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    if (wide) drawWide(ctx, W, H, data, scale); else drawPortrait(ctx, W, H, data, scale);
    ctx.restore();
  }

  window.GT_CARD = { draw };
})();
