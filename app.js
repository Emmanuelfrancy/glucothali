/* © 2026 Emmanuel Francis — GlucoThali. All rights reserved. Do not copy or reuse without written permission. Contact: emmanuelfrancis2909@gmail.com */
/* GlucoThali — app logic */
(function () {
  const GT = window.GT;
  const DISHES = window.GT_DISHES;
  const PRESETS = window.GT_PRESETS;
  const REGIONS = window.GT_REGIONS;
  const SAMPLE_CGM = window.GT_SAMPLE_CGM;
  const dishMap = GT.makeDishMap(DISHES);
  /* Custom foods made by the visitor. They stay in this browser only. */
  const CUSTOM_KEY = 'glucothali.custom.v1';
  const customFoods = loadCustomFoods();
  customFoods.forEach(f => addCustomToLibrary(f));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const STORAGE_KEY = 'glucothali.personal.v1';
  const PUBLIC_URL = 'https://emmanuelfrancy.github.io/glucothali/';
  const CFG = window.GT_CONFIG || {};

  const el = {
    search: $('#search'), regionChips: $('#regionChips'), dishList: $('#dishList'), presetChips: $('#presetChips'),
    trayItems: $('#trayItems'), trayTotals: $('#trayTotals'), clearTray: $('#clearTray'),
    ratingBadge: $('#ratingBadge'), metrics: $('#metrics'), chart: $('#chart'), chartWrap: $('#chartWrap'),
    tooltip: $('#tooltip'), chartLegend: $('#chartLegend'), swapList: $('#swapList'), undoSwaps: $('#undoSwaps'),
    chart3d: $('#chart3d'), chart3dCanvas: $('#chart3dCanvas'), chartModeBtn: $('#chartModeBtn'),
    resultSub: $('#resultSub'),
    canvas: $('#cardCanvas'), canvasFrame: $('#canvasFrame'),
    fastingRange: $('#fastingRange'), sensRange: $('#sensRange'), fastingVal: $('#fastingVal'), sensVal: $('#sensVal'),
    btnApplyManual: $('#btnApplyManual'), btnResetPersonal: $('#btnResetPersonal'),
    cgmFile: $('#cgmFile'), btnSampleCgm: $('#btnSampleCgm'), cgmStatus: $('#cgmStatus'), personalBanner: $('#personalBanner'),
    medChips: $('#medChips'), medNote: $('#medNote'), targetNote: $('#targetNote'),
    bodyChips: $('#bodyChips'), bodyNote: $('#bodyNote'),
    toast: $('#toast'), shareNote: $('#shareNote'), statDishes: $('#statDishes'),
    tour: $('#tour'), tourClose: $('#tourClose'), quickRow: $('#quickRow'),
    thaliBar: $('#thaliBar'), tbCount: $('#tbCount'), tbRate: $('#tbRate'), tbGo: $('#tbGo'),
    photoCamera: $('#photoCamera'), photoFile: $('#photoFile'), photoPlaceholder: $('#photoPlaceholder'),
    photoPreview: $('#photoPreview'), photoImg: $('#photoImg'), photoStatus: $('#photoStatus'), photoResult: $('#photoResult')
  };

  /* Medicine options. Medicine does not change the sugar estimate — it changes
   * the target line and the safety advice the visitor sees. */
  const MEDS = [
    { key:'none', label:'No diabetes medicine', chip:'No diabetes medicine',
      note:'Your body\'s own insulin does the work. For adults without diabetes, a 2-hour sugar reading below 140 mg/dL is a common reference (from a glucose tolerance test). That is a guide, not a diagnosis.', target:'none' },
    { key:'metformin', label:'Metformin or other tablets (not insulin or sulfonylurea)', chip:'Metformin / other tablets',
      note:'Metformin mainly lowers the sugar your liver makes, and on its own it rarely causes low blood sugar. A big, fast-carb meal can still push sugar high. To know your own response, check your glucose 1–2 hours after a meal.', target:'diabetes' },
    { key:'sulfonylurea', label:'Sulfonylurea tablets (glimepiride, gliclazide, glibenclamide)', chip:'Sulfonylurea tablets', hypo:true, target:'diabetes',
      note:'Sulfonylureas make your body release more insulin. They can cause low blood sugar, especially when a meal is smaller or later than usual. Do not change your dose based on this site.' },
    { key:'insulin', label:'Insulin', chip:'Insulin', hypo:true, target:'diabetes',
      note:'Insulin lowers your sugar. A smaller meal, a missed meal or a long walk can make low blood sugar more likely. The timing and dose of your insulin matter far more than any estimate on this site. Do not change your dose based on this site.' },
    { key:'unsure', label:'Not sure which medicine', chip:'Not sure', target:'diabetes',
      note:'If you take diabetes medicine and are not sure which type, ask your doctor or pharmacist. Some tablets (sulfonylureas) and insulin can cause low blood sugar.' }
  ];
  const MED_BY_KEY = {}; MEDS.forEach(m => { MED_BY_KEY[m.key] = m; });

  /* Body (man / woman). The response factor is only a small starting point for
   * the sugar response. Own readings and CGM uploads always win. */
  const BODIES = [
    { key:'none', chip:'Prefer not to say', resp:null,
      note:'No body setting is used. Your curve uses the typical adult: fasting 95 mg/dL and response ×1.00. If you know your own readings, add them below or upload a CGM file — they beat any average.' },
    { key:'female', chip:'Woman', resp:null,
      note:'Women can see a higher sugar rise after a meal. It can also shift with the monthly cycle, pregnancy and menopause. PCOS raises the risk of type 2 diabetes. The app does not change your sugar numbers for this. Use the tips below and your own readings.',
      tips:[
        'Eat protein, curd or salad first. Then eat the rice or roti. This slows the sugar rise.',
        'Take a 10-minute walk after the meal. Your muscles use sugar without extra insulin.',
        'On the days around your period, make the carb portion a little smaller and add a walk.',
        'After menopause the rise can grow. Keep protein at each meal and lift light weights twice a week.',
        'PCOS, thyroid trouble or planning a pregnancy? Ask your doctor about a sugar test and your targets.',
        'Upload CGM or glucometer readings from a few days. Your own numbers replace this starting point.'
      ] },
    { key:'male', chip:'Man', resp:null,
      note:'Men more often have high fasting sugar and often store fat around the organs (belly fat). That fat raises insulin resistance. The app does not change your sugar numbers for this. Use the tips below and your own readings.',
      tips:[
        'Eat protein, curd or salad first. Then eat the rice or roti.',
        'Take a 10-minute walk after the meal.',
        'Measure your rice and roti portion once. Then repeat the same portion.',
        'Lift weights 2–3 times a week. More muscle gives sugar more room to go.',
        'Belly fat raises insulin resistance. If your waist is growing, ask your doctor for a fasting sugar check.'
      ] }
  ];
  const HYPO_HTML = '<div class="med-hypo"><b>⚠️ Low blood sugar (hypo) — what to know.</b> A smaller meal, a missed meal, alcohol or extra activity can make your sugar go too low. Signs: shaky, sweaty, dizzy, confused, hungry, fast heartbeat. If your glucose is below <b>70 mg/dL (3.9 mmol/L)</b>: take <b>15 g of fast sugar</b> (3–4 glucose tablets, or 150 ml fruit juice or regular cola), wait 15 minutes, then check again. Repeat if it is still low. If someone is unconscious, cannot swallow or has a seizure: do not give food or drink. Use prescribed glucagon if there is one, and call an ambulance. Never change your medicine dose based on this site.';

  /* Photo check — an on-device food classifier (Food-101) guesses the dish.
   * Nutrition comes from this site's dish table. Photo-only dishes below cover
   * common foods that are not in the main dish library. */
  const PHOTO_LIB = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.6';
  /* Stronger Swin-Base Food-101 model (about 92% top-1). The old tiny model is the fallback. */
  const PHOTO_MODEL = 'onnx-community/swin-finetuned-food101-ONNX';
  const PHOTO_MODEL_FALLBACK = 'juan1211/pratos-convnext-tiny-food101';
  const PHOTO_EXTRA = {
    'ph-apple-pie': { name:'Apple Pie', emoji:'🥧', serving:'1 slice (125 g)', carbs:43, protein:4, fat:18, fibre:2, gi:65, sugars:24 },
    'ph-ribs': { name:'Barbecue Ribs', emoji:'🍖', serving:'1 rack portion (250 g)', carbs:12, protein:30, fat:26, fibre:1, gi:30, sugars:10 },
    'ph-steak': { name:'Grilled Steak', emoji:'🥩', serving:'1 steak (200 g)', carbs:2, protein:46, fat:24, fibre:0, gi:20, sugars:0 },
    'ph-beignets': { name:'Beignets', emoji:'🍩', serving:'3 pieces (90 g)', carbs:38, protein:5, fat:16, fibre:1, gi:70, sugars:14 },
    'ph-bread-pudding': { name:'Bread Pudding', emoji:'🍮', serving:'1 bowl (150 g)', carbs:42, protein:7, fat:12, fibre:2, gi:60, sugars:24 },
    'ph-cannoli': { name:'Cannoli', emoji:'🍰', serving:'2 pieces (100 g)', carbs:32, protein:6, fat:18, fibre:1, gi:55, sugars:20 },
    'ph-carrot-cake': { name:'Carrot Cake', emoji:'🥕', serving:'1 slice (100 g)', carbs:42, protein:4, fat:18, fibre:2, gi:60, sugars:28 },
    'ph-creme-brulee': { name:'Crème Brûlée', emoji:'🍮', serving:'1 ramekin (120 g)', carbs:28, protein:5, fat:18, fibre:0, gi:50, sugars:24 },
    'ph-ceviche': { name:'Ceviche', emoji:'🐟', serving:'1 bowl (200 g)', carbs:12, protein:20, fat:4, fibre:2, gi:35, sugars:6 },
    'ph-cheesecake': { name:'Cheesecake', emoji:'🍰', serving:'1 slice (125 g)', carbs:32, protein:6, fat:22, fibre:1, gi:55, sugars:24 },
    'ph-choc-cake': { name:'Chocolate Cake', emoji:'🍫', serving:'1 slice (100 g)', carbs:48, protein:5, fat:20, fibre:3, gi:65, sugars:36 },
    'ph-choc-mousse': { name:'Chocolate Mousse', emoji:'🍫', serving:'1 cup (120 g)', carbs:28, protein:5, fat:20, fibre:2, gi:45, sugars:24 },
    'ph-clam-chowder': { name:'Clam Chowder', emoji:'🍲', serving:'1 bowl (300 ml)', carbs:24, protein:10, fat:12, fibre:1, gi:55, sugars:4 },
    'ph-cupcake': { name:'Cupcake', emoji:'🧁', serving:'1 cupcake (80 g)', carbs:40, protein:3, fat:16, fibre:1, gi:70, sugars:28 },
    'ph-donut': { name:'Donut', emoji:'🍩', serving:'1 donut (70 g)', carbs:34, protein:4, fat:16, fibre:1, gi:75, sugars:17 },
    'ph-fried-calamari': { name:'Fried Calamari', emoji:'🦑', serving:'1 plate (180 g)', carbs:24, protein:16, fat:14, fibre:1, gi:60, sugars:3 },
    'ph-frozen-yogurt': { name:'Frozen Yogurt', emoji:'🍦', serving:'1 cup (150 g)', carbs:30, protein:5, fat:4, fibre:0, gi:55, sugars:26 },
    'ph-garlic-bread': { name:'Garlic Bread', emoji:'🥖', serving:'2 slices (80 g)', carbs:34, protein:6, fat:10, fibre:2, gi:70, sugars:3 },
    'ph-hotdog': { name:'Hot Dog', emoji:'🌭', serving:'1 hot dog (120 g)', carbs:26, protein:11, fat:14, fibre:1, gi:70, sugars:6 },
    'ph-ice-cream': { name:'Ice Cream', emoji:'🍨', serving:'1 scoop (100 g)', carbs:24, protein:4, fat:11, fibre:0, gi:60, sugars:21 },
    'ph-macarons': { name:'Macarons', emoji:'🍬', serving:'3 pieces (60 g)', carbs:36, protein:4, fat:10, fibre:1, gi:60, sugars:30 },
    'ph-mussels': { name:'Mussels', emoji:'🦪', serving:'1 bowl (300 g)', carbs:12, protein:24, fat:6, fibre:0, gi:30, sugars:2 },
    'ph-oysters': { name:'Oysters', emoji:'🦪', serving:'6 pieces (150 g)', carbs:8, protein:12, fat:3, fibre:0, gi:30, sugars:1 },
    'ph-panna-cotta': { name:'Panna Cotta', emoji:'🍮', serving:'1 mould (120 g)', carbs:20, protein:4, fat:16, fibre:0, gi:50, sugars:17 },
    'ph-pork-chop': { name:'Pork Chop', emoji:'🍖', serving:'1 chop (180 g)', carbs:3, protein:34, fat:18, fibre:0, gi:20, sugars:1 },
    'ph-poutine': { name:'Poutine', emoji:'🍟', serving:'1 bowl (300 g)', carbs:48, protein:12, fat:26, fibre:4, gi:65, sugars:3 },
    'ph-red-velvet': { name:'Red Velvet Cake', emoji:'❤️', serving:'1 slice (100 g)', carbs:46, protein:4, fat:18, fibre:1, gi:65, sugars:34 },
    'ph-samosa': { name:'Samosa', emoji:'🥟', serving:'1 piece (60 g)', carbs:18, protein:3, fat:8, fibre:2, gi:60, sugars:1 },
    'ph-scallops': { name:'Seared Scallops', emoji:'🍤', serving:'5 pieces (150 g)', carbs:8, protein:24, fat:8, fibre:0, gi:30, sugars:2 },
    'ph-shortcake': { name:'Strawberry Shortcake', emoji:'🍓', serving:'1 slice (120 g)', carbs:38, protein:4, fat:14, fibre:2, gi:60, sugars:24 },
    'ph-shrimp-grits': { name:'Shrimp and Grits', emoji:'🍤', serving:'1 bowl (300 g)', carbs:38, protein:22, fat:12, fibre:2, gi:60, sugars:4 },
    'ph-takoyaki': { name:'Takoyaki', emoji:'🐙', serving:'6 balls (180 g)', carbs:32, protein:10, fat:12, fibre:2, gi:65, sugars:5 },
    'ph-waffles': { name:'Waffles', emoji:'🧇', serving:'2 waffles (150 g)', carbs:44, protein:8, fat:14, fibre:2, gi:70, sugars:14 }
  };
  const PHOTO_MAP = {
    apple_pie:'ph-apple-pie', baby_back_ribs:'ph-ribs', baklava:'baklava', beef_carpaccio:'ph-steak', beef_tartare:'ph-steak',
    beet_salad:'greek-salad', beignets:'ph-beignets', bibimbap:'bibimbap', bread_pudding:'ph-bread-pudding', breakfast_burrito:'chicken-burrito',
    bruschetta:'avocado-toast', caesar_salad:'caesar-chicken-salad', cannoli:'ph-cannoli', caprese_salad:'greek-salad', carrot_cake:'ph-carrot-cake',
    ceviche:'ph-ceviche', cheesecake:'ph-cheesecake', cheese_plate:'paneer-tikka', chicken_curry:'butter-chicken', chicken_quesadilla:'quesadilla',
    chicken_wings:'korean-fried-chicken', chocolate_cake:'ph-choc-cake', chocolate_mousse:'ph-choc-mousse', churros:'churros', clam_chowder:'ph-clam-chowder',
    club_sandwich:'turkey-sandwich', crab_cakes:'ph-fried-calamari', creme_brulee:'ph-creme-brulee', croque_madame:'turkey-sandwich', cup_cakes:'ph-cupcake',
    deviled_eggs:'veggie-omelette', donuts:'ph-donut', dumplings:'dim-sum-dumplings', edamame:'edamame', eggs_benedict:'veggie-omelette',
    escargots:'ph-mussels', falafel:'falafel', filet_mignon:'ph-steak', fish_and_chips:'fish-and-chips', foie_gras:'ph-steak',
    french_fries:'fries', french_onion_soup:'minestrone-soup', french_toast:'pancakes', fried_calamari:'ph-fried-calamari', fried_rice:'egg-fried-rice',
    frozen_yogurt:'ph-frozen-yogurt', garlic_bread:'ph-garlic-bread', gnocchi:'spaghetti-pomodoro', greek_salad:'greek-salad', grilled_cheese_sandwich:'turkey-sandwich',
    grilled_salmon:'grilled-salmon-veg', guacamole:'guacamole', gyoza:'dim-sum-dumplings', hamburger:'cheeseburger', hot_and_sour_soup:'hot-sour-soup',
    hot_dog:'ph-hotdog', huevos_rancheros:'veggie-omelette', hummus:'hummus', ice_cream:'ph-ice-cream', lasagna:'lasagna',
    lobster_bisque:'ph-clam-chowder', lobster_roll_sandwich:'turkey-sandwich', macaroni_and_cheese:'mac-and-cheese', macarons:'ph-macarons', miso_soup:'miso-soup',
    mussels:'ph-mussels', nachos:'tortilla-chips', omelette:'veggie-omelette', onion_rings:'fries', oysters:'ph-oysters',
    pad_thai:'pad-thai', paella:'risotto', pancakes:'pancakes', panna_cotta:'ph-panna-cotta', peking_duck:'butter-chicken',
    pho:'pho', pizza:'pepperoni-pizza', pork_chop:'ph-pork-chop', poutine:'ph-poutine', prime_rib:'ph-steak',
    pulled_pork_sandwich:'turkey-sandwich', ramen:'ramen', ravioli:'lasagna', red_velvet_cake:'ph-red-velvet', risotto:'risotto',
    samosa:'ph-samosa', sashimi:'sushi-salmon-rolls', scallops:'ph-scallops', seaweed_salad:'kimchi', shrimp_and_grits:'ph-shrimp-grits',
    spaghetti_bolognese:'spaghetti-pomodoro', spaghetti_carbonara:'spaghetti-pomodoro', spring_rolls:'spring-rolls', steak:'ph-steak',
    strawberry_shortcake:'ph-shortcake', sushi:'sushi-salmon-rolls', tacos:'tacos', takoyaki:'ph-takoyaki', tiramisu:'tiramisu',
    tuna_tartare:'sushi-salmon-rolls', waffles:'ph-waffles'
  };

  const state = {
    items: [], active: new Set(), search: '', region: 'All', limit: 40,
    personal: loadPersonal(), cardFormat: 'portrait', ev: null, chart: null, hoverT: null, photo: null,
    view3d: (function(){ try { return localStorage.getItem('glucothali.view3d.v1') !== '0'; } catch(e){ return true; } })(),
    three: false
  };

  /* ---------------- personalisation storage ---------------- */
  function defaultPersonal() { return { baseline: 95, sensitivity: 1.0, source: 'default', points: 0, med: 'none', body: 'none' }; }
  function loadPersonal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultPersonal();
      const p = JSON.parse(raw);
      const med = MED_BY_KEY[p.med] ? p.med : 'none';
      const body = (p.body === 'female' || p.body === 'male') ? p.body : 'none';
      if (typeof p.baseline !== 'number' || typeof p.sensitivity !== 'number') return Object.assign(defaultPersonal(), { med, body });
      return {
        baseline: GT.clamp(Math.round(p.baseline), 70, 140),
        sensitivity: GT.clamp(Math.round(p.sensitivity * 100) / 100, 0.6, 1.6),
        source: p.source === 'cgm' ? 'cgm' : (p.source === 'manual' ? 'manual' : 'default'),
        points: Number(p.points) || 0,
        med,
        body
      };
    } catch (e) { return defaultPersonal(); }
  }
  function savePersonal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.personal)); } catch (e) {} }

  /* ---------------- helpers ---------------- */
  const fmtUnits = (u) => (Math.abs(u - Math.round(u)) < 0.01 ? String(Math.round(u)) : Number(u).toFixed(1));
  /* Estimated calories: 4 kcal per g carb, 4 per g protein, 9 per g fat. */
  const kcalOf = (d, units) => Math.round((d.carbs * 4 + d.protein * 4 + d.fat * 9) * (units || 1));
  const sugarsOf = (d, units) => (d.sugars || 0) * (units || 1);
  const fmtG = (v) => (Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : Number(v).toFixed(1));
  const pct = (a, b) => (b > 0 ? Math.round(((a - b) / b) * 100) : 0);
  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.toast.classList.remove('show'), 2400);
  }
  function presetOf(items) {
    const clean = GT.cleanItems(items, dishMap);
    return PRESETS.find(p => p.items.length === clean.length && p.items.every(pi => clean.some(ci => ci.id === pi.id && Math.abs(ci.units - pi.units) < 0.01))) || null;
  }
  function mealTitle(items) {
    const p = presetOf(items);
    if (p) return p.name;
    const names = items.map(it => dishMap[it.id] ? dishMap[it.id].name : '').filter(Boolean);
    if (!names.length) return 'Empty plate';
    if (names.length === 1) return names[0];
    if (names.length === 2) return names[0] + ' + ' + names[1];
    return names[0] + ' + ' + names[1] + ' + ' + (names.length - 2) + ' more';
  }
  function personalLabel() {
    const p = state.personal;
    const med = MED_BY_KEY[p.med] || MED_BY_KEY.none;
    const medTxt = p.med !== 'none' ? ' Medicine: <b>' + esc(med.label) + '</b>.' : '';
    const bodyTxt = p.body === 'female' ? ' Body: <b>Woman</b>.' : (p.body === 'male' ? ' Body: <b>Man</b>.' : '');
    const hasMeds = p.med !== 'none';
    if (p.source === 'cgm') return { text: 'Using <b>' + p.points + ' uploaded readings</b>: fasting ≈ <b>' + p.baseline + ' mg/dL</b>, response <b>×' + p.sensitivity.toFixed(2) + '</b>.' + medTxt + bodyTxt + ' Every curve, swap and card below uses your numbers.', cls: 'cgm' };
    if (p.source === 'manual') return { text: 'Using <b>your numbers</b>: fasting <b>' + p.baseline + ' mg/dL</b>, response <b>×' + p.sensitivity.toFixed(2) + '</b>.' + medTxt + bodyTxt + ' Every curve, swap and card below uses your numbers.', cls: 'manual' };
    if (hasMeds) return { text: 'Profile set to <b>' + esc(med.label) + '</b>.' + bodyTxt + ' Targets and safety notes below fit you. Add your numbers or CGM readings for a personal curve.', cls: 'med' };
    if (p.body === 'female' || p.body === 'male') return { text: 'Body set to <b>' + (p.body === 'female' ? 'Woman' : 'Man') + '</b>. This only changes the tips shown. Your sugar numbers did not change.', cls: 'med' };
    return null;
  }

  /* ---------------- compute + render ---------------- */
  function compute() {
    const ev = GT.evaluate({
      items: state.items, dishMap,
      personal: { baseline: state.personal.baseline, sensitivity: state.personal.sensitivity },
      active: state.active
    });
    state.items = ev.clean;
    state.active = new Set(ev.active);
    state.ev = ev;
  }

  function renderAll() {
    compute();
    renderPresets();
    renderRegionChips();
    renderListButtons();
    renderTray();
    renderResult();
    renderSwaps();
    drawCardNow();
  }
  /* Cheap update used by sliders: no library / tray re-render. */
  function refreshCurves() {
    compute();
    renderResult();
    renderSwaps();
    drawCardNow();
    renderPersonalBanner();
  }

  function renderPresets() {
    el.presetChips.innerHTML = PRESETS.map(p => {
      const active = !!presetOf(state.items) && presetOf(state.items).id === p.id;
      return `<button type="button" class="preset${active ? ' active' : ''}" data-preset="${p.id}"><span>${esc(p.name)}</span><small>${esc(p.tagline)}</small></button>`;
    }).join('');
  }

  const HIGH_PROTEIN = 'High protein';
  const KERALA_FAV = 'Kerala Favourites';

  /* Update only the Add buttons in the dish list. The list itself is not rebuilt,
   * so scroll position and focus stay steady (no jump or freeze). */
  function renderListButtons() {
    const btns = el.dishList.querySelectorAll('[data-add]');
    for (let i = 0; i < btns.length; i++) {
      const b = btns[i], id = b.dataset.add, d = dishMap[id];
      if (!d) continue;
      const inTray = state.items.find(it => it.id === id);
      const cls = inTray ? 'add-btn added' : 'add-btn';
      const label = inTray ? `✓ ${fmtUnits(inTray.units)}× &nbsp;+` : '+ Add';
      const aria = inTray ? `Add another serving of ${d.name}` : `Add ${d.name} to your thali`;
      if (b.className !== cls) b.className = cls;
      if (b.getAttribute('aria-label') !== aria) b.setAttribute('aria-label', aria);
      if (b.innerHTML !== label) b.innerHTML = label;
    }
  }

  function renderRegionChips() {
    const regs = ['All', KERALA_FAV, HIGH_PROTEIN].concat(REGIONS, customFoods.length ? ['My Foods'] : []);
    el.regionChips.innerHTML = regs.map(r =>
      `<button type="button" class="chip${state.region === r ? ' active' : ''}" role="tab" aria-selected="${state.region === r}" data-region="${esc(r)}">${r === HIGH_PROTEIN ? '💪 ' + r : (r === KERALA_FAV ? '⭐ ' + r : esc(r))}</button>`
    ).join('');
  }

  function renderLibrary() {
    const norm = s => s.toLowerCase().replace(/briyani/g, 'biryani');
    const q = norm(state.search.trim());
    const list = DISHES.filter(d => {
      if (state.region === KERALA_FAV) { if (!d.fav) return false; }
      else if (state.region === HIGH_PROTEIN) { if (d.protein < 20) return false; }
      else if (state.region !== 'All' && d.region !== state.region) return false;
      if (!q) return true;
      return norm(d.name + ' ' + d.region + ' ' + d.id.replace(/-/g, ' ') + ' ' + d.serving).includes(q);
    });
    const keepScroll = el.dishList.scrollTop;
    if (!list.length) {
      el.dishList.innerHTML = `<div class="empty-list">No dish matches “${esc(state.search)}”. Try “rice”, “dal”, “dosa” or clear the search.</div>`;
      return;
    }
    const shown = Math.min(list.length, state.limit);
    const footer = list.length > shown
      ? `<div class="lib-foot"><span>Showing ${shown} of ${list.length} dishes</span><button type="button" class="btn ghost small" data-more>Show ${Math.min(80, list.length - shown)} more</button></div>`
      : `<div class="lib-foot"><span>All ${list.length} dishes shown</span></div>`;
    el.dishList.innerHTML = list.slice(0, shown).map(d => {
      const inTray = state.items.find(it => it.id === d.id);
      const btn = inTray
        ? `<button type="button" class="add-btn added" data-add="${d.id}" aria-label="Add another serving of ${esc(d.name)}">✓ ${fmtUnits(inTray.units)}× &nbsp;+</button>`
        : `<button type="button" class="add-btn" data-add="${d.id}" aria-label="Add ${esc(d.name)} to your thali">+ Add</button>`;
      const side = d.custom
        ? `<span class="dish-actions"><button type="button" class="mini-btn" data-edit-custom="${d.id}" aria-label="Edit ${esc(d.name)}">✎</button><button type="button" class="mini-btn" data-del-custom="${d.id}" aria-label="Delete ${esc(d.name)}">🗑</button>${btn}</span>`
        : btn;
      return `<div class="dish-row">
        <span class="dish-emoji" aria-hidden="true">${d.emoji}</span>
        <div class="dish-info">
          <div class="dish-name">${esc(d.name)}<span class="dish-region">${esc(d.region)}</span></div>
          <div class="dish-meta">${esc(d.serving)} · <b>${d.carbs} g</b> carbs · <b>${d.protein} g</b> protein · ${d.fibre} g fibre · ${fmtG(sugarsOf(d))} g sugar · <span title="GI = glycemic index: how fast this food raises blood sugar. Lower is slower." style="border-bottom:1px dotted currentColor;cursor:help">GI ${d.gi}</span> · ≈${kcalOf(d)} kcal</div>
        </div>
        ${side}
      </div>`;
    }).join('') + footer;
    el.dishList.scrollTop = keepScroll;
  }

  /* ---------------- my own food ---------------- */
  function loadCustomFoods() {
    try {
      const arr = JSON.parse(localStorage.getItem(CUSTOM_KEY) || '[]');
      return Array.isArray(arr) ? arr.filter(f => f && f.id && f.name) : [];
    } catch (e) { return []; }
  }
  function saveCustomFoods() {
    try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(customFoods)); } catch (e) {}
  }
  function sanitizeCustom(f) {
    const num = (v, max) => { const n = Number(v); return isFinite(n) && n > 0 ? Math.min(Math.round(n * 10) / 10, max) : 0; };
    return {
      id: String(f.id), name: String(f.name || '').trim().slice(0, 60) || 'My food',
      serving: String(f.serving || '').trim().slice(0, 40) || '1 serving',
      carbs: num(f.carbs, 500), protein: num(f.protein, 500), fat: num(f.fat, 500),
      fibre: num(f.fibre, 200), sugars: num(f.sugars, 500), gi: Math.round(num(f.gi, 100))
    };
  }
  function addCustomToLibrary(f) {
    const c = Object.assign(sanitizeCustom(f), { region: 'My Foods', emoji: '🍽️', custom: true });
    const i = DISHES.findIndex(x => x.id === c.id);
    if (i >= 0) DISHES[i] = c; else DISHES.push(c);
    dishMap[c.id] = c;
    return c;
  }
  let editingCustomId = null;
  function openCustomForm(id) {
    const form = $('#customForm'); if (!form) return;
    editingCustomId = id || null;
    const d = id ? dishMap[id] : null;
    $('#customFormTitle').textContent = d ? 'Edit your food' : 'Add your own food';
    $('#cfName').value = d ? d.name : '';
    $('#cfServing').value = d ? d.serving : '';
    $('#cfCarbs').value = d ? d.carbs : 0;
    $('#cfProtein').value = d ? d.protein : 0;
    $('#cfFat').value = d ? d.fat : 0;
    $('#cfFibre').value = d ? d.fibre : 0;
    $('#cfSugar').value = d ? (d.sugars || 0) : 0;
    $('#cfGi').value = d ? d.gi : 50;
    $('#cfErr').textContent = '';
    form.hidden = false;
    const lib = form.closest('.library');
    if (lib && getComputedStyle(lib).overflowY === 'auto' && lib.scrollHeight > lib.clientHeight + 4) {
      /* Desktop: the dish panel scrolls on its own. Bring the form to the top of the panel. */
      const lr = lib.getBoundingClientRect(), fr = form.getBoundingClientRect();
      lib.scrollTo({ top: Math.max(0, lib.scrollTop + (fr.top - lr.top) - 12), behavior: 'smooth' });
    } else {
      form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    $('#cfName').focus({ preventScroll: true });
  }
  function closeCustomForm() {
    const form = $('#customForm'); if (form) form.hidden = true;
    editingCustomId = null;
  }
  function submitCustomForm(e) {
    e.preventDefault();
    const err = $('#cfErr');
    const name = $('#cfName').value.trim();
    if (!name) { err.textContent = 'Please write the food name.'; return; }
    const raw = {
      id: editingCustomId || ('custom-' + Date.now()), name, serving: $('#cfServing').value,
      carbs: $('#cfCarbs').value, protein: $('#cfProtein').value, fat: $('#cfFat').value,
      fibre: $('#cfFibre').value, sugars: $('#cfSugar').value, gi: $('#cfGi').value
    };
    if (!(Number(raw.carbs) > 0 || Number(raw.protein) > 0 || Number(raw.fat) > 0)) {
      err.textContent = 'Add carbs, protein or fat (at least one above 0).'; return;
    }
    const saved = addCustomToLibrary(raw);
    const i = customFoods.findIndex(x => x.id === saved.id);
    if (i >= 0) customFoods[i] = saved; else customFoods.push(saved);
    saveCustomFoods();
    state.region = 'My Foods';
    state.search = ''; if (el.search) el.search.value = '';
    closeCustomForm();
    renderRegionChips(); renderLibrary(); renderAll();
    toast('✓ ' + saved.name + ' saved to My Foods');
  }
  function deleteCustomFood(id) {
    const i = customFoods.findIndex(x => x.id === id); if (i < 0) return;
    customFoods.splice(i, 1); saveCustomFoods();
    const j = DISHES.findIndex(x => x.id === id); if (j >= 0) DISHES.splice(j, 1);
    delete dishMap[id];
    state.items = state.items.filter(it => it.id !== id);
    if (!customFoods.length && state.region === 'My Foods') state.region = 'All';
    renderRegionChips(); renderLibrary(); renderAll();
    toast('Food removed');
  }

  function renderTray() {
    if (!state.items.length) {
      el.trayItems.innerHTML = `        <div class="empty-tray"><b>Your plate is empty 🍽️</b>Pick a dish from the list (tap <b>+ Add</b>), or tap a preset above. Then watch the curve build itself below.</div>`;
      el.trayTotals.innerHTML = '';
      el.clearTray.style.visibility = 'hidden';
      return;
    }
    el.clearTray.style.visibility = 'visible';
    el.trayItems.innerHTML = state.items.map(it => {
      const d = dishMap[it.id];
      return `<div class="tray-item">
        <span class="dish-emoji" aria-hidden="true">${d.emoji}</span>
        <div class="tray-info">
          <div class="tray-name">${esc(d.name)}</div>
          <div class="tray-sub">${esc(d.serving)} each · ${GT.round(d.carbs * it.units)} g carbs, ${GT.round(d.protein * it.units)} g protein, ${fmtG(sugarsOf(d, it.units))} g sugar, ≈${kcalOf(d, it.units)} kcal</div>
        </div>
        <div class="stepper" role="group" aria-label="Portion of ${esc(d.name)}">
          <button type="button" data-dec="${d.id}" aria-label="Smaller portion of ${esc(d.name)}">−</button>
          <b>${fmtUnits(it.units)}×</b>
          <button type="button" data-inc="${d.id}" aria-label="Bigger portion of ${esc(d.name)}">+</button>
        </div>
        <button type="button" class="remove-btn" data-remove="${d.id}" aria-label="Remove ${esc(d.name)}">✕</button>
      </div>`;
    }).join('');

    const t = state.ev.current.totals;
    const gl = Math.round((t.giCarbs / 100) * 10) / 10;
    el.trayTotals.innerHTML = `
      <div class="total-box hot"><b>${Math.round(t.carbs)} g</b><span>Carbs</span></div>
      <div class="total-box kcal"><b>≈${Math.round(t.kcal)}</b><span>kcal</span></div>
      <div class="total-box"><b>${Math.round(t.protein)} g</b><span>Protein</span></div>
      <div class="total-box"><b>${Math.round(t.fibre)} g</b><span>Fibre</span></div>
      <div class="total-box sugar"><b>${fmtG(t.sugars)} g</b><span>Sugar</span></div>
      <div class="total-box"><b>${Math.round(gl)}</b><span>Glyc. load</span></div>`;
  }

  /* ---------------- chart (SVG) ---------------- */
  function buildChart(cur, base, showBase) {
    const W = 660, H = 330, padL = 44, padR = 12, padT = 22, padB = 38;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    let maxVal = cur.baseline;
    for (let i = 0; i <= 180; i++) maxVal = Math.max(maxVal, cur.curve[i], showBase ? base.curve[i] : 0);
    const yMin = 60, yMax = Math.max(200, Math.ceil((maxVal + 20) / 20) * 20);
    const X = (t) => padL + (t / 180) * plotW;
    const Y = (v) => padT + plotH - ((v - yMin) / (yMax - yMin)) * plotH;
    state.chart = { W, H, padL, padR, padT, padB, plotW, plotH, yMin, yMax, X, Y };

    let svg = `<svg id="gtChartSvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Estimated blood glucose curve for the next three hours">`;
    svg += `<defs>
      <linearGradient id="gtFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFB627" stop-opacity=".42"/><stop offset="60%" stop-color="#F26B1D" stop-opacity=".12"/><stop offset="100%" stop-color="#F26B1D" stop-opacity="0"/></linearGradient>
      <linearGradient id="gtStroke" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#FFC43D"/><stop offset="55%" stop-color="#FF9A2E"/><stop offset="100%" stop-color="#F26B1D"/></linearGradient>
    </defs>`;

    // bands
    [[60, 140, '#1B8A5A', 0.085], [140, 180, '#D98A00', 0.10], [180, yMax, '#D33A2C', 0.09]].forEach(([a, b, col, op]) => {
      const top = Y(Math.min(b, yMax)), bot = Y(Math.max(a, yMin));
      if (bot > top) {
        const y0 = Math.max(padT, top), y1 = Math.min(padT + plotH, bot);
        svg += `<rect x="${padL}" y="${y0.toFixed(1)}" width="${plotW}" height="${(y1 - y0).toFixed(1)}" fill="${col}" opacity="${op}"/>`;
      }
    });

    // horizontal grid + labels
    [80, 120, 140, 180, 220].filter(v => v > yMin && v <= yMax).forEach(v => {
      const y = Y(v);
      const strong = v === 140 || v === 180;
      svg += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${strong ? '#22130F' : '#22130F'}" stroke-opacity="${strong ? 0.18 : 0.07}" stroke-width="1" ${v === 140 ? 'stroke-dasharray="4 4"' : ''}/>`;
      svg += `<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" font-weight="600" fill="#8a766d">${v}</text>`;
    });
    // vertical grid + x labels
    [0, 30, 60, 90, 120, 150, 180].forEach(t => {
      const x = X(t);
      svg += `<line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${padT + plotH}" stroke="#22130F" stroke-opacity=".06" stroke-width="1"/>`;
      svg += `<text x="${x.toFixed(1)}" y="${H - 14}" text-anchor="${t === 0 ? 'start' : (t === 180 ? 'end' : 'middle')}" font-size="11" font-weight="600" fill="#8a766d">${t === 0 ? 'now' : t + ' min'}</text>`;
    });

    // fasting line
    const by = Y(cur.baseline);
    svg += `<line x1="${padL}" y1="${by.toFixed(1)}" x2="${W - padR}" y2="${by.toFixed(1)}" stroke="#22130F" stroke-opacity=".35" stroke-width="1.4" stroke-dasharray="3 5"/>`;
    svg += `<text x="${W - padR - 2}" y="${(by - 6).toFixed(1)}" text-anchor="end" font-size="10.5" font-weight="600" fill="#8a766d">before meal · ${cur.baseline} mg/dL</text>`;

    const step = 6;
    const pathFor = (curve) => {
      const pts = [];
      for (let t = 0; t <= 180; t += step) pts.push([X(t), Y(curve[t])]);
      let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
        const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
        const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
        d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
      }
      return d;
    };
    const curD = pathFor(cur.curve);
    const bottom = padT + plotH;
    svg += `<path class="area-in" d="${curD} L${X(180).toFixed(1)},${bottom} L${X(0).toFixed(1)},${bottom} Z" fill="url(#gtFill)"/>`;

    if (showBase) {
      svg += `<path d="${pathFor(base.curve)}" fill="none" stroke="#9b8b84" stroke-width="2.4" stroke-dasharray="7 6" stroke-linecap="round" opacity=".85"/>`;
    }
    svg += `<path class="curve-draw" pathLength="1" d="${curD}" fill="none" stroke="url(#gtStroke)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>`;

    // peak marker
    const px = X(cur.peakTime), py = Y(cur.peakValue);
    if (cur.peakRise > 0.5) {
      svg += `<circle class="peak-ring" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="8" fill="#FFB627" opacity=".6"/>`;
      svg += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="7" fill="#FFB627" stroke="#fff" stroke-width="2.6"/>`;
      const label = '+' + Math.round(cur.peakRise);
      const lw = label.length * 7.4 + 16;
      const lx = GT.clamp(px - lw / 2, padL + 2, W - padR - lw - 2);
      const ly = Math.max(padT + 2, py - 36);
      svg += `<rect x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" width="${lw.toFixed(1)}" height="21" rx="10.5" fill="#FFB627"/>`;
      svg += `<text x="${(lx + lw / 2).toFixed(1)}" y="${(ly + 14.6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="#22130F">${label}</text>`;
    }

    // hover helpers
    svg += `<line id="gtHover" x1="0" y1="${padT}" x2="0" y2="${bottom}" stroke="#22130F" stroke-opacity=".3" stroke-width="1.2" stroke-dasharray="3 4" opacity="0"/>`;
    svg += `<circle id="gtHoverDot" cx="0" cy="0" r="5" fill="#22130F" stroke="#fff" stroke-width="2" opacity="0"/>`;
    svg += `</svg>`;
    return svg;
  }

  function renderResult() {
    const ev = state.ev, cur = ev.current, base = ev.base;
    const showBase = ev.active.length > 0 && Math.abs(base.peakRise - cur.peakRise) > 0.6;
    const r = cur.rating;
    const riseTxt = '+' + Math.round(cur.peakRise);
    const lo = Math.round(cur.peakRise * 0.7), hi = Math.round(cur.peakRise * 1.3);
    state.showBase = showBase;

    // rating badge
    let sub;
    if (showBase) {
      const saved = base.peakRise > 0 ? Math.round(((base.peakRise - cur.peakRise) / base.peakRise) * 100) : 0;
      sub = 'was ' + base.rating.label.toLowerCase() + ' (+' + Math.round(base.peakRise) + ') · ' + (saved > 0 ? 'peak down about ' + saved + '%' : 'now higher') + ' with swaps (estimate)';
    } else {
      sub = r.blurb;
    }
    el.ratingBadge.className = 'rating-badge ' + r.key;
    el.ratingBadge.innerHTML = `<span class="rating-emoji" aria-hidden="true">${r.emoji}</span><span class="rating-text"><span class="rating-label">${r.label}</span><span class="rating-sub">${esc(sub)}</span></span>`;

    if (cur.peakRise < 0.5) {
      el.metrics.innerHTML = '';
      el.chart.innerHTML = `<div class="empty-list" style="padding:70px 10px">Add a dish to see your 2-hour sugar curve.</div>`;
      el.chartLegend.innerHTML = '';
      if (el.targetNote) { el.targetNote.hidden = true; el.targetNote.innerHTML = ''; }
      el.resultSub.textContent = 'Pick a dish from the list to draw your curve.';
      if (el.chart3d) el.chart3d.hidden = true;
      if (el.chartModeBtn) el.chartModeBtn.hidden = true;
      if (el.chart) el.chart.hidden = false;
    } else {
      el.resultSub.textContent = 'Model estimate, not a measurement. Peak range about +' + lo + ' to +' + hi + ' mg/dL (±30%). Not checked against your meter. Hover the curve for any minute.';
      el.metrics.innerHTML = `
        <div class="metric"><b>${riseTxt}<small>mg/dL</small></b><span>Peak rise</span><small class="m-range">range +${lo} to +${hi}</small></div>
        <div class="metric"><b>${cur.peakTime}<small>min</small></b><span>Peak time</span></div>
        <div class="metric"><b>${cur.at120}<small>mg/dL</small></b><span>At 2 hours</span></div>
        <div class="metric"><b>≈${Math.round(cur.totals.kcal)}<small>kcal</small></b><span>Calories</span></div>`;
      el.chart.innerHTML = buildChart(cur, base, showBase);
      let lg = `<span class="lg"><span class="sw solid"></span>${ev.active.length ? 'After ' + ev.active.length + ' swap' + (ev.active.length > 1 ? 's' : '') : 'Your plate'}</span>`;
      if (showBase) lg += `<span class="lg"><span class="sw dashed"></span>Before swaps (+${Math.round(base.peakRise)})</span>`;
      lg += `<span class="lg"><span class="sw band"></span>Green zone below 140 mg/dL</span>`;
      el.chartLegend.innerHTML = lg;
      hideTooltip();
      if (state.three) {
        if (el.chartModeBtn) el.chartModeBtn.hidden = false;
        if (state.view3d) {
          if (el.chart3d) el.chart3d.hidden = false;
          if (el.chart) el.chart.hidden = true;
          if (window.GT3D && window.GT3D.updateChart) window.GT3D.updateChart(cur, base, showBase);
        } else {
          if (el.chart3d) el.chart3d.hidden = true;
          if (el.chart) el.chart.hidden = false;
        }
      } else {
        if (el.chart3d) el.chart3d.hidden = true;
        if (el.chart) el.chart.hidden = false;
      }
    }
    renderTargetNote(cur);
    updateThaliBar();
  }

  /* Sticky bar: shows the plate summary from anywhere on the page. */
  function updateThaliBar() {
    if (!el.thaliBar) return;
    const has = state.items.length > 0 && state.ev;
    el.thaliBar.hidden = !has;
    if (!has) return;
    const cur = state.ev.current;
    el.tbCount.textContent = '🍽️ ' + state.items.length + (state.items.length === 1 ? ' item' : ' items') + ' · ≈' + Math.round(cur.totals.kcal) + ' kcal';
    el.tbRate.textContent = cur.rating.emoji + ' ' + cur.rating.label + ' · +' + Math.round(cur.peakRise) + ' mg/dL';
    el.tbRate.className = 'tb-rate ' + cur.rating.key;
    const panel = $('#resultPanel');
    let visible = false;
    if (panel) {
      const r = panel.getBoundingClientRect();
      visible = r.top < window.innerHeight - 90 && r.bottom > 90;
    }
    el.thaliBar.classList.toggle('in-view', visible);
  }

  /* Target line under the chart — depends on the medicine profile. */
  function renderTargetNote(cur) {
    if (!el.targetNote) return;
    if (cur.peakRise < 0.5) { el.targetNote.hidden = true; el.targetNote.innerHTML = ''; return; }
    const med = MED_BY_KEY[state.personal.med] || MED_BY_KEY.none;
    const peak = cur.peakValue;
    let html;
    if (med.target === 'diabetes') {
      const under = peak < 180;
      html = `<b>Your peak estimate: ${peak} mg/dL.</b> A common target for adults with diabetes is <b>80–130 mg/dL before meals</b> and <b>below 180 mg/dL 1–2 hours after a meal starts</b>. This estimate is ${under ? 'under' : 'over'} the 180 line. Your own target may differ — ask your doctor.`;
      if (med.key === 'metformin') html += ' Metformin rarely causes low blood sugar on its own, but big fast-carb meals can still spike it.';
      if (med.hypo) html += ` <b>You take ${med.key === 'insulin' ? 'insulin' : 'a sulfonylurea'}:</b> smaller portions and walks can make low blood sugar more likely. Check your glucose, and see the low-sugar steps in “Your diabetes medicine”.`;
    } else {
      const under = peak < 140;
      html = `<b>Your peak estimate: ${peak} mg/dL.</b> For adults without diabetes, a 2-hour reading below <b>140 mg/dL</b> is a common reference (from a glucose tolerance test, not a meal test). This estimate is ${under ? 'under' : 'over'} that line. It is a guide, not a diagnosis.`;
    }
    el.targetNote.innerHTML = html;
    el.targetNote.hidden = false;
  }

  /* ---------------- swaps ---------------- */
  const TAG_LABEL = { replace:'Grain swap', portion:'Portion', add:'Add-on', habit:'Habit' };

  function renderSwaps() {
    const ev = state.ev;
    el.undoSwaps.style.visibility = ev.active.length ? 'visible' : 'hidden';
    if (!ev.swaps.length) {
      el.swapList.innerHTML = `<div class="empty-list" style="grid-column:1/-1">Add a dish and smart swaps will appear here.</div>`;
      return;
    }
    // Hide tweaks that would not lower the peak (unless already applied, so they can be undone)
    const visible = ev.swaps.filter(s => ev.active.includes(s.id) || ev.previews[s.id].deltaPct < 0);
    if (!visible.length) {
      el.swapList.innerHTML = `<div class="empty-list" style="grid-column:1/-1">This plate is already gentle. Nothing left to swap.</div>`;
      return;
    }
    el.swapList.innerHTML = visible.map(s => {
      const active = ev.active.includes(s.id);
      const p = ev.previews[s.id];
      let dTxt = 'no change', dCls = 'flat';
      if (active) {
        if (p.deltaPct > 0) { dTxt = 'saves ≈' + p.deltaPct + '% peak (est.)'; dCls = ''; }
        else if (p.deltaPct < 0) { dTxt = 'adds ≈' + Math.abs(p.deltaPct) + '% peak (est.)'; dCls = 'rise'; }
      } else {
        if (p.deltaPct < 0) { dTxt = '≈−' + Math.abs(p.deltaPct) + '% peak (est.)'; dCls = ''; }
        else if (p.deltaPct > 0) { dTxt = '≈+' + p.deltaPct + '% peak (est.)'; dCls = 'rise'; }
      }
      // calorie change this tweak makes to the whole plate (only when it changes much)
      const dk = p.deltaKcal || 0;
      const kTxt = Math.abs(dk) >= 5 ? ' · ' + (dk > 0 ? '+' : '−') + Math.abs(dk) + ' kcal' : '';
      return `<button type="button" class="swap-card${active ? ' active' : ''}" data-swap="${s.id}" aria-pressed="${active}">
        <span class="swap-icon" aria-hidden="true">${s.icon}</span>
        <span class="swap-body">
          <span class="swap-label">${esc(s.label)}</span>
          <span class="swap-why">${esc(s.why)}</span>
          <span class="swap-foot">
            <span class="swap-tag">${TAG_LABEL[s.tag] || 'Tweak'}</span>
            <span class="swap-delta ${dCls}">${dTxt}${kTxt}</span>
            <span class="swap-cta">${active ? '✓ Applied · Undo' : 'Apply →'}</span>
          </span>
        </span>
      </button>`;
    }).join('');
  }

  /* ---------------- share card ---------------- */
  function cardData() {
    const ev = state.ev, cur = ev.current, base = ev.base;
    const items = ev.clean;
    const regions = [];
    items.forEach(it => { const d = dishMap[it.id]; if (d && d.region !== 'Photo' && !regions.includes(d.region)) regions.push(d.region); });
    const regionTxt = regions.length > 2 ? regions.slice(0, 2).join(' · ') + ' +' : regions.join(' · ');
    const foodsLine = items.map(it => {
      const d = dishMap[it.id];
      return d.emoji + ' ' + (it.units === 1 ? '' : fmtUnits(it.units) + '× ') + d.name;
    }).join('  ·  ');
    const savedPct = base.peakRise > 0 ? Math.round(((base.peakRise - cur.peakRise) / base.peakRise) * 100) : 0;
    return {
      author: 'Emmanuel Francis',
      format: state.cardFormat,
      title: items.length ? mealTitle(items) : 'My Plate',
      sub: (regionTxt ? regionTxt + ' · ' : '') + items.length + (items.length === 1 ? ' item' : ' items') + (state.personal.source !== 'default' ? ' · personalised' : ''),
      foodsLine: foodsLine || '🍽️ Empty plate',
      kcal: Math.round(cur.totals.kcal),
      cur, base, activeCount: ev.active.length, savedPct
    };
  }
  let fontsPromise = null;
  function fontsReady() {
    if (!fontsPromise) {
      fontsPromise = Promise.all([
        document.fonts.load('800 80px "Fraunces"'), document.fonts.load('900 100px "Fraunces"'),
        document.fonts.load('500 24px "DM Sans"'), document.fonts.load('700 24px "DM Sans"')
      ]).catch(() => {}).then(() => document.fonts.ready);
    }
    return fontsPromise;
  }
  function drawCardNow() {
    if (!window.GT_CARD || !el.canvas) return;
    const data = cardData();
    try { window.GT_CARD.draw(el.canvas, data); } catch (e) { console.error('Card draw failed', e); }
    if (!drawCardNow._bound) {
      drawCardNow._bound = true;
      fontsReady().then(() => { try { window.GT_CARD.draw(el.canvas, cardData()); } catch (e) {} });
    }
  }
  function cardFile() {
    return new Promise((resolve) => {
      el.canvas.toBlob((blob) => {
        const name = 'glucothali-' + mealTitle(state.items).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + state.cardFormat + '.png';
        resolve(new File([blob], name, { type: 'image/png' }));
      }, 'image/png');
    });
  }
  async function downloadCard() {
    const f = await cardFile();
    const url = URL.createObjectURL(f);
    const a = document.createElement('a');
    a.href = url; a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast('Card downloaded — post it and tag #GlucoThali');
  }
  async function shareCard() {
    try {
      const f = await cardFile();
      if (navigator.canShare && navigator.canShare({ files: [f] })) {
        await navigator.share({ files: [f], title: 'GlucoThali — ' + mealTitle(state.items), text: captionWhatsApp() });
        toast('Shared!');
      } else {
        await downloadCard();
        await copyText(captionLinkedIn());
        toast('Sharing is not available here — card downloaded and caption copied.');
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return;
      await downloadCard();
      toast('Card downloaded. Paste it into your post.');
    }
  }
  function buildResultBits() {
    const ev = state.ev, cur = ev.current, base = ev.base;
    const title = mealTitle(ev.clean);
    const saved = base.peakRise > 0 ? Math.round(((base.peakRise - cur.peakRise) / base.peakRise) * 100) : 0;
    return { title, cur, base, saved, swaps: ev.active.length };
  }
  function captionLinkedIn() {
    const b = buildResultBits(), cur = b.cur;
    const lines = [];
    lines.push('🍛 I just checked how my plate of ' + b.title + ' hits my blood sugar.');
    lines.push('');
    if (b.swaps) {
      const base = b.base;
      lines.push('📈 Before swaps: +' + Math.round(base.peakRise) + ' mg/dL at ' + base.peakTime + ' min → ' + base.rating.label + ' ' + base.rating.emoji);
      lines.push('✅ After ' + b.swaps + ' smart swap' + (b.swaps > 1 ? 's' : '') + ': +' + Math.round(cur.peakRise) + ' mg/dL at ' + cur.peakTime + ' min → ' + cur.rating.label + ' ' + cur.rating.emoji + ' — peak down ' + Math.max(0, b.saved) + '%.');
    } else {
      lines.push('📈 Estimated peak: +' + Math.round(cur.peakRise) + ' mg/dL at ' + cur.peakTime + ' min → ' + cur.rating.label + ' ' + cur.rating.emoji);
      lines.push('No swaps yet. This is the plate as it is.');
    }
    lines.push('');
    lines.push('🍽️ Plate estimate: ≈' + Math.round(cur.totals.kcal) + ' kcal · ' + Math.round(cur.totals.carbs) + ' g carbs · ' + Math.round(cur.totals.protein) + ' g protein · ' + Math.round(cur.totals.fibre) + ' g fibre · ' + fmtG(cur.totals.sugars) + ' g sugar');
    lines.push('');
    lines.push('Most nutrition apps know a bagel. Almost none know idli-sambar, rajma-chawal or a full Kerala sadya — or how they compare with a burger, pizza or fish and chips.');
    lines.push('GlucoThali estimates your 2-hour sugar curve for ' + DISHES.length.toLocaleString('en-US') + ' dishes, drinks and snacks from ' + REGIONS.length + ' groups — Indian, Western and world food. You can also add your own food. Then it lets you swap the plate — millets for rice, curd or salad on the side, veg first, a 15-minute walk — and watch the spike fall.');
    lines.push('It is personal too: add your own readings, or set your diabetes medicine for the right target and safety notes.');
    lines.push('');
    lines.push('That 2 pm slump after a rice-heavy lunch finally has a number. 👀');
    lines.push('');
    lines.push('👉 Try your thali: ' + PUBLIC_URL);
    lines.push('');
    lines.push('#GlucoThali #BloodSugar #IndianFood #DiabetesAwareness #Millets #HealthTech #Nutrition');
    return lines.join('\n');
  }
  function captionWhatsApp() {
    const b = buildResultBits(), cur = b.cur;
    let t = '🍛 GlucoThali check — *' + b.title + '*\n';
    t += 'Estimated sugar spike: +' + Math.round(cur.peakRise) + ' mg/dL at ' + cur.peakTime + ' min (' + cur.rating.label + ' ' + cur.rating.emoji + ')';
    t += '\nPlate estimate: ≈' + Math.round(cur.totals.kcal) + ' kcal · ' + Math.round(cur.totals.carbs) + ' g carbs · ' + fmtG(cur.totals.sugars) + ' g sugar';
    if (b.swaps) t += '\nAfter ' + b.swaps + ' smart swap' + (b.swaps > 1 ? 's' : '') + ': +' + Math.round(cur.peakRise) + ' mg/dL (' + cur.rating.label + ') — ' + Math.max(0, b.saved) + '% lower than +' + Math.round(b.base.peakRise) + '.';
    t += '\n\nIdli-sambar, rajma-chawal, sadya, a burger or fish and chips… what does *your* plate do?\n👉 Try it: ' + PUBLIC_URL;
    return t;
  }
  function showCaptionBox(txt) {
    let box = document.getElementById('captionBox');
    if (!box) {
      box = document.createElement('div');
      box.id = 'captionBox'; box.className = 'caption-box';
      box.innerHTML = `<div class="cb-panel" role="dialog" aria-modal="true" aria-label="Copy caption">
        <div class="cb-head"><b>Copy this caption</b><button type="button" class="cb-close" aria-label="Close">✕</button></div>
        <textarea class="cb-text" readonly aria-label="Caption text"></textarea>
        <p class="cb-hint">The text is selected. Press Ctrl / ⌘ + C to copy it, then close this box.</p>
      </div>`;
      document.body.appendChild(box);
      box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('.cb-close')) box.remove(); });
    }
    const ta = box.querySelector('.cb-text');
    ta.value = txt;
    ta.focus(); ta.select();
  }
  function showInstallGuide(mode) {
    const android = mode === 'android';
    if ($('#iosBox')) $('#iosBox').remove();
    const box = document.createElement('div');
    box.id = 'iosBox'; box.className = 'caption-box';
    box.innerHTML = android
      ? `<div class="cb-panel" role="dialog" aria-modal="true" aria-label="Install on Android">
        <div class="cb-head"><b>Install on Android</b><button type="button" class="cb-close" aria-label="Close">✕</button></div>
        <p class="ios-lead">GlucoThali installs from your browser. It is not on Google Play yet. In Chrome:</p>
        <ol class="ios-steps">
          <li>Open this site in <b>Chrome</b>.</li>
          <li>Tap the <b>menu</b> (3 dots, top right).</li>
          <li>Tap <b>Install app</b> or <b>Add to Home screen</b>.</li>
          <li>Tap <b>Install</b> (or <b>Add</b>).</li>
          <li>Open GlucoThali from your home screen. It runs full screen and works offline.</li>
        </ol>
        <p class="cb-hint">A Google Play version needs a developer account and a test period. It is not published yet.</p>
      </div>`
      : `<div class="cb-panel" role="dialog" aria-modal="true" aria-label="Install on iPhone">
        <div class="cb-head"><b>Install on iPhone</b><button type="button" class="cb-close" aria-label="Close">✕</button></div>
        <p class="ios-lead">Apple does not let a website send an app file like Android does. Make the iPhone app from Safari in 5 steps:</p>
        <ol class="ios-steps">
          <li>Open this site in <b>Safari</b>.</li>
          <li>Tap the <b>Share</b> button (square with an up arrow).</li>
          <li>Tap <b>Add to Home Screen</b>.</li>
          <li>Tap <b>Add</b>.</li>
          <li>Open GlucoThali from your home screen. It runs full screen and works offline.</li>
        </ol>
        <p class="cb-hint">A true App Store file (.ipa) needs an Apple Developer account (USD 99 each year) and a Mac. The home screen app is free and works the same way.</p>
      </div>`;
    document.body.appendChild(box);
    box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('.cb-close')) box.remove(); });
  }
  async function copyText(txt, okMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(txt);
      else throw new Error('no clipboard');
      toast(okMsg || 'Copied to clipboard');
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.left = '-9999px';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (err) {}
      ta.remove();
      if (ok) { toast(okMsg || 'Copied to clipboard'); return; }
      showCaptionBox(txt);
      toast('Clipboard is blocked here — copy from the box that opened.');
    }
  }

  /* ---------------- personalisation UI ---------------- */
  function syncPersonalControls() {
    el.fastingRange.value = state.personal.baseline;
    el.sensRange.value = state.personal.sensitivity;
    el.fastingVal.textContent = state.personal.baseline;
    updateSensLabel();
  }
  function updateSensLabel() {
    const v = Number(el.sensRange.value);
    const word = v < 0.88 ? 'Gentle' : (v <= 1.12 ? 'Typical' : (v <= 1.38 ? 'Strong' : 'Very strong'));
    el.sensVal.textContent = word + ' ×' + v.toFixed(2);
  }
  function renderPersonalBanner() {
    const info = personalLabel();
    if (!info) { el.personalBanner.classList.remove('show'); el.personalBanner.innerHTML = ''; return; }
    el.personalBanner.classList.add('show');
    el.personalBanner.innerHTML = `<span class="pb-dot" aria-hidden="true"></span><span>${info.text}</span><button type="button" class="link-btn" data-act="reset-personal">Reset</button>`;
  }
  /* ---------------- medicine profile ---------------- */
  function renderMed() {
    if (!el.medChips) return;
    const cur = state.personal.med || 'none';
    el.medChips.innerHTML = MEDS.map(m =>
      `<button type="button" class="med-chip${cur === m.key ? ' active' : ''}" role="radio" aria-checked="${cur === m.key}" data-med="${m.key}">${esc(m.chip)}</button>`
    ).join('');
    const med = MED_BY_KEY[cur] || MED_BY_KEY.none;
    el.medNote.innerHTML = `<div class="med-advice"><b>${esc(med.label)}.</b> ${esc(med.note)}</div>` + (med.hypo ? HYPO_HTML : '');
  }
  function setMed(key) {
    if (!MED_BY_KEY[key]) return;
    state.personal.med = key;
    savePersonal();
    renderMed();
    refreshCurves();
    toast(key === 'none' ? 'No diabetes medicine set' : 'Profile set: ' + MED_BY_KEY[key].chip);
  }

  /* ---------------- body (man / woman) profile ---------------- */
  function renderBody() {
    if (!el.bodyChips) return;
    const cur = state.personal.body || 'none';
    el.bodyChips.innerHTML = BODIES.map(b =>
      `<button type="button" class="med-chip${cur === b.key ? ' active' : ''}" role="radio" aria-checked="${cur === b.key}" data-body="${b.key}">${esc(b.chip)}</button>`
    ).join('');
    const b = BODIES.find(x => x.key === cur) || BODIES[0];
    const tips = b.tips ? `<div class="body-sol"><b>What helps (the solution):</b><ul class="body-tips">${b.tips.map(t => '<li>' + esc(t) + '</li>').join('')}</ul></div>` : '';
    el.bodyNote.innerHTML = `<div class="med-advice"><b>${esc(b.chip)}.</b> ${esc(b.note)}${tips}</div>`;
  }
  function setBody(key) {
    const b = BODIES.find(x => x.key === key); if (!b) return;
    state.personal.body = key;
    savePersonal();
    syncPersonalControls();
    renderBody();
    renderAll();
    renderPersonalBanner();
    const msg = key === 'none' ? 'Body setting cleared'
      : 'Body set: ' + b.chip + ' — tips updated. Your sugar numbers did not change.';
    toast(msg);
  }

  function applyManual(live) {
    state.personal = {
      baseline: Number(el.fastingRange.value),
      sensitivity: Math.round(Number(el.sensRange.value) * 100) / 100,
      source: 'manual', points: 0,
      med: state.personal.med || 'none',
      body: state.personal.body || 'none'
    };
    savePersonal();
    if (live) refreshCurves(); else { refreshCurves(); toast('Curves updated with your numbers'); }
  }
  function resetPersonal() {
    state.personal = defaultPersonal(); savePersonal();
    syncPersonalControls(); renderMed(); renderBody(); el.cgmStatus.textContent = ''; el.cgmStatus.className = 'cgm-status';
    renderAll(); renderPersonalBanner();
    toast('Back to a typical adult: fasting 95, response ×1.00, no medicine');
  }
  function applyCgm(result, label) {
    state.personal = {
      baseline: GT.clamp(Math.round(result.baseline), 70, 140),
      sensitivity: GT.clamp(Math.round(result.sensitivity * 20) / 20, 0.6, 1.6),
      source: 'cgm', points: result.count,
      med: state.personal.med || 'none',
      body: state.personal.body || 'none'
    };
    savePersonal();
    syncPersonalControls();
    renderAll();
    renderPersonalBanner();
    const what = state.personal.sensitivity < 0.9 ? 'gentler than typical' : (state.personal.sensitivity > 1.15 ? 'stronger than typical' : 'close to typical');
    el.cgmStatus.className = 'cgm-status ok';
    el.cgmStatus.innerHTML = `<b>${label} read.</b> ${result.count} readings → fasting ≈ <b>${state.personal.baseline} mg/dL</b>, response <b>×${state.personal.sensitivity.toFixed(2)}</b> (${what}). Your curves, swaps and share card now use these numbers.`;
    toast('Personalised with ' + result.count + ' readings');
  }

  /* ---------------- tooltip ---------------- */
  function hideTooltip() {
    el.tooltip.hidden = true;
    const line = $('#gtHover'), dot = $('#gtHoverDot');
    if (line) line.setAttribute('opacity', '0');
    if (dot) dot.setAttribute('opacity', '0');
    state.hoverT = null;
  }
  function onChartMove(e) {
    if (state.view3d) return;
    const ev = state.ev, g = state.chart, svg = $('#gtChartSvg');
    if (!ev || !g || !svg || ev.current.peakRise < 0.5) return;
    const sr = svg.getBoundingClientRect(), wr = el.chartWrap.getBoundingClientRect();
    const sx = ((e.clientX - sr.left) / sr.width) * g.W;
    if (sx < g.padL - 8 || sx > g.W - g.padR + 8) { hideTooltip(); return; }
    const t = GT.clamp(Math.round(((sx - g.padL) / g.plotW) * 180), 0, 180);
    state.hoverT = t;
    const cur = ev.current, base = ev.base;
    const val = Math.round(cur.curve[t]);
    const xSvg = g.X(t), ySvg = g.Y(cur.curve[t]);
    const line = $('#gtHover'), dot = $('#gtHoverDot');
    if (line) { line.setAttribute('x1', xSvg.toFixed(1)); line.setAttribute('x2', xSvg.toFixed(1)); line.setAttribute('opacity', '1'); }
    if (dot) { dot.setAttribute('cx', xSvg.toFixed(1)); dot.setAttribute('cy', ySvg.toFixed(1)); dot.setAttribute('opacity', '1'); }
    let html = `<b>${val} mg/dL</b> · ${t === 0 ? 'before the meal' : 'after ' + t + ' min'}`;
    if (state.showBase) html += ` · before swaps: ${Math.round(base.curve[t])}`;
    el.tooltip.innerHTML = html;
    el.tooltip.hidden = false;
    const left = (xSvg / g.W) * sr.width + (sr.left - wr.left);
    const top = (ySvg / g.H) * sr.height + (sr.top - wr.top);
    el.tooltip.style.left = GT.clamp(left, 70, el.chartWrap.clientWidth - 70) + 'px';
    el.tooltip.style.top = top + 'px';
  }

  /* ---------------- actions ---------------- */
  function addDish(id) {
    const d = dishMap[id]; if (!d) return;
    const it = state.items.find(x => x.id === id);
    if (it) it.units = GT.clamp(it.units + 1, 0.5, 6);
    else state.items.push({ id, units: 1 });
    renderAll();
    const t = state.ev.current;
    if (state.items.length === 1 || !state.active.size) {
      toast(d.emoji + ' ' + d.name + ' added — ' + t.rating.label.toLowerCase() + ' (+' + Math.round(t.peakRise) + ' mg/dL)');
    } else {
      toast(d.emoji + ' ' + d.name + ' added');
    }
  }
  function setPreset(id) {
    const p = PRESETS.find(x => x.id === id); if (!p) return;
    state.items = p.items.map(it => ({ id: it.id, units: it.units }));
    state.active.clear();
    renderAll();
  }
  function nudge(id, delta) {
    const it = state.items.find(x => x.id === id); if (!it) return;
    it.units = Math.round((it.units + delta) * 2) / 2;
    if (it.units < 0.5) state.items = state.items.filter(x => x.id !== id);
    else it.units = Math.min(it.units, 6);
    renderAll();
  }
  function toggleSwap(id) {
    if (state.active.has(id)) state.active.delete(id); else state.active.add(id);
    renderAll();
    if (state.active.has(id)) {
      const s = state.ev.swapMap[id], cur = state.ev.current, base = state.ev.base;
      const saved = base.peakRise > 0 ? Math.round(((base.peakRise - cur.peakRise) / base.peakRise) * 100) : 0;
      const cheer = cur.rating.key === 'low' ? '🎉 Low spike! ' : '';
      toast(cheer + s.icon + ' ' + s.label + ' — now ' + cur.rating.label.toLowerCase() + ' (+' + Math.round(cur.peakRise) + ' mg/dL)' + (saved > 0 ? ' · peak down ' + saved + '%' : ''));
    }
  }

  /* ---------------- photo check ---------------- */
  let photoModelPromise = null;
  let photoModelReady = false;
  let photoPreviewUrl = null;

  function loadPhotoModel() {
    if (!photoModelPromise) {
      photoModelPromise = (async () => {
        const mod = await import(PHOTO_LIB);
        mod.env.allowLocalModels = false;
        try {
          return await mod.pipeline('image-classification', PHOTO_MODEL, { dtype: 'q8' });
        } catch (e1) {
          try {
            return await mod.pipeline('image-classification', PHOTO_MODEL, {});
          } catch (e2) {
            return await mod.pipeline('image-classification', PHOTO_MODEL_FALLBACK, { dtype: 'q8' });
          }
        }
      })();
      photoModelPromise.catch(() => { photoModelPromise = null; });
    }
    return photoModelPromise;
  }
  /* Cut the middle of the photo to a square and make it 512 px.
   * The dish is usually in the middle, so this helps the reader. */
  function photoCropFile(file) {
    return new Promise((resolve) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        try {
          const w = img.naturalWidth, h = img.naturalHeight;
          const s = Math.min(w, h);
          const crop = s * 0.82;
          const cv = document.createElement('canvas');
          cv.width = 512; cv.height = 512;
          cv.getContext('2d').drawImage(img, (w - crop) / 2, (h - crop) / 2, crop, crop, 0, 0, 512, 512);
          const out = cv.toDataURL('image/jpeg', 0.92);
          URL.revokeObjectURL(url);
          resolve(out || null);
        } catch (e) {
          URL.revokeObjectURL(url);
          resolve(null);
        }
      };
      img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
      img.src = url;
    });
  }
  function photoDishId(label) {
    const target = PHOTO_MAP[label];
    if (!target) return null;
    if (dishMap[target]) return target;
    const extra = PHOTO_EXTRA[target];
    if (!extra) return null;
    dishMap[target] = Object.assign({ id: target, region: 'Photo' }, extra);
    return target;
  }
  function photoSetPreview(file) {
    if (photoPreviewUrl) { try { URL.revokeObjectURL(photoPreviewUrl); } catch (e) {} }
    photoPreviewUrl = URL.createObjectURL(file);
    if (el.photoImg) el.photoImg.src = photoPreviewUrl;
    if (el.photoPlaceholder) el.photoPlaceholder.hidden = true;
    if (el.photoPreview) el.photoPreview.hidden = false;
  }
  function photoSetStatus(kind, html) {
    if (!el.photoStatus) return;
    el.photoStatus.className = 'photo-status' + (kind ? ' ' + kind : '');
    el.photoStatus.innerHTML = html || '';
  }
  function fileToDataURL(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result));
      r.onerror = () => reject(new Error('read failed'));
      r.readAsDataURL(file);
    });
  }
  function photoFail(msg) {
    photoSetStatus('err', msg);
    if (el.photoResult) el.photoResult.hidden = true;
    state.photo = null;
  }
  async function onPhotoFile(input) {
    const f = input.files && input.files[0];
    if (!f) return;
    input.value = '';
    if (!/^image\//.test(f.type || '')) { photoFail('That file is not an image. Choose a photo of your dish.'); return; }
    if (f.size > 15 * 1024 * 1024) { photoFail('That photo is over 15 MB. Try a smaller photo.'); return; }
    if (!photoModelReady && !photoModelPromise) {
      const ok = window.confirm('The food reader is about 90 MB and downloads once. Use Wi-Fi if you can.\n\nIt knows 101 world dishes (Food-101: pizza, burger, sushi, salad, curry and similar). It cannot recognise idli, dosa, sambar, biryani or most Indian dishes.\n\nDownload the food reader now?');
      if (!ok) { photoSetStatus('info', 'Photo check skipped. Pick your dish from the list below — it works for every dish, including Indian food.'); return; }
    }
    photoSetPreview(f);
    if (el.photoResult) el.photoResult.hidden = true;
    state.photo = null;
    photoSetStatus('loading', photoModelReady ? 'Reading your plate…' : 'Reading your plate… The first photo loads the food reader (about 90 MB). Your photo stays on this device.');
    /* Let the status message show on screen before the heavy work starts. */
    await new Promise(r => setTimeout(r, 50));
    let dataUrl = await photoCropFile(f);
    if (!dataUrl) { try { dataUrl = await fileToDataURL(f); } catch (e) { photoFail('Could not open that photo. Try another image file.'); return; } }
    let top;
    try {
      const clf = await loadPhotoModel();
      photoModelReady = true;
      top = await clf(dataUrl, { topk: 10 });
    } catch (e) {
      photoFail('Could not read this photo. The food reader needs an internet connection the first time. Pick the dish from the list below instead — the list has all ' + DISHES.length.toLocaleString('en-US') + ' dishes.');
      return;
    }
    if (!Array.isArray(top)) top = top ? [top] : [];
    const cands = [];
    top.forEach(r => {
      const id = photoDishId(r.label);
      if (id && !cands.some(c => c.id === id)) cands.push({ id, label: r.label, score: Number(r.score) || 0 });
    });
    if (!cands.length) {
      photoFail('I could not match that photo to a dish. The reader only knows 101 world dishes (Food-101) and not Indian dishes like idli, dosa or biryani. Pick the dish from the list below and search for it.');
      return;
    }
    const best = cands[0];
    state.photo = { candidates: cands, pick: best.id };
    state.items = [{ id: best.id, units: 1 }];
    state.active.clear();
    renderAll();
    renderPhotoResult();
    photoSetStatus('ok', '✓ Read on your device. Your photo was not uploaded.');
    const d = dishMap[best.id];
    toast('📷 ' + (d ? d.name : 'Dish') + ' added — check the numbers');
  }
  function renderPhotoResult() {
    if (!el.photoResult || !state.photo) return;
    const ph = state.photo;
    const d = dishMap[ph.pick];
    if (!d) { el.photoResult.hidden = true; return; }
    const cand = ph.candidates.find(c => c.id === ph.pick) || ph.candidates[0];
    const matchPct = Math.round((cand.score || 0) * 100);
    const low = matchPct < 35;
    const onPlate = state.items.some(it => it.id === d.id);
    const alts = ph.candidates.filter(c => c.id !== d.id).slice(0, 4);
    el.photoResult.innerHTML = `
      <div class="pr-head">
        <span class="pr-tag${low ? ' low' : ''}">${low ? 'Low match — please check' : 'Best guess'} · ${matchPct}% match</span>
        <h3>${d.emoji} ${esc(d.name)}</h3>
        <p>Per serving: ${esc(d.serving)}${onPlate ? ' · on your thali now' : ''}</p>
      </div>
      <div class="pr-nutrients" aria-label="Nutrition per serving">
        <div class="pr-nutrient"><b>${fmtG(d.carbs)}<small>g</small></b><span>Carbs</span></div>
        <div class="pr-nutrient kcal"><b>≈${kcalOf(d)}<small>kcal</small></b><span>Calories</span></div>
        <div class="pr-nutrient"><b>${fmtG(d.protein)}<small>g</small></b><span>Protein</span></div>
        <div class="pr-nutrient"><b>${fmtG(d.fibre)}<small>g</small></b><span>Fibre</span></div>
        <div class="pr-nutrient sugar"><b>${fmtG(sugarsOf(d))}<small>g</small></b><span>Sugar</span></div>
      </div>
      <div class="pr-note">Estimates for one serving. Change the portion in <b>Your thali</b>. The sugar curve below uses this dish.</div>
      <div class="pr-alt">
        <span>Not right?</span>
        ${alts.map(c => `<button type="button" class="pr-chip" data-photo-pick="${c.id}">${esc(dishMap[c.id].name)}</button>`).join('')}
        <button type="button" class="link-btn" data-photo-search>Search all dishes</button>
      </div>`;
    el.photoResult.hidden = false;
  }

  /* ---------------- events ---------------- */
  /* Wait a moment after typing stops, so the list does not rebuild on every key. */
  let searchTimer = null;
  el.search.addEventListener('input', () => {
    state.search = el.search.value;
    state.limit = (state.region === 'Kerala' || state.region === KERALA_FAV) ? 200 : 40;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(renderLibrary, 110);
  });
  if (el.quickRow) el.quickRow.addEventListener('click', (e) => {
    const b = e.target.closest('[data-quick]'); if (!b) return;
    el.search.value = b.dataset.quick;
    state.search = b.dataset.quick;
    state.region = 'All';
    state.limit = 40;
    renderRegionChips(); renderLibrary();
    toast('Showing dishes with “' + b.dataset.quick + '”');
  });
  el.regionChips.addEventListener('click', (e) => {
    const b = e.target.closest('[data-region]'); if (!b) return;
    state.region = b.dataset.region;
    state.limit = (state.region === 'Kerala' || state.region === KERALA_FAV) ? 200 : 40;
    renderRegionChips(); renderLibrary();
  });
  el.dishList.addEventListener('click', (e) => {
    if (e.target.closest('[data-more]')) { state.limit += 80; renderLibrary(); return; }
    const ed = e.target.closest('[data-edit-custom]');
    if (ed) { openCustomForm(ed.dataset.editCustom); return; }
    const del = e.target.closest('[data-del-custom]');
    if (del) { if (window.confirm('Remove this food from your list?')) deleteCustomFood(del.dataset.delCustom); return; }
    const b = e.target.closest('[data-add]'); if (!b) return;
    addDish(b.dataset.add);
  });
  if ($('#btnCustomFood')) $('#btnCustomFood').addEventListener('click', () => openCustomForm(null));
  if ($('#customForm')) $('#customForm').addEventListener('submit', submitCustomForm);
  if ($('#customCancel')) $('#customCancel').addEventListener('click', closeCustomForm);
  if ($('#customCancel2')) $('#customCancel2').addEventListener('click', closeCustomForm);
  el.presetChips.addEventListener('click', (e) => {
    const b = e.target.closest('[data-preset]'); if (!b) return;
    setPreset(b.dataset.preset);
    const p = PRESETS.find(x => x.id === b.dataset.preset);
    toast('Loaded: ' + (p ? p.name : 'thali') + ' — now try the swaps');
  });
  el.trayItems.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]'), rem = e.target.closest('[data-remove]');
    if (inc) nudge(inc.dataset.inc, 0.5);
    else if (dec) nudge(dec.dataset.dec, -0.5);
    else if (rem) { state.items = state.items.filter(x => x.id !== rem.dataset.remove); renderAll(); }
  });
  el.clearTray.addEventListener('click', () => { state.items = []; state.active.clear(); renderAll(); });
  el.swapList.addEventListener('click', (e) => {
    const b = e.target.closest('[data-swap]'); if (!b) return;
    toggleSwap(b.dataset.swap);
  });
  el.undoSwaps.addEventListener('click', () => { state.active.clear(); renderAll(); });
  el.chartWrap.addEventListener('pointermove', onChartMove);
  el.chartWrap.addEventListener('pointerleave', hideTooltip);
  if (el.chartModeBtn) el.chartModeBtn.addEventListener('click', () => {
    state.view3d = !state.view3d;
    try { localStorage.setItem('glucothali.view3d.v1', state.view3d ? '1' : '0'); } catch (e) {}
    el.chartModeBtn.setAttribute('aria-pressed', state.view3d ? 'true' : 'false');
    el.chartModeBtn.textContent = state.view3d ? '🧊 3D view' : '📊 2D view';
    toast(state.view3d ? '3D view' : 'Flat view');
    renderResult();
  });

  $$('.fmt').forEach(btn => btn.addEventListener('click', () => {
    state.cardFormat = btn.dataset.format;
    $$('.fmt').forEach(b => b.classList.toggle('active', b === btn));
    el.canvasFrame.classList.toggle('wide', state.cardFormat === 'wide');
    drawCardNow();
  }));
  $('#btnDownload').addEventListener('click', downloadCard);
  if ($('#btnIphone')) $('#btnIphone').addEventListener('click', (e) => { e.preventDefault(); showInstallGuide('ios'); });
  if ($('#footerIphone')) $('#footerIphone').addEventListener('click', (e) => { e.preventDefault(); showInstallGuide('ios'); });
  if ($('#btnAndroid')) $('#btnAndroid').addEventListener('click', (e) => { e.preventDefault(); showInstallGuide('android'); });
  if ($('#footerAndroid')) $('#footerAndroid').addEventListener('click', (e) => { e.preventDefault(); showInstallGuide('android'); });
  $('#btnShare').addEventListener('click', shareCard);
  $('#btnCopyLinkedIn').addEventListener('click', () => copyText(captionLinkedIn(), 'LinkedIn caption copied — paste it with your card'));
  $('#btnCopyWhatsApp').addEventListener('click', () => copyText(captionWhatsApp(), 'WhatsApp text copied — attach the card and send'));

  el.fastingRange.addEventListener('input', () => {
    el.fastingVal.textContent = el.fastingRange.value;
    applyManual(true);
  });
  el.sensRange.addEventListener('input', () => {
    updateSensLabel();
    applyManual(true);
  });
  el.btnApplyManual.addEventListener('click', () => applyManual(false));
  el.btnResetPersonal.addEventListener('click', resetPersonal);
  if (el.medChips) el.medChips.addEventListener('click', (e) => {
    const b = e.target.closest('[data-med]'); if (!b) return;
    setMed(b.dataset.med);
  });
  if (el.bodyChips) el.bodyChips.addEventListener('click', (e) => {
    const b = e.target.closest('[data-body]'); if (!b) return;
    setBody(b.dataset.body);
  });
  el.personalBanner.addEventListener('click', (e) => {
    if (e.target.closest('[data-act="reset-personal"]')) resetPersonal();
  });
  el.btnSampleCgm.addEventListener('click', () => {
    const res = GT.parseReadings(SAMPLE_CGM);
    if (res.ok) applyCgm(res, 'Sample CGM file'); else { el.cgmStatus.className = 'cgm-status err'; el.cgmStatus.textContent = res.error; }
  });
  el.cgmFile.addEventListener('change', async () => {
    const f = el.cgmFile.files && el.cgmFile.files[0];
    if (!f) return;
    try {
      const txt = await f.text();
      const res = GT.parseReadings(txt);
      if (res.ok) applyCgm(res, f.name);
      else { el.cgmStatus.className = 'cgm-status err'; el.cgmStatus.textContent = res.error; }
    } catch (err) {
      el.cgmStatus.className = 'cgm-status err';
      el.cgmStatus.textContent = 'Could not read that file. Upload a plain CSV or TXT file.';
    }
    el.cgmFile.value = '';
  });

  [el.photoCamera, el.photoFile].forEach(inp => { if (inp) inp.addEventListener('change', () => onPhotoFile(inp)); });
  if (el.photoResult) el.photoResult.addEventListener('click', (e) => {
    const pick = e.target.closest('[data-photo-pick]');
    if (pick && state.photo) {
      state.photo.pick = pick.dataset.photoPick;
      state.items = [{ id: state.photo.pick, units: 1 }];
      state.active.clear();
      renderAll();
      renderPhotoResult();
      const d = dishMap[state.photo.pick];
      if (d) toast('📷 Changed to ' + d.name);
      return;
    }
    if (e.target.closest('[data-photo-search]')) {
      const b = document.getElementById('builder');
      if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => { if (el.search) el.search.focus(); }, 380);
    }
  });

  let barTick = false;
  window.addEventListener('scroll', () => {
    $('.nav').classList.toggle('stuck', window.scrollY > 8);
    if (!barTick) {
      barTick = true;
      requestAnimationFrame(() => { barTick = false; updateThaliBar(); });
    }
  }, { passive: true });
  window.addEventListener('resize', updateThaliBar, { passive: true });
  if (el.tbGo) el.tbGo.addEventListener('click', () => {
    const tray = $('.tray');
    if (tray) tray.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  /* First-time guide: show once, hide after "Got it". */
  if (el.tour) {
    let done = false;
    try { done = localStorage.getItem('glucothali.tour.v1') === 'done'; } catch (e) {}
    el.tour.hidden = done;
    if (el.tourClose) el.tourClose.addEventListener('click', () => {
      el.tour.hidden = true;
      try { localStorage.setItem('glucothali.tour.v1', 'done'); } catch (e) {}
      toast('You are ready — enjoy your thali! 🍛');
    });
  }

  /* ---------------- boot ---------------- */
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideTooltip();
  });

  /* Support tip and contact buttons — shown only when site-config.js has a link, UPI ID or email. */
  function initSupport() {
    const sec = $('#support');
    if (!sec) return;
    const supUrl = String(CFG.supportUrl || '').trim();
    const upi = String(CFG.upiId || '').trim();
    const upiName = String(CFG.upiName || '').trim();
    const em = String(CFG.contactEmail || '').trim();
    let show = false;
    if (supUrl || upi) {
      const card = $('#supportTip'), box = $('#upiBox'), urlBtn = $('#supportLinkUrl');
      if (card) {
        card.hidden = false;
        show = true;
        if (upi && box) {
          const idText = $('#upiIdText'), upiLink = $('#supportTipLink');
          if (idText) idText.textContent = upi;
          if ($('#upiNameText')) $('#upiNameText').textContent = upiName ? 'Name: ' + upiName : '';
          if (upiLink) upiLink.href = 'upi://pay?pa=' + encodeURIComponent(upi) + (upiName ? '&pn=' + encodeURIComponent(upiName) : '') + '&cu=INR';
          box.hidden = false;
          const copyBtn = $('#btnCopyUpi');
          if (copyBtn) copyBtn.addEventListener('click', () => copyText(upi, 'UPI ID copied — paste it in your UPI app'));
        }
        if (supUrl && urlBtn) {
          urlBtn.href = supUrl;
          urlBtn.textContent = String(CFG.supportLabel || '').trim() || 'Support GlucoThali';
          urlBtn.hidden = false;
        }
      }
    }
    if (em) {
      const card = $('#supportContact'), link = $('#supportContactLink');
      if (card && link) {
        link.href = 'mailto:' + em + '?subject=' + encodeURIComponent('GlucoThali');
        link.textContent = 'Email ' + em;
        card.hidden = false;
        show = true;
      }
    }
    sec.hidden = !show;
  }

  function enable3d() {
    state.three = true;
    document.body.classList.add('has-3d');
    if (window.GT3D && window.GT3D.hero) document.body.classList.add('has-3d-hero');
    if (el.chartModeBtn) {
      el.chartModeBtn.hidden = false;
      el.chartModeBtn.setAttribute('aria-pressed', state.view3d ? 'true' : 'false');
      el.chartModeBtn.textContent = state.view3d ? '🧊 3D view' : '📊 2D view';
    }
    initTilt();
    renderResult();
  }
  function initTilt() {
    if (!window.matchMedia || !window.matchMedia('(hover: hover)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = document.querySelectorAll('.how-card, .personal-card, .support-card, .share-copy, .panel.result, .panel.tray, .panel.swaps');
    cards.forEach(card => {
      card.classList.add('tilt');
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(900px) rotateX(' + (-y * 6).toFixed(2) + 'deg) rotateY(' + (x * 6).toFixed(2) + 'deg)';
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }
  window.addEventListener('gt3d-ready', enable3d);

  function boot() {
    initSupport();
    el.statDishes.textContent = DISHES.length.toLocaleString('en-US');
    if ($('#statGroups')) $('#statGroups').textContent = REGIONS.length;
    syncPersonalControls();
    renderMed();
    renderBody();
    renderPersonalBanner();
    renderLibrary();
    setPreset('idli-sambar');
    fontsReady().then(() => { if (state.ev) drawCardNow(); });
    if (window.GT3D && window.GT3D.ready) enable3d();
  }
  boot();

  /* PWA: register service worker for installable app. */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
})();
