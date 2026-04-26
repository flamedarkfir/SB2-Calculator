(function(){
  const t = {
    en: {
      yourOffer: 'YOUR OFFER', theirOffer: 'THEIR OFFER', yourTotal: 'Your Total', theirTotal: 'Their Total',
      totalItems: 'Items:', value: '', noItems: 'No items', clear: 'Clear',
      youGain: 'You Gain', youLose: 'You Lose', breakEven: 'Break Even', addItems: 'Add items',
      modalTitle: 'Select Item', searchPlaceholder: 'Search...', allCategories: 'All',
      collectorCat: 'Collector', valuePendingCat: 'Pending', valuePending: 'Pending',
      errorLoading: 'Error loading data. Please refresh.'
    },
    es: {
      yourOffer: 'TU OFERTA', theirOffer: 'SU OFERTA', yourTotal: 'Tu Total', theirTotal: 'Su Total',
      totalItems: 'Ítems:', value: '', noItems: 'Sin ítems', clear: 'Limpiar',
      youGain: 'Ganas', youLose: 'Pierdes', breakEven: 'Igual', addItems: 'Añade ítems',
      modalTitle: 'Seleccionar', searchPlaceholder: 'Buscar...', allCategories: 'Todo',
      collectorCat: 'Colecc.', valuePendingCat: 'Pendiente', valuePending: 'Pendiente',
      errorLoading: 'Error al cargar datos. Refresca.'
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

  function fm(n){return n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?(n/1e3).toFixed(1)+'K':n.toString();}
  function fc(n){return n.toLocaleString();}
  function norm(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}

  async function load(){
    const tx = t[lang];
    try{
      const r=await fetch('../json/data.json'), d=await r.json();
      catalog=d.items.map((it,i)=>({
        id:it.id+'-'+i, name:it.name[lang], price:it.isValuePending?0:it.price,
        demand:it.demand[lang], demandEn: it.demand.en,
        notes:it.notes[lang], image:`../images/${it.image}`,
        category:it.category[lang], availability:it.availability[lang],
        rarity:it.rarity[lang], rarityEn: it.rarity.en,
        stability:it.stability[lang], stabilityEn: it.stability.en,
        isValuePending:it.isValuePending, isCollector:it.isCollector
      }));
      catMap.clear(); catalog.forEach(it=>catMap.set(it.id,it));
      updateCats(); filterSort(); updateUI();
    }catch(e){
      const g = document.getElementById('catalogGridMini');
      g.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:12px;color:var(--text-sec);">${tx.errorLoading}</div>`;
    }
  }

  function updateCats(){
    cats.clear(); catalog.forEach(it=>cats.add(it.category));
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
    filtered=catalog.filter(it=>{
      let ok=!s||norm(it.name).includes(s);
      if(cat){
        const collectorCat = lang==='en'?'Collector':'Coleccionista';
        const pendingCat = lang==='en'?'Value Pending':'Valor Pendiente';
        if(cat===collectorCat) ok=ok&&it.isCollector;
        else if(cat===pendingCat) ok=ok&&it.isValuePending;
        else ok=ok&&it.category===cat;
      }
      return ok;
    });
    if(sort==='price-high') filtered.sort((a,b)=>b.price-a.price);
    else if(sort==='price-low') filtered.sort((a,b)=>a.price-b.price);
    else if(sort==='demand') filtered.sort((a,b)=>(demandRank[b.demand.toLowerCase()]||0)-(demandRank[a.demand.toLowerCase()]||0));
    else if(sort==='name') filtered.sort((a,b)=>a.name.localeCompare(b.name));
    renderCatalog();
  }

  function renderCatalog(){
    const g=document.getElementById('catalogGridMini'), tx=t[lang];
    if(!filtered.length){ g.innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:12px;color:var(--text-sec);">No items</div>`; return; }
    g.innerHTML='';
    filtered.forEach(it=>{
      const c=document.createElement('div');
      c.className='catalog-card'+(it.isCollector?' collector':'')+(it.isValuePending?' value-pending':'');
      c.dataset.id=it.id;
      c.innerHTML=`
        <img class="catalog-img" src="${it.image}" alt="${it.name}" onerror="this.src='../images/logo.webp'">
        <div class="catalog-category">${it.category}${it.isCollector?' · '+tx.collectorCat:''}</div>
        <div class="catalog-name">${it.name}</div>
        <div class="catalog-price">${it.isValuePending?tx.valuePending:fm(it.price)}</div>
      `;
      g.appendChild(c);
    });
  }

  function openModal(tg){ target=tg; document.getElementById('miniModal').style.display='flex'; filterSort(); }
  function closeModal(){ document.getElementById('miniModal').style.display='none'; }
  function addItem(id){
    const it=catMap.get(id); if(!it||it.isValuePending) return;
    const map=target==='your'?your:their, ex=map.get(it.id);
    if(ex) ex.quantity++; else map.set(it.id,{...it,quantity:1});
    updateFooter(target); calc(); closeModal(); updateUI();
  }
  function changeQty(tg,id,d){
    const map=tg==='your'?your:their, it=map.get(id); if(!it) return;
    it.quantity+=d; if(it.quantity<=0) map.delete(id);
    updateFooter(tg); calc(); updateUI();
  }
  function removeItem(tg,id){ (tg==='your'?your:their).delete(id); updateFooter(tg); calc(); updateUI(); }
  function updateFooter(tg){
    const map=tg==='your'?your:their; let cnt=0,val=0;
    for(let it of map.values()){ cnt+=it.quantity; val+=it.price*it.quantity; }
    document.getElementById(`${tg}CountMini`).innerHTML=`${cnt}`;
    document.getElementById(`${tg}ValueMini`).innerHTML=`${fc(val)}`;
  }
  function renderList(tg){
    const cont=document.getElementById(`${tg}ListMini`), map=tg==='your'?your:their, items=[...map.values()], tx=t[lang];
    if(!items.length){ cont.innerHTML=`<div class="empty-state">${tx.noItems}</div>`; return; }
    cont.innerHTML='';
    items.forEach(it=>{
      const d=document.createElement('div');
      d.className='item-card'+(it.isCollector?' collector':'');
      d.dataset.id=it.id;
      d.innerHTML=`
        <div class="item-img-container">
          <img class="item-img" src="${it.image}" alt="${it.name}">
          ${it.isCollector?'<span class="collector-badge">C</span>':''}
          <div class="item-price">${fm(it.price*it.quantity)}</div>
        </div>
        <div class="item-info"><div class="item-name">${it.name}</div><div class="item-demand">${it.demand}</div></div>
        <div class="qty-controls">
          <button class="qty-btn" data-act="dec" data-tg="${tg}" data-id="${it.id}">−</button><span>${it.quantity}</span>
          <button class="qty-btn" data-act="inc" data-tg="${tg}" data-id="${it.id}">+</button>
        </div>
        <div><button class="remove-btn" data-tg="${tg}" data-id="${it.id}">×</button></div>
      `;
      cont.appendChild(d);
    });
  }
  function calc(){
    let yv=0,tv=0;
    for(let it of your.values()) yv+=it.price*it.quantity;
    for(let it of their.values()) tv+=it.price*it.quantity;
    document.getElementById('yourTotalMini').innerText=fc(yv);
    document.getElementById('theirTotalMini').innerText=fc(tv);
    let yEff=0,tEff=0;
    for(let it of your.values()){
      const s = (stabilityMult[it.stabilityEn] || 1), d = (demandMult[it.demandEn] || 1), r = (supplyMult[it.rarityEn] || 1);
      yEff += it.price * it.quantity * s * d * r;
    }
    for(let it of their.values()){
      const s = (stabilityMult[it.stabilityEn] || 1), d = (demandMult[it.demandEn] || 1), r = (supplyMult[it.rarityEn] || 1);
      tEff += it.price * it.quantity * s * d * r;
    }
    const tx=t[lang], box=document.getElementById('analysisMini');
    if(!your.size&&!their.size){
      box.className='analysis-box profit-even'; box.innerText=tx.addItems; return;
    }
    let score;
    if(yEff===0&&tEff>0) score=100;
    else if(tEff===0&&yEff>0) score=-100;
    else{
      const pct = yEff>0 ? ((tEff-yEff)/yEff)*100 : 0;
      score = Math.min(100, Math.max(-100, (pct/50)*100));
    }
    let cls='profit-even', msg=tx.breakEven;
    if(!your.size&&!their.size) msg=tx.addItems;
    else if(score>=85){ cls='profit-win'; msg='¡Excelente!'; }
    else if(score>=60){ cls='profit-win'; msg='Muy favorable'; }
    else if(score>=25){ cls='profit-win'; msg='Favorable'; }
    else if(score>=0){ cls='profit-win'; msg='Leve favorable'; }
    else if(score>=-25){ cls='profit-lose'; msg='Leve desfavorable'; }
    else if(score>=-60){ cls='profit-lose'; msg='Desfavorable'; }
    else if(score>=-85){ cls='profit-lose'; msg='Muy desfavorable'; }
    else{ cls='profit-lose'; msg='¡Pésimo!'; }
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
