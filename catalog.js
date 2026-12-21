'use strict';
const catalog=(()=>{
  const listKey='artur-urban.catalog.v1';
  const root='https://djhamkzn.github.io/artur-urban/';
  const photo=p=>p.media?img(p.media):'assets/catalog/'+p.id+'.webp';
  const directions={
    concrete:{title:'Архитектурный бетон',cover:'luzhniki',area:'Доставка по России',note:'Для доставки по России уточню маршрут, доступ к площадке и стоимость разгрузки.'},
    wood:{title:'Дерево и металл',cover:'kaban-platform',area:'Изготовление и монтаж в Татарстане',note:'Организую изготовление и монтаж в Татарстане. Стоимость монтажа укажу отдельно.'}
  };
  const groups=new Map(productGroups.map(g=>[g.id,g]));
  const items=new Map(catalogItems.map(p=>[p.id,p]));
  const groupPath=g=>'catalog/'+g.direction+'/'+g.id;
  const pages=new Map([['catalog',{}],['catalog/wood',{direction:'wood'}],['catalog/concrete',{direction:'concrete'}]]);
  for(const g of productGroups)pages.set(groupPath(g),{direction:g.direction,group:g.id});
  const choices=new Map();
  try{
    const saved=JSON.parse(localStorage.getItem(listKey)||'[]');
    if(Array.isArray(saved))for(const row of saved){
      if(!Array.isArray(row))continue;
      const [id,n]=row;
      if(items.has(id)&&Number.isInteger(n)&&n>0&&n<=9999)choices.set(id,items.get(id).custom?1:n);
    }
  }catch{}
  let query='',browse='catalog',scroll=0,fromList=false,remember=true;
  const compact=p=>p.short||p.specs[0];
  const plural=n=>n%10===1&&n%100!==11?'позиция':n%10>=2&&n%10<=4&&(n%100<10||n%100>20)?'позиции':'позиций';
  const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/(\d)\s*[хx×*]\s*(?=\d)/g,'$1 ').replace(/[^a-zа-я0-9]+/g,' ').trim();
  const findText=p=>{
    const g=groups.get(p.group);
    return norm([p.name,p.material,p.text,...p.specs,p.short,directions[p.direction].title,g.title,
      /скамь/.test(p.name)?'скамейка лавка':'',/кашпо|вазон|цветочниц/.test(p.name)?'вазон кашпо цветочница':'',
      /велос|велоп/.test(p.name)?'велопарковка велостойка':'',p.name.includes('ДПК')?'дпк':''].join(' '));
  };
  const index=new Map(catalogItems.map(p=>[p.id,findText(p)]));
  function matches(p){
    const s=norm(query);
    if(!s)return true;
    const code=s.match(/^(б|b|дм|dm)\s*0*(\d{1,2})$/);
    if(code)return p.id===(['б','b'].includes(code[1])?'b':'dm')+code[2].padStart(2,'0');
    const terms=s.split(' ').map(t=>t.replace(/^скам(ь|е).*/,'скам').replace(/^урн[ыау]$/,'урн').replace(/^вазон(ы|ов)$/,'вазон').replace(/^стол(ы|ов)$/,'стол').replace(/^лавк[аиу]$/,'лавк'));
    return terms.every(t=>index.get(p.id).includes(t));
  }
  function page(hash){
    if(pages.has(hash))return 'browse';
    if(hash==='selection')return 'list';
    if(hash.startsWith('item/')&&items.has(hash.slice(5)))return 'item';
    return '';
  }
  function backLabel(hash){
    if(pages.has(hash))return 'Каталог';
    if(page(hash)==='item')return 'К изделию';
    if(hash==='selection')return 'Мой список';
    return '';
  }
  function count(){
    for(const a of document.querySelectorAll('[data-total]'))a.textContent=String(choices.size);
  }
  function save(){
    try{localStorage.setItem(listKey,JSON.stringify([...choices]));remember=true}catch{remember=false}
    count();
  }
  function toggle(p){
    if(choices.has(p.id))choices.delete(p.id);else choices.set(p.id,1);
    save();
    const b=panel.querySelector('[data-pick="'+p.id+'"]');
    if(b)updateButton(p,b);
    const line=$('#pickStatus');
    if(line)line.textContent=(choices.has(p.id)?p.code+' в списке.':'Позиция '+p.code+' удалена из списка.')+(remember?'':' Список доступен до перезагрузки страницы.');
  }
  function updateButton(p,b){
    const picked=choices.has(p.id);
    const label=picked?'Убрать из списка':'Добавить в список';
    b.setAttribute('aria-label',label+'. '+p.code+'. '+p.name);
    b.setAttribute('aria-pressed',String(picked));
    b.title=label;
    b.innerHTML=icon(picked?'check':'plus')+(b.classList.contains('action')?label:'');
  }
  function listen(){
    for(const b of panel.querySelectorAll('[data-pick]')){
      const p=items.get(b.dataset.pick);
      updateButton(p,b);
      b.onclick=()=>toggle(p);
    }
  }
  function image(p,big=false){
    return `<img ${big?'fetchpriority="high"':'loading="lazy"'} decoding="async" class="${p.scene?'placeImage':'studyImage'}" src="${photo(p)}" alt="${big?p.name:''}">`;
  }
  function card(p){
    return `<article class="product" data-id="${p.id}">
      <a href="#item/${p.id}">
        <figure>${image(p)}</figure><span class="articleCode">${p.code}</span>
        <strong>${p.name}</strong><small>${compact(p)}</small>
      </a><button class="addItem" data-pick="${p.id}"></button></article>`;
  }
  function filter(){
    let n=0;
    for(const block of panel.querySelectorAll('.shelf')){
      let shown=0;
      for(const el of block.querySelectorAll('.product')){
        el.hidden=!matches(items.get(el.dataset.id));
        if(!el.hidden)shown++;
      }
      block.hidden=shown===0;n+=shown;
    }
    $('#resultCount').textContent=n+' '+plural(n);
    $('#emptyResults').hidden=n!==0;
    $('#eraseSearch').hidden=!query;
  }
  function showBrowse(hash){
    const {group,direction}=pages.get(hash);
    const info=groups.get(group);
    document.title=(info?.title||directions[direction]?.title||'Каталог благоустройства')+' | Артур Хамеев';
    const banners=Object.entries(directions).map(([key,v])=>
      `<a href="#catalog/${key}" ${key===direction?'aria-current="true"':''}>
        <img src="${img(v.cover)}" alt=""><strong>${v.title}</strong><span>${v.area}</span>${icon('out')}</a>`).join('');
    const menu=Object.entries(directions).map(([key,v])=>
      `<optgroup label="${v.title}"><option value="catalog/${key}">${v.title} · всё</option>`+
      productGroups.filter(g=>g.direction===key).map(g=>`<option value="${groupPath(g)}">${g.title}</option>`).join('')+'</optgroup>').join('');
    const blocks=productGroups.filter(g=>group?g.id===group:!direction||g.direction===direction).map(g=>{
      const content=catalogItems.filter(p=>p.group===g.id).map(card).join('');
      return `<section class="shelf"><div class="shelfHead">
        <h3>${group?g.title:`<a href="#${groupPath(g)}">${g.title} ${icon('out')}</a>`}</h3>
        <span>${directions[g.direction].title}</span></div>
        <div class="wares">${content}</div></section>`;
    }).join('');
    panel.innerHTML=`<section class="catalog">
      <div class="catalogIntro"><h2 id="modalTitle">Каталог</h2>
        <p>Добавьте нужные позиции в список, чтобы запросить расчёт. Цену и срок уточню с учётом количества и адреса объекта.</p></div>
      <div class="materials">${banners}</div>
      <div class="catalogTools">
        <div class="lookup">${icon('search')}<input id="query" type="search" aria-label="Поиск по названию, размеру или коду" autocomplete="off" placeholder="Название, размер или код" maxlength="90"><button id="eraseSearch" aria-label="Очистить поиск" hidden>${icon('close')}</button></div>
        <label class="chooser"><select id="category" aria-label="Направление или раздел"><option value="catalog">Все разделы</option>${menu}</select>${icon('chevron')}</label>
        <span id="resultCount" role="status"></span>
      </div>
      <div class="sr" id="pickStatus" role="status"></div>
      <div id="emptyResults" class="noResults" hidden><h3>Совпадений нет</h3><p>Попробуйте другое название или выберите все разделы.</p>
      <button class="under" id="resetCatalog">Показать все позиции ${icon('arrow')}</button></div>
      ${blocks}
      <div class="catalogEnd"><a class="under" href="#${direction||'all'}">Посмотреть проекты ${icon('out')}</a>
      <a href="#contact" class="action">Задать вопрос ${icon('out')}</a></div></section>`;
    $('#category').value=hash;
    $('#category').onchange=e=>{query='';go(e.target.value)};
    for(const a of panel.querySelectorAll('.materials a,.shelfHead a'))a.onclick=()=>{query='';if(a.hash===location.hash){$('#query').value='';filter();modal.scrollTop=0}};
    const input=$('#query');
    input.value=query;
    input.oninput=()=>{query=input.value;filter()};
    $('#eraseSearch').onclick=()=>{input.value='';query='';filter();input.focus()};
    $('#resetCatalog').onclick=()=>{query='';if(hash!=='catalog')go('catalog');else{$('#eraseSearch').click();modal.scrollTop=0}};
    filter();listen();
  }
  function showItem(hash){
    const p=items.get(hash.slice(5)),g=groups.get(p.group);
    const project=projects.find(v=>v.id===p.project);
    document.title=p.code+' · '+p.name+' | Артур Хамеев';
    panel.innerHTML=`<article class="story itemPage">
      <figure>${image(p,true)}</figure>
      <div class="copy">
        <div class="itemCode">${p.code}<a href="#${groupPath(g)}">${g.title} ${icon('out')}</a></div>
        <h2 id="modalTitle">${p.name}</h2>
        <p>${p.text}</p>
        <dl class="itemSpecs"><div><dt>Материал</dt><dd>${p.material}</dd></div><div><dt>Размеры${p.specs.some(t=>t.includes('Объём'))?' и объём':''}</dt><dd>${p.specs.join('<br>')}</dd></div></dl>
        <div class="itemLinks">${project?`<a class="under" href="#${p.direction}/${project.id}">На объекте · ${project.name} ${icon('out')}</a>`:''}
        <button class="under" id="copyItem">${icon('copy')}Скопировать ссылку</button></div>
        <div class="status" id="itemStatus" role="status"></div>
        <details class="estimate"><summary>Как я рассчитаю стоимость ${icon('plus')}</summary><p>${g.hint}</p><p>${directions[p.direction].note}</p></details>
        <div class="itemLinks">
          <button class="action" data-pick="${p.id}"></button>
          <a class="under" href="#contact">Обсудить со мной ${icon('out')}</a>
        </div>
        <div class="status" id="pickStatus" role="status"></div>
      </div></article>`;
    $('#copyItem').onclick=()=>copyValue(root+'#'+hash,$('#itemStatus'),'Ссылка на изделие скопирована');
    listen();
  }
  function request(){
    const lines=['Артур, добрый день! Прошу рассчитать стоимость и сроки по этим позициям.',''];
    for(const [id,n] of choices){
      const p=items.get(id);
      lines.push(p.code+' · '+p.name+(p.custom?' (по проекту)':' · '+n+' шт.'));
    }
    return lines.join('\n');
  }
  function listRow(p,n){
    const input=`<label class="amount"><input aria-label="Количество ${p.code}" type="number" required inputmode="numeric" min="1" max="9999" step="1" value="${n}"> шт.</label>`;
    return `<div class="picked" data-id="${p.id}"><a href="#item/${p.id}"><figure>${image(p)}</figure>
      <div><span>${p.code}</span><strong>${p.name}</strong><small>${compact(p)}</small></div></a>
      ${p.custom?'<span class="byPlan">По проекту</span>':input}
      <button class="ring remove" aria-label="Удалить из списка ${p.code}">${icon('close')}</button></div>`;
  }
  function showList(){
    document.title='Мой список | Артур Хамеев';
    panel.innerHTML=`<section class="catalog shopping"><h2 id="modalTitle">Мой список <sup data-total></sup></h2>`+
      (choices.size?`<p>Укажите количество и скопируйте запрос. Вставьте его в Telegram или MAX и добавьте город, где находится объект.</p>
      <div id="pickedRows">${[...choices].map(([id,n])=>listRow(items.get(id),n)).join('')}</div>
      <div class="listActions"><button class="action" id="copyList">${icon('copy')}Скопировать запрос</button>
      <a href="#contact" class="under">Контакты Артура ${icon('out')}</a></div>
      <div role="status" class="status" id="listStatus"></div>
      <a class="under keepBrowsing" href="#${browse}">${icon('plus')}Добавить позиции</a>`:
      `<p>Чтобы собрать список для расчёта, нажмите «+» на фотографии в каталоге.</p><a class="action" href="#${browse}">Открыть каталог ${icon('arrow')}</a>`)+`</section>`;
    count();
    if(!choices.size)return;
    const feedback=$('#listStatus');
    function checkInputs(){
      const invalid=panel.querySelector('input:invalid');
      $('#copyList').disabled=!!invalid;
      feedback.textContent=invalid?'Укажите целое количество от 1 до 9999.':'';
    }
    for(const row of panel.querySelectorAll('.picked')){
      const id=row.dataset.id,input=row.querySelector('input');
      if(input)input.oninput=()=>{
        if(input.validity.valid){choices.set(id,input.valueAsNumber);save()}
        checkInputs();
      };
      row.querySelector('.remove').onclick=()=>{
        const next=row.nextElementSibling||row.previousElementSibling;
        choices.delete(id);save();row.remove();
        if(!choices.size){showList();$('.shopping .action').focus({preventScroll:true});return}
        checkInputs();
        next?.querySelector('button').focus({preventScroll:true});
      };
    }
    $('#copyList').onclick=()=>copyValue(request(),feedback,'Запрос скопирован. Его можно отправить в Telegram или MAX.');
  }
  function enter(hash,previous){
    const current=page(hash),before=page(previous);
    const tools=$('#catalogBar');
    tools.hidden=!current;
    if(before==='browse')scroll=modal.scrollTop;
    modal.onscroll=null;
    $('#catalogTop').hidden=true;
    if(!current)return null;
    const list=current==='list';
    $('#toSelection').hidden=list;
    let back='',label='',restore=0;
    if(current==='browse'){
      const returning=(before==='item'||before==='list')&&hash===browse;
      if(!returning){query='';scroll=0}
      restore=scroll;browse=hash;
      back=hash==='catalog'?'all':'catalog';
      label=back==='all'?'Проекты':'Весь каталог';
      showBrowse(hash);
      const up=$('#catalogTop');
      up.onclick=()=>{modal.scrollTop=0;$('#query').focus({preventScroll:true})};
      modal.onscroll=()=>{
        const deep=modal.scrollTop>Math.max(440,modal.clientHeight*.7);
        $('#back').hidden=deep;up.hidden=!deep;
      };
    }else if(current==='item'){
      if(before==='list')fromList=true;
      else if(before==='browse'||!previous)fromList=false;
      if(!previous){browse='catalog/'+items.get(hash.slice(5)).direction;scroll=0;query=''}
      back=fromList?'selection':browse;
      showItem(hash);
    }else{
      back=browse;showList();
    }
    count();
    return {back,label:label||backLabel(back),restore};
  }
  function addRequest(){
    if(!choices.size)return;
    const again=document.createElement('div');
    again.className='contactRequest';
    again.innerHTML='<button class="under">'+icon('copy')+'Скопировать запрос из списка</button><div class="status" role="status"></div>';
    again.querySelector('button').onclick=()=>copyValue(request(),again.querySelector('.status'),'Запрос скопирован. Вставьте его в переписку.');
    $('.contactPage').append(again);
  }
  return {page,backLabel,enter,addRequest};
})();
