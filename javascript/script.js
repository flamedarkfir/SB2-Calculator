(function () {
  const demandRanks = {
    'extremely high': 300, 'very high': 200, 'high': 125, 'above average': 75, 'medium': 50,
    'below average': 20, 'low': 10, 'very low': 5, 'extremely low': 3, 'no demand': 0
  };

  const stabilityMult = {
    'Hyped': 1.5,
    'Overpaid for': 1.25,
    'Doing Well': 1.1,
    'Stable': 1.0,
    'Fluctuating': 1.0,
    'Declining': 0.9,
    'Underpaid for': 0.75
  };
  const demandMult = {
    'Extremely High': 1.5,
    'Very High': 1.3,
    'High': 1.15,
    'Above Average': 1.05,
    'Medium': 1.0,
    'Below Average': 0.9,
    'Low': 0.8,
    'Very Low': 0.7,
    'Extremely Low': 0.6,
    'No Demand': 0.5
  };
  const supplyMult = {
    'Mythic': 1.5,
    'Legendary': 1.3,
    'Epic': 1.2,
    'Scarce': 1.1,
    'Rare': 1.05,
    'Moderate': 1.0,
    'Uncommon': 0.95,
    'Common': 0.9,
    'Abundant': 0.85
  };

  const translations = {
    en: {
      mainTitle: 'SHARKBITE 2', mainSubtitle: 'TRADE CALCULATOR',
      yourOfferTitle: 'YOUR OFFER', theirOfferTitle: 'THEIR OFFER',
      summaryYourLabel: 'Your Total', summaryTheirLabel: 'Their Total',
      modalTitle: 'Select Item', searchPlaceholder: 'Search items...',
      allCategories: 'All Categories', totalItems: 'Total Items:', value: 'Value:',
      noItems: 'No items added yet', valueAnalysis: 'VALUE ANALYSIS',
      demandAnalysis: 'MARKET ANALYSIS', youGain: 'You Gain', youLose: 'You Lose',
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
      notAvailable: 'Not available', valuePending: 'Value pending', valuePendingCategory: 'Value Pending Items',
      errorLoading: 'Error loading data. Please refresh.',
      showAlways: 'Show on startup',
      excellentTrade: 'Excellent trade!', veryFavorable: 'Very favorable', favorable: 'Favorable',
      slightlyFavorable: 'Slightly favorable', slightlyUnfavorable: 'Slightly unfavorable',
      unfavorable: 'Unfavorable', veryUnfavorable: 'Very unfavorable', terribleTrade: 'Terrible trade!',
      excellentGift: 'Excellent gift!', costlyGift: 'Costly gift!'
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
      excellentTrade: '¡Trade excelente!', veryFavorable: 'Muy favorable', favorable: 'Favorable',
      slightlyFavorable: 'Levemente favorable', slightlyUnfavorable: 'Levemente desfavorable',
      unfavorable: 'Desfavorable', veryUnfavorable: 'Muy desfavorable', terribleTrade: '¡Pésimo trade!',
      excellentGift: '¡Regalo excelente!', costlyGift: '¡Regalo costoso!'
    }
  };

  const state = {
    catalog: [],
    catalogMap: new Map(),
    filteredCatalog: [],
    yourOffer: new Map(),
    theirOffer: new Map(),
    categories: new Set(),
    currentLang: 'en',
    currentTarget: null,
    lastCategoryFilter: '',
    lastSortOption: 'price-high',
    changelogData: null,
    calculatorChangelogData: null
  };

  const numberFormatCache = new Map();

  function esCollector(item) { return item.isCollector === true; }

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
    const accents = { 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u', 'à': 'a', 'è': 'e', 'ì': 'i', 'ò': 'o', 'ù': 'u', 'ä': 'a', 'ë': 'e', 'ï': 'i', 'ö': 'o', 'ü': 'u', 'ñ': 'n', 'ç': 'c' };
    return str.toLowerCase().replace(/[áéíóúàèìòùäëïöüñç]/g, c => accents[c] || c);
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
    document.getElementById('calculatorChangelogTitle').textContent = state.currentLang === 'es' ? 'Actualizaciones de la Calculadora' : 'Calculator Updates';
    document.getElementById('calculatorChangelogOkBtn').textContent = t.closeBtn;
    const sortSelect = document.getElementById('sortSelect');
    sortSelect.innerHTML = `
      <option value="price-high">${t.sortPriceHigh}</option>
      <option value="price-low">${t.sortPriceLow}</option>
      <option value="demand">${t.sortDemand}</option>
      <option value="name">${t.sortName}</option>
    `;
    updateCategoryFilter();
    updateUI();
    filterAndSortCatalog();
  }

  function updateCategoryFilter() {
    const filter = document.getElementById('categoryFilter');
    const t = translations[state.currentLang];
    const categories = Array.from(state.categories).sort();
    filter.innerHTML = `<option value="">${t.allCategories}</option>`;
    categories.forEach(cat => { if (cat) { const o = document.createElement('option'); o.value = cat; o.textContent = cat; filter.appendChild(o); } });
    filter.value = '';
    state.lastCategoryFilter = '';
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
      if (data.categories && Array.isArray(data.categories)) {
        state.categories = new Set(data.categories.map(cat => cat[state.currentLang]));
      } else {
        const catSet = new Set();
        state.catalog.forEach(item => {
          catSet.add(item.category);
          if (item.isCollector) catSet.add(state.currentLang === 'es' ? 'Coleccionista' : 'Collector');
          if (item.isValuePending) catSet.add(translations[state.currentLang].valuePendingCategory);
        });
        state.categories = catSet;
      }
      state.changelogData = data.changelog;
      state.calculatorChangelogData = data.calculatorChangelog;
      [state.yourOffer, state.theirOffer].forEach(map => {
        for (let [id, item] of map) {
          const updated = state.catalogMap.get(id);
          if (updated) {
            map.set(id, { ...updated, quantity: item.quantity });
          }
        }
      });
      updateCategoryFilter();
      filterAndSortCatalog();
      updateUI();
    } catch (e) {
      const grid = document.getElementById('catalogGrid');
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-secondary);">${t.errorLoading}</div>`;
    }
  }

  function loadChangelog(manual = false) {
    if (!manual && localStorage.getItem('hideChangelog') === 'true') return;
    if (!state.changelogData) return;
    const t = translations[state.currentLang];
    const text = state.changelogData.entries[state.currentLang];
    const processText = (t) => t.split('\n').map(line => {
      line = line.replace(/:([a-zA-Z0-9_]+):/g, (m, f) => `<img class="emoji" src="images/${f}.webp" alt="${f}" style="vertical-align:middle;">`);
      line = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>');
      return line;
    }).join('\n');
    document.getElementById('changelogBody').innerHTML = `<div class="changelog-text">${processText(text)}</div>`;
    const hideBtn = document.getElementById('hideChangelogBtn');
    if (localStorage.getItem('hideChangelog') === 'true') {
      hideBtn.textContent = t.showAlways;
    } else {
      hideBtn.textContent = t.hideChangelog;
    }
    document.getElementById('changelogModal').style.display = 'flex';
  }

  function showCalculatorChangelog() {
    if (!state.calculatorChangelogData) return;
    const t = translations[state.currentLang];
    const text = state.calculatorChangelogData.entries[state.currentLang];
    const processText = (txt) => txt.split('\n').map(line => {
      line = line.replace(/:([a-zA-Z0-9_]+):/g, (m, f) => `<img class="emoji" src="images/${f}.webp" alt="${f}" style="vertical-align:middle;">`);
      line = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>');
      return line;
    }).join('\n');
    document.getElementById('calculatorChangelogBody').innerHTML = `<div class="changelog-text">${processText(text)}</div>`;
    document.getElementById('calculatorChangelogTitle').textContent = state.currentLang === 'es' ? 'Actualizaciones de la Calculadora' : 'Calculator Updates';
    document.getElementById('calculatorChangelogModal').style.display = 'flex';
  }

  function filterAndSortCatalog() {
    const searchTerm = normalizeString(document.getElementById('searchInput').value);
    const categoryFilter = document.getElementById('categoryFilter').value;
    const sortOption = document.getElementById('sortSelect').value;
    state.lastCategoryFilter = categoryFilter;
    state.lastSortOption = sortOption;

    state.filteredCatalog = state.catalog.filter(item => {
      const matchesSearch = !searchTerm ||
        normalizeString(item.name).includes(searchTerm) ||
        normalizeString(item.demand).includes(searchTerm) ||
        normalizeString(item.notes).includes(searchTerm) ||
        normalizeString(item.category).includes(searchTerm);

      const matchesCategory = !categoryFilter ||
        item.categories.includes(categoryFilter) ||
        (item.isValuePending && categoryFilter === translations[state.currentLang].valuePendingCategory);

      return matchesSearch && matchesCategory;
    });

    if (searchTerm) {
      state.filteredCatalog.forEach(item => item.relevanceScore = calculateRelevanceScore(item, searchTerm));
      state.filteredCatalog.sort((a, b) => {
        if (a.isValuePending && !b.isValuePending) return 1;
        if (!a.isValuePending && b.isValuePending) return -1;
        const sd = b.relevanceScore - a.relevanceScore;
        if (sd !== 0) return sd;
        return applySort(a, b, sortOption);
      });
    } else {
      state.filteredCatalog.sort((a, b) => {
        if (a.isValuePending && !b.isValuePending) return 1;
        if (!a.isValuePending && b.isValuePending) return -1;
        return applySort(a, b, sortOption);
      });
    }

    renderCatalog();
  }

  function applySort(a, b, sortOption) {
    switch (sortOption) {
      case 'price-high': return b.price - a.price;
      case 'price-low': return a.price - b.price;
      case 'demand': return (demandRanks[b.demand.toLowerCase()] || 1) - (demandRanks[a.demand.toLowerCase()] || 1);
      case 'name': return a.name.localeCompare(b.name);
      default: return 0;
    }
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
      card.className = 'catalog-card' + (item.isCollector ? ' collector' : '') + (item.isValuePending ? ' value-pending' : '');
      card.dataset.itemId = item.id;
      const priceDisplay = item.isValuePending ? `<div class="catalog-price value-pending-text">${t.valuePending}</div>` : `<div class="catalog-price">${formatNumber(item.price)}</div>`;
      const catBadges = item.isCollector ? `<div class="catalog-category">${item.category}</div><div class="catalog-category collector-category">${state.currentLang === 'es' ? 'Coleccionista' : 'Collector'}</div>` : `<div class="catalog-category">${item.category}</div>`;
      card.innerHTML = `
        <div class="catalog-magnifier" data-action="magnify" data-item-id="${item.id}"><img src="images/lupa.webp" alt="Magnifier" class="magnifier-img"></div>
        <img class="catalog-img" src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='images/logo.webp'">
        <div class="catalog-info">
          ${catBadges}
          <div class="catalog-name">${item.name}</div>
          <div class="catalog-details-header">Details:</div>
          <div class="catalog-details">
            <div class="catalog-detail-row"><span class="catalog-detail-label">${t.detailDemandHeader}</span><span class="catalog-detail-value">${item.demand}</span></div>
            <div class="catalog-detail-row"><span class="catalog-detail-label">${t.detailAvailabilityHeader}</span><span class="catalog-detail-value">${item.availability}</span></div>
            ${item.notes !== t.notAvailable ? `<div class="catalog-detail-row"><span class="catalog-detail-label">${t.detailNotesHeader}</span><span class="catalog-detail-value">${item.notes}</span></div>` : ''}
          </div>
          ${priceDisplay}
        </div>
      `;
      if (item.isValuePending) { card.style.pointerEvents = 'none'; card.style.opacity = '0.6'; card.querySelector('.catalog-magnifier').style.pointerEvents = 'auto'; }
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
    filterAndSortCatalog();
  }

  function closeModal() { document.getElementById('modal').style.display = 'none'; }

  function openDetailModal(itemId) {
    const item = state.catalogMap.get(itemId); if (!item) return;
    const t = translations[state.currentLang];
    document.getElementById('detailImg').src = item.image;
    document.getElementById('detailTitle').textContent = item.name;
    document.getElementById('detailCategory').textContent = item.category;
    document.getElementById('detailDemand').textContent = item.demand;
    document.getElementById('detailRarity').textContent = item.rarity;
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
    const targetMap = state.currentTarget === 'your' ? state.yourOffer : state.theirOffer;
    const existing = targetMap.get(item.id);
    if (existing) { existing.quantity++; updateExistingItemInList(state.currentTarget, item.id, existing.quantity); }
    else { targetMap.set(item.id, { ...item, quantity: 1 }); addNewItemToList(state.currentTarget, item); }
    updateOfferFooter(state.currentTarget);
    calculateTrade();
    closeModal();
  }

  function updateExistingItemInList(target, itemId, qty) {
    const listEl = document.getElementById(target + 'List'), card = listEl.querySelector(`[data-item-id="${itemId}"]`);
    if (!card) return;
    const targetMap = target === 'your' ? state.yourOffer : state.theirOffer, item = targetMap.get(itemId);
    if (item) card.querySelector('.item-price').textContent = formatNumber(item.price * qty);
    card.querySelector('.qty-controls span').textContent = qty;
  }

  function addNewItemToList(target, item) {
    const listEl = document.getElementById(target + 'List'), t = translations[state.currentLang];
    if (listEl.querySelector('.empty-state')) listEl.querySelector('.empty-state').remove();
    const card = document.createElement('div');
    card.className = 'item-card' + (item.isCollector ? ' collector' : '');
    card.dataset.itemId = item.id;
    card.innerHTML = `
      <div class="item-img-container">
        <img class="item-img" src="${item.image}" alt="${item.name}">
        ${item.isCollector ? '<div class="collector-badge">C</div>' : ''}
        <div class="item-price">${formatNumber(item.price)}</div>
      </div>
      <div class="item-info">
        <div class="item-name">${item.name}</div>
        <div class="item-demand">${item.demand}${item.rarity !== t.notAvailable ? ' · ' + item.rarity : ''}</div>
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
    const listEl = document.getElementById(target + 'List'), card = listEl.querySelector(`[data-item-id="${itemId}"]`);
    if (card) card.remove();
    if (listEl.children.length === 0) {
      const empty = document.createElement('div'); empty.className = 'empty-state';
      empty.textContent = translations[state.currentLang].noItems;
      listEl.appendChild(empty);
    }
  }

  function changeQuantityInOffer(target, itemId, delta) {
    const targetMap = target === 'your' ? state.yourOffer : state.theirOffer, item = targetMap.get(itemId);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) { targetMap.delete(itemId); removeItemFromList(target, itemId); }
    else { updateExistingItemInList(target, itemId, item.quantity); }
    updateOfferFooter(target);
    calculateTrade();
  }

  function removeItem(target, itemId) {
    const targetMap = target === 'your' ? state.yourOffer : state.theirOffer;
    targetMap.delete(itemId);
    removeItemFromList(target, itemId);
    updateOfferFooter(target);
    calculateTrade();
  }

  function updateOfferFooter(target) {
    const targetMap = target === 'your' ? state.yourOffer : state.theirOffer, items = Array.from(targetMap.values());
    let totalItems = 0, totalValue = 0;
    items.forEach(i => { totalItems += i.quantity; totalValue += i.price * i.quantity; });
    const t = translations[state.currentLang];
    document.getElementById(target + 'CountLabel').innerHTML = `${t.totalItems} <strong>${totalItems}</strong>`;
    document.getElementById(target + 'ValueLabel').innerHTML = `${t.value} ${formatNumberWithCommas(totalValue)}`;
  }

  function renderOfferList(target, itemsMap, listEl) {
    const items = Array.from(itemsMap.values()), t = translations[state.currentLang];
    let totalItems = 0, totalValue = 0;
    items.forEach(i => { totalItems += i.quantity; totalValue += i.price * i.quantity; });
    document.getElementById(target + 'CountLabel').innerHTML = `${t.totalItems} <strong>${totalItems}</strong>`;
    document.getElementById(target + 'ValueLabel').innerHTML = `${t.value} ${formatNumberWithCommas(totalValue)}`;
    const frag = document.createDocumentFragment();
    if (items.length === 0) {
      const empty = document.createElement('div'); empty.className = 'empty-state'; empty.textContent = t.noItems;
      frag.appendChild(empty); listEl.replaceChildren(frag); return;
    }
    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'item-card' + (item.isCollector ? ' collector' : '');
      card.dataset.itemId = item.id;
      card.innerHTML = `
        <div class="item-img-container">
          <img class="item-img" src="${item.image}" alt="${item.name}">
          ${item.isCollector ? '<div class="collector-badge">C</div>' : ''}
          <div class="item-price">${formatNumber(item.price * item.quantity)}</div>
        </div>
        <div class="item-info">
          <div class="item-name">${item.name}</div>
          <div class="item-demand">${item.demand}${item.rarity !== t.notAvailable ? ' · ' + item.rarity : ''}</div>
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
    if (diff > 0) { vClass = 'profit-win'; vLabel = t.youGain; vAmount = '+' + formatNumberWithCommas(diff); }
    else if (diff < 0) { vClass = 'profit-lose'; vLabel = t.youLose; vAmount = formatNumberWithCommas(Math.abs(diff)); }
    const intel = calculateIntelligentAnalysis();
    boxes.innerHTML = `
      <div class="analysis-box ${vClass}"><h3>${t.valueAnalysis}</h3><div class="value">${vAmount}</div><div class="label">${vLabel}</div></div>
      <div class="analysis-box ${intel.color}"><h3>${t.demandAnalysis}</h3><div class="value" style="font-size:${intel.verdict.length > 15 ? '16px' : '20px'}">${intel.verdict}</div><div class="label">Score: ${intel.score}</div></div>
    `;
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
    if (diff > 0) { vClass = 'profit-win'; vLabel = t.youGain; vAmount = '+' + formatNumberWithCommas(diff); }
    else if (diff < 0) { vClass = 'profit-lose'; vLabel = t.youLose; vAmount = formatNumberWithCommas(Math.abs(diff)); }

    const yByCat = {}, tByCat = {};
    your.forEach(i => { const c = i.category; yByCat[c] = (yByCat[c] || 0) + i.quantity; });
    their.forEach(i => { const c = i.category; tByCat[c] = (tByCat[c] || 0) + i.quantity; });

    const yByRarity = {}, tByRarity = {};
    your.forEach(i => { const r = i.rarityEn; yByRarity[r] = (yByRarity[r] || 0) + i.quantity; });
    their.forEach(i => { const r = i.rarityEn; tByRarity[r] = (tByRarity[r] || 0) + i.quantity; });

    let valueDetails = `Your offer: ${formatNumberWithCommas(yTot)}\nTheir offer: ${formatNumberWithCommas(tTot)}\nDifference: ${diff >= 0 ? '+' : ''}${formatNumberWithCommas(diff)}\n\n`;
    valueDetails += `Your items by category:\n`;
    Object.entries(yByCat).sort((a, b) => b[1] - a[1]).forEach(([cat, qty]) => { valueDetails += `  ${cat}: ${qty}\n`; });
    valueDetails += `\nTheir items by category:\n`;
    Object.entries(tByCat).sort((a, b) => b[1] - a[1]).forEach(([cat, qty]) => { valueDetails += `  ${cat}: ${qty}\n`; });
    valueDetails += `\nYour items by supply:\n`;
    Object.entries(yByRarity).sort((a, b) => b[1] - a[1]).forEach(([rar, qty]) => { valueDetails += `  ${rar}: ${qty}\n`; });
    valueDetails += `\nTheir items by supply:\n`;
    Object.entries(tByRarity).sort((a, b) => b[1] - a[1]).forEach(([rar, qty]) => { valueDetails += `  ${rar}: ${qty}\n`; });

    const intel = calculateIntelligentAnalysis();
    boxes.innerHTML = `
      <div class="analysis-box ${vClass}" title="${valueDetails.replace(/\n/g, '&#10;')}"><h3>${t.valueAnalysis}</h3><div class="value">${vAmount}</div><div class="label">${vLabel}</div></div>
      <div class="analysis-box ${intel.color}" title="${intel.details.replace(/\n/g, '&#10;')}"><h3>${t.demandAnalysis}</h3><div class="value" style="font-size:${intel.verdict.length > 15 ? '16px' : '20px'}">${intel.verdict}</div><div class="label">Score: ${intel.score}</div></div>
    `;
  }

  function calculateIntelligentAnalysis() {
    const your = Array.from(state.yourOffer.values()), their = Array.from(state.theirOffer.values());
    let yRaw = 0, tRaw = 0, yEff = 0, tEff = 0;
    let yCnt = 0, tCnt = 0;
    let yStabilityNote = '', tStabilityNote = '';
    let yDemandNote = '', tDemandNote = '';
    let ySupplyNote = '', tSupplyNote = '';

    your.forEach(i => {
      yCnt += i.quantity;
      yRaw += i.price * i.quantity;
      const s = (stabilityMult[i.stabilityEn] || 1);
      const d = (demandMult[i.demandEn] || 1);
      const r = (supplyMult[i.rarityEn] || 1);
      yEff += i.price * i.quantity * (1 + (s - 1) * 0.4 + (d - 1) * 0.35 + (r - 1) * 0.25);
      if (s !== 1 && !yStabilityNote.includes(i.stabilityEn)) yStabilityNote += (yStabilityNote ? ', ' : '') + i.stabilityEn;
      if (d !== 1 && !yDemandNote.includes(i.demandEn)) yDemandNote += (yDemandNote ? ', ' : '') + i.demandEn;
      if (r !== 1 && !ySupplyNote.includes(i.rarityEn)) ySupplyNote += (ySupplyNote ? ', ' : '') + i.rarityEn;
    });

    their.forEach(i => {
      tCnt += i.quantity;
      tRaw += i.price * i.quantity;
      const s = (stabilityMult[i.stabilityEn] || 1);
      const d = (demandMult[i.demandEn] || 1);
      const r = (supplyMult[i.rarityEn] || 1);
      tEff += i.price * i.quantity * (1 + (s - 1) * 0.4 + (d - 1) * 0.35 + (r - 1) * 0.25);
      if (s !== 1 && !tStabilityNote.includes(i.stabilityEn)) tStabilityNote += (tStabilityNote ? ', ' : '') + i.stabilityEn;
      if (d !== 1 && !tDemandNote.includes(i.demandEn)) tDemandNote += (tDemandNote ? ', ' : '') + i.demandEn;
      if (r !== 1 && !tSupplyNote.includes(i.rarityEn)) tSupplyNote += (tSupplyNote ? ', ' : '') + i.rarityEn;
    });

    const t = translations[state.currentLang];
    if (your.length === 0 && their.length === 0) {
      return { score: 0, verdict: t.addItems, color: 'profit-even', details: '' };
    }

    const freeYou = yRaw === 0 && tRaw > 0;
    const freeThem = tRaw === 0 && yRaw > 0;

    if (freeYou) return { score: 100, verdict: t.excellentGift, color: 'profit-win', details: 'You are receiving items for free!' };
    if (freeThem) return { score: -100, verdict: t.costlyGift, color: 'profit-lose', details: 'You are giving items for free!' };

    const rawPct = yRaw > 0 ? ((tRaw - yRaw) / yRaw) * 100 : 0;
    const effPct = yEff > 0 ? ((tEff - yEff) / yEff) * 100 : 0;

    let combinedPct = rawPct * 0.65 + effPct * 0.35;
    let bulkPenalty = 0;

    if (yCnt >= 3 && tCnt === 1) { bulkPenalty = -8; combinedPct += bulkPenalty; }
    else if (tCnt >= 3 && yCnt === 1) { bulkPenalty = 8; combinedPct += bulkPenalty; }

    const score = Math.min(100, Math.max(-100, Math.round((combinedPct / 50) * 100)));
    let verdict, color;

    if (score >= 85) verdict = t.excellentTrade;
    else if (score >= 60) verdict = t.veryFavorable;
    else if (score >= 25) verdict = t.favorable;
    else if (score >= 0) verdict = t.slightlyFavorable;
    else if (score >= -25) verdict = t.slightlyUnfavorable;
    else if (score >= -60) verdict = t.unfavorable;
    else if (score >= -85) verdict = t.veryUnfavorable;
    else verdict = t.terribleTrade;

    color = score > 0 ? 'profit-win' : (score < 0 ? 'profit-lose' : 'profit-even');

    const rawSign = rawPct >= 0 ? '+' : '';
    const effSign = effPct >= 0 ? '+' : '';
    const bulkText = bulkPenalty !== 0 ? `\nBulk penalty: ${bulkPenalty > 0 ? '+' : ''}${bulkPenalty}%` : '';

    let details = `Raw value diff: ${rawSign}${rawPct.toFixed(1)}%\nMarket adjusted diff: ${effSign}${effPct.toFixed(1)}%\nCombined: ${combinedPct >= 0 ? '+' : ''}${combinedPct.toFixed(1)}%${bulkText}\n`;
    details += `\nWeights: Price 65% | Stability 40% | Demand 35% | Supply 25%\n`;
    if (yStabilityNote) details += `\nYour stability: ${yStabilityNote}`;
    if (tStabilityNote) details += `\nTheir stability: ${tStabilityNote}`;
    if (yDemandNote) details += `\nYour demand: ${yDemandNote}`;
    if (tDemandNote) details += `\nTheir demand: ${tDemandNote}`;
    if (ySupplyNote) details += `\nYour supply: ${ySupplyNote}`;
    if (tSupplyNote) details += `\nTheir supply: ${tSupplyNote}`;
    details += `\n\nYour items: ${yCnt} | Their items: ${tCnt}\nFinal Score: ${score}/100`;

    return { score, verdict, color, details };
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
      render('staffMembersList', credits.staffMembers);
      render('valueTeamList', credits.valueTeam);
      render('valuesCalculatorList', credits.valuesCalculator);
      render('contributorsList', credits.contributors);
      render('qaTestersList', credits.qaTesters);
    } catch (e) { }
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
    loadData().then(() => {
      if (localStorage.getItem('hideChangelog') !== 'true') {
        loadChangelog();
      }
    });
  }

  function confirmLanguage() {
    state.currentLang = document.getElementById('langPromptSelect').value;
    localStorage.setItem('sharkbite_lang', state.currentLang);
    document.getElementById('langPromptModal').style.display = 'none';
    document.getElementById('mainContent').style.display = 'block';
    document.getElementById('langSelect').value = state.currentLang;
    updateLanguage();
    loadData().then(() => {
      if (localStorage.getItem('hideChangelog') !== 'true') {
        loadChangelog();
      }
    });
  }

  function initializeEvents() {
    document.getElementById('langSelect').addEventListener('change', e => {
      state.currentLang = e.target.value;
      localStorage.setItem('sharkbite_lang', state.currentLang);
      updateLanguage();
      loadData().then(() => {
        if (localStorage.getItem('hideChangelog') !== 'true') {
          loadChangelog();
        }
      });
    });
    document.getElementById('langPromptBtn').addEventListener('click', confirmLanguage);
    document.getElementById('creditsBtn').addEventListener('click', () => { document.getElementById('creditsModal').style.display = 'flex'; loadCredits(); });
    document.getElementById('creditsCloseBtn').addEventListener('click', () => document.getElementById('creditsModal').style.display = 'none');
    document.getElementById('changelogBtn').addEventListener('click', () => {
      if (state.changelogData) loadChangelog(true);
      else loadData().then(() => loadChangelog(true));
    });
    document.getElementById('calcChangelogBtn').addEventListener('click', () => {
      if (state.calculatorChangelogData) showCalculatorChangelog();
      else loadData().then(() => showCalculatorChangelog());
    });
    document.getElementById('calculatorChangelogOkBtn').addEventListener('click', () => {
      document.getElementById('calculatorChangelogModal').style.display = 'none';
    });
    document.getElementById('calculatorChangelogModal').addEventListener('click', (e) => {
      if (e.target.id === 'calculatorChangelogModal') {
        document.getElementById('calculatorChangelogModal').style.display = 'none';
      }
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
    document.getElementById('clearBtn').addEventListener('click', () => { state.yourOffer.clear(); state.theirOffer.clear(); updateUI(); });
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

    const miniBtn = document.getElementById('openMiniBtn');
    if (miniBtn) {
      miniBtn.addEventListener('click', async () => {
        if ('documentPictureInPicture' in window) {
          try {
            const pipWindow = await window.documentPictureInPicture.requestWindow({
              width: 400,
              height: 650,
              preferInitialWindowPlacement: true
            });
            const response = await fetch('mini.html');
            const htmlText = await response.text();
            const parser = new DOMParser();
            const doc = parser.parseFromString(htmlText, 'text/html');
            const styles = doc.querySelectorAll('link[rel="stylesheet"], style');
            const scripts = doc.querySelectorAll('script');
            const bodyContent = doc.body.innerHTML;
            pipWindow.document.write('<!DOCTYPE html><html><head><meta charset="UTF-8"><title>SB2 Mini Trade</title></head><body></body></html>');
            pipWindow.document.close();
            styles.forEach(style => {
              if (style.tagName === 'LINK') {
                const link = pipWindow.document.createElement('link');
                link.rel = 'stylesheet';
                link.href = style.href;
                pipWindow.document.head.appendChild(link);
              } else if (style.tagName === 'STYLE') {
                const newStyle = pipWindow.document.createElement('style');
                newStyle.textContent = style.textContent;
                pipWindow.document.head.appendChild(newStyle);
              }
            });
            scripts.forEach(script => {
              if (script.src) {
                const newScript = pipWindow.document.createElement('script');
                newScript.src = script.src;
                pipWindow.document.head.appendChild(newScript);
              } else if (script.textContent && !script.textContent.includes('mini.js')) {
                const inlineScript = pipWindow.document.createElement('script');
                inlineScript.textContent = script.textContent;
                pipWindow.document.head.appendChild(inlineScript);
              }
            });
            pipWindow.document.body.innerHTML = bodyContent;
            const currentLang = localStorage.getItem('sharkbite_lang') || 'en';
            pipWindow.localStorage.setItem('sharkbite_lang', currentLang);
            const miniScript = pipWindow.document.createElement('script');
            miniScript.src = 'javascript/mini.js';
            pipWindow.document.head.appendChild(miniScript);
          } catch (err) {
            alert('No se pudo abrir la ventana flotante. Intenta de nuevo.');
          }
        } else {
          alert('Tu navegador no soporta ventanas flotantes (Picture-in-Picture). Usa Chrome o Edge actualizados.');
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
