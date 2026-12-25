/* © 2026 Emmanuel Francis — GlucoThali. All rights reserved. Do not copy or reuse without written permission. Contact: emmanuelfrancis2909@gmail.com */
/* GlucoThali — glucose estimate engine
 * Estimated total sugars come from dish.sugars (grams per serving).
 * A small, transparent two-compartment model:
 *   - carbs release from the gut at rate ka (faster for high GI, slower with fibre/fat/protein)
 *   - glucose leaves the blood at rate b (insulin + muscle uptake)
 * Peak rise = C * available carbs * ka * (e^-ka t - e^-b t) / (b - ka)
 * It is an educational estimate, NOT a medical device.
 */
(function () {
  const M = {
    C: 2.3,            // mg/dL rise per gram of available carb
    AVAIL: 0.70,       // share of carbs that reach the blood (rest is fibre / resistant starch)
    AVAIL_SUGAR: 0.88, // simple sugars are absorbed almost fully
    B: 0.0154,         // glucose clearance per minute (~half-life 45 min)
    KA: 0.032,         // gut release rate at GI 55
    KA_REF_GI: 55,
    DURATION: 180
  };
  const RATING = {
    low:    { key:'low',    label:'Low spike',    max:30, color:'#1B8A5A', emoji:'🟢', blurb:'Gentle. A steady line.' },
    medium: { key:'medium', label:'Medium spike', max:48, color:'#D98A00', emoji:'🟠', blurb:'A clear wave. Worth watching.' },
    high:   { key:'high',   label:'High spike',   max:Infinity, color:'#D33A2C', emoji:'🔴', blurb:'A big surge. Time to tweak the plate.' }
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const round = (v, d = 0) => { const p = Math.pow(10, d); return Math.round(v * p) / p; };

  function ratingFor(rise) {
    if (rise < RATING.low.max) return RATING.low;
    if (rise < RATING.medium.max) return RATING.medium;
    return RATING.high;
  }

  function makeDishMap(dishes) {
    const m = {};
    dishes.forEach(d => { m[d.id] = d; });
    return m;
  }

  /* Merge duplicate dishes and drop dish ids that no longer exist. */
  function cleanItems(items, dishMap) {
    const map = new Map();
    items.forEach(it => {
      if (!dishMap[it.id]) return;
      map.set(it.id, (map.get(it.id) || 0) + it.units);
    });
    return Array.from(map.entries()).map(([id, units]) => ({ id, units: clamp(round(units * 2) / 2, 0.5, 6) }));
  }

  function totalsOf(list) {
    const t = { carbs:0, protein:0, fat:0, fibre:0, sugars:0, giCarbs:0, avail:0, kcal:0 };
    list.forEach(({ dish, units }) => {
      t.carbs += dish.carbs * units;
      t.protein += dish.protein * units;
      t.fat += dish.fat * units;
      t.fibre += dish.fibre * units;
      t.sugars += (dish.sugars || 0) * units;
      const availShare = dish.sugar ? M.AVAIL_SUGAR : M.AVAIL;
      t.avail += dish.carbs * units * availShare;
      t.giCarbs += dish.carbs * dish.gi * units;
      t.kcal += (dish.carbs * 4 + dish.protein * 4 + dish.fat * 9) * units;
    });
    t.gi = t.carbs > 0 ? t.giCarbs / t.carbs : 0;
    Object.keys(t).forEach(k => { t[k] = round(t[k], 1); });
    return t;
  }

  /* list: [{dish, units}], mods: {kaMult, ampMult}, personal: {baseline, sensitivity} */
  function simulate(list, mods, personal) {
    mods = mods || {};
    const p = Object.assign({ baseline:95, sensitivity:1 }, personal || {});
    const t = totalsOf(list);
    const n = M.DURATION + 1;

    let a = 0;
    if (t.carbs > 0.5) {
      a = M.KA * (Math.max(t.gi, 10) / M.KA_REF_GI);
      a = a / (1 + 0.035 * t.fibre + 0.018 * t.fat + 0.012 * t.protein);
      a *= (mods.kaMult || 1);
      a = clamp(a, 0.010, 0.058);
    }
    const b = M.B;
    // keep a safely away from b so the closed form stays stable
    if (Math.abs(a - b) < 0.0025) a = a >= b ? b + 0.0025 : b - 0.0025;

    const amp = M.C * clamp(p.sensitivity, 0.5, 2.0) * (mods.ampMult || 1);

    const riseAt = (min) => {
      if (!(t.carbs > 0.5)) return 0;
      const e1 = Math.exp(-a * min), e2 = Math.exp(-b * min);
      return Math.max(0, amp * t.avail * a * (e1 - e2) / (b - a));
    };

    const curve = new Array(n);
    let peakRise = 0, peakTime = 0;
    for (let min = 0; min < n; min++) {
      const r = riseAt(min);
      curve[min] = p.baseline + r;
      if (r > peakRise) { peakRise = r; peakTime = min; }
    }

    // iAUC above baseline for the first 2 hours (trapezoid, mg/dL * min)
    let auc = 0;
    for (let min = 1; min <= 120; min++) auc += (curve[min - 1] - p.baseline + curve[min] - p.baseline) / 2;
    if (peakTime < 5 && peakRise < 0.5) { peakRise = 0; peakTime = 0; }

    const rating = ratingFor(peakRise);
    return {
      baseline: p.baseline,
      curve,
      totals: t,
      effGI: round(t.carbs > 0 ? Math.max(t.gi, 0) : 0, 0),
      ka: a,
      peakRise: round(peakRise, 1),
      peakTime: Math.round(peakTime),
      peakValue: Math.round(p.baseline + peakRise),
      at60: Math.round(curve[60]),
      at120: Math.round(curve[120]),
      riseAt120: round(riseAt(120), 1),
      auc: Math.round(auc),
      rating
    };
  }

  /* ---- swaps ---------------------------------------------------------- */

  /* Regions that use the Indian add-on swaps (curd, kachumber salad). */
  const INDIAN_REGIONS = ['Tamil Nadu','Kerala','Karnataka','Punjabi','Bengali','Gujarati','Maharashtrian','Pan-India','Andhra & Telangana','Odia','Assamese & North East','Kashmiri','Goan','Rajasthani'];

  /* Build the swap menu for the current tray. Each swap is self-contained so
   * the same function can apply it while previewing or after it is clicked. */
  function buildSwaps(items, dishMap) {
    const swaps = [];
    if (!items.length) return swaps;
    const has = (id) => items.some(it => it.id === id);
    const indian = items.some(it => dishMap[it.id] && INDIAN_REGIONS.indexOf(dishMap[it.id].region) !== -1);

    items.forEach(it => {
      const d = dishMap[it.id];
      if (!d) return;
      if (d.swap) {
        const target = dishMap[d.swap.to];
        if (target) {
          swaps.push({
            id: 'replace:' + d.id, kind:'replace', itemKey: d.id, to: target.id,
            units: d.swap.units || null, icon:'🔄', tag:'swap',
            label: d.swap.label, why: d.swap.why
          });
        }
      }
      if (d.carbs >= 26 && it.units > 0.6) {
        swaps.push({
          id: 'half:' + d.id, kind:'half', itemKey: d.id, icon:'✂️', tag:'portion',
          label: 'Halve the ' + d.name.toLowerCase() + ' portion',
          why: indian
            ? 'Half the carb load, a much smaller wave. Add dal or sabzi if you are still hungry.'
            : 'Half the carb load, a much smaller wave. Add a side salad or some protein if you are still hungry.'
        });
      }
    });

    if (!indian) {
      if (!has('side-salad')) {
        swaps.push({ id:'add:side-salad', kind:'add', dishId:'side-salad', icon:'🥗', tag:'add', mods:{ kaMult:0.88, ampMult:0.93 },
          label:'Add a side salad', why:'Leaves and raw veg add fibre with almost no carbs.' });
      }
    } else {
      if (!has('curd')) {
        swaps.push({ id:'add:curd', kind:'add', dishId:'curd', icon:'🥛', tag:'add', mods:{ kaMult:0.84, ampMult:0.88 },
          label:'Add a katori of curd', why:'Protein and fat slow down the carbs. Curd itself has a low GI.' });
      }
      if (!has('salad')) {
        swaps.push({ id:'add:salad', kind:'add', dishId:'salad', icon:'🥗', tag:'add', mods:{ kaMult:0.88, ampMult:0.93 },
          label:'Add a plate of kachumber salad', why:'Raw veg adds fibre with almost no carbs.' });
      }
    }
    const hasSalad = indian ? has('salad') : has('side-salad');
    if (items.length >= 2 && !hasSalad) {
      swaps.push({ id:'habit:vegfirst', kind:'habit', icon:'🥦', tag:'habit', mods:{ kaMult:0.72, ampMult:0.92 },
        label: indian ? 'Eat the sabzi & salad first' : 'Eat the salad or veg first',
        why:'Fibre reaches the gut first and slows sugar absorption. Carbs last.' });
    }
    swaps.push({ id:'habit:walk', kind:'habit', icon:'🚶', tag:'habit', mods:{ ampMult:0.80, kaMult:1.03 },
      label:'Take a 15-minute walk after eating', why:'Working muscles pull sugar out of the blood without needing extra insulin.' });

    return swaps;
  }

  /* Apply the active swaps to a copy of the tray. Returns {list, mods}. */
  function applySwaps(items, swapMap, activeIds) {
    let list = items.map(it => ({ id: it.id, units: it.units }));
    const mods = { kaMult:1, ampMult:1 };
    activeIds.forEach(id => {
      const sw = swapMap[id];
      if (!sw) return;
      if (sw.kind === 'replace') {
        list = list.map(it => it.id === sw.itemKey ? { id: sw.to, units: sw.units || it.units } : it);
      } else if (sw.kind === 'half') {
        list = list.map(it => it.id === sw.itemKey ? { id: it.id, units: it.units * 0.5 } : it);
      } else if (sw.kind === 'add') {
        if (!list.some(it => it.id === sw.dishId)) list.push({ id: sw.dishId, units: 1 });
      }
      if (sw.mods) {
        if (sw.mods.kaMult) mods.kaMult *= sw.mods.kaMult;
        if (sw.mods.ampMult) mods.ampMult *= sw.mods.ampMult;
      }
    });
    list = list.filter(it => (it.units || 0) > 0.05).map(it => ({ id: it.id, units: it.units }));
    return { list, mods };
  }

  function listToMeal(list, dishMap) {
    return list.map(it => ({ dish: dishMap[it.id], units: it.units })).filter(x => x.dish);
  }

  /* Full result for the current state, with before/after and per-swap previews. */
  function evaluate(opts) {
    const { items, dishMap, personal, active } = opts;
    const clean = cleanItems(items, dishMap);
    const swaps = buildSwaps(clean, dishMap);
    const swapMap = {};
    swaps.forEach(s => { swapMap[s.id] = s; });
    const activeValid = Array.from(active).filter(id => swapMap[id]);

    const curApplied = applySwaps(clean, swapMap, activeValid);
    const current = simulate(listToMeal(curApplied.list, dishMap), curApplied.mods, personal);

    const baseApplied = applySwaps(clean, swapMap, []);
    const base = simulate(listToMeal(baseApplied.list, dishMap), baseApplied.mods, personal);

    const previews = {};
    swaps.forEach(s => {
      const set = new Set(activeValid);
      if (set.has(s.id)) set.delete(s.id); else set.add(s.id);
      const ap = applySwaps(clean, swapMap, Array.from(set));
      const sim = simulate(listToMeal(ap.list, dishMap), ap.mods, personal);
      const deltaPct = current.peakRise > 0 ? ((sim.peakRise - current.peakRise) / current.peakRise) * 100 : 0;
      previews[s.id] = {
        peakRise: sim.peakRise, rating: sim.rating, deltaPct: round(deltaPct, 0),
        kcal: Math.round(sim.totals.kcal), deltaKcal: Math.round(sim.totals.kcal - current.totals.kcal)
      };
    });

    return { clean, swaps, swapMap, active: activeValid, current, base, previews, applied: curApplied };
  }

  /* ---- personalisation ------------------------------------------------ */

  function percentile(sorted, p) {
    if (!sorted.length) return 0;
    const idx = (sorted.length - 1) * p;
    const lo = Math.floor(idx), hi = Math.ceil(idx);
    return sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo);
  }

  /* Read a CSV / pasted export from a CGM app or glucometer.
   * Finds one glucose value per line, converts mmol/L to mg/dL, then estimates
   * a fasting baseline (10th percentile) and a personal response factor. */
  function parseReadings(text) {
    if (!text || !text.trim()) return { ok:false, error:'The file is empty.' };
    const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    let values = [];
    lines.forEach(line => {
      const fields = line.split(/[,;\t]/).map(f => f.replace(/^"|"$/g, '').trim());
      if (fields.length === 1) {
        const v = parseFloat(fields[0]);
        if (isFinite(v) && v > 1 && v < 700) values.push(v);
        return;
      }
      // skip header rows (no numeric value in the fields after the first)
      let found = null;
      for (let i = 1; i < fields.length; i++) {
        const v = parseFloat(fields[i]);
        if (!isFinite(v)) continue;
        // a bare number without units, in a plausible glucose range
        if (v >= 1.5 && v <= 650 && /^[-+]?\d*\.?\d+$/.test(fields[i])) { found = v; break; }
      }
      if (found !== null) values.push(found);
    });
    if (values.length < 5) {
      return { ok:false, error:'I could not find at least 5 glucose readings. Use a CSV with one reading per row, like "2026-12-17 08:00,118" or just one number per line.' };
    }
    let unit = 'mg/dL';
    const mid = percentile(values.slice().sort((a, b) => a - b), 0.5);
    if (mid < 35) { values = values.map(v => v * 18.0182); unit = 'mmol/L'; }
    values = values.filter(v => v >= 40 && v <= 450).sort((a, b) => a - b);
    if (values.length < 5) return { ok:false, error:'The readings are outside a plausible glucose range.' };

    const baseline = clamp(Math.round(percentile(values, 0.10)), 70, 140);
    const rises = values.map(v => Math.max(0, v - baseline));
    const meanRise = rises.reduce((s, v) => s + v, 0) / rises.length;
    const sensitivity = clamp(round(meanRise / 24, 2), 0.65, 1.5);
    return { ok:true, count: values.length, baseline, sensitivity, unit, meanRise: Math.round(meanRise) };
  }

  window.GT = {
    MODEL: M, RATING, clamp, round, ratingFor, makeDishMap, cleanItems, totalsOf,
    simulate, buildSwaps, applySwaps, listToMeal, evaluate, parseReadings
  };
})();
