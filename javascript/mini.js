(function(){
  const t = {
    en: {
      yourOffer: 'YOUR OFFER', theirOffer: 'THEIR OFFER', yourTotal: 'Your Total', theirTotal: 'Their Total',
      totalItems: 'Items:', value: '', noItems: 'No items', clear: 'Clear',
      excellentTrade: 'Great deal!', favorableTrade: 'Favorable trade', slightlyFavorable: 'Slightly favorable',
      breakEvenTrade: 'Fair trade', slightlyUnfavorable: 'Slightly unfavorable', unfavorableTrade: 'Unfavorable trade',
      veryUnfavorableTrade: 'Not a good trade', addItems: 'Add items to analyze',
      modalTitle: 'Select Item', searchPlaceholder: 'Search...', allCategories: 'All',
      collectorCat: 'Collector', valuePendingCat: 'Pending', valuePending: 'Pending',
      errorLoading: 'Error loading data. Please refresh.',
      excellentGift: 'Incredible gift!', favorableGift: 'Nice gift!', smallGift: 'Small gift',
      costlyGift: 'Costly gift!', unfavorableGift: 'Not a good gift'
    },
    es: {
      yourOffer: 'TU OFERTA', theirOffer: 'SU OFERTA', yourTotal: 'Tu Total', theirTotal: 'Su Total',
      totalItems: 'Ítems:', value: '', noItems: 'Sin ítems', clear: 'Limpiar',
      excellentTrade: '¡Buen trato!', favorableTrade: 'Trato favorable', slightlyFavorable: 'Ligeramente favorable',
      breakEvenTrade: 'Trato justo', slightlyUnfavorable: 'Ligeramente desfavorable', unfavorableTrade: 'Trato desfavorable',
      veryUnfavorableTrade: 'No es un buen trato', addItems: 'Añade ítems para analizar',
      modalTitle: 'Seleccionar', searchPlaceholder: 'Buscar...', allCategories: 'Todo',
      collectorCat: 'Colecc.', valuePendingCat: 'Pendiente', valuePending: 'Pendiente',
      errorLoading: 'Error al cargar datos. Refresca.',
      excellentGift: '¡Regalo increíble!', favorableGift: 'Buen regalo', smallGift: 'Regalo pequeño',
      costlyGift: 'Regalo costoso', unfavorableGift: 'Regalo desfavorable'
    }
  };

  const demandRank = {'extremely high':300,'very high':200,'high':125,'above average':75,'medium':50,'below average':20,'low':10,'very low':5,'extremely low':3,'no demand':0};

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

  let lang = localStorage.getItem('sharkbite_lang')||'en';
  let catalog=[], catMap=new Map(), filtered=[], your=new Map(), their=new Map(), cats=new Set(), target=null;

  function fm(n){
    if(n>=1e6){
      let val = n/1e6;
      let str = val.toFixed(3).replace(/\.?0+$/, '');
      return str+'M';
    }
    if(n>=1e3){
      let val = n/1e3;
      let str = val.toFixed(3).replace(/\.?0+$/, '');
      return str+'K';
    }
    return n.toString();
  }

  function fc(n){return n.toLocaleString();}
  function norm(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
  function cleanDemandKey(demandEn) { return demandEn.replace(/\s*\(C\)\s*/i, '').trim(); }

  function calculateRelevanceScore(item, searchTerm) {
    if (!searchTerm) return 0;
    const nName = norm(item.name);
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
    return score;
  }

  async function load(){
    const tx = t[lang];
    try{
      const r=await fetch('json/data.json');
      const d=await r.json();
      catalog=d.items.map((item, idx)=>({
        id: item.id+'-'+idx,
        name: item.name[lang],
        price: item.isValuePending?0:item.price,
        demand: item.demand[lang],
        demandEn: item.demand.en,
        notes: item.notes[lang],
        image:`images/${item.image}`,
        category: item.category[lang],
        availability: item.availability[lang],
        rarity: item.rarity[lang],
        rarityEn: item.rarity.en,
        stability: item.stability[lang],
        stabilityEn: item.stability.en,
        isValuePending: item.isValuePending,
        isCollector: item.isCollector
      }));
      catMap.clear();
      catalog.forEach(item=>catMap.set(item.id, item));
      updateCats();
      filterSort();
      updateUI();
    }catch(e){
      const g = document.getElementById('catalogGridMini');
      g.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:12px;color:var(--text-sec);">${tx.errorLoading}</div>`;
    }
  }

  function updateCats(){
    cats.clear();
    catalog.forEach(item=>cats.add(item.category));
    const sel=document.getElementById('categoryMini'), tx=t[lang];
    sel.innerHTML=`<option value="">${tx.allCategories}</option>`;
    const collectorCat = lang==='en'?'Collector':'Coleccionista';
    const pendingCat = lang==='en'?'Value Pending':'Valor Pendiente';
    if(!cats.has(collectorCat)) cats.add(collectorCat);
    if(!cats.has(pendingCat)) cats.add(pendingCat);
    [...cats].sort().forEach(c=>{ const o=document.createElement('option'); o.value=c; o.textContent=c; sel.appendChild(o); });
  }

  function filterSort(){
    const s=norm(document.getElementById('searchMini').value), cat=document.getElementById('categoryMini').value, sort=document.getElementById('sortMini').value;
    filtered=catalog.filter(item=>{
      let ok=!s||norm(item.name).includes(s);
      if(cat){
        const collectorCat = lang==='en'?'Collector':'Coleccionista';
        const pendingCat = lang==='en'?'Value Pending':'Valor Pendiente';
        if(cat===collectorCat) ok=ok&&item.isCollector;
        else if(cat===pendingCat) ok=ok&&item.isValuePending;
        else ok=ok&&item.category===cat;
      }
      return ok;
    });

    if (s) {
      filtered.forEach(item => { item.relevanceScore = calculateRelevanceScore(item, s); });
    }

    filtered.sort((a,b) => {
      if (a.isValuePending && !b.isValuePending) return 1;
      if (!a.isValuePending && b.isValuePending) return -1;

      let primary = 0;
      if(sort==='price-high') primary = b.price - a.price;
      else if(sort==='price-low') primary = a.price - b.price;
      else if(sort==='demand') {
        const ra = demandRank[cleanDemandKey(a.demandEn).toLowerCase()]||0;
        const rb = demandRank[cleanDemandKey(b.demandEn).toLowerCase()]||0;
        primary = rb - ra;
      }
      else if(sort==='name') primary = a.name.localeCompare(b.name);

      if (primary !== 0) return primary;

      if (s) {
        const ra = a.relevanceScore || 0;
        const rb = b.relevanceScore || 0;
        if (ra !== rb) return rb - ra;
      }

      return a.name.localeCompare(b.name);
    });

    renderCatalog();
  }

  function renderCatalog(){
    const g=document.getElementById('catalogGridMini'), tx=t[lang];
    if(!filtered.length){ g.innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:12px;color:var(--text-sec);">No items</div>`; return; }
    g.innerHTML='';
    filtered.forEach(item=>{
      const c=document.createElement('div');
      c.className='catalog-card'+(item.isCollector?' collector':'')+(item.isValuePending?' value-pending':'');
      c.dataset.id=item.id;
      c.innerHTML=`
        <img class="catalog-img" src="${item.image}" alt="${item.name}" onerror="this.src='images/logo.webp'">
        ${item.isCollector ? '<div class="mini-collector-badge">C</div>' : ''}
        <div class="catalog-category">${item.category}${item.isCollector?' · '+tx.collectorCat:''}</div>
        <div class="catalog-name">${item.name}</div>
        <div class="catalog-price">${item.isValuePending?tx.valuePending:fm(item.price)}</div>
      `;
      g.appendChild(c);
    });
  }

  function openModal(tg){ target=tg; document.getElementById('miniModal').style.display='flex'; filterSort(); }
  function closeModal(){ document.getElementById('miniModal').style.display='none'; }
  function addItem(id){
    const item=catMap.get(id); if(!item||item.isValuePending) return;
    const map=target==='your'?your:their, ex=map.get(item.id);
    if(ex) ex.quantity++; else map.set(item.id,{...item,quantity:1});
    updateFooter(target); calc(); closeModal(); updateUI();
  }
  function changeQty(tg,id,d){
    const map=tg==='your'?your:their, item=map.get(id); if(!item) return;
    item.quantity+=d; if(item.quantity<=0) map.delete(id);
    updateFooter(tg); calc(); updateUI();
  }
  function removeItem(tg,id){ (tg==='your'?your:their).delete(id); updateFooter(tg); calc(); updateUI(); }
  function updateFooter(tg){
    const map=tg==='your'?your:their; let cnt=0,val=0;
    for(let item of map.values()){ cnt+=item.quantity; val+=item.price*item.quantity; }
    document.getElementById(`${tg}CountMini`).innerHTML=`${cnt}`;
    document.getElementById(`${tg}ValueMini`).innerHTML=`${fc(val)}`;
  }
  function renderList(tg){
    const cont=document.getElementById(`${tg}ListMini`), map=tg==='your'?your:their, items=[...map.values()], tx=t[lang];
    if(!items.length){ cont.innerHTML=`<div class="empty-state">${tx.noItems}</div>`; return; }
    cont.innerHTML='';
    items.forEach(item=>{
      const d=document.createElement('div');
      d.className='item-card';
      d.dataset.id=item.id;
      d.innerHTML=`
        <div class="item-img-container">
          <img class="item-img" src="${item.image}" alt="${item.name}">
          ${item.isCollector?'<span class="collector-badge">C</span>':''}
          <div class="item-price">${fm(item.price*item.quantity)}</div>
        </div>
        <div class="item-info"><div class="item-name">${item.name}</div><div class="item-demand">${item.demand}</div></div>
        <div class="qty-controls">
          <button class="qty-btn" data-act="dec" data-tg="${tg}" data-id="${item.id}">−</button><span>${item.quantity}</span>
          <button class="qty-btn" data-act="inc" data-tg="${tg}" data-id="${item.id}">+</button>
        </div>
        <div><button class="remove-btn" data-tg="${tg}" data-id="${item.id}">×</button></div>
      `;
      cont.appendChild(d);
    });
  }
  function calc(){
    let yv=0,tv=0;
    for(let item of your.values()) yv+=item.price*item.quantity;
    for(let item of their.values()) tv+=item.price*item.quantity;
    document.getElementById('yourTotalMini').innerText=fc(yv);
    document.getElementById('theirTotalMini').innerText=fc(tv);
    let yEff=0,tEff=0;
    for(let item of your.values()){
      const cleanedDemand = cleanDemandKey(item.demandEn);
      const s = (stabilityMult[item.stabilityEn] || 1), d = (demandMult[cleanedDemand] || 1), r = (supplyMult[item.rarityEn] || 1);
      yEff += item.price * item.quantity * s * d * r;
    }
    for(let item of their.values()){
      const cleanedDemand = cleanDemandKey(item.demandEn);
      const s = (stabilityMult[item.stabilityEn] || 1), d = (demandMult[cleanedDemand] || 1), r = (supplyMult[item.rarityEn] || 1);
      tEff += item.price * item.quantity * s * d * r;
    }
    const tx=t[lang], box=document.getElementById('analysisMini');
    if(!your.size&&!their.size){
      box.className='analysis-box profit-even'; box.innerText=tx.addItems; return;
    }
    let score;
    if(yEff===0&&tEff>0){
      score = tEff>=10000000?100:tEff>=1000000?80:tEff>=100000?60:40;
    } else if(tEff===0&&yEff>0){
      score = yEff>=10000000?-100:yEff>=1000000?-80:yEff>=100000?-60:-40;
    } else {
      const pct = yEff>0 ? ((tEff-yEff)/yEff)*100 : (tEff>0?Infinity:0);
      const raw = Math.max(-100, Math.min(100, pct*1.5));
      score = Math.round(raw);
    }
    let cls='profit-even', msg=tx.breakEvenTrade;
    if(!your.size&&!their.size) msg=tx.addItems;
    else if(yv===0&&tv>0){
      if(tv>=10000000) msg=tx.excellentGift;
      else if(tv>=1000000) msg=tx.favorableGift;
      else msg=tx.smallGift;
      cls='profit-win';
    } else if(tv===0&&yv>0){
      if(yv>=10000000) msg=tx.costlyGift;
      else if(yv>=1000000) msg=tx.unfavorableGift;
      else msg=tx.smallGift;
      cls='profit-lose';
    } else {
      if(Math.abs(score)<=5){ cls='profit-even'; msg=tx.breakEvenTrade; }
      else if(score>=75){ cls='profit-win'; msg=tx.excellentTrade; }
      else if(score>=35){ cls='profit-win'; msg=tx.favorableTrade; }
      else if(score>5){ cls='profit-win'; msg=tx.slightlyFavorable; }
      else if(score>=-35){ cls='profit-lose'; msg=tx.slightlyUnfavorable; }
      else if(score>=-75){ cls='profit-lose'; msg=tx.unfavorableTrade; }
      else{ cls='profit-lose'; msg=tx.veryUnfavorableTrade; }
    }
    box.className=`analysis-box ${cls}`; box.innerText=msg;
  }
  function updateUI(){ renderList('your'); renderList('their'); updateFooter('your'); updateFooter('their'); calc(); }
  function clearAll(){ your.clear(); their.clear(); updateUI(); }
  function setLang(l){
    lang=l; localStorage.setItem('sharkbite_lang',l);
    document.getElementById('miniLangSelect').value=l;
    const tx=t[l];
    document.getElementById('yourOfferTitleMini').innerText=tx.yourOffer;
    document.getElementById('theirOfferTitleMini').innerText=tx.theirOffer;
    document.getElementById('yourTotalLabelMini').innerText=tx.yourTotal;
    document.getElementById('theirTotalLabelMini').innerText=tx.theirTotal;
    document.getElementById('clearMiniBtn').innerHTML=`🗑️`;
    document.getElementById('modalTitleMini').innerText=tx.modalTitle;
    document.getElementById('searchMini').placeholder=tx.searchPlaceholder;
    updateCats();
    load().then(()=>{
      [your, their].forEach(map => {
        for (let [id, item] of map) {
          const updated = catMap.get(id);
          if (updated) map.set(id, { ...updated, quantity: item.quantity });
        }
      });
      updateUI();
    });
  }
  function handleActions(e){
    const btn=e.target.closest('button'); if(!btn) return;
    const act=btn.dataset.act, tg=btn.dataset.tg, id=btn.dataset.id;
    if(act==='inc') changeQty(tg,id,1);
    else if(act==='dec') changeQty(tg,id,-1);
    else if(btn.classList.contains('remove-btn')) removeItem(tg,id);
  }
  function init(){
    document.getElementById('miniLangSelect').addEventListener('change',e=>setLang(e.target.value));
    document.getElementById('clearMiniBtn').addEventListener('click',clearAll);
    document.querySelectorAll('.add-mini-btn').forEach(b=>b.addEventListener('click',()=>openModal(b.dataset.target)));
    document.getElementById('closeModalMini').addEventListener('click',closeModal);
    document.getElementById('miniModal').addEventListener('click',e=>{if(e.target.id==='miniModal')closeModal();});
    document.getElementById('searchMini').addEventListener('input',filterSort);
    document.getElementById('categoryMini').addEventListener('change',filterSort);
    document.getElementById('sortMini').addEventListener('change',filterSort);
    document.getElementById('catalogGridMini').addEventListener('click',e=>{const c=e.target.closest('.catalog-card'); if(c) addItem(c.dataset.id);});
    document.getElementById('yourListMini').addEventListener('click',handleActions);
    document.getElementById('theirListMini').addEventListener('click',handleActions);
    setLang(lang);
  }
  init();
})();