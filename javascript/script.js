(function(){
  const demandRanks = {
    'extremely high': 300, 'very high': 200, 'high': 125, 'above average': 75, 'medium': 50,
    'below average': 20, 'low': 10, 'very low': 5, 'extremely low': 3, 'no demand': 0
  };

  const stabilityMult = {
    'Hyped': 1.5, 'Overpaid for': 1.25, 'Doing Well': 1.1, 'Stable': 1.0,
    'Fluctuating': 1.0, 'Declining': 0.9, 'Underpaid for': 0.75
  };
  
  const demandMult = {
    'Extremely High': 1.5, 'Very High': 1.2, 'High': 1.05, 'Above Average': 1.02,
    'Medium': 1.0, 'Below Average': 0.97, 'Low': 0.92, 'Very Low': 0.85,
    'Extremely Low': 0.75, 'No Demand': 0.65
  };

  const translations = {
    en: {
      mainTitle: 'SHARKBITE 2', mainSubtitle: 'TRADE CALCULATOR',
      yourOfferTitle: 'YOUR OFFER', theirOfferTitle: 'THEIR OFFER',
      summaryYourLabel: 'Your Total', summaryTheirLabel: 'Their Total',
      modalTitle: 'Select Item', searchPlaceholder: 'Search items...',
      allCategories: 'All Categories', totalItems: 'Total Items:', value: 'Value:',
      noItems: 'No items added yet', valueAnalysis: 'VALUE ANALYSIS',
      demandAnalysis: 'MARKET ANALYSIS', youGain: 'You Win', youLose: 'You Lose',
      breakEven: 'Break Even', betterDemand: 'Better market value', worseDemand: 'Worse market value',
      equalDemand: 'Equal Market', addItems: 'Add items to analyze the trade',
      clearBtn: 'Clear All', closeBtn: 'Close', hideChangelog: 'Do Not Show Again',
      sortPriceHigh: 'Price: High to Low', sortPriceLow: 'Price: Low to High',
      sortDemand: 'Demand: High to Low', sortName: 'Name: A-Z', noItemsFound: 'No items found',
      changelogTitle: 'Changelog', langPromptTitle: 'Select Language',
      detailCategoryHeader: 'Category:', detailDemandHeader: 'Demand:', detailAvailabilityHeader: 'Availability:',
      detailNotesHeader: 'Notes:', detailPriceHeader: 'Price:', detailRarityHeader: 'Supply:', detailStabilityHeader: 'Stability:',
      creditsBtn: 'Credits', creditsTitle: 'Credits',
      confirmTitle: 'Are you sure?', confirmMessage: 'The changelog will no longer be displayed when you visit this site.',
      notAvailable: 'Not available', valuePending: 'Value pending', valuePendingCategory: 'Value Pending',
      errorLoading: 'Error loading data. Please refresh.',
      showAlways: 'Show on startup',
      swapBtn: '⇄',
      tooltipUniqueItems: 'Unique items',
      tooltipTotalQty: 'Total quantity',
      tooltipAvgValue: 'Avg. value/item',
      tooltipTopItem: 'Top item',
      excellentTrade: 'Great Win!', favorableTrade: 'Win',
      slightlyFavorable: 'Small Win', breakEvenTrade: 'Fair Trade',
      slightlyUnfavorable: 'Small Lose', unfavorableTrade: 'Lose',
      veryUnfavorableTrade: 'Big Lose',
      excellentGift: 'Incredible gift!', favorableGift: 'Nice gift!', smallGift: 'Small gift',
      costlyGift: 'Costly gift!', unfavorableGift: 'Not a good gift',
      tooltipEffValue: 'Effective Value',
      undoBtnTitle: 'Undo',
      redoBtnTitle: 'Redo',
      infoTitle: 'Information',
      infoFaq: 'Frequently Asked Questions',
      infoVersion: 'Version',
      infoChanges: 'Calculator Changelog',
      versionCurrent: 'Current Version',
      versionLastUpdate: 'Last Updated',
      versionStatus: 'Up to date',
      versionDaysAgo: 'days ago',
      versionToday: 'Today',
      versionYesterday: 'Yesterday',
      versionHistory: 'Version History',
      versionCurrentLabel: 'CURRENT',
      stabilityFilter: 'Stability',
      stabilityAll: 'All',
      stabilityStable: 'Stable',
      stabilityFluctuating: 'Fluctuating',
      stabilityRising: 'Rising',
      stabilityDeclining: 'Declining',
      stabilityLabel: 'Stability:',
      demandScore: 'Demand Score',
      stabilityScore: 'Stability Score',
      marketAnalysis: 'Market Analysis',
      valueAnalysis: 'Value Analysis',
      profitLoss: 'Balance'
    },
    es: {
      mainTitle: 'SHARKBITE 2', mainSubtitle: 'CALCULADORA DE TRADEOS',
      yourOfferTitle: 'TU OFERTA', theirOfferTitle: 'SU OFERTA',
      summaryYourLabel: 'Tu Total', summaryTheirLabel: 'Su Total',
      modalTitle: 'Seleccionar Ítem', searchPlaceholder: 'Buscar ítems...',
      allCategories: 'Todas las Categorías', totalItems: 'Ítems Totales:', value: 'Valor:',
      noItems: 'No se han añadido ítems', valueAnalysis: 'ANÁLISIS DE VALOR',
      demandAnalysis: 'ANÁLISIS DE MERCADO', youGain: 'Tú Ganas', youLose: 'Tú Pierdes',
      breakEven: 'Equilibrado', betterDemand: 'Mejor valor de mercado', worseDemand: 'Peor valor de mercado',
      equalDemand: 'Mercado Equilibrado', addItems: 'Añade ítems para analizar el tradeo',
      clearBtn: 'Limpiar Todo', closeBtn: 'Cerrar', hideChangelog: 'No Volver a Mostrar',
      sortPriceHigh: 'Precio: Mayor a Menor', sortPriceLow: 'Precio: Menor a Mayor',
      sortDemand: 'Demanda: Alta a Baja', sortName: 'Nombre: A-Z', noItemsFound: 'No se encontraron ítems',
      changelogTitle: 'Registro de Cambios', langPromptTitle: 'Seleccionar Idioma',
      detailCategoryHeader: 'Categoría:', detailDemandHeader: 'Demanda:', detailAvailabilityHeader: 'Disponibilidad:',
      detailNotesHeader: 'Notas:', detailPriceHeader: 'Precio:', detailRarityHeader: 'Rareza:', detailStabilityHeader: 'Estabilidad:',
      creditsBtn: 'Créditos', creditsTitle: 'Créditos',
      confirmTitle: '¿Estás seguro?', confirmMessage: 'El registro de cambios no se mostrará más cuando visites este sitio.',
      notAvailable: 'No disponible', valuePending: 'Valor pendiente', valuePendingCategory: 'Valor Pendiente',
      errorLoading: 'Error al cargar datos. Refresca.',
      showAlways: 'Mostrar al iniciar',
      swapBtn: '⇄',
      tooltipUniqueItems: 'Ítems únicos',
      tooltipTotalQty: 'Cantidad total',
      tooltipAvgValue: 'Valor prom./ítem',
      tooltipTopItem: 'Ítem principal',
      excellentTrade: '¡Buen trato!', favorableTrade: 'Trato favorable',
      slightlyFavorable: 'Ligeramente favorable', breakEvenTrade: 'Trato justo',
      slightlyUnfavorable: 'Ligeramente desfavorable', unfavorableTrade: 'Trato desfavorable',
      veryUnfavorableTrade: 'No es un buen trato',
      excellentGift: '¡Regalo increíble!', favorableGift: 'Buen regalo', smallGift: 'Regalo pequeño',
      costlyGift: 'Regalo costoso', unfavorableGift: 'Regalo desfavorable',
      tooltipEffValue: 'Valor Efectivo',
      undoBtnTitle: 'Deshacer',
      redoBtnTitle: 'Rehacer',
      infoTitle: 'Información',
      infoFaq: 'Preguntas Frecuentes',
      infoVersion: 'Versión',
      infoChanges: 'Cambios en la calculadora',
      versionCurrent: 'Versión Actual',
      versionLastUpdate: 'Última Actualización',
      versionStatus: 'Al día',
      versionDaysAgo: 'días atrás',
      versionToday: 'Hoy',
      versionYesterday: 'Ayer',
      versionHistory: 'Historial de Versiones',
      versionCurrentLabel: 'ACTUAL',
      stabilityFilter: 'Estabilidad',
      stabilityAll: 'Todas',
      stabilityStable: 'Estable',
      stabilityFluctuating: 'Cambio constante',
      stabilityRising: 'Subiendo',
      stabilityDeclining: 'Bajando',
      stabilityLabel: 'Estabilidad:',
      demandScore: 'Puntaje Demanda',
      stabilityScore: 'Puntaje Estabilidad',
      marketAnalysis: 'Análisis de Mercado',
      valueAnalysis: 'Análisis de Valor',
      profitLoss: 'Balance'
    }
  };

  const state = {
    catalog: [],
    catalogMap: new Map(),
    filteredCatalog: [],
    yourOffer: new Map(),
    theirOffer: new Map(),
    orderedCategories: [],
    currentLang: 'en',
    currentTarget: null,
    lastCategoryFilter: '',
    lastSortOption: 'price-high',
    lastStabilityFilter: 'all',
    changelogData: null,
    calculatorChangelogData: null,
    faqData: null,
    calcVersion: null,
    calcLastUpdated: null,
    versionHistory: [],
    undoStack: [],
    redoStack: [],
    maxUndoSteps: 50,
    catalogRendered: false,
    cachedFaqHtml: null
  };

  const numberFormatCache = new Map();

  function formatNumber(num) {
    if (numberFormatCache.has(num)) return numberFormatCache.get(num);
    let result;
    if (num >= 1000000) {
      const value = num / 1000000;
      result = (value % 1 === 0 ? value.toString() : value.toFixed(3).replace(/\.?0+$/, '')) + 'M';
    } else if (num >= 1000) {
      const value = num / 1000;
      result = (value % 1 === 0 ? value.toString() : value.toFixed(3).replace(/\.?0+$/, '')) + 'K';
    } else {
      result = num.toString();
    }
    numberFormatCache.set(num, result);
    return result;
  }

  function formatNumberWithCommas(num) { return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  function normalizeString(str) {
    const accents = {'á':'a','é':'e','í':'i','ó':'o','ú':'u','à':'a','è':'e','ì':'i','ò':'o','ù':'u','ä':'a','ë':'e','ï':'i','ö':'o','ü':'u','ñ':'n','ç':'c'};
    return str.toLowerCase().replace(/[áéíóúàèìòùäëïöüñç]/g, c => accents[c] || c);
  }

  function cleanDemandKey(demandEn) {
    return demandEn.replace(/\s*\(C\)\s*/i, '').trim();
  }

  function calculateRelevanceScore(item, searchTerm) {
    if (!searchTerm) return 0;
    const nName = normalizeString(item.name), nDemand = normalizeString(item.demand), nNotes = normalizeString(item.notes), nCategory = normalizeString(item.category);
    let score = 0;
    if (nName === searchTerm) score += 1000;
    if (nName.startsWith(searchTerm)) score += 500;
    if (nName.includes(searchTerm)) score += 100;
    const searchWords = searchTerm.split(/\s+/), nameWords = nName.split(/\s+/);
    searchWords.forEach(sw => nameWords.forEach((nw, i) => {
      if (nw === sw) score += 50;
      else if (nw.startsWith(sw)) score += 30;
      else if (nw.includes(sw)) score += 15;
      if (i === 0 && nw.startsWith(sw)) score += 20;
    }));
    if (nDemand.includes(searchTerm)) score += 10;
    if (nNotes.includes(searchTerm)) score += 10;
    if (nCategory.includes(searchTerm)) score += 5;
    return score;
  }

  function getCurrentSnapshot() {
    const yourSnapshot = Array.from(state.yourOffer.entries()).map(([id, item]) => ({id, quantity: item.quantity}));
    const theirSnapshot = Array.from(state.theirOffer.entries()).map(([id, item]) => ({id, quantity: item.quantity}));
    return { your: yourSnapshot, their: theirSnapshot };
  }

  function restoreSnapshot(snapshot) {
    state.yourOffer.clear();
    snapshot.your.forEach(({id, quantity}) => {
      const catalogItem = state.catalogMap.get(id);
      if (catalogItem) state.yourOffer.set(id, { ...catalogItem, quantity });
    });
    state.theirOffer.clear();
    snapshot.their.forEach(({id, quantity}) => {
      const catalogItem = state.catalogMap.get(id);
      if (catalogItem) state.theirOffer.set(id, { ...catalogItem, quantity });
    });
  }

  function showUndoRedoNotification(type) {
    if (window.innerWidth < 768) return;
    const t = translations[state.currentLang];
    const msg = type === 'undo' ? t.undoBtnTitle : t.redoBtnTitle;
    const container = document.getElementById('undoNotificationContainer');
    if (!container) return;
    const card = document.createElement('div');
    card.className = 'undo-notification-card';
    card.textContent = msg;
    const existingCards = container.querySelectorAll('.undo-notification-card');
    if (existingCards.length >= 3) existingCards[0].remove();
    container.appendChild(card);
    setTimeout(() => { if (card.parentNode) card.remove(); }, 2000);
  }

  function pushUndoState() {
    state.redoStack = [];
    const snapshot = getCurrentSnapshot();
    state.undoStack.push(snapshot);
    if (state.undoStack.length > state.maxUndoSteps) state.undoStack.shift();
    updateUndoRedoButtons();
  }

  function popUndoState() {
    if (state.undoStack.length === 0) return;
    const currentSnapshot = getCurrentSnapshot();
    state.redoStack.push(currentSnapshot);
    const previous = state.undoStack.pop();
    restoreSnapshot(previous);
    updateUI();
    updateUndoRedoButtons();
    showUndoRedoNotification('undo');
  }

  function popRedoState() {
    if (state.redoStack.length === 0) return;
    const currentSnapshot = getCurrentSnapshot();
    state.undoStack.push(currentSnapshot);
    const next = state.redoStack.pop();
    restoreSnapshot(next);
    updateUI();
    updateUndoRedoButtons();
    showUndoRedoNotification('redo');
  }

  function updateUndoRedoButtons() {
    document.getElementById('undoBtn').disabled = state.undoStack.length === 0;
    document.getElementById('redoBtn').disabled = state.redoStack.length === 0;
  }

  function updateLanguage() {
    const t = translations[state.currentLang];
    document.getElementById('mainTitle').textContent = t.mainTitle;
    document.getElementById('mainSubtitle').textContent = t.mainSubtitle;
    document.getElementById('yourOfferTitle').textContent = t.yourOfferTitle;
    document.getElementById('theirOfferTitle').textContent = t.theirOfferTitle;
    document.getElementById('summaryYourLabel').textContent = t.summaryYourLabel;
    document.getElementById('summaryTheirLabel').textContent = t.summaryTheirLabel;
    document.getElementById('modalTitle').textContent = t.modalTitle;
    document.getElementById('searchInput').placeholder = t.searchPlaceholder;
    document.getElementById('clearBtn').textContent = t.clearBtn;
    document.getElementById('closeBtn').textContent = t.closeBtn;
    document.getElementById('changelogTitle').textContent = t.changelogTitle;
    document.getElementById('changelogOkBtn').textContent = t.closeBtn;
    document.getElementById('hideChangelogBtn').textContent = localStorage.getItem('hideChangelog') === 'true' ? t.showAlways : t.hideChangelog;
    document.getElementById('detailCloseBtn').textContent = t.closeBtn;
    document.getElementById('detailCategoryHeader').textContent = t.detailCategoryHeader;
    document.getElementById('detailDemandHeader').textContent = t.detailDemandHeader;
    document.getElementById('detailRarityHeader').textContent = t.detailRarityHeader;
    document.getElementById('detailStabilityHeader').textContent = t.detailStabilityHeader;
    document.getElementById('detailAvailabilityHeader').textContent = t.detailAvailabilityHeader;
    document.getElementById('detailNotesHeader').textContent = t.detailNotesHeader;
    document.getElementById('detailPriceHeader').textContent = t.detailPriceHeader;
    document.getElementById('creditsBtn').textContent = t.creditsBtn;
    document.getElementById('creditsTitle').textContent = t.creditsTitle;
    document.getElementById('creditsCloseBtn').textContent = t.closeBtn;
    document.getElementById('confirmTitle').textContent = t.confirmTitle;
    document.getElementById('confirmMessage').textContent = t.confirmMessage;
    document.getElementById('undoBtn').title = t.undoBtnTitle;
    document.getElementById('redoBtn').title = t.redoBtnTitle;
    document.getElementById('infoTitle').textContent = t.infoTitle;
    const swapBtn = document.getElementById('swapOffersBtn');
    if (swapBtn) swapBtn.textContent = t.swapBtn;
    const sortSelect = document.getElementById('sortSelect');
    sortSelect.innerHTML = `
      <option value="price-high">${t.sortPriceHigh}</option>
      <option value="price-low">${t.sortPriceLow}</option>
      <option value="demand">${t.sortDemand}</option>
      <option value="name">${t.sortName}</option>
    `;
    const menuBtns = document.querySelectorAll('.info-menu-btn');
    if (menuBtns.length >= 3) {
      menuBtns[0].textContent = t.infoFaq;
      menuBtns[1].textContent = t.infoVersion;
      menuBtns[2].textContent = t.infoChanges;
    }
    updateCategoryFilter();
    updateStabilityFilter();
    updateUI();
    filterAndSortCatalog();
  }

  function updateCategoryFilter() {
    const filter = document.getElementById('categoryFilter');
    const t = translations[state.currentLang];
    filter.innerHTML = `<option value="">${t.allCategories}</option>`;
    state.orderedCategories.forEach(cat => {
      const o = document.createElement('option');
      o.value = cat;
      o.textContent = cat;
      filter.appendChild(o);
    });
    filter.appendChild(document.createElement('option')).textContent = state.currentLang === 'es' ? 'Coleccionista' : 'Collector';
    filter.appendChild(document.createElement('option')).textContent = t.valuePendingCategory;
    filter.value = '';
    state.lastCategoryFilter = '';
  }

  function updateStabilityFilter() {
    const filter = document.getElementById('stabilityFilter');
    if (!filter) return;
    const t = translations[state.currentLang];
    filter.innerHTML = `
      <option value="all">${t.stabilityAll}</option>
      <option value="stable">${t.stabilityStable}</option>
      <option value="fluctuating">${t.stabilityFluctuating}</option>
      <option value="rising">${t.stabilityRising}</option>
      <option value="declining">${t.stabilityDeclining}</option>
    `;
    filter.value = state.lastStabilityFilter || 'all';
  }

  function getStabilityFilterKey(stabilityEn) {
    const map = {
      'Stable': 'stable',
      'Fluctuating': 'fluctuating',
      'Doing Well': 'rising',
      'Hyped': 'rising',
      'Overpaid for': 'rising',
      'Declining': 'declining',
      'Underpaid for': 'declining'
    };
    return map[stabilityEn] || 'other';
  }

  async function loadData() {
    const t = translations[state.currentLang];
    try {
      const response = await fetch('json/data.json');
      const data = await response.json();
      state.catalog = data.items.map((item, index) => {
        const lang = state.currentLang;
        return {
          id: item.id + '-' + index,
          name: item.name[lang],
          price: item.isValuePending ? 0 : item.price,
          originalPrice: item.isValuePending ? 'Value pending' : item.price.toString(),
          demand: item.demand[lang],
          demandEn: item.demand.en,
          notes: item.notes[lang],
          image: `images/${item.image}`,
          category: item.category[lang],
          availability: item.availability[lang],
          rarity: item.rarity[lang],
          rarityEn: item.rarity.en,
          stability: item.stability[lang],
          stabilityEn: item.stability.en,
          isValuePending: item.isValuePending,
          isCollector: item.isCollector,
          categories: item.isCollector ? [item.category[lang], lang === 'es' ? 'Coleccionista' : 'Collector'] : [item.category[lang]]
        };
      });
      state.catalogMap.clear();
      state.catalog.forEach(item => state.catalogMap.set(item.id, item));
      state.orderedCategories = data.categories.map(cat => cat[state.currentLang]);
      state.undoStack = [];
      state.redoStack = [];
      updateUndoRedoButtons();
      [state.yourOffer, state.theirOffer].forEach(map => {
        for (let [id, item] of map) {
          const updated = state.catalogMap.get(id);
          if (updated) map.set(id, { ...updated, quantity: item.quantity });
        }
      });
      updateCategoryFilter();
      updateStabilityFilter();
      filterAndSortCatalog();
      updateUI();
    } catch (e) {
      const grid = document.getElementById('catalogGrid');
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-secondary);">${t.errorLoading}</div>`;
    }
  }

  async function loadChangelogData() {
    try {
      const res = await fetch('json/changelog.json');
      state.changelogData = await res.json();
    } catch(e) { console.error(e); }
  }

  async function loadCalcInfo() {
    try {
      const res = await fetch('json/calcInfo.json');
      const data = await res.json();
      state.calcLastUpdated = data.changelog.lastUpdated;
      state.calculatorChangelogData = data.changelog;
    } catch(e) { console.error(e); }
  }

  async function loadVersionHistory() {
    try {
      const res = await fetch('json/vs.json');
      const data = await res.json();
      state.calcVersion = data.currentVersion;
      state.versionHistory = data.versions || [];
    } catch(e) { console.error(e); }
  }

  async function loadFaq() {
    try {
      const res = await fetch('json/faq.json');
      if (!res.ok) throw new Error(`FAQ failed to load: ${res.status}`);
      state.faqData = await res.json();
      const faqDiv = document.getElementById('infoFaq');
      if (faqDiv && faqDiv.style.display === 'block') showInfoSection('faq');
    } catch(e) { console.error('FAQ loading error:', e); }
  }

  function loadChangelog(manual = false) {
    if (!manual && localStorage.getItem('hideChangelog') === 'true') return;
    if (!state.changelogData) return;
    const t = translations[state.currentLang];
    const text = state.changelogData.entries[state.currentLang];
    const processText = (txt) => txt.split('\n').map(line => {
      line = line.replace(/:([a-zA-Z0-9_]+):/g, (m, f) => `<img class="emoji" src="images/${f}.webp" alt="${f}" style="vertical-align:middle;">`);
      line = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>');
      return line;
    }).join('\n');
    document.getElementById('changelogBody').innerHTML = `<div class="changelog-text">${processText(text)}</div>`;
    const hideBtn = document.getElementById('hideChangelogBtn');
    if (localStorage.getItem('hideChangelog') === 'true') hideBtn.textContent = t.showAlways;
    else hideBtn.textContent = t.hideChangelog;
    document.getElementById('changelogModal').style.display = 'flex';
  }

  function showInfoModal() {
    document.getElementById('infoModal').style.display = 'flex';
    showInfoSection('faq');
  }

  function showInfoSection(section) {
    const t = translations[state.currentLang];
    const faqDiv = document.getElementById('infoFaq');
    const versionDiv = document.getElementById('infoVersion');
    const changesDiv = document.getElementById('infoChanges');

    faqDiv.style.display = 'none';
    versionDiv.style.display = 'none';
    changesDiv.style.display = 'none';

    if (section === 'faq') {
      faqDiv.style.display = 'block';
      if (!state.cachedFaqHtml && state.faqData) {
        const faqs = state.faqData[state.currentLang];
        let html = '';
        for (const faq of faqs) {
          html += `<div class="faq-item"><div class="faq-question">${faq.question}</div><div class="faq-answer">${faq.answer}</div></div>`;
        }
        state.cachedFaqHtml = html;
        faqDiv.innerHTML = html;
      } else if (state.cachedFaqHtml) {
        faqDiv.innerHTML = state.cachedFaqHtml;
      } else {
        faqDiv.innerHTML = '<p>Loading...</p>';
      }
    } else if (section === 'version') {
      versionDiv.style.display = 'block';
      const version = state.calcVersion || 'v1.5';
      const lastUpdated = state.calcLastUpdated || null;

      function getDaysText(dateStr) {
        if (!dateStr) return '';
        const updated = new Date(dateStr + 'T00:00:00');
        const now = new Date();
        now.setHours(0,0,0,0);
        updated.setHours(0,0,0,0);
        const diffDays = Math.round((now - updated) / (1000 * 60 * 60 * 24));
        if (diffDays === 0) return t.versionToday;
        if (diffDays === 1) return t.versionYesterday;
        return `${diffDays} ${t.versionDaysAgo}`;
      }

      function formatDate(dateStr) {
        if (!dateStr) return '—';
        return new Date(dateStr + 'T00:00:00').toLocaleDateString(
          state.currentLang === 'es' ? 'es-ES' : 'en-US',
          { year: 'numeric', month: 'long', day: 'numeric' }
        );
      }

      const daysText = getDaysText(lastUpdated);
      const historyHTML = state.versionHistory.length > 0 ? `
        <div class="version-history-section">
          <div class="version-history-title">${t.versionHistory}</div>
          <div class="version-history-list">
            ${state.versionHistory.map(v => `
              <div class="version-history-item">
                <div class="version-history-left">
                  <span class="version-history-num">${v.version}</span>
                  <span class="version-history-label">${v.label[state.currentLang] || v.label.en}</span>
                </div>
                <span class="version-history-date">${formatDate(v.date)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : '';

      versionDiv.innerHTML = `
        <div class="version-card">
          <div class="version-badge-row">
            <span class="version-badge">${version}</span>
            <span class="version-current-chip">${t.versionCurrentLabel}</span>
            <span class="version-status-chip">${t.versionStatus}</span>
          </div>
          <div class="version-meta">
            <div class="version-meta-item">
              <span class="version-meta-label">${t.versionCurrent}</span>
              <span class="version-meta-value">${version}</span>
            </div>
            <div class="version-meta-item">
              <span class="version-meta-label">${t.versionLastUpdate}</span>
              <span class="version-meta-value">${formatDate(lastUpdated)}</span>
            </div>
            ${daysText ? `<div class="version-meta-item">
              <span class="version-meta-label"></span>
              <span class="version-days-chip">${daysText}</span>
            </div>` : ''}
          </div>
          ${historyHTML}
        </div>
      `;
    } else if (section === 'changes') {
      changesDiv.style.display = 'block';
      if (state.calculatorChangelogData) {
        const text = state.calculatorChangelogData.entries[state.currentLang];
        const processText = (txt) => txt.split('\n').map(line => {
          line = line.replace(/:([a-zA-Z0-9_]+):/g, (m, f) => `<img class="emoji" src="images/${f}.webp" alt="${f}" style="vertical-align:middle;">`);
          line = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>');
          return line;
        }).join('\n');
        changesDiv.innerHTML = `<div class="changelog-text">${processText(text)}</div>`;
      } else {
        changesDiv.innerHTML = '<p>No data available.</p>';
      }
    }
  }

  function filterAndSortCatalog() {
    const searchTerm = normalizeString(document.getElementById('searchInput').value);
    const categoryFilter = document.getElementById('categoryFilter').value;
    const sortOption = document.getElementById('sortSelect').value;
    const stabilityFilter = document.getElementById('stabilityFilter')?.value || 'all';
    state.lastCategoryFilter = categoryFilter;
    state.lastSortOption = sortOption;
    state.lastStabilityFilter = stabilityFilter;

    state.filteredCatalog = state.catalog.filter(item => {
      const matchesSearch = !searchTerm ||
        normalizeString(item.name).includes(searchTerm) ||
        normalizeString(item.demand).includes(searchTerm) ||
        normalizeString(item.notes).includes(searchTerm) ||
        normalizeString(item.category).includes(searchTerm);
      const matchesCategory = !categoryFilter ||
        item.categories.includes(categoryFilter) ||
        (item.isValuePending && categoryFilter === translations[state.currentLang].valuePendingCategory) ||
        (item.isCollector && categoryFilter === (state.currentLang === 'es' ? 'Coleccionista' : 'Collector'));
      
      let matchesStability = true;
      if (stabilityFilter !== 'all') {
        const key = getStabilityFilterKey(item.stabilityEn);
        matchesStability = key === stabilityFilter;
      }
      
      return matchesSearch && matchesCategory && matchesStability;
    });

    if (searchTerm) {
      state.filteredCatalog.forEach(item => {
        item.relevanceScore = calculateRelevanceScore(item, searchTerm);
      });
    }

    state.filteredCatalog.sort((a, b) => {
      if (a.isValuePending && !b.isValuePending) return 1;
      if (!a.isValuePending && b.isValuePending) return -1;

      let primary = 0;
      switch (sortOption) {
        case 'price-high': primary = b.price - a.price; break;
        case 'price-low': primary = a.price - b.price; break;
        case 'demand': {
          const ra = demandRanks[cleanDemandKey(a.demandEn).toLowerCase()] || 0;
          const rb = demandRanks[cleanDemandKey(b.demandEn).toLowerCase()] || 0;
          primary = rb - ra;
          break;
        }
        case 'name': primary = a.name.localeCompare(b.name); break;
      }

      if (primary !== 0) return primary;

      if (searchTerm) {
        const ra = a.relevanceScore || 0;
        const rb = b.relevanceScore || 0;
        if (ra !== rb) return rb - ra;
      }

      return a.name.localeCompare(b.name);
    });

    renderCatalog();
  }

  function renderCatalog() {
    const grid = document.getElementById('catalogGrid'), t = translations[state.currentLang], frag = document.createDocumentFragment();
    if (state.filteredCatalog.length === 0) {
      const empty = document.createElement('div');
      empty.style.cssText = 'grid-column:1/-1;text-align:center;padding:40px;color:var(--text-secondary);';
      empty.textContent = t.noItemsFound;
      frag.appendChild(empty);
      grid.replaceChildren(frag);
      return;
    }
    state.filteredCatalog.forEach(item => {
      const card = document.createElement('div');
      card.className = 'catalog-card' + (item.isValuePending ? ' value-pending' : '');
      card.dataset.itemId = item.id;
      const priceDisplay = item.isValuePending ? `<div class="catalog-price value-pending-text">${t.valuePending}</div>` : `<div class="catalog-price">${formatNumber(item.price)}</div>`;
      const catBadges = item.isCollector ? `<div class="catalog-category">${item.category}</div><div class="catalog-category collector-category">${state.currentLang==='es'?'Coleccionista':'Collector'}</div>` : `<div class="catalog-category">${item.category}</div>`;
      
      card.innerHTML = `
        <div class="catalog-magnifier" data-action="magnify" data-item-id="${item.id}"><img src="images/lupa.webp" alt="Magnifier" class="magnifier-img"></div>
        ${item.isCollector ? '<div class="catalog-collector-badge">C</div>' : ''}
        <img class="catalog-img" src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='images/logo.webp'">
        <div class="catalog-info">
          ${catBadges}
          <div class="catalog-name">${item.name}</div>
          <div class="catalog-details-header">Details:</div>
          <div class="catalog-details">
            <div class="catalog-detail-row"><span class="catalog-detail-label">${t.detailDemandHeader}</span><span class="catalog-detail-value">${item.demand}</span></div>
            ${item.rarity && item.rarity !== 'None' && item.rarity !== t.notAvailable ? `<div class="catalog-detail-row"><span class="catalog-detail-label">${t.detailRarityHeader}</span><span class="catalog-detail-value">${item.rarity}</span></div>` : ''}
            <div class="catalog-detail-row"><span class="catalog-detail-label">${t.stabilityLabel}</span><span class="catalog-detail-value">${item.stability}</span></div>
          </div>
          ${priceDisplay}
        </div>
      `;
      if (item.isValuePending) { card.style.pointerEvents = 'none'; card.style.opacity = '0.6'; }
      frag.appendChild(card);
    });
    grid.replaceChildren(frag);
  }

  function openModal(target) {
    state.currentTarget = target;
    document.getElementById('modal').style.display = 'flex';
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = state.lastCategoryFilter;
    document.getElementById('sortSelect').value = state.lastSortOption;
    const stabilityFilter = document.getElementById('stabilityFilter');
    if (stabilityFilter) stabilityFilter.value = state.lastStabilityFilter || 'all';
    if (!state.catalogRendered) {
      const grid = document.getElementById('catalogGrid');
      grid.classList.add('loading');
      requestIdleCallback(() => {
        filterAndSortCatalog();
        state.catalogRendered = true;
        grid.classList.remove('loading');
      });
    } else {
      filterAndSortCatalog();
    }
  }

  function closeModal() { document.getElementById('modal').style.display = 'none'; }

  function openDetailModal(itemId) {
    const item = state.catalogMap.get(itemId); if (!item) return;
    const t = translations[state.currentLang];
    document.getElementById('detailImg').src = item.image;
    document.getElementById('detailTitle').textContent = item.name;
    document.getElementById('detailCategory').textContent = item.category;
    document.getElementById('detailDemand').textContent = item.demand;
    document.getElementById('detailRarity').textContent = item.rarity === 'None' ? '-' : item.rarity;
    document.getElementById('detailStability').textContent = item.stability;
    document.getElementById('detailAvailability').textContent = item.availability;
    document.getElementById('detailNotes').textContent = item.notes || '-';
    const priceEl = document.getElementById('detailPrice');
    if (item.isValuePending) { priceEl.textContent = t.valuePending; priceEl.classList.add('value-pending-text'); }
    else { priceEl.textContent = formatNumber(item.price); priceEl.classList.remove('value-pending-text'); }
    document.getElementById('detailModal').style.display = 'flex';
  }

  function closeDetailModal() { document.getElementById('detailModal').style.display = 'none'; }

  function addItemFromCatalog(itemId) {
    const item = state.catalogMap.get(itemId); if (!item || item.isValuePending) return;
    pushUndoState();
    const targetMap = state.currentTarget === 'your' ? state.yourOffer : state.theirOffer;
    const existing = targetMap.get(item.id);
    if (existing) { existing.quantity++; updateExistingItemInList(state.currentTarget, item.id, existing.quantity); }
    else { targetMap.set(item.id, { ...item, quantity: 1 }); addNewItemToList(state.currentTarget, item); }
    updateOfferFooter(state.currentTarget);
    calculateTrade();
    closeModal();
  }

  function updateExistingItemInList(target, itemId, qty) {
    const listEl = document.getElementById(target+'List'), card = listEl.querySelector(`[data-item-id="${itemId}"]`);
    if (!card) return;
    const targetMap = target === 'your' ? state.yourOffer : state.theirOffer, item = targetMap.get(itemId);
    if (item) card.querySelector('.item-price').textContent = formatNumber(item.price * qty);
    card.querySelector('.qty-controls span').textContent = qty;
  }

  function addNewItemToList(target, item) {
    const listEl = document.getElementById(target+'List'), t = translations[state.currentLang];
    if (listEl.querySelector('.empty-state')) listEl.querySelector('.empty-state').remove();
    const card = document.createElement('div');
    card.className = 'item-card';
    card.dataset.itemId = item.id;
    
    card.innerHTML = `
      <div class="item-img-container">
        <img class="item-img" src="${item.image}" alt="${item.name}">
        ${item.isCollector?'<div class="collector-badge">C</div>':''}
        <div class="item-price">${formatNumber(item.price)}</div>
      </div>
      <div class="item-info">
        <div class="item-name">${item.name}</div>
        <div class="item-demand">${item.demand}${item.rarity!=='None' && item.rarity!==t.notAvailable ? ' · '+item.rarity : ''}</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" data-action="dec" data-target="${target}" data-id="${item.id}">−</button>
        <span>1</span>
        <button class="qty-btn" data-action="inc" data-target="${target}" data-id="${item.id}">+</button>
      </div>
      <div><button class="remove-btn" data-target="${target}" data-id="${item.id}">×</button></div>
    `;
    listEl.appendChild(card);
  }

  function removeItemFromList(target, itemId) {
    const listEl = document.getElementById(target+'List'), card = listEl.querySelector(`[data-item-id="${itemId}"]`);
    if (card) card.remove();
    if (listEl.children.length === 0) {
      const empty = document.createElement('div'); empty.className = 'empty-state';
      empty.textContent = translations[state.currentLang].noItems;
      listEl.appendChild(empty);
    }
  }

  function changeQuantityInOffer(target, itemId, delta) {
    pushUndoState();
    const targetMap = target === 'your' ? state.yourOffer : state.theirOffer, item = targetMap.get(itemId);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) { targetMap.delete(itemId); removeItemFromList(target, itemId); }
    else { updateExistingItemInList(target, itemId, item.quantity); }
    updateOfferFooter(target);
    calculateTrade();
  }

  function removeItem(target, itemId) {
    pushUndoState();
    const targetMap = target === 'your' ? state.yourOffer : state.theirOffer;
    targetMap.delete(itemId);
    removeItemFromList(target, itemId);
    updateOfferFooter(target);
    calculateTrade();
  }

  function buildOfferTooltip(target) {
    const t = translations[state.currentLang];
    const targetMap = target === 'your' ? state.yourOffer : state.theirOffer;
    const items = Array.from(targetMap.values());
    if (items.length === 0) return '';
    let totalQty = 0, totalValue = 0, topItem = null, topVal = 0;
    items.forEach(i => {
      totalQty += i.quantity;
      totalValue += i.price * i.quantity;
      const iv = i.price * i.quantity;
      if (iv > topVal) { topVal = iv; topItem = i; }
    });
    const avgVal = totalQty > 0 ? Math.round(totalValue / totalQty) : 0;
    let tip = `${t.tooltipUniqueItems}: ${items.length}\n`;
    tip += `${t.tooltipTotalQty}: ${totalQty}\n`;
    tip += `${t.tooltipAvgValue}: ${formatNumberWithCommas(avgVal)}\n`;
    if (topItem) tip += `${t.tooltipTopItem}: ${topItem.name} (${formatNumber(topVal)})`;
    return tip;
  }

  function updateOfferFooter(target) {
    const targetMap = target === 'your' ? state.yourOffer : state.theirOffer, items = Array.from(targetMap.values());
    let totalItems = 0, totalValue = 0;
    items.forEach(i => { totalItems += i.quantity; totalValue += i.price * i.quantity; });
    const t = translations[state.currentLang];
    document.getElementById(target+'CountLabel').innerHTML = `${t.totalItems} <strong>${totalItems}</strong>`;
    const valEl = document.getElementById(target+'ValueLabel');
    valEl.innerHTML = `${t.value} ${formatNumberWithCommas(totalValue)}`;
    valEl.title = buildOfferTooltip(target);
  }

  function renderOfferList(target, itemsMap, listEl) {
    const items = Array.from(itemsMap.values()), t = translations[state.currentLang];
    let totalItems = 0, totalValue = 0;
    items.forEach(i => { totalItems += i.quantity; totalValue += i.price * i.quantity; });
    document.getElementById(target+'CountLabel').innerHTML = `${t.totalItems} <strong>${totalItems}</strong>`;
    const valEl = document.getElementById(target+'ValueLabel');
    valEl.innerHTML = `${t.value} ${formatNumberWithCommas(totalValue)}`;
    valEl.title = buildOfferTooltip(target);
    const frag = document.createDocumentFragment();
    if (items.length === 0) {
      const empty = document.createElement('div'); empty.className = 'empty-state'; empty.textContent = t.noItems;
      frag.appendChild(empty); listEl.replaceChildren(frag); return;
    }
    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'item-card';
      card.dataset.itemId = item.id;
      
      card.innerHTML = `
        <div class="item-img-container">
          <img class="item-img" src="${item.image}" alt="${item.name}">
          ${item.isCollector?'<div class="collector-badge">C</div>':''}
          <div class="item-price">${formatNumber(item.price * item.quantity)}</div>
        </div>
        <div class="item-info">
          <div class="item-name">${item.name}</div>
          <div class="item-demand">${item.demand}${item.rarity!=='None' && item.rarity!==t.notAvailable ? ' · '+item.rarity : ''}</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" data-action="dec" data-target="${target}" data-id="${item.id}">−</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" data-action="inc" data-target="${target}" data-id="${item.id}">+</button>
        </div>
        <div><button class="remove-btn" data-target="${target}" data-id="${item.id}">×</button></div>
      `;
      frag.appendChild(card);
    });
    listEl.replaceChildren(frag);
  }

  function calculateIntelligentAnalysis() {
    const your = Array.from(state.yourOffer.values()), their = Array.from(state.theirOffer.values());
    let yEff = 0, tEff = 0;
    let yDemandScore = 0, tDemandScore = 0;
    let yStabilityScore = 0, tStabilityScore = 0;
    let yCount = 0, tCount = 0;
    
    your.forEach(i => {
      const cleanedDemand = cleanDemandKey(i.demandEn);
      const s = (stabilityMult[i.stabilityEn] || 1);
      const d = (demandMult[cleanedDemand] || 1);
      yEff += i.price * i.quantity * s * d;
      yDemandScore += d * i.quantity;
      yStabilityScore += s * i.quantity;
      yCount += i.quantity;
    });
    their.forEach(i => {
      const cleanedDemand = cleanDemandKey(i.demandEn);
      const s = (stabilityMult[i.stabilityEn] || 1);
      const d = (demandMult[cleanedDemand] || 1);
      tEff += i.price * i.quantity * s * d;
      tDemandScore += d * i.quantity;
      tStabilityScore += s * i.quantity;
      tCount += i.quantity;
    });

    const avgYDemand = yCount > 0 ? yDemandScore / yCount : 1;
    const avgTDemand = tCount > 0 ? tDemandScore / tCount : 1;
    const avgYStability = yCount > 0 ? yStabilityScore / yCount : 1;
    const avgTStability = tCount > 0 ? tStabilityScore / tCount : 1;

    const t = translations[state.currentLang];
    if (your.length === 0 && their.length === 0) { 
      return { 
        score: 0, verdict: t.addItems, color: 'profit-even', 
        factors: [], yourEff: 0, theirEff: 0,
        yourDemand: 1, theirDemand: 1,
        yourStability: 1, theirStability: 1
      };
    }

    const freeYou = yEff === 0 && tEff > 0;
    const freeThem = tEff === 0 && yEff > 0;
    
    let pct = 0;
    if (freeYou) {
      pct = 100;
    } else if (freeThem) {
      pct = -100;
    } else if (yEff > 0) {
      pct = ((tEff - yEff) / yEff) * 100;
    } else {
      pct = 0;
    }
    pct = Math.round(pct * 100) / 100;
    
    let verdict, color;
    if (freeYou) {
      if (tEff >= 10000000) { verdict = t.excellentGift; }
      else if (tEff >= 1000000) { verdict = t.favorableGift; }
      else { verdict = t.smallGift; }
      color = 'profit-win';
    } else if (freeThem) {
      if (yEff >= 10000000) { verdict = t.costlyGift; }
      else if (yEff >= 1000000) { verdict = t.unfavorableGift; }
      else { verdict = t.smallGift; }
      color = 'profit-lose';
    } else {
      if (Math.abs(pct) <= 0.5) { verdict = t.breakEvenTrade; color = 'profit-even'; }
      else if (pct >= 50) { verdict = t.excellentTrade; color = 'profit-win'; }
      else if (pct >= 20) { verdict = t.favorableTrade; color = 'profit-win'; }
      else if (pct > 0) { verdict = t.slightlyFavorable; color = 'profit-win'; }
      else if (pct >= -20) { verdict = t.slightlyUnfavorable; color = 'profit-lose'; }
      else if (pct >= -50) { verdict = t.unfavorableTrade; color = 'profit-lose'; }
      else { verdict = t.veryUnfavorableTrade; color = 'profit-lose'; }
    }

    const factors = [
      `${t.demandScore}: ${(avgYDemand * 100).toFixed(0)} vs ${(avgTDemand * 100).toFixed(0)}`,
      `${t.stabilityScore}: ${(avgYStability * 100).toFixed(0)} vs ${(avgTStability * 100).toFixed(0)}`
    ];

    return { 
      score: pct,
      verdict, color, factors, 
      yourEff: yEff, theirEff: tEff,
      yourDemand: avgYDemand, theirDemand: avgTDemand,
      yourStability: avgYStability, theirStability: avgTStability
    };
  }

  function calculateTrade() {
    const your = Array.from(state.yourOffer.values()), their = Array.from(state.theirOffer.values());
    let yTot = 0, tTot = 0;
    your.forEach(i => yTot += i.price * i.quantity);
    their.forEach(i => tTot += i.price * i.quantity);
    document.getElementById('yourTotal').textContent = formatNumberWithCommas(yTot);
    document.getElementById('theirTotal').textContent = formatNumberWithCommas(tTot);
    const t = translations[state.currentLang], boxes = document.getElementById('analysisBoxes');
    if (your.length === 0 && their.length === 0) {
      boxes.innerHTML = `<div class="analysis-box profit-even"><div class="value" style="font-size:14px;">${t.addItems}</div></div>`;
      return;
    }
    const diff = tTot - yTot;
    let vClass = 'profit-even', vLabel = t.breakEven, vAmount = '0';
    if (diff > 0) { vClass = 'profit-win'; vLabel = t.youGain; vAmount = '+'+formatNumberWithCommas(diff); }
    else if (diff < 0) { vClass = 'profit-lose'; vLabel = t.youLose; vAmount = formatNumberWithCommas(Math.abs(diff)); }
    const intel = calculateIntelligentAnalysis();
    const valueTooltip = `${t.summaryYourLabel}: ${formatNumberWithCommas(yTot)}\n${t.summaryTheirLabel}: ${formatNumberWithCommas(tTot)}\n${t.valueAnalysis}: ${diff > 0 ? '+' : ''}${formatNumberWithCommas(diff)} ${vLabel}`;
    const intelTooltip = `${t.tooltipEffValue} (${t.summaryYourLabel}): ${formatNumberWithCommas(intel.yourEff)}\n${t.tooltipEffValue} (${t.summaryTheirLabel}): ${formatNumberWithCommas(intel.theirEff)}\n\n${t.demandScore}: ${(intel.yourDemand * 100).toFixed(0)} vs ${(intel.theirDemand * 100).toFixed(0)}\n${t.stabilityScore}: ${(intel.yourStability * 100).toFixed(0)} vs ${(intel.theirStability * 100).toFixed(0)}\n${t.profitLoss}: ${intel.score > 0 ? '+' : ''}${intel.score.toFixed(2)}% → ${intel.verdict}`;
    boxes.innerHTML = `
      <div class="analysis-box ${vClass}" title="${valueTooltip}"><h3>${t.valueAnalysis}</h3><div class="value">${vAmount}</div><div class="label">${vLabel}</div></div>
      <div class="analysis-box ${intel.color}" title="${intelTooltip}"><h3>${t.marketAnalysis}</h3><div class="value" style="font-size:${intel.verdict.length>15?'16px':'20px'}">${intel.verdict}</div><div class="label">${t.profitLoss}: ${intel.score > 0 ? '+' : ''}${intel.score.toFixed(2)}%</div></div>
    `;
  }

  function swapOffers() {
    pushUndoState();
    const yourItems = new Map(state.yourOffer);
    const theirItems = new Map(state.theirOffer);
    state.yourOffer.clear();
    state.theirOffer.clear();
    theirItems.forEach((item, id) => state.yourOffer.set(id, { ...item }));
    yourItems.forEach((item, id) => state.theirOffer.set(id, { ...item }));
    updateUI();
  }

  function updateUI() {
    renderOfferList('your', state.yourOffer, document.getElementById('yourList'));
    renderOfferList('their', state.theirOffer, document.getElementById('theirList'));
    calculateTrade();
  }

  async function loadCredits() {
    try {
      const res = await fetch('json/credits.json'), credits = await res.json();
      const render = (id, members) => {
        document.getElementById(id).innerHTML = members.map(m => {
          const content = `<img class="credits-avatar" src="${m.avatar}" alt="${m.username}"><div class="credits-info"><div class="credits-username">${m.username}</div><div class="credits-role">${m.role}</div></div>`;
          return m.userId ? `<a href="https://www.roblox.com/users/${m.userId}/profile" target="_blank" class="credits-user" style="text-decoration:none;">${content}</a>` : `<div class="credits-user">${content}</div>`;
        }).join('');
      };
      render('developersList', credits.developers);
      render('valuesCalculatorList', credits.valuesCalculator);
      render('contributorsList', credits.contributors);
      render('qaTestersList', credits.qaTesters);
    } catch (e) {}
  }

  function clearAll() {
    pushUndoState();
    state.yourOffer.clear();
    state.theirOffer.clear();
    updateUI();
  }

  function initializeApp() {
    const savedLang = localStorage.getItem('sharkbite_lang');
    if (savedLang === 'en' || savedLang === 'es') {
      state.currentLang = savedLang;
    } else {
      state.currentLang = 'en';
      localStorage.setItem('sharkbite_lang', 'en');
    }
    document.getElementById('langSelect').value = state.currentLang;
    document.getElementById('mainContent').style.display = 'block';
    updateLanguage();
    Promise.all([loadData(), loadChangelogData(), loadCalcInfo(), loadFaq(), loadVersionHistory()]).then(() => {
      /*
      if (localStorage.getItem('hideChangelog') !== 'true') {
        loadChangelog();
      }
      */
    });
  }

  function confirmLanguage() {
    state.currentLang = document.getElementById('langPromptSelect').value;
    localStorage.setItem('sharkbite_lang', state.currentLang);
    document.getElementById('langPromptModal').style.display = 'none';
    document.getElementById('mainContent').style.display = 'block';
    document.getElementById('langSelect').value = state.currentLang;
    updateLanguage();
    Promise.all([loadData(), loadChangelogData(), loadCalcInfo(), loadFaq(), loadVersionHistory()]).then(() => {
      /*
      if (localStorage.getItem('hideChangelog') !== 'true') {
        loadChangelog();
      }
      */
    });
  }

  function initializeEvents() {
    const notifContainer = document.createElement('div');
    notifContainer.id = 'undoNotificationContainer';
    notifContainer.className = 'undo-notification-container';
    document.body.appendChild(notifContainer);

    document.getElementById('langSelect').addEventListener('change', e => {
      state.currentLang = e.target.value;
      localStorage.setItem('sharkbite_lang', state.currentLang);
      updateLanguage();
      Promise.all([loadData(), loadChangelogData(), loadCalcInfo(), loadFaq(), loadVersionHistory()]).then(() => {
        /*
        if (localStorage.getItem('hideChangelog') !== 'true') {
          loadChangelog();
        }
        */
      });
    });
    document.getElementById('langPromptBtn').addEventListener('click', confirmLanguage);
    document.getElementById('creditsBtn').addEventListener('click', () => { document.getElementById('creditsModal').style.display = 'flex'; loadCredits(); });
    document.getElementById('creditsCloseBtn').addEventListener('click', () => document.getElementById('creditsModal').style.display = 'none');
    /*
    document.getElementById('changelogBtn').addEventListener('click', () => {
      if (state.changelogData) loadChangelog(true);
      else loadChangelogData().then(() => loadChangelog(true));
    });
    */
    document.getElementById('infoBtn').addEventListener('click', () => {
      showInfoModal();
    });
    document.getElementById('infoCloseBtn').addEventListener('click', () => {
      document.getElementById('infoModal').style.display = 'none';
    });
    document.getElementById('infoOkBtn').addEventListener('click', () => {
      document.getElementById('infoModal').style.display = 'none';
    });
    document.getElementById('infoModal').addEventListener('click', (e) => {
      if (e.target.id === 'infoModal') {
        document.getElementById('infoModal').style.display = 'none';
      }
    });
    document.querySelectorAll('.info-menu-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const section = e.target.dataset.section;
        if (section) showInfoSection(section);
      });
    });
    document.getElementById('addYourBtn').addEventListener('click', () => openModal('your'));
    document.getElementById('addTheirBtn').addEventListener('click', () => openModal('their'));
    document.getElementById('closeBtn').addEventListener('click', closeModal);
    document.getElementById('detailCloseBtn').addEventListener('click', closeDetailModal);
    document.getElementById('changelogOkBtn').addEventListener('click', () => document.getElementById('changelogModal').style.display = 'none');
    document.getElementById('hideChangelogBtn').addEventListener('click', () => {
      const t = translations[state.currentLang];
      if (localStorage.getItem('hideChangelog') === 'true') {
        document.getElementById('confirmTitle').textContent = state.currentLang === 'es' ? '¿Mostrar siempre?' : 'Show always?';
        document.getElementById('confirmMessage').textContent = state.currentLang === 'es' ? 'El changelog se mostrará cada vez que visites el sitio.' : 'The changelog will be shown every time you visit the site.';
      } else {
        document.getElementById('confirmTitle').textContent = t.confirmTitle;
        document.getElementById('confirmMessage').textContent = t.confirmMessage;
      }
      document.getElementById('confirmModal').style.display = 'flex';
    });
    document.getElementById('confirmYes').addEventListener('click', () => {
      const t = translations[state.currentLang];
      if (localStorage.getItem('hideChangelog') === 'true') {
        localStorage.removeItem('hideChangelog');
        document.getElementById('hideChangelogBtn').textContent = t.hideChangelog;
      } else {
        localStorage.setItem('hideChangelog', 'true');
        document.getElementById('hideChangelogBtn').textContent = t.showAlways;
      }
      document.getElementById('changelogModal').style.display = 'none';
      document.getElementById('confirmModal').style.display = 'none';
    });
    document.getElementById('confirmNo').addEventListener('click', () => document.getElementById('confirmModal').style.display = 'none');
    document.getElementById('searchInput').addEventListener('input', filterAndSortCatalog);
    document.getElementById('categoryFilter').addEventListener('change', filterAndSortCatalog);
    document.getElementById('sortSelect').addEventListener('change', filterAndSortCatalog);
    
    const stabilityFilter = document.getElementById('stabilityFilter');
    if (stabilityFilter) {
      stabilityFilter.addEventListener('change', filterAndSortCatalog);
    }
    
    document.getElementById('clearBtn').addEventListener('click', clearAll);
    document.getElementById('undoBtn').addEventListener('click', popUndoState);
    document.getElementById('redoBtn').addEventListener('click', popRedoState);
    document.getElementById('swapOffersBtn').addEventListener('click', swapOffers);
    document.getElementById('catalogGrid').addEventListener('click', e => {
      const mag = e.target.closest('[data-action="magnify"]'); if (mag) { openDetailModal(mag.dataset.itemId); return; }
      const card = e.target.closest('.catalog-card'); if (card && !card.style.pointerEvents) addItemFromCatalog(card.dataset.itemId);
    });
    const offerHandler = (e) => {
      const btn = e.target.closest('button'); if (!btn) { const card = e.target.closest('.item-card'); if (card) openDetailModal(card.dataset.itemId); return; }
      const { action, target, id } = btn.dataset;
      if (action === 'inc') changeQuantityInOffer(target, id, 1);
      else if (action === 'dec') changeQuantityInOffer(target, id, -1);
      else if (btn.classList.contains('remove-btn')) removeItem(target, id);
    };
    document.getElementById('yourList').addEventListener('click', offerHandler);
    document.getElementById('theirList').addEventListener('click', offerHandler);
    document.getElementById('modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
    document.getElementById('detailModal').addEventListener('click', e => { if (e.target.id === 'detailModal') closeDetailModal(); });
    document.getElementById('changelogModal').addEventListener('click', e => { if (e.target.id === 'changelogModal') document.getElementById('changelogModal').style.display = 'none'; });
    document.getElementById('creditsModal').addEventListener('click', e => { if (e.target.id === 'creditsModal') document.getElementById('creditsModal').style.display = 'none'; });
    document.getElementById('confirmModal').addEventListener('click', e => { if (e.target.id === 'confirmModal') document.getElementById('confirmModal').style.display = 'none'; });

    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'z' || e.key === 'Z') {
        e.preventDefault();
        popUndoState();
      } else if (e.key === 'x' || e.key === 'X') {
        e.preventDefault();
        popRedoState();
      }
    });

    const miniBtn = document.getElementById('openMiniBtn');
    if (miniBtn) {
      miniBtn.addEventListener('click', async () => {
        if ('documentPictureInPicture' in window) {
          try {
            const pipWindow = await window.documentPictureInPicture.requestWindow({
              width: 400, height: 650, preferInitialWindowPlacement: true
            });
            const baseUrl = window.location.origin;
            pipWindow.document.write(`<!DOCTYPE html><html><head><base href="${baseUrl}/"><meta charset="UTF-8"><title>SB2 Mini Trade</title></head><body></body></html>`);
            pipWindow.document.close();
            const link = pipWindow.document.createElement('link');
            link.rel = 'stylesheet'; link.href = 'css/mini.css';
            pipWindow.document.head.appendChild(link);
            const response = await fetch('mini.html');
            const htmlText = await response.text();
            const parser = new DOMParser();
            const doc = parser.parseFromString(htmlText, 'text/html');
            const bodyContent = doc.body.innerHTML;
            pipWindow.document.body.innerHTML = bodyContent;
            const currentLang = localStorage.getItem('sharkbite_lang') || 'en';
            pipWindow.localStorage.setItem('sharkbite_lang', currentLang);
            const script = pipWindow.document.createElement('script');
            script.src = 'javascript/mini.js';
            pipWindow.document.head.appendChild(script);
          } catch (err) {
            window.open('mini.html', '_blank');
          }
        } else {
          window.open('mini.html', '_blank');
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('sharkbite_lang');
    if (!savedLang) {
      document.getElementById('langPromptModal').style.display = 'flex';
    } else {
      initializeApp();
    }
    initializeEvents();
  });
})();
