/* Packliste PWA – Offline-First Application with Supabase Sync */
(function () {
  'use strict';

  const STORAGE_KEY = 'packliste_pwa_state_v7';
  const SYNC_CFG_KEY = 'packliste_pwa_supabase_cfg_v1';
  const THEME_KEY = 'packliste_pwa_theme_v1';
  const DEFAULT_SUPABASE_URL = 'https://seufbkrpebmhzfxalewg.supabase.co';
  const DEFAULT_SUPABASE_KEY = 'sb_publishable_coENg3NAU8ORTGorxMjgMA_kKO9x5Yz';

  const _memStore = {};
  function safeGetItem(k) {
    try { return window.localStorage ? window.localStorage.getItem(k) : (_memStore[k] ?? null); }
    catch { return _memStore[k] ?? null; }
  }
  function safeSetItem(k, v) {
    _memStore[k] = v;
    try { if (window.localStorage) window.localStorage.setItem(k, v); }
    catch {}
  }

  const CABIN_BAGS = new Set(['Handgepäck', 'Personal Item', 'Rucksack', 'Bauchtasche', 'Am Mann']);
  const CHECKED_BAGS = new Set(['Koffer', 'Backpack', 'Auto', 'Korb / Kiste']);
  const WEIGHT_EXCLUDED_BAGS = new Set(['Am Mann']);
  const DEFAULT_FLIGHT_LIMITS = { 'Koffer': 23, 'Backpack': 20, 'Handgepäck': 8, 'Personal Item': 4 };
  const LUGGAGE_CAPS = {
    cabin: {
      'unterhosen': 8, 'socken': 8, 't-shirts': 6, 'polo-shirts': 2,
      'kurze-hose-alltag': 2, 'sporthose-kurz': 1, 'jeans': 1,
      'stoffhose-chino': 1, 'wanderhose': 1, 'hemden-kurz': 2,
      'hemden-lang': 1, 'badehose': 2, 'pullover': 1, 'strickjacke': 1,
    },
    personal: {
      'unterhosen': 5, 'socken': 5, 't-shirts': 4, 'polo-shirts': 2,
      'kurze-hose-alltag': 2, 'sporthose-kurz': 1, 'jeans': 1,
      'stoffhose-chino': 1, 'wanderhose': 1, 'hemden-kurz': 1,
      'hemden-lang': 1, 'badehose': 1, 'pullover': 1, 'strickjacke': 1,
    },
  };

  const BAG_PRESETS = {
    Flug: [
      { label: '✈ Koffer + Handgepäck + Personal Item', bags: ['Koffer', 'Handgepäck', 'Personal Item', 'Waschtasche', 'Am Mann'], limits: { 'Koffer': 23, 'Handgepäck': 8, 'Personal Item': 4 } },
      { label: '🎒 Backpack + Personal Item', bags: ['Backpack', 'Personal Item', 'Waschtasche', 'Am Mann'], limits: { 'Backpack': 20, 'Personal Item': 5 } },
      { label: '🧳 Nur Handgepäck + Personal Item', bags: ['Handgepäck', 'Personal Item', 'Waschtasche', 'Am Mann'], limits: { 'Handgepäck': 8, 'Personal Item': 4 } },
      { label: '⚡ Nur Personal Item (Light)', bags: ['Personal Item', 'Waschtasche', 'Am Mann'], limits: { 'Personal Item': 5 } },
    ],
    Auto: [
      { label: '🚗 Auto + Koffer + Rucksack', bags: ['Koffer', 'Rucksack', 'Waschtasche', 'Am Mann', 'Auto'], limits: {} },
      { label: '⛺ Camper / Roadtrip (komplett)', bags: ['Koffer', 'Rucksack', 'Waschtasche', 'Am Mann', 'Auto', 'Korb / Kiste'], limits: {} },
    ],
    Bahn: [
      { label: '🚆 Koffer + Rucksack', bags: ['Koffer', 'Rucksack', 'Waschtasche', 'Am Mann'], limits: {} },
      { label: '🎒 Backpack + Personal Item', bags: ['Backpack', 'Personal Item', 'Waschtasche', 'Am Mann'], limits: {} },
    ],
  };

  const ALL_TAGS = [
    { id: 'always', label: 'Immer dabei' },
    { id: 'warm', label: 'Warm / Sommer' },
    { id: 'moderate', label: 'Gemäßigt' },
    { id: 'cold', label: 'Kalt / Winter' },
    { id: 'rain', label: 'Regen' },
    { id: 'beach', label: 'Strand / Baden' },
    { id: 'hiking', label: 'Wandern' },
    { id: 'diving', label: 'Tauchen / Schnorcheln' },
    { id: 'camping', label: 'Camping' },
    { id: 'fewo', label: 'Ferienwohnung' },
    { id: 'car', label: 'Auto / Camper' },
    { id: 'flight', label: 'Flug' },
    { id: 'international', label: 'Fernreise / Nicht-EU' },
    { id: 'photo', label: 'Fotografie (DSLR)' },
    { id: 'drone', label: 'Drohne' },
    { id: 'business', label: 'Business / Schick' },
    { id: 'music', label: 'Musik / Gitarre' },
    { id: 'long', label: 'Langzeit (≥14d)' },
  ];

  // Runtime UI state
  let state = loadState();
  let syncCfg = loadSyncCfg();
  let ui = {
    activeTab: 'pack',
    groupBy: 'category',
    filter: 'all',
    bagFilter: '',
    search: '',
    selectMode: false,
    selectShowArchived: false,
    collapsedGroups: {},
    wizMode: 'profile',
    wizSelectedBags: [],
    wizBagLimits: {},
    etSelectedBags: [],
    etBagLimits: {},
    pendingBundle: null,
    editBundles: [],
  };
  let syncDebounceTimer = null;

  // ---------- Utilities ----------
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function slugify(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || ('item-' + Date.now());
  }

  function formatKg(grams) {
    return (grams / 1000).toFixed(1).replace('.', ',') + ' kg';
  }

  function formatWeight(grams) {
    if (!grams) return '';
    if (grams >= 1000) return formatKg(grams);
    return Math.round(grams) + ' g';
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  // ---------- Persistence ----------
  function ensurePersonalItemBag(s) {
    if (Array.isArray(s.bags) && !s.bags.includes('Personal Item')) {
      const idx = s.bags.indexOf('Handgepäck');
      if (idx >= 0) s.bags.splice(idx + 1, 0, 'Personal Item');
      else s.bags.push('Personal Item');
    }
    if (Array.isArray(s.catalog)) {
      const initMap = {};
      if (window.INITIAL_PACKLISTE_DATA && Array.isArray(window.INITIAL_PACKLISTE_DATA.catalog)) {
        window.INITIAL_PACKLISTE_DATA.catalog.forEach((c, idx) => { initMap[c.id] = { c, idx }; });
      }
      s.catalog.forEach((c, idx) => {
        if (typeof c.sortOrder !== 'number') {
          c.sortOrder = initMap[c.id] ? initMap[c.id].idx : idx;
        }
        if (!c.initialDefaults) {
          const base = initMap[c.id]?.c;
          c.initialDefaults = {
            weightG: base ? base.defaultWeightG : (c.defaultWeightG || 0),
            flightRule: base ? (base.flightRule || null) : (c.flightRule || null),
            qtyFormula: deepClone(base ? base.qtyFormula : (c.qtyFormula || { type: 'fixed', qty: 1 })),
          };
        }
      });
    }
    return s;
  }

  function isWeightModified(ci) {
    if (!ci || !ci.initialDefaults) return false;
    return (ci.defaultWeightG || 0) !== (ci.initialDefaults.weightG || 0);
  }

  function isRuleModified(ci) {
    if (!ci || !ci.initialDefaults) return false;
    const ruleChanged = (ci.flightRule || null) !== (ci.initialDefaults.flightRule || null);
    const fA = ci.qtyFormula || { type: 'fixed', qty: 1 };
    const fB = ci.initialDefaults.qtyFormula || { type: 'fixed', qty: 1 };
    return ruleChanged || JSON.stringify(fA) !== JSON.stringify(fB);
  }

  function formatFormulaShort(f) {
    if (!f || f.type === 'fixed') return `Fest ${f?.qty || 1}×`;
    if (f.type === 'per_day_wash') return `1/Tag +${f.extra ?? 1}${f.max ? ` (max ${f.max})` : ''}`;
    if (f.type === 'ratio_day_wash') return `${String(f.ratio ?? 0.7).replace('.', ',')}×/Tag (${f.min || 1}–${f.max || '∞'})`;
    return 'Fest 1×';
  }

  function compareByExcelOrder(a, b) {
    const oa = typeof a.sortOrder === 'number' ? a.sortOrder : 9999;
    const ob = typeof b.sortOrder === 'number' ? b.sortOrder : 9999;
    if (oa !== ob) return oa - ob;
    return a.name.localeCompare(b.name);
  }

  function normalizeCatalogSortOrders() {
    const catOrder = [...state.categories, 'Sonstiges'];
    state.catalog.sort((a, b) => {
      const ca = catOrder.indexOf(a.category), cb = catOrder.indexOf(b.category);
      const ia = ca === -1 ? 99 : ca, ib = cb === -1 ? 99 : cb;
      if (ia !== ib) return ia - ib;
      return compareByExcelOrder(a, b);
    });
    state.catalog.forEach((c, idx) => { c.sortOrder = idx; });
  }

  function moveCatalogItem(itemId, dir) {
    const item = state.catalog.find((c) => c.id === itemId);
    if (!item) return;
    normalizeCatalogSortOrders();
    const sameCat = state.catalog.filter((c) => c.category === item.category).sort(compareByExcelOrder);
    const pos = sameCat.findIndex((c) => c.id === itemId);
    const swapIdx = pos + dir;
    if (pos < 0 || swapIdx < 0 || swapIdx >= sameCat.length) return;
    const other = sameCat[swapIdx];
    const tmp = item.sortOrder;
    item.sortOrder = other.sortOrder;
    other.sortOrder = tmp;
    normalizeCatalogSortOrders();
    saveState();
    renderCatalogTab();
  }

  function placeCatalogItemAtPosition(item, targetPos1Based) {
    const sameCat = state.catalog
      .filter((c) => c.category === item.category && c.id !== item.id)
      .sort(compareByExcelOrder);
    const idx = Math.max(0, Math.min(sameCat.length, (parseInt(targetPos1Based, 10) || (sameCat.length + 1)) - 1));
    sameCat.splice(idx, 0, item);
    const catBase = Math.max(0, state.categories.indexOf(item.category)) * 1000;
    sameCat.forEach((c, i) => { c.sortOrder = catBase + i; });
    normalizeCatalogSortOrders();
  }

  function loadState() {
    try {
      const raw = safeGetItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.catalog) && Array.isArray(parsed.trips)) {
          return ensurePersonalItemBag(parsed);
        }
      }
    } catch (e) {
      console.warn('Fehler beim Laden aus localStorage:', e);
    }
    return ensurePersonalItemBag(deepClone(window.INITIAL_PACKLISTE_DATA));
  }

  function saveState(triggerAutoSync = true, preserveTimestamp = false) {
    if (!preserveTimestamp || !state.updatedAt) {
      state.updatedAt = new Date().toISOString();
    }
    try {
      safeSetItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      toast('Speicher voll – bitte JSON Backup erstellen!');
    }
    if (triggerAutoSync && syncCfg.autoSync && syncCfg.accessToken && navigator.onLine) {
      clearTimeout(syncDebounceTimer);
      syncDebounceTimer = setTimeout(() => supabasePush(true), 1800);
    }
  }

  function loadSyncCfg() {
    try {
      const raw = safeGetItem(SYNC_CFG_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!parsed.url) parsed.url = DEFAULT_SUPABASE_URL;
        if (!parsed.anonKey) parsed.anonKey = DEFAULT_SUPABASE_KEY;
        if (typeof parsed.autoSync !== 'boolean') parsed.autoSync = true;
        return parsed;
      }
    } catch (e) {}
    return {
      url: DEFAULT_SUPABASE_URL,
      anonKey: DEFAULT_SUPABASE_KEY,
      email: '',
      accessToken: '',
      refreshToken: '',
      userId: '',
      autoSync: true,
      lastSync: '',
    };
  }

  function saveSyncCfg() {
    safeSetItem(SYNC_CFG_KEY, JSON.stringify(syncCfg));
  }

  // ---------- Helpers ----------
  function getCatalogMap() {
    const map = {};
    for (const item of state.catalog) map[item.id] = item;
    return map;
  }

  function getActiveTrip() {
    let trip = state.trips.find((t) => t.id === state.activeTripId);
    if (!trip && state.trips.length > 0) {
      trip = state.trips[0];
      state.activeTripId = trip.id;
    }
    return trip || null;
  }

  function getTripAvailableBags(trip) {
    if (trip && Array.isArray(trip.selectedBags) && trip.selectedBags.length > 0) {
      return trip.selectedBags;
    }
    return state.bags;
  }

  // Waschtasche kommt normal in den Koffer; wenn es keinen gibt, dann ins Handgepäck (Fallback: Backpack/Personal Item/Rucksack/Auto)
  function getWaschtascheParentBag(selectedBags) {
    const avail = Array.isArray(selectedBags) && selectedBags.length > 0 ? selectedBags : state.bags;
    for (const cand of ['Koffer', 'Handgepäck', 'Backpack', 'Personal Item', 'Rucksack', 'Auto']) {
      if (avail.includes(cand)) return cand;
    }
    return null;
  }

  function resolveEffectiveBag(bag, trip) {
    if (bag === 'Waschtasche') {
      return getWaschtascheParentBag(getTripAvailableBags(trip)) || 'Waschtasche';
    }
    return bag || '';
  }

  // Intelligentes Mapping eines Artikels auf die für diese Reise gewählten Gepäckstücke
  function mapBagToSelected(preferredBag, ci, selectedBags, transport) {
    const avail = Array.isArray(selectedBags) && selectedBags.length > 0 ? selectedBags : state.bags;
    const has = (b) => avail.includes(b);
    const firstOf = (list) => list.find((b) => has(b)) || '';

    const mainLuggage = firstOf(['Koffer', 'Backpack', 'Handgepäck', 'Personal Item', 'Auto', 'Rucksack']) || avail[0] || '';
    const cabinMain = firstOf(['Handgepäck', 'Personal Item', 'Rucksack', 'Am Mann', 'Bauchtasche']) || avail[0] || '';
    const personalBag = firstOf(['Personal Item', 'Am Mann', 'Bauchtasche', 'Rucksack', 'Handgepäck']) || cabinMain;
    const wtParent = getWaschtascheParentBag(avail) || mainLuggage;

    // Die Waschtasche selbst kommt in den Koffer (oder Handgepäck, falls kein Koffer gewählt)
    if (ci && ci.id === 'waschtasche') return wtParent;

    if (transport === 'Flug' && ci) {
      if (ci.flightRule === 'cabin_only') {
        if (preferredBag && has(preferredBag) && CABIN_BAGS.has(preferredBag)) return preferredBag;
        if (ci.category === 'Dokumente etc.' || ci.id === 'handy' || ci.id === 'sonnenbrille') return personalBag;
        return cabinMain;
      }
      if (ci.flightRule === 'checked_only') {
        const checked = firstOf(['Koffer', 'Backpack']);
        if (checked) return checked;
        return cabinMain;
      }
    }

    if (preferredBag && has(preferredBag)) return preferredBag;
    if (ci) {
      if (ci.category === 'Hygiene' && has('Waschtasche')) return 'Waschtasche';
      if (ci.category === 'Dokumente etc.') return personalBag;
      if (ci.category === 'Technik') return cabinMain;
      if (ci.category === 'Camping') return firstOf(['Auto', 'Korb / Kiste', 'Backpack', 'Koffer']) || mainLuggage;
    }
    return mainLuggage;
  }

  function getUsageStats() {
    const used = {};
    const unused = {};
    for (const t of state.trips) {
      for (const e of t.items) {
        used[e.itemId] = (used[e.itemId] || 0) + 1;
        if (e.unused) unused[e.itemId] = (unused[e.itemId] || 0) + 1;
      }
    }
    return { used, unused };
  }

  function isBallast(itemId, stats) {
    const u = stats.unused[itemId] || 0;
    const total = stats.used[itemId] || 0;
    return u >= 2 || (u >= 1 && total > 0 && u / total >= 0.5);
  }

  function evaluateFlightWarning(trip, catItem, entry) {
    if (!trip || trip.profile?.transport !== 'Flug' || !catItem || !catItem.flightRule) return null;
    const rawBag = entry.bag || '';
    const bag = resolveEffectiveBag(rawBag, trip);
    const avail = getTripAvailableBags(trip);
    const hasCheckedBag = avail.some((b) => b === 'Koffer' || b === 'Backpack');
    const viaWt = rawBag === 'Waschtasche' && bag !== 'Waschtasche';

    if (catItem.flightRule === 'cabin_only') {
      if (!bag || CHECKED_BAGS.has(bag)) {
        return { severity: 'danger', text: viaWt ? `Akku/Wert (Waschtasche in ${bag}) → ins Handgepäck!` : 'Akku/Wert → ins Handgepäck / Personal Item!' };
      }
    } else if (catItem.flightRule === 'checked_only') {
      if (!hasCheckedBag) {
        return { severity: 'danger', text: 'Kein Aufgabegepäck gewählt – darf nicht mit in die Kabine!' };
      }
      if (CABIN_BAGS.has(bag)) {
        return { severity: 'danger', text: viaWt ? `Klinge/Werkzeug (Waschtasche in ${bag}) → ins Aufgabegepäck!` : 'Klinge/Werkzeug → ins Aufgabegepäck!' };
      }
    } else if (catItem.flightRule === 'liquid') {
      if (CABIN_BAGS.has(bag)) {
        return { severity: 'warn', text: viaWt ? `Flüssigkeit (Waschtasche in ${bag}) → max. 100 ml im Beutel` : 'Flüssigkeit → max. 100 ml im Beutel' };
      }
    }
    return null;
  }

  function getLuggageTier(selectedBags) {
    const avail = Array.isArray(selectedBags) && selectedBags.length > 0 ? selectedBags : state.bags;
    if (avail.some((b) => b === 'Koffer' || b === 'Backpack' || b === 'Auto' || b === 'Korb / Kiste')) return 'full';
    if (avail.includes('Handgepäck')) return 'cabin';
    return 'personal';
  }

  function applyLuggageCap(catItem, qty, selectedBags) {
    const tier = getLuggageTier(selectedBags);
    if (tier === 'full' || !catItem) return qty;
    const caps = LUGGAGE_CAPS[tier];
    if (caps && caps[catItem.id] != null) return Math.min(qty, caps[catItem.id]);
    const fType = catItem.qtyFormula?.type;
    if (fType === 'per_day_wash') return Math.min(qty, tier === 'cabin' ? 8 : 5);
    if (fType === 'ratio_day_wash') return Math.min(qty, tier === 'cabin' ? 6 : 4);
    return qty;
  }

  function computeFormulaQty(catItem, days, canWash, washInterval, selectedBags = null) {
    const f = catItem.qtyFormula || { type: 'fixed', qty: 1 };
    const effDays = canWash ? Math.min(days, Math.max(2, washInterval || 7)) : days;
    let qty;
    if (f.type === 'per_day_wash') {
      qty = Math.max(1, effDays + (f.extra ?? 1));
      if (f.max) qty = Math.min(f.max, qty);
    } else if (f.type === 'ratio_day_wash') {
      qty = Math.max(f.min || 1, Math.ceil(effDays * (f.ratio || 0.7)));
      if (f.max) qty = Math.min(f.max, qty);
    } else {
      qty = f.qty || 1;
    }
    return applyLuggageCap(catItem, qty, selectedBags);
  }

  function generateSmartTodos(trip) {
    const catMap = getCatalogMap();
    const itemIds = new Set(trip.items.map((e) => e.itemId));
    const prof = trip.profile || {};
    const todos = [];
    const add = (phase, text) => todos.push({ id: 'td-' + Math.random().toString(36).slice(2, 9), phase, text, done: false });

    if (prof.transport === 'Flug' || (prof.activities || []).includes('Fernreise / Nicht-EU') || itemIds.has('reisepass')) {
      add('weeks', 'Reisepass-Gültigkeit (min. 6 Monate) prüfen');
      add('weeks', 'Visum / Einreisebestimmungen & Auslandskrankenversicherung prüfen');
    }
    if (itemIds.has('int-fuehrerschein')) add('weeks', 'Internationalen Führerschein prüfen / beantragen');
    if (itemIds.has('impfpass-gelbfieber') || itemIds.has('malaria-prophylaxe')) {
      add('weeks', 'Impfstatus & Reiseapotheke (Haltbarkeit) prüfen');
    } else {
      add('weeks', 'Reiseapotheke (Kopfschmerz-/Reisetabletten) auf Haltbarkeit prüfen');
    }

    add('days', 'Wäsche waschen für die Reise');
    add('days', 'Verbrauchsmaterial einkaufen (Duschbad, Sonnencreme, Zahnpasta etc.)');
    if (prof.transport === 'Flug') {
      const bagsText = getTripAvailableBags(trip).join(', ');
      add('days', `Freigepäck & Maße bei Airline prüfen (${bagsText})`);
    }
    if (prof.accommodation === 'Camping' || itemIds.has('campingkocher')) {
      add('days', 'Camping-Ausrüstung & Gas-Vorrat prüfen');
    }
    const externalLocs = [];
    for (const e of trip.items) {
      const ci = catMap[e.itemId];
      if (ci && ci.homeLocation) externalLocs.push(`${ci.name} (${ci.homeLocation})`);
    }
    if (externalLocs.length > 0) {
      add('days', 'Aus Lagerort holen: ' + externalLocs.join(', '));
    }

    const chargeDevices = [];
    const deviceIds = ['dslr-mit-zubehoer', 'drohne', 'powerbank', 'kindle', 'zahnbuerste-elektrisch', 'tablet', 'laptop', 'gopro-zubehoer', 'kopfhoerer', 'stirnlampe', 'switch'];
    for (const id of deviceIds) {
      if (itemIds.has(id) && catMap[id]) chargeDevices.push(catMap[id].name);
    }
    if (chargeDevices.length > 0) {
      add('eve', 'Akkus vollständig laden: ' + chargeDevices.join(', '));
    }
    add('eve', 'Offline-Karten, Musik & Kindle-Bücher herunterladen');
    if (prof.transport === 'Flug') add('eve', 'Online Check-in durchführen & Bordkarten offline sichern');
    add('eve', 'Wohnung sichern: Müll raus, Heizung runter, Fenster zu, Stecker ziehen');

    return todos;
  }

  // ---------- Bag Selector UI Helper (for New Trip & Edit Trip Modals) ----------
  function renderBagSelector(prefix, transport, selectedBags, bagLimits) {
    const presetsEl = document.getElementById(prefix + 'BagPresets');
    const gridEl = document.getElementById(prefix + 'BagsGrid');
    const presets = BAG_PRESETS[transport] || BAG_PRESETS.Flug;

    presetsEl.innerHTML = presets
      .map((p, idx) => `<button type="button" class="preset-btn" data-bag-preset="${prefix}:${idx}">${esc(p.label)}</button>`)
      .join('');

    const selSet = new Set(selectedBags || []);
    const wtParent = getWaschtascheParentBag(selectedBags || []);
    gridEl.innerHTML = state.bags
      .map((b) => {
        const checked = selSet.has(b);
        const lim = bagLimits && bagLimits[b] ? bagLimits[b] : '';
        let rightHtml = '';
        if (WEIGHT_EXCLUDED_BAGS.has(b)) {
          rightHtml = '<span class="bag-limit-wrap">ohne Gewicht</span>';
        } else if (b === 'Waschtasche') {
          rightHtml = `<span class="bag-limit-wrap" data-wt-hint="${prefix}">${wtParent ? '↳ in ' + esc(wtParent) : 'separat'}</span>`;
        } else if (transport === 'Flug' || Boolean(lim)) {
          rightHtml = `<span class="bag-limit-wrap"><input class="bag-limit-input" type="number" min="0" max="50" step="1" placeholder="—" data-bag-limit="${prefix}" data-bag-name="${esc(b)}" value="${esc(lim)}" ${checked ? '' : 'disabled'} /> kg</span>`;
        }
        return `
          <div class="bag-opt-row ${checked ? 'checked' : ''}">
            <label>
              <input type="checkbox" data-bag-check="${prefix}" value="${esc(b)}" ${checked ? 'checked' : ''} />
              <span>${esc(b)}</span>
            </label>
            ${rightHtml}
          </div>
        `;
      })
      .join('');
  }

  function applyDefaultBagsForTransport(prefix, transport) {
    const firstPreset = (BAG_PRESETS[transport] || BAG_PRESETS.Flug)[0];
    const bags = [...firstPreset.bags].filter((b) => state.bags.includes(b));
    const limits = Object.assign({}, firstPreset.limits);
    if (prefix === 'wiz') {
      ui.wizSelectedBags = bags;
      ui.wizBagLimits = limits;
    } else {
      ui.etSelectedBags = bags;
      ui.etBagLimits = limits;
    }
    renderBagSelector(prefix, transport, bags, limits);
  }

  function syncBagSelectionFromDom(prefix) {
    const bags = [];
    const limits = {};
    document.querySelectorAll(`input[data-bag-check="${prefix}"]:checked`).forEach((cb) => {
      bags.push(cb.value);
    });
    document.querySelectorAll(`input[data-bag-limit="${prefix}"]`).forEach((inp) => {
      const bName = inp.dataset.bagName;
      const val = parseFloat(inp.value);
      if (bags.includes(bName) && val > 0) limits[bName] = val;
    });
    if (prefix === 'wiz') {
      ui.wizSelectedBags = bags;
      ui.wizBagLimits = limits;
    } else {
      ui.etSelectedBags = bags;
      ui.etBagLimits = limits;
    }
  }

  // ---------- Theme & Online Status ----------
  function initTheme() {
    const saved = safeGetItem(THEME_KEY);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    safeSetItem(THEME_KEY, next);
  }

  function updateNetworkStatus() {
    const pill = document.getElementById('netPill');
    const lbl = document.getElementById('netLabel');
    const online = navigator.onLine;
    pill.classList.toggle('offline', !online);
    lbl.textContent = online ? 'Online' : 'Offline';
  }

  // ---------- Navigation ----------
  function switchTab(tab) {
    ui.activeTab = tab;
    document.querySelectorAll('.tab-view').forEach((s) => s.classList.add('hidden'));
    const target = document.getElementById('tab-' + tab);
    if (target) target.classList.remove('hidden');

    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });

    if (tab === 'pack') renderPackTab();
    else if (tab === 'prep') renderPrepTab();
    else if (tab === 'catalog') renderCatalogTab();
    else if (tab === 'trips') renderTripsSyncTab();
  }

  // ---------- TAB 1: PACKLISTE ----------
  function renderPackTab() {
    const trip = getActiveTrip();
    const catMap = getCatalogMap();
    const stats = getUsageStats();

    const sel = document.getElementById('tripSelector');
    sel.innerHTML = state.trips
      .map((t) => `<option value="${esc(t.id)}" ${trip && t.id === trip.id ? 'selected' : ''}>${esc(t.name)} (${t.days}d · ${t.items.length} Art.)</option>`)
      .join('');

    if (!trip) {
      document.getElementById('packListContainer').innerHTML = '<div class="card muted">Noch keine Reise vorhanden. Klicke oben auf „+ Neue Reise“.</div>';
      return;
    }

    const prof = trip.profile || {};
    const availBags = getTripAvailableBags(trip);
    const bagLimits = trip.bagLimits || {};

    const metaBadges = [
      `<span class="badge badge-muted">📅 ${trip.days} Tage</span>`,
      `<span class="badge badge-info">${prof.transport === 'Flug' ? '✈' : prof.transport === 'Auto' ? '🚗' : '🚆'} ${esc(prof.transport || 'Flug')}</span>`,
      `<span class="badge badge-muted">🏠 ${esc(prof.accommodation || 'Hotel')}</span>`,
      `<span class="badge badge-muted">🌤 ${esc(prof.climate || 'Warm')}</span>`,
    ];
    if (prof.canWash) metaBadges.push(`<span class="badge badge-success">🧺 Waschen alle ${prof.washInterval || 7}d</span>`);
    document.getElementById('tripMetaRow').innerHTML = metaBadges.join('');

    const totalCount = trip.items.length;
    let doneCount = 0;
    let totalGrams = 0;
    let amMannCount = 0;
    const bagGrams = {};
    const bagCounts = {};
    const flightWarnings = [];

    // Pre-seed selected bags so empty chosen bags are still visible!
    for (const b of availBags) {
      bagGrams[b] = 0;
      bagCounts[b] = 0;
    }

    for (const e of trip.items) {
      const ci = catMap[e.itemId];
      if (!ci) continue;
      if (e.status === 'packed') doneCount++;
      const w = (ci.defaultWeightG || 0) * (e.qty || 1);
      const bKey = e.bag || 'Ohne Zuordnung';
      if (WEIGHT_EXCLUDED_BAGS.has(bKey)) {
        amMannCount++;
      } else {
        totalGrams += w;
      }
      bagGrams[bKey] = (bagGrams[bKey] || 0) + w;
      bagCounts[bKey] = (bagCounts[bKey] || 0) + 1;

      const fw = evaluateFlightWarning(trip, ci, e);
      if (fw) flightWarnings.push({ name: ci.name, bag: bKey, fw });
    }

    // Waschtasche zählt gewichtsmäßig zu Koffer (oder Handgepäck, falls kein Koffer vorhanden)
    const waschtascheParent = getWaschtascheParentBag(availBags);
    const waschtascheGrams = bagGrams['Waschtasche'] || 0;
    const effectiveBagGrams = Object.assign({}, bagGrams);
    if (waschtascheParent && waschtascheParent !== 'Waschtasche' && waschtascheGrams > 0) {
      effectiveBagGrams[waschtascheParent] = (effectiveBagGrams[waschtascheParent] || 0) + waschtascheGrams;
    }

    // Check weight limits exceeded (using effectiveBagGrams; Am Mann & Waschtasche haben kein eigenes Limit)
    const overLimitBags = [];
    for (const [b, limKg] of Object.entries(bagLimits)) {
      if (WEIGHT_EXCLUDED_BAGS.has(b) || b === 'Waschtasche') continue;
      if (limKg > 0 && (effectiveBagGrams[b] || 0) > limKg * 1000) {
        overLimitBags.push({ bag: b, actual: formatKg(effectiveBagGrams[b]), limit: limKg });
      }
    }

    const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;
    document.getElementById('progressText').textContent = `${doneCount} / ${totalCount} gepackt (${pct} %)`;
    document.getElementById('totalWeightText').textContent = `≈ ${formatKg(totalGrams)} Gepäck${amMannCount > 0 ? ' (ohne Am Mann)' : ''}`;
    document.getElementById('progressFill').style.width = pct + '%';

    // Bag Chips (ordered by availBags first, then any extra bags used)
    const bagKeys = [...availBags];
    for (const k of Object.keys(bagCounts)) {
      if (!bagKeys.includes(k) && bagCounts[k] > 0) bagKeys.push(k);
    }

    document.getElementById('bagChips').innerHTML =
      `<button type="button" class="bag-chip ${ui.bagFilter === '' ? 'active' : ''}" data-bag-chip="">Alle Gepäckstücke <span class="wt">(${totalCount})</span></button>` +
      bagKeys
        .map((b) => {
          const cnt = bagCounts[b] || 0;
          const val = b === 'Ohne Zuordnung' ? '__NONE__' : b;
          const active = ui.bagFilter === val ? 'active' : '';
          if (WEIGHT_EXCLUDED_BAGS.has(b)) {
            return `<button type="button" class="bag-chip ${active}" data-bag-chip="${esc(val)}" title="Wird direkt am Körper getragen – zählt nicht zum Gepäckgewicht">${esc(b)} <span class="wt">${cnt} · ohne Gewicht</span></button>`;
          }
          if (b === 'Waschtasche') {
            const destTxt = waschtascheParent ? ` ↳ ${waschtascheParent}` : '';
            const titleTxt = waschtascheParent ? `Kommt in ${waschtascheParent} und zählt dort zum Gewicht` : '';
            return `<button type="button" class="bag-chip ${active}" data-bag-chip="${esc(val)}" title="${esc(titleTxt)}">${esc(b)}${esc(destTxt)} <span class="wt">${cnt} · ${formatKg(bagGrams[b] || 0)}</span></button>`;
          }
          const grams = effectiveBagGrams[b] || 0;
          const limKg = bagLimits[b];
          const over = limKg > 0 && grams > limKg * 1000;
          const hasWtInside = b === waschtascheParent && waschtascheGrams > 0;
          const wtLabel = limKg > 0 ? `${formatKg(grams)} / ${limKg} kg` : formatKg(grams);
          const wtSuffix = hasWtInside ? ' · inkl. WT' : '';
          const titleTxt = hasWtInside ? `Inkl. ${formatKg(waschtascheGrams)} Waschtasche` : '';
          return `<button type="button" class="bag-chip ${active} ${over ? 'over-limit' : ''}" data-bag-chip="${esc(val)}" title="${esc(titleTxt)}">${over ? '⚠ ' : ''}${esc(b)} <span class="wt">${cnt} · ${wtLabel}${wtSuffix}</span></button>`;
        })
        .join('');

    const bagOptionsHtml = (selected) => {
      const primary = [...availBags];
      if (selected && !primary.includes(selected)) primary.push(selected);
      const extras = state.bags.filter((b) => !primary.includes(b));
      let optHtml = `<option value="">— Gepäck —</option>` +
        primary.map((b) => `<option value="${esc(b)}" ${b === selected ? 'selected' : ''}>${esc(b)}</option>`).join('');
      if (extras.length > 0) {
        optHtml += `<optgroup label="Weitere Gepäckstücke">` +
          extras.map((b) => `<option value="${esc(b)}" ${b === selected ? 'selected' : ''}>${esc(b)}</option>`).join('') +
          `</optgroup>`;
      }
      return optHtml;
    };

    // Flight & Weight Limit Warning Banner
    const fwBanner = document.getElementById('flightWarningBanner');
    if (flightWarnings.length > 0 || overLimitBags.length > 0) {
      const parts = [];
      if (overLimitBags.length > 0) {
        parts.push(
          `⚖ <strong>Gewichtslimit überschritten:</strong> ` +
          overLimitBags.map((o) => `<strong>${esc(o.bag)}</strong> (${o.actual} statt max. ${o.limit} kg)`).join(' · ')
        );
      }
      if (flightWarnings.length > 0) {
        const dangerList = flightWarnings.filter((x) => x.fw.severity === 'danger');
        const preview = (dangerList.length ? dangerList : flightWarnings)
          .slice(0, 4)
          .map((x) => `<strong>${esc(x.name)}</strong> (${esc(x.fw.text)})`)
          .join(' · ');
        parts.push(`⚠ <strong>${flightWarnings.length} Fluggepäck-Hinweis(e):</strong> ${preview}${flightWarnings.length > 4 ? ' …' : ''}`);
      }
      fwBanner.innerHTML = `
        <div>${parts.join('<br>')}</div>
        ${flightWarnings.length > 0 ? '<button class="btn btn-sm" id="filterFlightBtn">Nur Hinweise zeigen</button>' : ''}
      `;
      fwBanner.classList.remove('hidden');
      const fBtn = document.getElementById('filterFlightBtn');
      if (fBtn) {
        fBtn.onclick = () => {
          ui.filter = 'flight';
          updateFilterButtons();
          renderPackTab();
        };
      }
    } else {
      fwBanner.classList.add('hidden');
    }

    // Bundle Suggestion Banner
    const bBanner = document.getElementById('bundleSuggestionBanner');
    if (ui.pendingBundle && ui.pendingBundle.missingIds.length > 0) {
      const names = ui.pendingBundle.missingIds.map((id) => catMap[id]?.name).filter(Boolean).join(', ');
      bBanner.innerHTML = `
        <div>🔗 <strong>Zubehör zu ${esc(ui.pendingBundle.sourceName)}:</strong> ${esc(names)}</div>
        <div style="display:flex; gap:0.4rem;">
          <button class="btn btn-sm btn-primary" id="addAllBundleBtn">Alle hinzufügen</button>
          <button class="btn btn-sm" id="dismissBundleBtn">Schließen</button>
        </div>
      `;
      bBanner.classList.remove('hidden');
      document.getElementById('addAllBundleBtn').onclick = () => {
        for (const id of ui.pendingBundle.missingIds) addItemToTrip(id, false);
        ui.pendingBundle = null;
        saveState();
        renderPackTab();
        toast('Zubehör hinzugefügt');
      };
      document.getElementById('dismissBundleBtn').onclick = () => {
        ui.pendingBundle = null;
        bBanner.classList.add('hidden');
      };
    } else {
      bBanner.classList.add('hidden');
    }

    // Selection Mode Toggle Button & Banner
    const selBtn = document.getElementById('toggleSelectModeBtn');
    selBtn.textContent = ui.selectMode ? '✓ Auswahl fertig' : '☑ Artikel wählen';
    selBtn.classList.toggle('btn-toggle-active', ui.selectMode);
    document.getElementById('packToolbar').classList.toggle('hidden', ui.selectMode);

    const smBanner = document.getElementById('selectModeBanner');
    if (ui.selectMode) {
      const activeCatCount = state.catalog.filter((c) => ui.selectShowArchived || !c.archived).length;
      smBanner.innerHTML = `
        <div>☑ <strong>Auswahl-Modus aktiv:</strong> <strong>${trip.items.length}</strong> von ${activeCatCount} Artikeln für <em>${esc(trip.name)}</em> gewählt. Tippe einen Artikel an, um ihn hinzuzufügen oder zu entfernen.</div>
        <div style="display:flex; gap:0.45rem; align-items:center; flex-wrap:wrap;">
          <label class="check-chip" style="background:var(--surface);"><input id="selShowArchCb" type="checkbox" ${ui.selectShowArchived ? 'checked' : ''} /> Archivierte</label>
          <button class="btn btn-sm btn-primary" id="exitSelectModeBtn">✓ Fertig</button>
        </div>
      `;
      smBanner.classList.remove('hidden');
      document.getElementById('selShowArchCb').onchange = (ev) => {
        ui.selectShowArchived = ev.target.checked;
        renderPackTab();
      };
      document.getElementById('exitSelectModeBtn').onclick = () => {
        ui.selectMode = false;
        renderPackTab();
      };

      const qSel = ui.search.trim().toLowerCase();
      const entryMap = {};
      for (const e of trip.items) entryMap[e.itemId] = e;
      const allItems = state.catalog
        .filter((ci) => (ui.selectShowArchived || !ci.archived) && (!qSel || `${ci.name} ${ci.category} ${ci.defaultBag || ''}`.toLowerCase().includes(qSel)))
        .sort(compareByExcelOrder);

      const selGroups = {};
      for (const ci of allItems) {
        const k = ci.category || 'Sonstiges';
        if (!selGroups[k]) selGroups[k] = [];
        selGroups[k].push(ci);
      }
      const catOrd = [...state.categories, 'Sonstiges'];
      const selKeys = Object.keys(selGroups).sort((a, b) => {
        const ia = catOrd.indexOf(a), ib = catOrd.indexOf(b);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });

      const containerSel = document.getElementById('packListContainer');
      if (selKeys.length === 0) {
        containerSel.innerHTML = `<div class="card muted" style="text-align:center;">Kein Katalog-Artikel passt zur Suche.</div>`;
        return;
      }
      containerSel.innerHTML = selKeys
        .map((gKey) => {
          const list = selGroups[gKey];
          const chosenCnt = list.filter((ci) => !!entryMap[ci.id]).length;
          const collapsed = !!ui.collapsedGroups['sel:' + gKey];
          const rowsHtml = collapsed
            ? ''
            : list
                .map((ci) => {
                  const e = entryMap[ci.id];
                  const isSel = !!e;
                  const ruleBadge =
                    ci.flightRule === 'cabin_only' ? '<span class="badge badge-info">✈ Kabine</span>' :
                    ci.flightRule === 'checked_only' ? '<span class="badge badge-danger">✈ Aufgabe</span>' :
                    ci.flightRule === 'liquid' ? '<span class="badge badge-lm">💧 100ml</span>' : '';
                  return `
                    <div class="item-row select-row ${isSel ? 'is-selected-item' : ''}" data-select-item="${esc(ci.id)}">
                      <button class="check-btn ${isSel ? 'checked' : ''}" data-action="toggle-select-item" title="Auswählen / Abwählen">${isSel ? '✓' : ''}</button>
                      <div class="item-main" data-action="toggle-select-item">
                        <div class="item-title-line">
                          <span class="item-name">${esc(ci.name)}</span>
                          ${isSel ? '<span class="badge badge-success">In Reise</span>' : ''}
                          ${ruleBadge}
                          ${ci.archived ? '<span class="badge badge-muted">Archiv</span>' : ''}
                        </div>
                        <div class="muted" style="font-size:0.75rem;">${formatWeight(ci.defaultWeightG || 0)} · ${esc(formatFormulaShort(ci.qtyFormula))}${isSel && e.bag ? ' · ' + esc(e.bag) : ''}</div>
                      </div>
                      <div class="select-row-controls">
                        ${
                          isSel
                            ? `<div class="qty-stepper" data-item-id="${esc(ci.id)}"><button type="button" data-action="sel-qty-dec">−</button><span>${e.qty || 1}</span><button type="button" data-action="sel-qty-inc">+</button></div><select class="row-bag-select" data-action="sel-change-bag" data-item-id="${esc(ci.id)}" aria-label="Gepäckstück">${bagOptionsHtml(e.bag)}</select>`
                            : `<span class="muted" style="font-size:0.75rem;">+ wählen</span>`
                        }
                      </div>
                    </div>
                  `;
                })
                .join('');
          return `
            <div class="group-section">
              <div class="group-header" data-toggle-group="${esc('sel:' + gKey)}">
                <span>${collapsed ? '▸' : '▾'} ${esc(gKey)}</span>
                <span class="group-stats">${chosenCnt} / ${list.length} gewählt</span>
              </div>
              ${rowsHtml}
            </div>
          `;
        })
        .join('');
      return;
    } else {
      smBanner.classList.add('hidden');
    }

    // Filter items
    const q = ui.search.trim().toLowerCase();
    const filtered = trip.items.filter((e) => {
      const ci = catMap[e.itemId];
      if (!ci) return false;
      if (ui.bagFilter === '__NONE__' && e.bag) return false;
      if (ui.bagFilter && ui.bagFilter !== '__NONE__' && e.bag !== ui.bagFilter) return false;

      if (ui.filter === 'open' && e.status === 'packed') return false;
      else if (ui.filter === 'todo' && e.status !== 'todo') return false;
      else if (ui.filter === 'lastMinute' && !ci.lastMinute) return false;
      else if (ui.filter === 'flight' && !evaluateFlightWarning(trip, ci, e)) return false;

      if (q) {
        const hay = `${ci.name} ${e.note || ''} ${e.bag || ''} ${ci.category} ${ci.homeLocation || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    // Group items
    const groups = {};
    const groupOrder = ui.groupBy === 'category' ? [...state.categories, 'Sonstiges'] : [...availBags, ...state.bags, 'Ohne Zuordnung'];
    for (const e of filtered) {
      const ci = catMap[e.itemId];
      const key = ui.groupBy === 'category' ? (ci.category || 'Sonstiges') : (e.bag || 'Ohne Zuordnung');
      if (!groups[key]) groups[key] = [];
      groups[key].push({ entry: e, cat: ci });
    }

    const keys = Object.keys(groups).sort((a, b) => {
      const ia = groupOrder.indexOf(a);
      const ib = groupOrder.indexOf(b);
      if (ia === -1 && ib === -1) return a.localeCompare(b);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });

    const container = document.getElementById('packListContainer');
    if (keys.length === 0) {
      container.innerHTML = `<div class="card muted" style="text-align:center;">Keine Artikel für diesen Filter gefunden. Nutze das Suchfeld oben, um Artikel aus dem Katalog hinzuzufügen.</div>`;
      return;
    }



    container.innerHTML = keys
      .map((gKey) => {
        const rows = groups[gKey];
        rows.sort((a, b) => {
          const da = a.entry.status === 'packed';
          const db = b.entry.status === 'packed';
          if (da !== db) return da ? 1 : -1;
          return compareByExcelOrder(a.cat, b.cat);
        });

        const gDone = rows.filter((x) => x.entry.status === 'packed').length;
        const gGrams = rows.reduce((acc, x) => acc + (WEIGHT_EXCLUDED_BAGS.has(x.entry.bag) ? 0 : (x.cat.defaultWeightG || 0) * (x.entry.qty || 1)), 0);
        const collapsed = !!ui.collapsedGroups[ui.groupBy + ':' + gKey];
        const limInfo = ui.groupBy === 'bag' && bagLimits[gKey] && !WEIGHT_EXCLUDED_BAGS.has(gKey) && gKey !== 'Waschtasche' ? ` / ${bagLimits[gKey]} kg` : '';
        let gTitle = gKey;
        let gWeightText = formatKg(gGrams);
        if (ui.groupBy === 'bag') {
          if (WEIGHT_EXCLUDED_BAGS.has(gKey)) {
            gWeightText = 'ohne Gepäckgewicht';
          } else if (gKey === 'Waschtasche' && waschtascheParent) {
            gTitle = `Waschtasche (↳ in ${waschtascheParent})`;
          } else if (gKey === waschtascheParent && waschtascheGrams > 0) {
            gWeightText = `${formatKg(gGrams + waschtascheGrams)}${limInfo} (inkl. ${formatKg(waschtascheGrams)} WT)`;
          } else {
            gWeightText = `${formatKg(gGrams)}${limInfo}`;
          }
        }

        const rowsHtml = collapsed
          ? ''
          : rows
              .map(({ entry: e, cat: ci }) => {
                const isDone = e.status === 'packed';
                const fw = evaluateFlightWarning(trip, ci, e);
                const ballast = isBallast(ci.id, stats);
                const statusLabel = e.status === 'packed' ? 'Gepackt' : e.status === 'todo' ? 'Besorgen' : 'Offen';
                const statusCls = e.status === 'packed' ? 'status-packed' : e.status === 'todo' ? 'status-todo' : 'status-open';
                const itemWeight = (ci.defaultWeightG || 0) * (e.qty || 1);
                const weightDisplay = WEIGHT_EXCLUDED_BAGS.has(e.bag) ? '—' : formatWeight(itemWeight);
                const weightTitle = WEIGHT_EXCLUDED_BAGS.has(e.bag) ? `${formatWeight(itemWeight)} – Am Mann (vom Gepäckgewicht ausgeschlossen)` : '';

                return `
                  <div class="item-row ${isDone ? 'is-packed' : ''}" data-item-id="${esc(ci.id)}">
                    <button class="check-btn ${isDone ? 'checked' : ''}" data-action="toggle-check" title="Abhaken">${isDone ? '✓' : ''}</button>
                    <div class="item-main">
                      <div class="item-title-line">
                        <span class="item-name">${esc(ci.name)}</span>
                        ${ci.lastMinute ? '<span class="badge badge-lm" title="Kurz vor Abfahrt packen">⏰ Last-Min</span>' : ''}
                        ${ci.homeLocation ? `<span class="badge badge-muted" title="Lagerort zu Hause">📍 ${esc(ci.homeLocation)}</span>` : ''}
                        ${fw ? `<span class="badge ${fw.severity === 'danger' ? 'badge-danger' : 'badge-lm'}">⚠ ${esc(fw.text)}</span>` : ''}
                        ${ballast ? '<span class="badge badge-muted" title="In früheren Reisen oft unbenutzt">💡 Oft unbenutzt</span>' : ''}
                      </div>
                      <input class="item-note-input" data-action="edit-note" value="${esc(e.note || '')}" placeholder="Notiz hinzufügen..." />
                    </div>
                    <div class="row-controls-mobile">
                      <div class="qty-stepper">
                        <button data-action="qty-dec" aria-label="Weniger">−</button>
                        <span>${e.qty || 1}</span>
                        <button data-action="qty-inc" aria-label="Mehr">+</button>
                      </div>
                      <button class="status-pill ${statusCls}" data-action="cycle-status" title="Status wechseln: Offen → Besorgen → Gepackt">${statusLabel}</button>
                      <select class="row-bag-select" data-action="change-bag" aria-label="Gepäckstück">
                        ${bagOptionsHtml(e.bag)}
                      </select>
                      <span class="muted" style="font-size:0.74rem; min-width:44px; text-align:right;" title="${esc(weightTitle)}">${weightDisplay}</span>
                    </div>
                    <button class="row-del" data-action="remove-item" title="Aus dieser Reise entfernen">✕</button>
                  </div>
                `;
              })
              .join('');

        return `
          <div class="group-section">
            <div class="group-header" data-toggle-group="${esc(ui.groupBy + ':' + gKey)}">
              <span>${collapsed ? '▸' : '▾'} ${esc(gTitle)}</span>
              <span class="group-stats">${gDone}/${rows.length} · ${gWeightText}</span>
            </div>
            ${rowsHtml}
          </div>
        `;
      })
      .join('');
  }

  function updateFilterButtons() {
    document.querySelectorAll('#packFilters .fchip').forEach((b) => {
      b.classList.toggle('active', b.dataset.filter === ui.filter);
    });
  }

  function addItemToTrip(itemId, showBundleCheck = true) {
    const trip = getActiveTrip();
    const catMap = getCatalogMap();
    const ci = catMap[itemId];
    if (!trip || !ci) return;

    const existing = trip.items.find((e) => e.itemId === itemId);
    if (existing) {
      existing.qty = (existing.qty || 1) + 1;
      toast(`${ci.name}: Menge auf ${existing.qty} erhöht`);
    } else {
      const prof = trip.profile || {};
      const qty = computeFormulaQty(ci, trip.days || 7, prof.canWash, prof.washInterval, getTripAvailableBags(trip));
      const bag = mapBagToSelected(ci.defaultBag, ci, getTripAvailableBags(trip), prof.transport);
      trip.items.push({
        itemId: ci.id,
        qty,
        note: '',
        bag,
        status: 'open',
        unused: false,
      });
      toast(`${ci.name} hinzugefügt`);
    }

    if (showBundleCheck && ci.bundles && ci.bundles.length > 0) {
      const present = new Set(trip.items.map((e) => e.itemId));
      const missing = ci.bundles.filter((bid) => !present.has(bid) && catMap[bid]);
      if (missing.length > 0) {
        ui.pendingBundle = { sourceName: ci.name, missingIds: missing };
      }
    }
    saveState();
  }

  function renderQuickAddDropdown() {
    const dd = document.getElementById('quickAddDropdown');
    const q = ui.search.trim().toLowerCase();
    const trip = getActiveTrip();
    if (!q || !trip) {
      dd.classList.add('hidden');
      return;
    }
    const present = new Set(trip.items.map((e) => e.itemId));
    const matches = state.catalog
      .filter((ci) => !present.has(ci.id) && ci.name.toLowerCase().includes(q))
      .slice(0, 8);

    let html = matches
      .map(
        (ci) => `
      <div class="qa-option" data-qa-add="${esc(ci.id)}">
        <span>+ <strong>${esc(ci.name)}</strong> ${ci.archived ? '<span class="badge badge-muted">Archiv</span>' : ''}</span>
        <span class="qa-cat">${esc(ci.category)} · ${esc(ci.defaultBag || '')}</span>
      </div>
    `
      )
      .join('');

    const exactExists = state.catalog.some((ci) => ci.name.toLowerCase() === q);
    if (!exactExists) {
      html += `
        <div class="qa-option" data-qa-create="${esc(ui.search.trim())}">
          <span>✨ Neu anlegen & hinzufügen: <strong>${esc(ui.search.trim())}</strong></span>
          <span class="qa-cat">Katalog + Reise</span>
        </div>
      `;
    }

    if (html) {
      dd.innerHTML = html;
      dd.classList.remove('hidden');
    } else {
      dd.classList.add('hidden');
    }
  }

  // ---------- TAB 2: VORBEREITUNG & REVIEW ----------
  function renderPrepTab() {
    const trip = getActiveTrip();
    const catMap = getCatalogMap();
    if (!trip) return;

    document.getElementById('prepTripSubtitle').textContent = `Aktive Reise: ${trip.name} (${trip.days} Tage)`;
    if (!Array.isArray(trip.todos)) trip.todos = [];

    const phases = [
      { key: 'weeks', title: '📅 Wochen vorher' },
      { key: 'days', title: '🛒 Tage vorher' },
      { key: 'eve', title: '🌙 Abend vorher / Last Minute' },
    ];

    const todosEl = document.getElementById('todosContainer');
    if (trip.todos.length === 0) {
      todosEl.innerHTML = `<div class="muted" style="padding:0.75rem 0;">Noch keine Vorbereitungs-Aufgaben. Klicke oben auf <strong>„⚡ Smart generieren“</strong>, um automatisch passende Aufgaben für diese Reise zu erstellen.</div>`;
    } else {
      todosEl.innerHTML = phases
        .map((ph) => {
          const list = trip.todos.filter((t) => t.phase === ph.key);
          if (list.length === 0) return '';
          return `
            <h3 style="font-size:0.88rem; margin:0.9rem 0 0.35rem; color:var(--primary-text);">${ph.title}</h3>
            ${list
              .map(
                (t) => `
              <div class="todo-row ${t.done ? 'done' : ''}">
                <button class="check-btn ${t.done ? 'checked' : ''}" data-todo-toggle="${esc(t.id)}">${t.done ? '✓' : ''}</button>
                <span style="flex:1; font-size:0.88rem;">${esc(t.text)}</span>
                <button class="row-del" data-todo-del="${esc(t.id)}" title="Löschen">✕</button>
              </div>
            `
              )
              .join('')}
          `;
        })
        .join('');
    }

    document.getElementById('missingNotesInput').value = trip.missingNotes || '';
    const rq = (document.getElementById('reviewSearchInput').value || '').trim().toLowerCase();
    const reviewItems = trip.items
      .map((e) => ({ e, ci: catMap[e.itemId] }))
      .filter((x) => x.ci && (!rq || x.ci.name.toLowerCase().includes(rq)))
      .sort((a, b) => (b.e.unused ? 1 : 0) - (a.e.unused ? 1 : 0) || a.ci.name.localeCompare(b.ci.name));

    document.getElementById('reviewItemsContainer').innerHTML = reviewItems
      .map(
        ({ e, ci }) => `
      <div class="todo-row">
        <label style="display:flex; align-items:center; gap:0.55rem; flex:1; cursor:pointer; font-size:0.88rem;">
          <input type="checkbox" data-review-unused="${esc(ci.id)}" ${e.unused ? 'checked' : ''} />
          <span>${esc(ci.name)} <span class="muted">(${e.qty}× · ${esc(ci.category)})</span></span>
        </label>
        ${e.unused ? '<span class="badge badge-lm">Unbenutzt</span>' : ''}
      </div>
    `
      )
      .join('');
  }

  // ---------- TAB 3: ARTIKEL-KATALOG ----------
  function renderCatalogTab() {
    const q = (document.getElementById('catalogSearchInput').value || '').trim().toLowerCase();
    const catFilter = document.getElementById('catalogCategoryFilter').value || '';
    const showArch = document.getElementById('showArchivedToggle').checked;
    const showModOnly = document.getElementById('showModifiedOnlyToggle').checked;
    const stats = getUsageStats();

    const sel = document.getElementById('catalogCategoryFilter');
    if (sel.options.length === 0) {
      sel.innerHTML =
        `<option value="">Alle Kategorien</option>` +
        state.categories.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
    }

    const modifiedCount = state.catalog.filter((c) => isWeightModified(c) || isRuleModified(c)).length;
    const resetBtn = document.getElementById('resetAllDefaultsBtn');
    resetBtn.textContent = modifiedCount > 0 ? `↺ Alle auf Default (${modifiedCount})` : '↺ Alle auf Default';
    resetBtn.disabled = modifiedCount === 0;

    const catOrd = [...state.categories, 'Sonstiges'];
    const filtered = state.catalog
      .filter((ci) => {
        if (!showArch && ci.archived) return false;
        if (showModOnly && !isWeightModified(ci) && !isRuleModified(ci)) return false;
        if (catFilter && ci.category !== catFilter) return false;
        if (q && !`${ci.name} ${ci.category} ${ci.homeLocation || ''} ${ci.defaultBag || ''}`.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => {
        const ca = catOrd.indexOf(a.category), cb = catOrd.indexOf(b.category);
        const ia = ca === -1 ? 99 : ca, ib = cb === -1 ? 99 : cb;
        if (ia !== ib) return ia - ib;
        return compareByExcelOrder(a, b);
      });

    document.getElementById('catalogCount').textContent = filtered.length;

    const catPosMap = {};
    const catLenMap = {};
    for (const cat of state.categories) {
      const list = state.catalog.filter((c) => c.category === cat).sort(compareByExcelOrder);
      catLenMap[cat] = list.length;
      list.forEach((c, i) => { catPosMap[c.id] = i; });
    }

    const totalTrips = Math.max(1, state.trips.length);
    document.getElementById('catalogListContainer').innerHTML = filtered
      .map((ci) => {
        const uCount = stats.used[ci.id] || 0;
        const unCount = stats.unused[ci.id] || 0;
        const wMod = isWeightModified(ci);
        const rMod = isRuleModified(ci);
        const pos = catPosMap[ci.id] ?? 0;
        const catLen = catLenMap[ci.category] ?? 1;
        const ruleBadge =
          ci.flightRule === 'cabin_only'
            ? '<span class="badge badge-info">✈ Handgepäck</span>'
            : ci.flightRule === 'checked_only'
            ? '<span class="badge badge-danger">✈ Aufgabegepäck</span>'
            : ci.flightRule === 'liquid'
            ? '<span class="badge badge-lm">💧 Flüssigkeit</span>'
            : '';
        let sourceBadge = '<span class="badge badge-init" title="Initial von Gemini geschätzt (1,85m / 80kg / M–L)">🤖 Initial</span>';
        if (wMod && rMod) sourceBadge = '<span class="badge badge-custom">✏ Gewicht & Regel angepasst</span>';
        else if (wMod) sourceBadge = '<span class="badge badge-custom">✏ Gewicht angepasst</span>';
        else if (rMod) sourceBadge = '<span class="badge badge-custom">✏ Regel angepasst</span>';

        return `
          <div class="todo-row" style="padding:0.6rem 0.25rem; flex-wrap:wrap;">
            <div class="order-btns" title="Reihenfolge in Kategorie ändern">
              <button class="order-btn" data-cat-move="${esc(ci.id)}:-1" ${pos === 0 ? 'disabled' : ''} aria-label="Nach oben">↑</button>
              <button class="order-btn" data-cat-move="${esc(ci.id)}:1" ${pos >= catLen - 1 ? 'disabled' : ''} aria-label="Nach unten">↓</button>
            </div>
            <div style="flex:1 1 220px;">
              <div class="item-title-line">
                <span class="muted" style="font-size:0.74rem;">#${pos + 1}</span>
                <strong>${esc(ci.name)}</strong>
                <span class="badge badge-muted">${esc(ci.category)}</span>
                ${sourceBadge}
                ${ci.archived ? '<span class="badge badge-danger">Archiv</span>' : ''}
                ${ci.lastMinute ? '<span class="badge badge-lm">⏰ Last-Min</span>' : ''}
                ${ruleBadge}
                ${ci.homeLocation ? `<span class="badge badge-muted">📍 ${esc(ci.homeLocation)}</span>` : ''}
              </div>
              <div class="muted" style="font-size:0.78rem; margin-top:2px;">
                ${formatWeight(ci.defaultWeightG || 0)} · ${esc(formatFormulaShort(ci.qtyFormula))} · ${esc(ci.defaultBag || '—')} · Dabei: ${uCount}/${totalTrips}${unCount ? ` · <strong>${unCount}× unbenutzt</strong>` : ''}
                ${ci.bundles && ci.bundles.length ? ` · 🔗 ${ci.bundles.length}` : ''}
              </div>
            </div>
            <div style="display:flex; gap:0.35rem;">
              <button class="btn btn-sm" data-cat-add-trip="${esc(ci.id)}" title="Zur aktiven Reise hinzufügen">+ Reise</button>
              <button class="btn btn-sm" data-cat-edit="${esc(ci.id)}">Bearbeiten</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function updateCatalogModalStatusBox(ci) {
    const box = document.getElementById('ciDefaultStatusBox');
    const resetBtn = document.getElementById('resetItemDefaultBtn');
    if (!ci || !ci.id || !ci.initialDefaults) {
      box.innerHTML = '✨ <strong>Neuer Artikel:</strong> Die eingetragenen Werte werden als dein eigener Standard gespeichert.';
      resetBtn.classList.add('hidden');
      return;
    }
    const wMod = isWeightModified(ci);
    const rMod = isRuleModified(ci);
    const initW = formatWeight(ci.initialDefaults.weightG || 0) || '0 g';
    const initRule = ci.initialDefaults.flightRule || 'Keine';
    const initF = formatFormulaShort(ci.initialDefaults.qtyFormula);
    if (!wMod && !rMod) {
      box.innerHTML = `🤖 <strong>Initial-Default aktiv:</strong> Gewicht <strong>${initW}</strong> · Flugregel <strong>${esc(initRule)}</strong> · Formel <strong>${esc(initF)}</strong>`;
      resetBtn.classList.add('hidden');
    } else {
      const parts = [];
      if (wMod) parts.push(`Gewicht (Initial: ${initW})`);
      if (rMod) parts.push(`Regel/Formel (Initial: ${initRule}, ${initF})`);
      box.innerHTML = `✏ <strong>Von dir angepasst:</strong> ${esc(parts.join(' & '))}`;
      resetBtn.classList.remove('hidden');
    }
  }

  function openCatalogModal(itemId) {
    const isNew = !itemId;
    const ci = isNew
      ? {
          id: '', name: '', category: state.categories[0], defaultBag: 'Koffer', defaultWeightG: 150,
          homeLocation: '', flightRule: '', qtyFormula: { type: 'fixed', qty: 1 }, lastMinute: false,
          archived: false, tags: [], bundles: [], initialDefaults: null,
        }
      : state.catalog.find((x) => x.id === itemId);
    if (!ci) return;

    document.getElementById('catModalTitle').textContent = isNew ? 'Neuer Katalog-Artikel' : 'Artikel bearbeiten';
    document.getElementById('ciId').value = ci.id;
    document.getElementById('ciName').value = ci.name;
    document.getElementById('ciCategory').innerHTML = state.categories
      .map((c) => `<option value="${esc(c)}" ${c === ci.category ? 'selected' : ''}>${esc(c)}</option>`)
      .join('');
    document.getElementById('ciBag').innerHTML =
      `<option value="">— Kein Standard —</option>` +
      state.bags.map((b) => `<option value="${esc(b)}" ${b === ci.defaultBag ? 'selected' : ''}>${esc(b)}</option>`).join('');

    const sameCat = state.catalog.filter((c) => c.category === ci.category).sort(compareByExcelOrder);
    const curPos = isNew ? sameCat.length + 1 : Math.max(1, sameCat.findIndex((c) => c.id === ci.id) + 1);
    document.getElementById('ciSortOrder').value = curPos;

    document.getElementById('ciWeight').value = ci.defaultWeightG || 0;
    document.getElementById('ciHomeLoc').value = ci.homeLocation || '';
    document.getElementById('ciFlightRule').value = ci.flightRule || '';
    document.getElementById('ciFormulaType').value = ci.qtyFormula?.type || 'fixed';
    syncCatalogFormulaFields(ci.qtyFormula || { type: 'fixed', qty: 1 });
    document.getElementById('ciLastMinute').checked = !!ci.lastMinute;
    document.getElementById('ciArchived').checked = !!ci.archived;
    updateCatalogModalStatusBox(ci);

    const tagsSet = new Set(ci.tags || []);
    document.getElementById('ciTagsGrid').innerHTML = ALL_TAGS.map(
      (t) => `<label class="check-chip"><input type="checkbox" value="${esc(t.id)}" ${tagsSet.has(t.id) ? 'checked' : ''} /> ${esc(t.label)}</label>`
    ).join('');

    ui.editBundles = [...(ci.bundles || [])];
    renderEditBundlesUI(ci.id);
    openModal('catalogItemModal');
  }

  function syncCatalogFormulaFields(formula) {
    const type = document.getElementById('ciFormulaType').value;
    const p1Lbl = document.getElementById('ciParam1Lbl');
    const p1 = document.getElementById('ciFormulaParam1');
    const p2Wrap = document.getElementById('ciParam2Wrap');
    const p3Wrap = document.getElementById('ciParam3Wrap');
    const pMin = document.getElementById('ciFormulaMin');
    const pMax = document.getElementById('ciFormulaMax');

    if (type === 'fixed') {
      p1Lbl.textContent = 'Feste Menge';
      p1.step = '1';
      p1.value = formula?.qty ?? 1;
      p2Wrap.style.display = 'none';
      p3Wrap.style.display = 'none';
    } else if (type === 'per_day_wash') {
      p1Lbl.textContent = 'Reserve (+ Stück)';
      p1.step = '1';
      p1.value = formula?.extra ?? 1;
      p2Wrap.style.display = 'none';
      p3Wrap.style.display = 'block';
      pMax.value = formula?.max ?? '';
    } else {
      p1Lbl.textContent = 'Faktor pro Tag (z. B. 0.7)';
      p1.step = '0.05';
      p1.value = formula?.ratio ?? 0.7;
      p2Wrap.style.display = 'block';
      p3Wrap.style.display = 'block';
      pMin.value = formula?.min ?? 1;
      pMax.value = formula?.max ?? '';
    }
  }

  function renderEditBundlesUI(excludeId) {
    const catMap = getCatalogMap();
    const sel = document.getElementById('ciBundleAddSelect');
    sel.innerHTML =
      `<option value="">+ Zubehör-Artikel verknüpfen...</option>` +
      state.catalog
        .filter((x) => x.id !== excludeId && !ui.editBundles.includes(x.id))
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((x) => `<option value="${esc(x.id)}">${esc(x.name)} (${esc(x.category)})</option>`)
        .join('');

    document.getElementById('ciBundleChips').innerHTML = ui.editBundles
      .map((bid) => `<span class="bag-chip">${esc(catMap[bid]?.name || bid)} <button type="button" style="border:none;background:none;cursor:pointer;padding:0 2px;" data-rem-bundle="${esc(bid)}">✕</button></span>`)
      .join('');
  }

  // ---------- TAB 4: REISEN, STATISTIK & SYNC ----------
  function renderTripsSyncTab() {
    const stats = getUsageStats();
    const catMap = getCatalogMap();

    const totalTrips = state.trips.length;
    const avgItems = totalTrips ? Math.round(state.trips.reduce((s, t) => s + t.items.length, 0) / totalTrips) : 0;
    const activeCatalog = state.catalog.filter((c) => !c.archived).length;
    document.getElementById('statsSummaryGrid').innerHTML = `
      <div class="stat-box"><div class="stat-val">${totalTrips}</div><div class="stat-lbl">Gespeicherte Reisen</div></div>
      <div class="stat-box"><div class="stat-val">${activeCatalog}</div><div class="stat-lbl">Aktive Katalog-Artikel</div></div>
      <div class="stat-box"><div class="stat-val">Ø ${avgItems}</div><div class="stat-lbl">Artikel pro Reise</div></div>
    `;

    document.getElementById('tripsCount').textContent = totalTrips;
    const tq = (document.getElementById('tripsSearchInput').value || '').trim().toLowerCase();
    const filteredTrips = state.trips.filter((t) => !tq || t.name.toLowerCase().includes(tq));
    document.getElementById('tripsListContainer').innerHTML = filteredTrips
      .map((t) => {
        const packed = t.items.filter((e) => e.status === 'packed').length;
        const isCurrent = t.id === state.activeTripId;
        const bagsInfo = Array.isArray(t.selectedBags) && t.selectedBags.length ? ` · 🧳 ${t.selectedBags.join(', ')}` : '';
        return `
          <div class="todo-row" style="flex-wrap:wrap; padding:0.65rem 0;">
            <div style="flex:1 1 200px;">
              <div><strong>${esc(t.name)}</strong> ${isCurrent ? '<span class="badge badge-success">Aktiv</span>' : ''}</div>
              <div class="muted" style="font-size:0.78rem;">${t.days}d · ${esc(t.profile?.transport || '')} · ${esc(t.profile?.accommodation || '')} · ${packed}/${t.items.length} gepackt${esc(bagsInfo)}</div>
            </div>
            <div style="display:flex; gap:0.3rem;">
              <button class="btn btn-sm" data-trip-open="${esc(t.id)}">Öffnen</button>
              <button class="btn btn-sm" data-trip-copy="${esc(t.id)}" title="Als Vorlage kopieren">Kopieren</button>
              <button class="btn btn-sm btn-danger" data-trip-del="${esc(t.id)}" title="Löschen">✕</button>
            </div>
          </div>
        `;
      })
      .join('');

    document.getElementById('bagsEditorList').innerHTML = state.bags
      .map((b) => `<span class="bag-chip">${esc(b)} <button type="button" style="border:none;background:none;cursor:pointer;" data-del-bag="${esc(b)}">✕</button></span>`)
      .join('');

    document.getElementById('sbUrl').value = syncCfg.url || DEFAULT_SUPABASE_URL;
    document.getElementById('sbKey').value = syncCfg.anonKey || DEFAULT_SUPABASE_KEY;
    document.getElementById('sbEmail').value = syncCfg.email || '';
    document.getElementById('sbAutoSync').checked = !!syncCfg.autoSync;
    updateSyncStatusUI();

    const topUsed = Object.entries(stats.used)
      .filter(([id]) => catMap[id])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);
    const topUnused = Object.entries(stats.unused)
      .filter(([id, c]) => catMap[id] && c > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);

    document.getElementById('insightsContainer').innerHTML = `
      <div>
        <h3 style="font-size:0.9rem; margin:0 0 0.5rem;">🏆 Top 10 Klassiker (am häufigsten dabei)</h3>
        ${topUsed
          .map(([id, cnt]) => `<div class="flex-between" style="padding:0.25rem 0; border-bottom:1px solid var(--border); font-size:0.85rem;"><span>${esc(catMap[id].name)}</span><span class="badge badge-muted">${cnt}/${totalTrips} Reisen</span></div>`)
          .join('')}
      </div>
      <div>
        <h3 style="font-size:0.9rem; margin:0 0 0.5rem;">💡 Ballast-Kandidaten (am häufigsten unbenutzt)</h3>
        ${
          topUnused.length
            ? topUnused
                .map(([id, cnt]) => `<div class="flex-between" style="padding:0.25rem 0; border-bottom:1px solid var(--border); font-size:0.85rem;"><span>${esc(catMap[id].name)}</span><span class="badge badge-lm">${cnt}× unbenutzt</span></div>`)
                .join('')
            : '<p class="muted">Noch keine unbenutzten Artikel markiert. Nutze nach deiner nächsten Reise den Tab <strong>Vorbereitung & Review</strong>, um Ballast zu erkennen.</p>'
        }
      </div>
    `;
  }

  function updateSyncStatusUI() {
    const badge = document.getElementById('syncStatusBadge');
    const logoutBtn = document.getElementById('sbLogoutBtn');
    const quickBtn = document.getElementById('syncQuickBtn');
    const lastEl = document.getElementById('sbLastSync');

    const connected = !!(syncCfg.url && syncCfg.anonKey && syncCfg.accessToken);
    if (connected) {
      badge.textContent = 'Verbunden';
      badge.className = 'badge badge-success';
      logoutBtn.classList.remove('hidden');
      quickBtn.classList.remove('hidden');
    } else {
      badge.textContent = 'Nicht verbunden';
      badge.className = 'badge badge-muted';
      logoutBtn.classList.add('hidden');
      quickBtn.classList.add('hidden');
    }
    lastEl.textContent = syncCfg.lastSync ? 'Letzter Sync: ' + new Date(syncCfg.lastSync).toLocaleString('de-DE') : '';
  }

  // ---------- NEW TRIP WIZARD ----------
  function getActiveWizardTransport() {
    if (ui.wizMode === 'copy') return document.getElementById('wizCopyTransport').value || 'Flug';
    return document.getElementById('wizTransport').value || 'Flug';
  }

  function openNewTripModal(copyFromTripId = null) {
    document.getElementById('wizName').value = '';
    document.getElementById('wizDays').value = 10;
    document.getElementById('wizCanWash').checked = false;
    document.getElementById('wizWashWrap').style.display = 'none';
    document.getElementById('wizCopyCanWash').checked = false;
    document.getElementById('wizCopyWashWrap').style.display = 'none';
    document.getElementById('wizCopyExtraClimate').value = '';
    document.getElementById('wizCopyExtraAccom').value = '';
    document.querySelectorAll('#wizCopyExtraActivities input').forEach((cb) => { cb.checked = false; });

    document.getElementById('wizCopySelect').innerHTML = state.trips
      .map((t) => `<option value="${esc(t.id)}" ${t.id === copyFromTripId ? 'selected' : ''}>${esc(t.name)} (${t.days}d · ${t.items.length} Art.)</option>`)
      .join('');

    setWizardMode(copyFromTripId ? 'copy' : 'profile');
    if (copyFromTripId) {
      const src = state.trips.find((t) => t.id === copyFromTripId);
      if (src) {
        document.getElementById('wizName').value = src.name + ' (Kopie)';
        document.getElementById('wizDays').value = src.days || 7;
        const tr = src.profile?.transport || 'Flug';
        document.getElementById('wizCopyTransport').value = tr;
        ui.wizSelectedBags = [...getTripAvailableBags(src)];
        ui.wizBagLimits = deepClone(src.bagLimits || (tr === 'Flug' ? DEFAULT_FLIGHT_LIMITS : {}));
        renderBagSelector('wiz', tr, ui.wizSelectedBags, ui.wizBagLimits);
      }
    } else {
      const firstSrc = state.trips[0];
      document.getElementById('wizCopyTransport').value = firstSrc?.profile?.transport || 'Flug';
      const tr = document.getElementById('wizTransport').value || 'Flug';
      applyDefaultBagsForTransport('wiz', tr);
    }
    updateWizardPreview();
    openModal('newTripModal');
  }

  function setWizardMode(mode) {
    ui.wizMode = mode;
    document.querySelectorAll('[data-wiz-mode]').forEach((b) => b.classList.toggle('active', b.dataset.wizMode === mode));
    document.getElementById('wizProfileFields').classList.toggle('hidden', mode !== 'profile');
    document.getElementById('wizCopyFields').classList.toggle('hidden', mode !== 'copy');
    const tr = getActiveWizardTransport();
    renderBagSelector('wiz', tr, ui.wizSelectedBags, ui.wizBagLimits);
    updateWizardPreview();
  }

  function computeProfileTags() {
    const days = Math.max(1, parseInt(document.getElementById('wizDays').value, 10) || 7);
    const transport = document.getElementById('wizTransport').value;
    const accom = document.getElementById('wizAccom').value;
    const climate = document.getElementById('wizClimate').value;
    const tags = new Set(['always']);

    if (transport === 'Flug') tags.add('flight');
    if (transport === 'Auto') tags.add('car');
    if (accom === 'Camping') tags.add('camping');
    if (accom === 'FeWo') tags.add('fewo');
    if (climate === 'Warm') tags.add('warm');
    if (climate === 'Gemäßigt') tags.add('moderate');
    if (climate === 'Kalt') tags.add('cold');
    if (days >= 14) tags.add('long');

    document.querySelectorAll('#wizActivities input:checked').forEach((inp) => tags.add(inp.value));
    return { days, transport, accom, climate, tags };
  }

  function computeCopyComboPlan() {
    const days = Math.max(1, parseInt(document.getElementById('wizDays').value, 10) || 7);
    const srcId = document.getElementById('wizCopySelect').value;
    const src = state.trips.find((t) => t.id === srcId) || null;
    const transport = document.getElementById('wizCopyTransport').value || src?.profile?.transport || 'Flug';
    const scaleQty = document.getElementById('wizCopyScaleQty').checked;
    const canWash = document.getElementById('wizCopyCanWash').checked;
    const washInterval = Math.max(2, parseInt(document.getElementById('wizCopyWashInterval').value, 10) || 7);
    const selectedBags = ui.wizSelectedBags.length > 0 ? [...ui.wizSelectedBags] : [...state.bags];

    const extraTags = new Set();
    const extraLabels = [];
    const extraClimate = document.getElementById('wizCopyExtraClimate').value;
    const extraAccom = document.getElementById('wizCopyExtraAccom').value;
    if (extraClimate) {
      extraTags.add(extraClimate);
      extraLabels.push(extraClimate === 'warm' ? 'Warm' : extraClimate === 'cold' ? 'Kalt' : 'Gemäßigt');
    }
    if (extraAccom) {
      extraTags.add(extraAccom);
      extraLabels.push(extraAccom === 'camping' ? 'Camping' : 'FeWo');
    }
    document.querySelectorAll('#wizCopyExtraActivities input:checked').forEach((cb) => {
      extraTags.add(cb.value);
      extraLabels.push(cb.parentElement.textContent.trim());
    });
    if (transport === 'Flug' && src?.profile?.transport !== 'Flug') {
      extraTags.add('flight');
      extraLabels.push('Flug');
    } else if (transport === 'Auto' && src?.profile?.transport !== 'Auto') {
      extraTags.add('car');
      extraLabels.push('Auto');
    }

    const srcItemIds = new Set((src?.items || []).map((e) => e.itemId));
    const addedCatalogItems = extraTags.size > 0
      ? state.catalog.filter((ci) => !ci.archived && !srcItemIds.has(ci.id) && (ci.tags || []).some((t) => extraTags.has(t)))
      : [];

    return { days, src, transport, scaleQty, canWash, washInterval, selectedBags, extraTags, extraLabels, extraClimate, extraAccom, addedCatalogItems };
  }

  function formatSampleQtySummary(days, canWash, washInterval, selectedBags, itemIdsSet) {
    const catMap = getCatalogMap();
    const picks = [
      ['unterhosen', 'Unterhosen'],
      ['t-shirts', 'T-Shirts'],
      ['kurze-hose-alltag', 'Kurze Hosen'],
    ];
    const parts = [];
    for (const [id, lbl] of picks) {
      if (catMap[id] && (!itemIdsSet || itemIdsSet.has(id))) {
        parts.push(`${computeFormulaQty(catMap[id], days, canWash, washInterval, selectedBags)}× ${lbl}`);
      }
    }
    const tier = getLuggageTier(selectedBags);
    const tierBadge = tier === 'cabin'
      ? ' · <strong>🧳 Handgepäck-Limit aktiv</strong>'
      : tier === 'personal'
      ? ' · <strong>⚡ Personal-Item-Limit aktiv</strong>'
      : '';
    return (parts.length ? `Bedarf: ${parts.join(', ')}` : '') + tierBadge;
  }

  function updateWizardPreview() {
    const selectedBags = ui.wizSelectedBags.length > 0 ? ui.wizSelectedBags : state.bags;

    if (ui.wizMode === 'profile') {
      const { days, tags } = computeProfileTags();
      const canWash = document.getElementById('wizCanWash').checked;
      const washInterval = Math.max(2, parseInt(document.getElementById('wizWashInterval').value, 10) || 7);
      const matched = state.catalog.filter((ci) => !ci.archived && (ci.tags || []).some((t) => tags.has(t)));
      const idSet = new Set(matched.map((c) => c.id));
      const sample = formatSampleQtySummary(days, canWash, washInterval, selectedBags, idSet);
      document.getElementById('wizPreviewText').innerHTML =
        `<div>⚡ <strong>${matched.length} Artikel</strong> für <strong>${days} Tage</strong>${canWash ? ` (Waschen alle ${washInterval}d)` : ''}<br><span style="font-size:0.8rem;">${sample}</span></div>`;
    } else if (ui.wizMode === 'copy') {
      const plan = computeCopyComboPlan();
      const baseCnt = plan.src ? plan.src.items.length : 0;
      const addCnt = plan.addedCatalogItems.length;
      const allIds = new Set([...(plan.src?.items || []).map((e) => e.itemId), ...plan.addedCatalogItems.map((c) => c.id)]);
      const sample = formatSampleQtySummary(plan.days, plan.canWash, plan.washInterval, selectedBags, allIds);
      let extraLine = '';
      if (plan.extraLabels.length > 0) {
        if (addCnt > 0) {
          const previewNames = plan.addedCatalogItems.slice(0, 8).map((c) => c.name).join(', ');
          extraLine = `<br>✨ <strong>+${addCnt} fehlende Artikel ergänzt (${esc(plan.extraLabels.join(', '))}):</strong> ${esc(previewNames)}${addCnt > 8 ? ` … (+${addCnt - 8} weitere)` : ''}`;
        } else {
          extraLine = `<br>✓ Alle Artikel für <strong>${esc(plan.extraLabels.join(', '))}</strong> sind bereits in der Vorlage enthalten.`;
        }
      }
      document.getElementById('wizCopyPreviewText').innerHTML =
        `<div>📋 <strong>${esc(plan.src?.name || 'Vorlage')}</strong> (${baseCnt} Art.) → gesamt <strong>${baseCnt + addCnt} Artikel</strong>${extraLine}<br><span style="font-size:0.8rem;">${sample}</span></div>`;
    }
  }

  function createTripFromWizard() {
    syncBagSelectionFromDom('wiz');
    const selectedBags = ui.wizSelectedBags.length > 0 ? [...ui.wizSelectedBags] : [...state.bags];
    const bagLimits = deepClone(ui.wizBagLimits);

    const name = document.getElementById('wizName').value.trim() || 'Neue Reise ' + new Date().toLocaleDateString('de-DE');
    const days = Math.max(1, parseInt(document.getElementById('wizDays').value, 10) || 7);
    const newId = 'trip-' + Date.now() + '-' + slugify(name).slice(0, 20);
    let trip;

    if (ui.wizMode === 'profile') {
      const { transport, accom, climate, tags } = computeProfileTags();
      const canWash = document.getElementById('wizCanWash').checked;
      const washInterval = Math.max(2, parseInt(document.getElementById('wizWashInterval').value, 10) || 7);
      const actLabels = [];
      document.querySelectorAll('#wizActivities input:checked').forEach((i) => actLabels.push(i.parentElement.textContent.trim()));

      const matched = state.catalog.filter((ci) => !ci.archived && (ci.tags || []).some((t) => tags.has(t)));
      const items = matched.map((ci) => ({
        itemId: ci.id,
        qty: computeFormulaQty(ci, days, canWash, washInterval, selectedBags),
        note: '',
        bag: mapBagToSelected(ci.defaultBag, ci, selectedBags, transport),
        status: 'open',
        unused: false,
      }));

      trip = {
        id: newId, name, days, isHistorical: false,
        createdAt: new Date().toISOString().slice(0, 10),
        profile: { transport, accommodation: accom, climate, activities: actLabels, canWash, washInterval },
        selectedBags, bagLimits, items, todos: [], missingNotes: '',
      };
      trip.todos = generateSmartTodos(trip);
    } else if (ui.wizMode === 'copy') {
      const plan = computeCopyComboPlan();
      const catMap = getCatalogMap();
      const prof = deepClone(plan.src?.profile || { transport: plan.transport, accommodation: 'Hotel', climate: 'Warm', activities: [], canWash: false, washInterval: 7 });
      prof.transport = plan.transport;
      prof.canWash = plan.canWash;
      prof.washInterval = plan.washInterval;
      if (plan.extraClimate) {
        prof.climate = plan.extraClimate === 'warm' ? 'Warm' : plan.extraClimate === 'cold' ? 'Kalt' : 'Gemäßigt';
      }
      if (plan.extraAccom) {
        prof.accommodation = plan.extraAccom === 'camping' ? 'Camping' : 'FeWo';
      }
      if (plan.extraLabels.length > 0) {
        prof.activities = Array.from(new Set([...(prof.activities || []), ...plan.extraLabels]));
      }

      const items = (plan.src ? plan.src.items : []).map((e) => {
        const ci = catMap[e.itemId];
        let qty = e.qty || 1;
        if (plan.scaleQty && ci && ci.qtyFormula && ci.qtyFormula.type !== 'fixed') {
          qty = computeFormulaQty(ci, days, plan.canWash, plan.washInterval, selectedBags);
        } else if (ci) {
          qty = applyLuggageCap(ci, qty, selectedBags);
        }
        return {
          itemId: e.itemId,
          qty,
          note: e.note || '',
          bag: mapBagToSelected(e.bag || (ci ? ci.defaultBag : ''), ci, selectedBags, plan.transport),
          status: 'open',
          unused: false,
        };
      });

      for (const ci of plan.addedCatalogItems) {
        items.push({
          itemId: ci.id,
          qty: computeFormulaQty(ci, days, plan.canWash, plan.washInterval, selectedBags),
          note: '',
          bag: mapBagToSelected(ci.defaultBag, ci, selectedBags, plan.transport),
          status: 'open',
          unused: false,
        });
      }

      trip = {
        id: newId, name, days, isHistorical: false,
        createdAt: new Date().toISOString().slice(0, 10),
        profile: prof, selectedBags, bagLimits, items, todos: [], missingNotes: '',
      };
      trip.todos = generateSmartTodos(trip);
    } else {
      const transport = document.getElementById('wizTransport').value || 'Flug';
      trip = {
        id: newId, name, days, isHistorical: false,
        createdAt: new Date().toISOString().slice(0, 10),
        profile: { transport, accommodation: 'Hotel', climate: 'Warm', activities: [], canWash: false, washInterval: 7 },
        selectedBags, bagLimits, items: [], todos: [], missingNotes: '',
      };
    }

    state.trips.unshift(trip);
    state.activeTripId = trip.id;
    ui.bagFilter = '';
    ui.filter = 'all';
    saveState();
    closeModal('newTripModal');
    switchTab('pack');
    toast(`Reise „${trip.name}“ erstellt (${trip.items.length} Artikel)`);
  }

  // ---------- SUPABASE CLOUD SYNC ----------
  function cleanUrl(u) {
    return (u || '')
      .trim()
      .replace(/^https?:\/\//i, (m) => m.toLowerCase())
      .replace(/\/rest\/v1\/?$/i, '')
      .replace(/\/+$/, '');
  }

  async function supabaseLogin() {
    const url = cleanUrl(document.getElementById('sbUrl').value || DEFAULT_SUPABASE_URL);
    const anonKey = (document.getElementById('sbKey').value || DEFAULT_SUPABASE_KEY).trim();
    const email = document.getElementById('sbEmail').value.trim();
    const password = document.getElementById('sbPassword').value;

    if (!url || !anonKey || !email || !password) {
      toast('Bitte E-Mail & Passwort eingeben.');
      return;
    }

    try {
      const res = await fetch(`${url}/auth/v1/token?grant_type=password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: anonKey },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error_description || json.msg || 'Login fehlgeschlagen');

      syncCfg.url = url;
      syncCfg.anonKey = anonKey;
      syncCfg.email = email;
      syncCfg.accessToken = json.access_token;
      syncCfg.refreshToken = json.refresh_token;
      syncCfg.userId = json.user?.id || '';
      saveSyncCfg();
      updateSyncStatusUI();
      toast('Mit Supabase verbunden!');
      await supabaseSmartSync();
    } catch (err) {
      toast('Supabase Login-Fehler: ' + err.message);
    }
  }

  async function refreshSupabaseToken() {
    if (!syncCfg.url || !syncCfg.anonKey || !syncCfg.refreshToken) return false;
    try {
      const res = await fetch(`${syncCfg.url}/auth/v1/token?grant_type=refresh_token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: syncCfg.anonKey },
        body: JSON.stringify({ refresh_token: syncCfg.refreshToken }),
      });
      if (!res.ok) return false;
      const json = await res.json();
      syncCfg.accessToken = json.access_token;
      syncCfg.refreshToken = json.refresh_token;
      saveSyncCfg();
      return true;
    } catch {
      return false;
    }
  }

  async function sbFetch(path, options = {}, retried = false) {
    const headers = Object.assign(
      { apikey: syncCfg.anonKey, Authorization: 'Bearer ' + syncCfg.accessToken, 'Content-Type': 'application/json' },
      options.headers || {}
    );
    const res = await fetch(`${syncCfg.url}${path}`, Object.assign({}, options, { headers }));
    if (res.status === 401 && !retried) {
      const ok = await refreshSupabaseToken();
      if (ok) return sbFetch(path, options, true);
    }
    return res;
  }

  async function supabasePush(silent = false) {
    if (!syncCfg.accessToken || !syncCfg.userId) {
      if (!silent) toast('Bitte zuerst mit Supabase verbinden.');
      return;
    }
    if (!navigator.onLine) {
      if (!silent) toast('Offline – Daten sind lokal gesichert.');
      return;
    }
    try {
      const res = await sbFetch('/rest/v1/packliste_state?on_conflict=user_id', {
        method: 'POST',
        headers: { Prefer: 'resolution=merge-duplicates' },
        body: JSON.stringify({
          user_id: syncCfg.userId,
          payload: state,
          updated_at: state.updatedAt || new Date().toISOString(),
        }),
      });
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || 'HTTP ' + res.status);
      }
      syncCfg.lastSync = new Date().toISOString();
      saveSyncCfg();
      updateSyncStatusUI();
      if (!silent) toast('☁ Erfolgreich in Supabase gesichert');
    } catch (err) {
      if (!silent) toast('Sync-Push fehlgeschlagen: ' + err.message);
    }
  }

  async function supabasePull(silent = false) {
    if (!syncCfg.accessToken || !syncCfg.userId) {
      if (!silent) toast('Bitte zuerst mit Supabase verbinden.');
      return null;
    }
    if (!navigator.onLine) {
      if (!silent) toast('Offline – Cloud-Daten nicht erreichbar.');
      return null;
    }
    try {
      const res = await sbFetch(`/rest/v1/packliste_state?user_id=eq.${encodeURIComponent(syncCfg.userId)}&select=payload,updated_at`);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const rows = await res.json();
      if (!rows || rows.length === 0) {
        if (!silent) toast('Noch keine Cloud-Daten vorhanden – starte zuerst Push.');
        return null;
      }
      const remote = rows[0].payload;
      if (remote && Array.isArray(remote.trips)) {
        state = ensurePersonalItemBag(remote);
        if (rows[0].updated_at) state.updatedAt = rows[0].updated_at;
        saveState(false, true);
        syncCfg.lastSync = new Date().toISOString();
        saveSyncCfg();
        updateSyncStatusUI();
        switchTab(ui.activeTab);
        if (!silent) toast('☁ Daten aus Supabase geladen');
        return remote;
      }
      return null;
    } catch (err) {
      if (!silent) toast('Sync-Pull fehlgeschlagen: ' + err.message);
      return null;
    }
  }

  async function supabaseSmartSync(silent = false) {
    if (!syncCfg.accessToken || !navigator.onLine) return;
    try {
      const res = await sbFetch(`/rest/v1/packliste_state?user_id=eq.${encodeURIComponent(syncCfg.userId)}&select=payload,updated_at`);
      if (!res.ok) return;
      const rows = await res.json();
      if (!rows || rows.length === 0) {
        await supabasePush(silent);
        return;
      }
      const remoteTime = new Date(rows[0].updated_at || 0).getTime();
      const localTime = new Date(state.updatedAt || 0).getTime();
      if (remoteTime > localTime) {
        state = ensurePersonalItemBag(rows[0].payload);
        if (rows[0].updated_at) state.updatedAt = rows[0].updated_at;
        saveState(false, true);
        syncCfg.lastSync = new Date().toISOString();
        saveSyncCfg();
        updateSyncStatusUI();
        switchTab(ui.activeTab);
        toast('☁ Neuere Version aus Cloud übernommen');
      } else if (localTime > remoteTime) {
        await supabasePush(silent);
      } else {
        syncCfg.lastSync = new Date().toISOString();
        saveSyncCfg();
        updateSyncStatusUI();
        if (!silent) toast('☁ Bereits auf dem neuesten Stand');
      }
    } catch (e) {
      if (!silent) toast('Sync-Fehler: ' + e.message);
    }
  }

  // ---------- Modals ----------
  function openModal(id) { document.getElementById(id).classList.add('open'); }
  function closeModal(id) { document.getElementById(id).classList.remove('open'); }

  // ---------- Export / Import ----------
  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function exportActiveTripCsv() {
    const trip = getActiveTrip();
    if (!trip) return;
    const catMap = getCatalogMap();
    const lines = [['Kategorie', 'Artikel', 'Menge', 'Gepäckstück', 'Status', 'Gewicht (g)', 'Notiz'].join(';')];
    for (const e of trip.items) {
      const ci = catMap[e.itemId];
      if (!ci) continue;
      const row = [
        ci.category, ci.name, e.qty || 1, e.bag || '',
        e.status === 'packed' ? 'Gepackt' : e.status === 'todo' ? 'Besorgen' : 'Offen',
        (ci.defaultWeightG || 0) * (e.qty || 1),
        (e.note || '').replace(/;/g, ','),
      ];
      lines.push(row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(';'));
    }
    downloadFile(`${slugify(trip.name)}.csv`, '\uFEFF' + lines.join('\n'), 'text/csv;charset=utf-8');
    toast('CSV exportiert');
  }

  // ---------- Event Wiring ----------
  function bindEvents() {
    document.getElementById('themeBtn').onclick = toggleTheme;
    window.addEventListener('online', () => {
      updateNetworkStatus();
      if (syncCfg.autoSync && syncCfg.accessToken) supabaseSmartSync(true);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && syncCfg.autoSync && syncCfg.accessToken && navigator.onLine) {
        supabaseSmartSync(true);
      }
    });
    window.addEventListener('offline', updateNetworkStatus);

    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => { if (e.target === bd) bd.classList.remove('open'); });
    });

    // Trip selector & edit
    document.getElementById('tripSelector').addEventListener('change', (e) => {
      state.activeTripId = e.target.value;
      ui.bagFilter = '';
      ui.selectMode = false;
      ui.pendingBundle = null;
      saveState(false);
      renderPackTab();
    });

    document.getElementById('toggleSelectModeBtn').onclick = () => {
      ui.selectMode = !ui.selectMode;
      renderPackTab();
    };

    document.getElementById('openNewTripBtn').onclick = () => openNewTripModal();
    document.getElementById('openNewTripBtn2').onclick = () => openNewTripModal();

    document.getElementById('editTripBtn').onclick = () => {
      const trip = getActiveTrip();
      if (!trip) return;
      document.getElementById('etName').value = trip.name;
      document.getElementById('etDays').value = trip.days || 7;
      const tr = trip.profile?.transport || 'Flug';
      document.getElementById('etTransport').value = tr;
      document.getElementById('etAccom').value = trip.profile?.accommodation || 'Hotel';
      document.getElementById('etClimate').value = trip.profile?.climate || 'Warm';
      ui.etSelectedBags = [...getTripAvailableBags(trip)];
      ui.etBagLimits = deepClone(trip.bagLimits || {});
      renderBagSelector('et', tr, ui.etSelectedBags, ui.etBagLimits);
      openModal('editTripModal');
    };

    document.getElementById('etTransport').addEventListener('change', (e) => {
      syncBagSelectionFromDom('et');
      renderBagSelector('et', e.target.value, ui.etSelectedBags, ui.etBagLimits);
    });

    document.getElementById('saveTripEditBtn').onclick = () => {
      const trip = getActiveTrip();
      if (!trip) return;
      syncBagSelectionFromDom('et');
      trip.name = document.getElementById('etName').value.trim() || trip.name;
      trip.days = Math.max(1, parseInt(document.getElementById('etDays').value, 10) || 7);
      trip.profile = trip.profile || {};
      trip.profile.transport = document.getElementById('etTransport').value;
      trip.profile.accommodation = document.getElementById('etAccom').value;
      trip.profile.climate = document.getElementById('etClimate').value;
      trip.selectedBags = ui.etSelectedBags.length > 0 ? [...ui.etSelectedBags] : [...state.bags];
      trip.bagLimits = deepClone(ui.etBagLimits);
      saveState();
      closeModal('editTripModal');
      renderPackTab();
      toast('Reise-Details & Gepäck gespeichert');
    };

    // Delegated Bag Selector & Preset events for BOTH wiz and et modals
    document.addEventListener('click', (e) => {
      const bagRow = e.target.closest('.bag-opt-row');
      if (bagRow && !e.target.closest('label, input, button')) {
        const cb = bagRow.querySelector('input[data-bag-check]');
        if (cb) {
          cb.checked = !cb.checked;
          cb.dispatchEvent(new Event('change', { bubbles: true }));
        }
        return;
      }
      const pBtn = e.target.closest('[data-bag-preset]');
      if (pBtn) {
        const [prefix, idxStr] = pBtn.dataset.bagPreset.split(':');
        const tr = prefix === 'wiz' ? getActiveWizardTransport() : (document.getElementById('etTransport').value || 'Flug');
        const preset = (BAG_PRESETS[tr] || BAG_PRESETS.Flug)[parseInt(idxStr, 10)];
        if (preset) {
          const bags = [...preset.bags].filter((b) => state.bags.includes(b));
          const limits = Object.assign({}, preset.limits);
          if (prefix === 'wiz') {
            ui.wizSelectedBags = bags;
            ui.wizBagLimits = limits;
          } else {
            ui.etSelectedBags = bags;
            ui.etBagLimits = limits;
          }
          renderBagSelector(prefix, tr, bags, limits);
          if (prefix === 'wiz') updateWizardPreview();
        }
      }
    });

    document.addEventListener('change', (e) => {
      if (e.target.matches('input[data-bag-check]')) {
        const prefix = e.target.dataset.bagCheck;
        const row = e.target.closest('.bag-opt-row');
        if (row) row.classList.toggle('checked', e.target.checked);
        const limInp = row?.querySelector('input[data-bag-limit]');
        if (limInp) {
          limInp.disabled = !e.target.checked;
          if (e.target.checked && !limInp.value && DEFAULT_FLIGHT_LIMITS[e.target.value]) {
            const tr = prefix === 'wiz' ? getActiveWizardTransport() : document.getElementById('etTransport').value;
            if (tr === 'Flug') limInp.value = DEFAULT_FLIGHT_LIMITS[e.target.value];
          }
        }
        syncBagSelectionFromDom(prefix);
        const wtHint = document.querySelector(`[data-wt-hint="${prefix}"]`);
        if (wtHint) {
          const curBags = prefix === 'wiz' ? ui.wizSelectedBags : ui.etSelectedBags;
          const wtP = getWaschtascheParentBag(curBags);
          wtHint.textContent = wtP ? '↳ in ' + wtP : 'separat';
        }
        if (prefix === 'wiz') updateWizardPreview();
      } else if (e.target.matches('input[data-bag-limit]')) {
        syncBagSelectionFromDom(e.target.dataset.bagLimit);
      }
    });

    // Grouping & Filters
    document.querySelectorAll('[data-group]').forEach((b) => {
      b.onclick = () => {
        ui.groupBy = b.dataset.group;
        document.querySelectorAll('[data-group]').forEach((x) => x.classList.toggle('active', x === b));
        renderPackTab();
      };
    });
    document.querySelectorAll('#packFilters .fchip').forEach((b) => {
      b.onclick = () => {
        ui.filter = b.dataset.filter;
        updateFilterButtons();
        renderPackTab();
      };
    });

    document.getElementById('bagChips').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-bag-chip]');
      if (!btn) return;
      const val = btn.dataset.bagChip;
      if (ui.selectMode) ui.selectMode = false;
      ui.bagFilter = (val && ui.bagFilter === val) ? '' : val;
      renderPackTab();
    });

    // Search & Quick Add
    const searchInput = document.getElementById('packSearchInput');
    searchInput.addEventListener('input', () => {
      ui.search = searchInput.value;
      renderPackTab();
      renderQuickAddDropdown();
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.quick-add')) {
        document.getElementById('quickAddDropdown').classList.add('hidden');
      }
    });
    document.getElementById('quickAddDropdown').addEventListener('click', (e) => {
      const optAdd = e.target.closest('[data-qa-add]');
      if (optAdd) {
        addItemToTrip(optAdd.dataset.qaAdd, true);
        searchInput.value = '';
        ui.search = '';
        document.getElementById('quickAddDropdown').classList.add('hidden');
        renderPackTab();
        return;
      }
      const optCreate = e.target.closest('[data-qa-create]');
      if (optCreate) {
        const name = optCreate.dataset.qaCreate;
        const newItem = {
          id: slugify(name) + '-' + Math.random().toString(36).slice(2, 5),
          name, category: 'Sonstiges', defaultBag: 'Koffer', defaultWeightG: 150,
          lastMinute: false, flightRule: null, homeLocation: '', bundles: [],
          qtyFormula: { type: 'fixed', qty: 1 }, tags: [], archived: false,
        };
        state.catalog.push(newItem);
        addItemToTrip(newItem.id, false);
        searchInput.value = '';
        ui.search = '';
        document.getElementById('quickAddDropdown').classList.add('hidden');
        renderPackTab();
      }
    });

    // Pack list row actions
    const packContainer = document.getElementById('packListContainer');
    packContainer.addEventListener('click', (e) => {
      const hdr = e.target.closest('[data-toggle-group]');
      if (hdr) {
        const k = hdr.dataset.toggleGroup;
        ui.collapsedGroups[k] = !ui.collapsedGroups[k];
        renderPackTab();
        return;
      }
      const selRow = e.target.closest('[data-select-item]');
      if (selRow) {
        if (e.target.closest('select, option, input')) return;
        const sId = selRow.dataset.selectItem;
        const trip = getActiveTrip();
        if (!trip) return;
        const actEl = e.target.closest('[data-action]');
        const act = actEl ? actEl.dataset.action : 'toggle-select-item';
        const existing = trip.items.find((x) => x.itemId === sId);
        if (act === 'sel-qty-inc' && existing) {
          existing.qty = (existing.qty || 1) + 1;
          saveState();
          renderPackTab();
          return;
        }
        if (act === 'sel-qty-dec' && existing) {
          existing.qty = Math.max(1, (existing.qty || 1) - 1);
          saveState();
          renderPackTab();
          return;
        }
        if (existing) {
          trip.items = trip.items.filter((x) => x.itemId !== sId);
          saveState();
          renderPackTab();
        } else {
          addItemToTrip(sId, true);
          renderPackTab();
        }
        return;
      }

      const row = e.target.closest('.item-row');
      if (!row) return;
      const itemId = row.dataset.itemId;
      const trip = getActiveTrip();
      const entry = trip?.items.find((x) => x.itemId === itemId);
      if (!entry) return;

      const actEl = e.target.closest('[data-action]');
      if (!actEl) return;
      const act = actEl.dataset.action;

      if (act === 'toggle-check') {
        entry.status = entry.status === 'packed' ? 'open' : 'packed';
        saveState();
        renderPackTab();
      } else if (act === 'qty-inc') {
        entry.qty = (entry.qty || 1) + 1;
        saveState();
        renderPackTab();
      } else if (act === 'qty-dec') {
        entry.qty = Math.max(1, (entry.qty || 1) - 1);
        saveState();
        renderPackTab();
      } else if (act === 'cycle-status') {
        entry.status = entry.status === 'open' ? 'todo' : entry.status === 'todo' ? 'packed' : 'open';
        saveState();
        renderPackTab();
      } else if (act === 'remove-item') {
        trip.items = trip.items.filter((x) => x.itemId !== itemId);
        saveState();
        renderPackTab();
      }
    });

    packContainer.addEventListener('change', (e) => {
      const target = e.target;
      const row = target.closest('.item-row');
      if (!row) return;
      const itemId = target.dataset.itemId || row.dataset.itemId || row.dataset.selectItem;
      const trip = getActiveTrip();
      const entry = trip?.items.find((x) => x.itemId === itemId);
      if (!entry) return;

      const act = target.dataset.action;
      if (act === 'change-bag' || act === 'sel-change-bag') {
        const newBag = target.value;
        entry.bag = newBag;
        if (newBag && Array.isArray(trip.selectedBags) && !trip.selectedBags.includes(newBag)) {
          trip.selectedBags.push(newBag);
        }
        saveState();
        renderPackTab();
      } else if (act === 'edit-note') {
        entry.note = target.value;
        saveState();
      }
    });

    // TAB 2: Prep & Review events
    document.getElementById('genTodosBtn').onclick = () => {
      const trip = getActiveTrip();
      if (!trip) return;
      const gen = generateSmartTodos(trip);
      const existingTexts = new Set((trip.todos || []).map((t) => t.text));
      let added = 0;
      for (const td of gen) {
        if (!existingTexts.has(td.text)) { trip.todos.push(td); added++; }
      }
      saveState();
      renderPrepTab();
      toast(`${added} Aufgaben ergänzt`);
    };

    document.getElementById('addTodoBtn').onclick = () => {
      const trip = getActiveTrip();
      const txt = document.getElementById('newTodoText').value.trim();
      if (!trip || !txt) return;
      trip.todos = trip.todos || [];
      trip.todos.push({ id: 'td-' + Date.now(), phase: document.getElementById('newTodoPhase').value, text: txt, done: false });
      document.getElementById('newTodoText').value = '';
      saveState();
      renderPrepTab();
    };

    document.getElementById('todosContainer').addEventListener('click', (e) => {
      const trip = getActiveTrip();
      if (!trip) return;
      const tog = e.target.closest('[data-todo-toggle]');
      if (tog) {
        const td = trip.todos.find((t) => t.id === tog.dataset.todoToggle);
        if (td) { td.done = !td.done; saveState(); renderPrepTab(); }
        return;
      }
      const del = e.target.closest('[data-todo-del]');
      if (del) {
        trip.todos = trip.todos.filter((t) => t.id !== del.dataset.todoDel);
        saveState();
        renderPrepTab();
      }
    });

    document.getElementById('missingNotesInput').addEventListener('change', (e) => {
      const trip = getActiveTrip();
      if (!trip) return;
      trip.missingNotes = e.target.value;
      saveState();
    });

    document.getElementById('addMissingToCatalogBtn').onclick = () => {
      const inp = document.getElementById('missingQuickCatalogInput');
      const name = inp.value.trim();
      if (!name) return;
      state.catalog.push({
        id: slugify(name) + '-' + Math.random().toString(36).slice(2, 5),
        name, category: 'Sonstiges', defaultBag: 'Koffer', defaultWeightG: 150,
        lastMinute: false, flightRule: null, homeLocation: '', bundles: [],
        qtyFormula: { type: 'fixed', qty: 1 }, tags: [], archived: false,
      });
      inp.value = '';
      saveState();
      toast(`„${name}“ in den Katalog aufgenommen`);
    };

    document.getElementById('reviewSearchInput').addEventListener('input', renderPrepTab);
    document.getElementById('reviewItemsContainer').addEventListener('change', (e) => {
      const cb = e.target.closest('[data-review-unused]');
      if (!cb) return;
      const trip = getActiveTrip();
      const entry = trip?.items.find((x) => x.itemId === cb.dataset.reviewUnused);
      if (entry) { entry.unused = cb.checked; saveState(); renderPrepTab(); }
    });

    // TAB 3: Catalog events
    document.getElementById('catalogSearchInput').addEventListener('input', renderCatalogTab);
    document.getElementById('catalogCategoryFilter').addEventListener('change', renderCatalogTab);
    document.getElementById('showArchivedToggle').addEventListener('change', renderCatalogTab);
    document.getElementById('showModifiedOnlyToggle').addEventListener('change', renderCatalogTab);
    document.getElementById('addCatalogItemBtn').onclick = () => openCatalogModal(null);

    document.getElementById('resetAllDefaultsBtn').onclick = () => {
      if (!confirm('Alle selbst angepassten Gewichte, Flugregeln und Mengenformeln auf die Initial-Defaults (1,85 m / 80 kg / M–L) zurücksetzen?')) return;
      let cnt = 0;
      for (const c of state.catalog) {
        if (c.initialDefaults && (isWeightModified(c) || isRuleModified(c))) {
          c.defaultWeightG = c.initialDefaults.weightG;
          c.flightRule = c.initialDefaults.flightRule;
          c.qtyFormula = deepClone(c.initialDefaults.qtyFormula);
          cnt++;
        }
      }
      saveState();
      renderCatalogTab();
      toast(`${cnt} Artikel auf Default zurückgesetzt`);
    };

    document.getElementById('resetItemDefaultBtn').onclick = () => {
      const id = document.getElementById('ciId').value;
      const ci = state.catalog.find((x) => x.id === id);
      if (!ci || !ci.initialDefaults) return;
      ci.defaultWeightG = ci.initialDefaults.weightG;
      ci.flightRule = ci.initialDefaults.flightRule;
      ci.qtyFormula = deepClone(ci.initialDefaults.qtyFormula);
      document.getElementById('ciWeight').value = ci.defaultWeightG || 0;
      document.getElementById('ciFlightRule').value = ci.flightRule || '';
      document.getElementById('ciFormulaType').value = ci.qtyFormula?.type || 'fixed';
      syncCatalogFormulaFields(ci.qtyFormula);
      updateCatalogModalStatusBox(ci);
      saveState();
      renderCatalogTab();
      toast(`„${ci.name}“ auf Initial-Default zurückgesetzt`);
    };

    document.getElementById('catalogListContainer').addEventListener('click', (e) => {
      const mv = e.target.closest('[data-cat-move]');
      if (mv) {
        const [cid, dStr] = mv.dataset.catMove.split(':');
        moveCatalogItem(cid, parseInt(dStr, 10));
        return;
      }
      const ed = e.target.closest('[data-cat-edit]');
      if (ed) { openCatalogModal(ed.dataset.catEdit); return; }
      const add = e.target.closest('[data-cat-add-trip]');
      if (add) addItemToTrip(add.dataset.catAddTrip, true);
    });

    document.getElementById('ciBundleAddSelect').addEventListener('change', (e) => {
      if (e.target.value && !ui.editBundles.includes(e.target.value)) {
        ui.editBundles.push(e.target.value);
        renderEditBundlesUI(document.getElementById('ciId').value);
      }
    });
    document.getElementById('ciBundleChips').addEventListener('click', (e) => {
      const rem = e.target.closest('[data-rem-bundle]');
      if (rem) {
        ui.editBundles = ui.editBundles.filter((x) => x !== rem.dataset.remBundle);
        renderEditBundlesUI(document.getElementById('ciId').value);
      }
    });

    document.getElementById('saveCatalogItemBtn').onclick = () => {
      const id = document.getElementById('ciId').value;
      const name = document.getElementById('ciName').value.trim();
      if (!name) { toast('Bitte Namen angeben'); return; }
      const tags = [];
      document.querySelectorAll('#ciTagsGrid input:checked').forEach((i) => tags.push(i.value));
      const fType = document.getElementById('ciFormulaType').value;
      const p1Val = parseFloat(document.getElementById('ciFormulaParam1').value);
      const minVal = parseInt(document.getElementById('ciFormulaMin').value, 10);
      const maxVal = parseInt(document.getElementById('ciFormulaMax').value, 10);
      const qtyFormula =
        fType === 'per_day_wash'
          ? { type: 'per_day_wash', extra: isNaN(p1Val) ? 1 : Math.max(0, Math.round(p1Val)), max: maxVal > 0 ? maxVal : null }
          : fType === 'ratio_day_wash'
          ? { type: 'ratio_day_wash', ratio: p1Val > 0 ? p1Val : 0.7, min: minVal > 0 ? minVal : 1, max: maxVal > 0 ? maxVal : null }
          : { type: 'fixed', qty: p1Val > 0 ? Math.round(p1Val) : 1 };

      const existing = id ? state.catalog.find((x) => x.id === id) : null;
      const newWeight = Math.max(0, parseInt(document.getElementById('ciWeight').value, 10) || 0);
      const newRule = document.getElementById('ciFlightRule').value || null;
      const obj = {
        id: id || slugify(name) + '-' + Math.random().toString(36).slice(2, 5),
        name, category: document.getElementById('ciCategory').value,
        defaultBag: document.getElementById('ciBag').value,
        defaultWeightG: newWeight,
        homeLocation: document.getElementById('ciHomeLoc').value.trim(),
        flightRule: newRule,
        qtyFormula, lastMinute: document.getElementById('ciLastMinute').checked,
        archived: document.getElementById('ciArchived').checked,
        tags, bundles: [...ui.editBundles],
        sortOrder: existing ? existing.sortOrder : state.catalog.length,
        initialDefaults: existing?.initialDefaults || {
          weightG: newWeight,
          flightRule: newRule,
          qtyFormula: deepClone(qtyFormula),
        },
      };

      if (id) {
        const idx = state.catalog.findIndex((x) => x.id === id);
        if (idx >= 0) state.catalog[idx] = obj;
      } else {
        state.catalog.push(obj);
      }
      const targetPos = parseInt(document.getElementById('ciSortOrder').value, 10);
      if (targetPos > 0) placeCatalogItemAtPosition(obj, targetPos);
      else normalizeCatalogSortOrders();
      saveState();
      closeModal('catalogItemModal');
      renderCatalogTab();
      toast('Artikel gespeichert');
    };

    document.getElementById('ciFormulaType').addEventListener('change', () => {
      syncCatalogFormulaFields(null);
    });

    // Wizard events
    document.querySelectorAll('[data-wiz-mode]').forEach((b) => {
      b.onclick = () => setWizardMode(b.dataset.wizMode);
    });
    document.getElementById('wizTransport').addEventListener('change', (e) => {
      applyDefaultBagsForTransport('wiz', e.target.value);
      updateWizardPreview();
    });
    document.getElementById('wizCopyTransport').addEventListener('change', (e) => {
      applyDefaultBagsForTransport('wiz', e.target.value);
      updateWizardPreview();
    });
    ['wizDays', 'wizAccom', 'wizClimate', 'wizWashInterval', 'wizCopyExtraClimate', 'wizCopyExtraAccom', 'wizCopyScaleQty', 'wizCopyWashInterval'].forEach((id) => {
      document.getElementById(id).addEventListener('change', updateWizardPreview);
      if (id.includes('Days') || id.includes('Interval')) {
        document.getElementById(id).addEventListener('input', updateWizardPreview);
      }
    });
    document.getElementById('wizCopySelect').addEventListener('change', (e) => {
      const src = state.trips.find((t) => t.id === e.target.value);
      if (src) {
        const tr = src.profile?.transport || 'Flug';
        document.getElementById('wizCopyTransport').value = tr;
        ui.wizSelectedBags = [...getTripAvailableBags(src)];
        ui.wizBagLimits = deepClone(src.bagLimits || (tr === 'Flug' ? DEFAULT_FLIGHT_LIMITS : {}));
        renderBagSelector('wiz', tr, ui.wizSelectedBags, ui.wizBagLimits);
        updateWizardPreview();
      }
    });
    document.getElementById('wizActivities').addEventListener('change', updateWizardPreview);
    document.getElementById('wizCopyExtraActivities').addEventListener('change', updateWizardPreview);
    document.getElementById('wizCanWash').addEventListener('change', (e) => {
      document.getElementById('wizWashWrap').style.display = e.target.checked ? 'block' : 'none';
      updateWizardPreview();
    });
    document.getElementById('wizCopyCanWash').addEventListener('change', (e) => {
      document.getElementById('wizCopyWashWrap').style.display = e.target.checked ? 'inline-flex' : 'none';
      updateWizardPreview();
    });
    document.getElementById('createTripConfirmBtn').onclick = createTripFromWizard;

    // TAB 4: Trips, Bags, Sync, Backup
    document.getElementById('tripsSearchInput').addEventListener('input', renderTripsSyncTab);
    document.getElementById('tripsListContainer').addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-trip-open]');
      if (openBtn) {
        state.activeTripId = openBtn.dataset.tripOpen;
        ui.bagFilter = '';
        saveState(false);
        switchTab('pack');
        return;
      }
      const copyBtn = e.target.closest('[data-trip-copy]');
      if (copyBtn) { openNewTripModal(copyBtn.dataset.tripCopy); return; }
      const delBtn = e.target.closest('[data-trip-del]');
      if (delBtn) {
        const tid = delBtn.dataset.tripDel;
        const t = state.trips.find((x) => x.id === tid);
        if (t && confirm(`Reise „${t.name}“ wirklich löschen?`)) {
          state.trips = state.trips.filter((x) => x.id !== tid);
          if (state.activeTripId === tid) state.activeTripId = state.trips[0]?.id || null;
          saveState();
          renderTripsSyncTab();
          toast('Reise gelöscht');
        }
      }
    });

    document.getElementById('addBagBtn').onclick = () => {
      const inp = document.getElementById('newBagInput');
      const val = inp.value.trim();
      if (!val) return;
      if (!state.bags.includes(val)) {
        state.bags.push(val);
        saveState();
        renderTripsSyncTab();
        toast(`Gepäckstück „${val}“ hinzugefügt`);
      }
      inp.value = '';
    };
    document.getElementById('bagsEditorList').addEventListener('click', (e) => {
      const del = e.target.closest('[data-del-bag]');
      if (!del) return;
      const b = del.dataset.delBag;
      if (state.bags.length <= 1) return;
      state.bags = state.bags.filter((x) => x !== b);
      saveState();
      renderTripsSyncTab();
    });

    document.getElementById('sbLoginBtn').onclick = supabaseLogin;
    document.getElementById('sbPushBtn').onclick = () => supabasePush(false);
    document.getElementById('sbPullBtn').onclick = () => supabasePull(false);
    document.getElementById('syncQuickBtn').onclick = () => supabaseSmartSync();
    document.getElementById('sbLogoutBtn').onclick = () => {
      syncCfg.accessToken = '';
      syncCfg.refreshToken = '';
      syncCfg.userId = '';
      saveSyncCfg();
      updateSyncStatusUI();
      toast('Von Supabase abgemeldet');
    };
    document.getElementById('sbAutoSync').addEventListener('change', (e) => {
      syncCfg.autoSync = e.target.checked;
      saveSyncCfg();
    });

    document.getElementById('exportJsonBtn').onclick = () => {
      const date = new Date().toISOString().slice(0, 10);
      downloadFile(`packliste-backup-${date}.json`, JSON.stringify(state, null, 2), 'application/json');
      toast('JSON Backup erstellt');
    };
    document.getElementById('importJsonInput').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!Array.isArray(parsed.catalog) || !Array.isArray(parsed.trips)) throw new Error('Ungültiges Backup-Format');
          state = ensurePersonalItemBag(parsed);
          saveState();
          switchTab('pack');
          toast(`Backup importiert (${state.trips.length} Reisen)`);
        } catch (err) {
          toast('Import fehlgeschlagen: ' + err.message);
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });
    document.getElementById('exportCsvBtn').onclick = exportActiveTripCsv;
    document.getElementById('resetDataBtn').onclick = () => {
      if (confirm('Alle lokalen Änderungen verwerfen und auf den ursprünglichen Excel-Import zurücksetzen?')) {
        state = ensurePersonalItemBag(deepClone(window.INITIAL_PACKLISTE_DATA));
        saveState(false);
        switchTab('pack');
        toast('Auf Excel-Ausgangsstand zurückgesetzt');
      }
    };
  }

  // ---------- Init ----------
  function init() {
    initTheme();
    updateNetworkStatus();
    updateSyncStatusUI();
    bindEvents();
    renderPackTab();
    if (syncCfg.autoSync && syncCfg.accessToken && navigator.onLine) {
      supabaseSmartSync(true);
    }

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch((err) => console.warn('SW Registrierung:', err));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
