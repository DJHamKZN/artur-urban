'use strict';
const projects=[
  {id:'serova',name:'Бульвар Серова',city:'Казань',type:'Зона отдыха',focus:.48,
   text:'Для зоны отдыха под навесами команда изготовила деревянные элементы. На бульваре их подогнали по месту и закрепили на конструкциях.',
   alt:'Круглые навесы со скамьями на деревянном настиле бульвара Серова'},
  {id:'bolgar',name:'Парк в Болгаре',city:'Болгар',type:'Архитектурный бетон',focus:.48,
   text:'Вдоль парковой дорожки установлены стрельчатые арки. Рельефный орнамент отлили в бетоне. В центре композиции узор продолжается в ажурной решётке.',
   alt:'Светлые стрельчатые арки с рельефом на фоне синего неба',more:[['bolgar-park','Общий вид арок со стороны дорожки'],['bolgar-arches','Центральная арка и узорные решётки']]},
  {id:'baumann',name:'Улица Баумана',city:'Казань',type:'Уличная мебель',focus:.48,
   text:'Вокруг клумб и деревьев на пешеходной улице сделали места для отдыха. Команда изготовила и установила сиденья из лиственницы.',
   alt:'Деревянные сиденья по периметру клумбы с цветами',more:[['baumann-tree','Скамья со спинкой вокруг дерева на улице Баумана']]},
  {id:'avtory',name:'ЖК «Авторы»',city:'Казань',type:'Мебель из терраццо',focus:.39,
   text:'Для двора изготовили два пуфа, круглый столик и изогнутую барную стойку. В столешнице сочетаются четыре вида цветного мрамора. После шлифовки и полировки на чёрной поверхности виден рисунок камня.',
   alt:'Круглый столик, два пуфа и стойка из тёмного терраццо во дворе'},
  {id:'elmay',name:'Парк «Елмай»',city:'Казань',type:'Парковая мебель',focus:.48,
   text:'Для прогулочных дорожек парка изготовили скамьи с деревянными спинками и цилиндрические урны. У бетонных деталей одинаковая светло-серая фактура.',
   alt:'Скамья с деревянной спинкой и урна у дорожки в парке «Елмай»'},
  {id:'kukmor',name:'Сквер у библиотеки',city:'Кукмор',type:'Игровая площадка',focus:.49,
   text:'На площадке у библиотеки светлые и терракотовые плиты образуют шахматное поле. Для него изготовили бетонные фигуры с круглыми отверстиями.',
   alt:'Шахматное поле из двухцветных плит с объёмными бетонными фигурами'},
  {id:'luzhniki',name:'«Лужники»',city:'Москва',type:'Вазоны',focus:.58,
   text:'Для территории спортивного комплекса изготовили 12 вазонов под деревья. Высота каждого вазона 1,2 метра, вес 1,5 тонны. После шлифовки на поверхности видны мелкие зёрна камня.',
   alt:'Массивные светлые вазоны с деревьями на площади перед стадионом'},
  {id:'kazanka',name:'Набережная Казанки',city:'Казань',type:'Фасад из дерева',focus:.65,
   text:'На набережной команда облицевала фасад модульного санузла лиственницей. Доски закрепили так, чтобы снаружи не было видно крепежа.',
   alt:'Облицовка из лиственницы и узорные металлические экраны на набережной'},
  {id:'frame',name:'Мебельный цех',city:'Казань',type:'Металлоконструкции',focus:.53,
   text:'Для производственного здания смонтировали стальной каркас. Команда установила и выровняла несущие элементы, закрепила узлы и подготовила каркас к обшивке.',
   alt:'Стальные балки и колонны производственного здания во время монтажа'},
  {id:'kamashevo',name:'Парк «Камашево»',city:'Менделеевск',type:'Парковая мебель',focus:.5,
   text:'Вдоль прогулочной аллеи рядом со спортивной площадкой поставили ряд скамеек без спинок. На бетонных основаниях закрепили деревянный настил.',
   alt:'Скамьи с деревянным настилом под осенними деревьями'},
  {id:'leninogorsk',name:'Парк в Лениногорске',city:'Лениногорск',type:'Архитектурный бетон',focus:.34,
   text:'Из отдельных секций собрали длинные скамьи вдоль дорожки. Для скамей и декоративных деталей опор навеса выбрали бетон терракотового цвета.',
   alt:'Длинная терракотовая скамья из нескольких бетонных секций'},
  {id:'wave',name:'«Новая волна»',city:'Казань',type:'Уличная мебель',focus:.52,
   text:'Для площадки конкурса изготовили 30 скамеек и 30 урн. Сиденья и спинки скамеек обшили деревом. В каждую бетонную урну установили металлический вкладыш.',
   alt:'Скамьи с деревянными сиденьями на площадке конкурса «Новая волна»',more:[['wave-seats','Скамьи и урны перед сценой'],['wave-detail','Деталь деревянной спинки и бетонного основания']]},
  {id:'kamal',name:'Театр Камала',city:'Казань',type:'Пешеходные дорожки',focus:.5,
   text:'У нового здания театра проложили пешеходные дорожки над водой. Команда изготовила настил из лиственницы, подогнала доски и закрепила их на основании.',
   alt:'Вечерний вид театра Камала и подсвеченных деревянных дорожек над водой'}
];
const $=s=>document.querySelector(s), icon=(name,cl='')=>'<svg aria-hidden="true" class="'+cl+'"><use href="#'+name+'"/></svg>';
const img=id=>'assets/images/'+id+'.webp', N=projects.length, pad=i=>String(i+1).padStart(2,'0');
const deck=$('#deck'), modal=$('#modal'),panel=$('#panel'),canvas=$('#lens'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const mod=(x,n)=>((x%n)+n)%n, wrap=x=>mod(x+N/2,N)-N/2;
const limit=(v,l,h)=>Math.min(Math.max(v,l),h);
const smooth=(v,a,b)=>{const t=limit((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const meta=p=>icon('pin')+'<span>'+p.city+'</span><i></i><span>'+p.type+'</span>';
let pointer=null, position=0,target=0,index=-1,hover=-1,raf,previous=0,started=performance.now(),lastPaint=0;
let w,h,pitch,cardWidth,compact,renderer=null,lastSound=0,ctx,sound=false,wheelTimer;
const buttons=projects.map((p,i)=>{
  const button=document.createElement('button');button.className='tile';button.hidden=true;
  button.setAttribute('aria-label','Открыть проект «'+p.name+'», '+p.city);
  button.innerHTML='<span class="label"><span>'+pad(i)+'</span>'+p.name+'</span><span class="backup"><img alt="" draggable="false" src="'+img(p.id)+'" style="object-position:'+p.focus*100+'% center"></span><span class="focus-plus">'+icon('plus')+'</span>';
  const image=button.querySelector('img');image.fetchPriority=Math.abs(wrap(i))<=1?'high':(Math.abs(wrap(i))>2?'low':'auto');
  button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!pointer){hover=i;refresh()}});
  button.addEventListener('pointerleave',()=>{if(hover===i){hover=-1;refresh()}});
  button.addEventListener('click',e=>{if(e.detail===0||!blockClick)location.hash=p.id});
  deck.append(button);
  const item={button,label:button.firstElementChild,img:image,focus:p.focus,index:i,hover:0,shown:false,progress:0};
  image.addEventListener('load',()=>{item.birth=performance.now();refresh()});
  return item;
});
function blip(f=680){
  if(!sound||!ctx)return;
  const osc=ctx.createOscillator(),gain=ctx.createGain(),now=ctx.currentTime;
  osc.frequency.value=f;osc.type='sine';gain.gain.setValueAtTime(.035,now);gain.gain.exponentialRampToValueAtTime(.0001,now+.067);
  osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(now+.07);
}
$('.sound').onclick=async()=>{
  try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();await ctx.resume();sound=!sound}
  catch(e){$('.sound').hidden=true;return}
  $('.sound').setAttribute('aria-pressed',sound);$('.sound span:last-child').textContent=sound?'Звук вкл.':'Звук выкл.';blip();
};
function updateTitle(i){
  if(index===i)return;
  const now=performance.now();if(index!==-1&&now-lastSound>80){blip(930);lastSound=now}
  index=i;const p=projects[i];
  $('#projectName').textContent=p.name;$('#projectName').href=$('.details').href='#'+p.id;
  $('#meta').innerHTML=meta(p);
  $('.meter strong').textContent=pad(i);$('.meter i').style.transform='translateX('+i*100+'%)';
  $('#announcement').textContent=p.name+', '+p.city+', проект '+(i+1)+' из '+N;
  fit();if(!reduce.matches)$('#projectName').animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:225,easing:'ease-out'});
}
function fit(){
  const t=$('h1');t.style.fontSize='';
  const mx=w<=760||h<=630?w-134:Math.min(w*.72,1320)-Math.min(200,Math.max(124,w*.13));
  const actual=$('#projectName').getBoundingClientRect().width;
  if(actual>mx)t.style.fontSize=(parseFloat(getComputedStyle(t).fontSize)*mx/actual)+'px';
}
function fallback(){renderer=null;canvas.style.display='none';deck.classList.remove('lit');wake()}
function init(){
  if(location.protocol!=='file:')try{renderer=createLens(canvas)}catch(e){console.warn('Режим обычной галереи',e)}
  if(!renderer)return fallback();
  canvas.style.display='block';deck.classList.add('lit');
}
function resize(){
  w=deck.clientWidth;h=deck.clientHeight;
  compact=w<=760&&h>w*.94;
  cardWidth=compact?Math.min(w*.64,h*.47):Math.min(w*(w<h?.385:.225),h*.53);
  cardWidth=Math.max(w*.146,cardWidth);
  pitch=cardWidth+Math.max(7,Math.min(w*.01,20));
  if(renderer)try{renderer.resize(w,h)}catch(e){fallback()}
  fit();wake();
}
function paint(time,dt){
  let moving=false;
  let alpha=reduce.matches?1:1-Math.exp(-dt*.012);
  position+=alpha*(target-position);
  if(Math.abs(target-position)<.0004)position=target;
  if(position!==target)moving=true;
  const moveFocus=document.activeElement?.classList.contains("tile");
  updateTitle(mod(Math.round(position),N));
  const shown=[];
  for(const a of buttons){
    const d=wrap(a.index-position),x=d*pitch;
    if(Math.abs(x)>w*.51+cardWidth*.56){a.button.hidden=true;a.shown=false;continue}
    const center=a.index===index;
    if(!a.shown){a.shown=true;a.birth=time+(reduce.matches?0:Math.abs(d)*32);a.button.hidden=false}
    a.progress=reduce.matches?1:limit((time-a.birth)/500,0,1);
    const focus=hover===a.index&&!pointer?1:0;
    a.hover+=alpha*(focus-a.hover);if(Math.abs(focus-a.hover)<.005)a.hover=focus;
    moving=moving||a.progress<1||focus!==a.hover;
    const distance=Math.abs(x/w)*(compact?.77:1),near=smooth(distance,0,compact?.61:.49);
    const width=cardWidth*(1+.015*a.hover),left=w/2+x-width/2;
    const lift=compact?.167:.268;
    const topBase=compact?Math.max(h*.232,Math.min(h*.29,144)):Math.max(h*.202,Math.min(h*.26,128));
    const top=topBase-h*lift*(x/w)**2-h*.004*a.hover;
    const bottom=h*((compact?.624:.641)-(compact?.114:.136)*near+.005*a.hover);
    const slope=-2*h*lift*x*width/(w*w),bend=-h*lift*(width/w)**2;
    const height=bottom-top;
    a.light=1-.155*near+.062*a.hover;
    Object.assign(a,{width,height,left,top,slope,bend});
    const el=a.button;
    el.style.width=width+'px';el.style.height=height+'px';el.style.transform='translate3d('+left+'px,'+top+'px,0)';
    el.classList.toggle('currentTile',center);el.tabIndex=center?0:-1;
    a.label.style.opacity=(!center&&(compact||left<0||top-slope*.5<Math.min(.14*h,90)))?0:1;
    a.label.style.transform='translateY('+(-slope*.5+.25*bend)+'px) rotate('+Math.atan(slope/width)+'rad)';
    if(!renderer){
      const child=el.children[1];const y0=-slope*.5+.25*bend,y1=slope*.5+.25*bend;
      const edge=Math.max(0,-y0,-y1);
      child.style.top=-edge+'px';
      child.style.clipPath='polygon(0 '+(edge+y0)+'px,50% '+edge+'px,100% '+(edge+y1)+'px,100% 100%,0 100%)';
      child.style.filter='brightness('+a.light+')';child.style.opacity=limit(a.progress*2,.25,1);
    }
    shown.push(a);
  }
  if(moveFocus && document.activeElement!==buttons[index].button) buttons[index].button.focus({preventScroll:true});
  if(renderer)try{renderer.render(shown,w,h,reduce.matches?0:(time-started)/1000)}catch(e){fallback()}
  return moving;
}
let animated=true;
function wake(){if(!raf&&!modal.open&&!document.hidden)raf=requestAnimationFrame(frame)}
function frame(time){
  raf=0;if(modal.open||document.hidden)return;
  if(animated||reduce.matches||!renderer||time-lastPaint>=83||!lastPaint){
    const dt=previous?limit(time-previous,.1,80):16;
    previous=time;lastPaint=time;animated=paint(time,dt);
  }
  if(animated||renderer&&!reduce.matches)wake()
}
function refresh(){animated=true;wake()}
function step(n){
  clearTimeout(wheelTimer);target=Math.round(target)+n;refresh();
}
let blockClick=false;
deck.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;
  clearTimeout(wheelTimer);blockClick=false;hover=-1;
  pointer={x:e.clientX,y:e.clientY,id:e.pointerId,start:position,time:e.timeStamp,last:e.clientX,v:0,moved:false};
  target=position;
});
deck.addEventListener('pointermove',e=>{
  const d=pointer;if(!d||d.id!==e.pointerId)return;
  const dx=e.clientX-d.x;
  if(!d.moved&&Math.abs(dx)<6)return;
  if(!d.moved){deck.setPointerCapture(d.id);d.moved=true;deck.classList.add('dragging')}
  d.v=(e.clientX-d.last)/Math.max(8,e.timeStamp-d.time);d.time=e.timeStamp;d.last=e.clientX;
  target=d.start-dx/pitch;refresh()
});
function end(e){
  if(!pointer||pointer.id!==e.pointerId)return;
  const d=pointer;pointer=null;deck.classList.remove('dragging');
  blockClick=d.moved;
  if(d.moved){
    const fling=e.timeStamp-d.time<85?limit(-d.v*.44,-1.2,1.2):0;
    const diff=target-d.start;
    target=Math.round(target+fling);
    if(Math.abs(diff)>.15&&target===Math.round(d.start))target+=Math.sign(diff);
  }else target=Math.round(target);
  refresh()
}
deck.addEventListener('pointerup',end);deck.addEventListener('pointercancel',end);
addEventListener('wheel',e=>{
  if(modal.open||e.ctrlKey||e.metaKey)return;e.preventDefault();
  const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
  const factor=e.deltaMode===1?40:e.deltaMode===2?180:1;
  const impulse=delta*factor;
  target+=Math.abs(impulse)>=90?Math.sign(impulse):impulse/165;
  clearTimeout(wheelTimer);
  wheelTimer=setTimeout(()=>{target=Math.round(target);refresh()},145);refresh()
},{passive:false});
$('.prev').onclick=()=>step(-1);$('.next').onclick=()=>step(1);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()});
canvas.addEventListener('webglcontextrestored',()=>{init();resize()});
addEventListener('resize',()=>{resize();refresh()});
document.addEventListener('visibilitychange',refresh);
reduce.addEventListener('change',refresh);
let active=-1,photo=0,sequence=[],savedTitle=document.title;
const go=hash=>{if(location.hash!=='#'+hash)location.hash=hash};
function closePanel(){
  if(location.protocol==='file:'){location.hash='';return}
  history.replaceState(null,'',location.pathname+location.search);route()
}
function renderPhoto(delta=0){
  photo=mod(photo+delta,sequence.length);
  const [key,alt]=sequence[photo],el=$('#photo');
  el.src=img(key);el.alt=alt;
  document.querySelectorAll('.thumb').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===photo)));
}
const linkButton=(hash,text)=>'<a class="action" href="#'+hash+'">'+text+icon('out')+'</a>';
function project(i){
  const p=projects[i];
  if(galleryScope!=='all'&&tradeOf(p)!==galleryScope)galleryScope='all';
  const rows=inGroup(galleryScope);
  active=i;position=target=i;updateTitle(i);
  sequence=[[p.id,p.alt],...p.more||[]];photo=0;
  document.title=p.name+' | Артур Хамеев';
  panel.innerHTML='<article class="story"><figure class="scene"><img id="photo" alt="">'+
    (sequence.length>1?'<div class="thumbs">'+sequence.map(([id,alt],j)=>'<button class="thumb" aria-label="Фото '+(j+1)+' из '+sequence.length+'"><img alt="" src="'+img(id)+'"></button>').join('')+'</div>':'')+
    '</figure><div class="copy"><div class="kicker">'+meta(p)+'</div><h2 id="modalTitle">'+p.name+'</h2><p>'+p.text+'</p><a class="projectType" href="#'+tradeOf(p)+'">'+(tradeOf(p)==='wood'?'Дерево и металл · Татарстан':'Архитектурный бетон · Россия')+icon('out')+'</a>'+
    linkButton('contact','Обсудить проект')+'<div class="advance"><button class="under" id="further">Следующий проект '+icon('arrow')+'</button><span>'+pad(rows.indexOf(p))+' / '+rows.length+'</span></div></div></article>';
  renderPhoto();
  document.querySelectorAll('.thumb').forEach((b,j)=>b.onclick=()=>renderPhoto(j-photo));
  $('#further').onclick=()=>go(nearby(i,1));
  blip(535);
}
const woodIds=new Set(['serova','baumann','kazanka','frame','kamal']);
const tradeOf=p=>woodIds.has(p.id)?'wood':'concrete';
const portfolioGroups={
  all:{title:'Все проекты',tab:'Все',description:'Выберите направление или откройте проект, чтобы посмотреть детали.'},
  concrete:{title:'Архитектурный бетон',tab:'Бетон',description:'Скамьи, вазоны, урны и изделия по чертежам. Рассмотрю поставку по России. Стоимость и срок доставки уточню по адресу объекта.'},
  wood:{title:'Дерево и металл',tab:'Дерево и металл',description:'Работаем в Татарстане. Делаем фасады, настилы и ограждения из дерева и древесно-полимерного композита (ДПК). Монтируем навесы и стальные каркасы.'}
};
let galleryScope='all';
const inGroup=key=>projects.filter(p=>key==='all'||tradeOf(p)===key);
function nearby(i,delta){
 const p=projects[i],rows=inGroup(galleryScope),k=rows.indexOf(p);
 return rows[mod(k+delta,rows.length)].id
}
function all(group='all'){
  galleryScope=group;
  const spec=portfolioGroups[group],list=inGroup(group);
  document.title=spec.title+' | Артур Хамеев';
  const pages=Object.entries(portfolioGroups).map(([k,info])=>'<a href="#'+k+'"'+(group===k?' aria-current="page"':'')+'>'+info.tab+' <span>'+inGroup(k).length+'</span></a>').join('');
  panel.innerHTML='<section class="gallery"><h2 id="modalTitle">'+spec.title+' <sup>'+list.length+'</sup></h2>'+
    '<nav class="directions" aria-label="Выбор работ">'+pages+'</nav>'+
    '<div class="projectLead"><p>'+spec.description+'</p><a class="under" href="#contact">Обсудить объект '+icon('out')+'</a></div>'+
    '<div class="collection">'+list.map(p=>
    '<a class="entry" href="#'+p.id+'"><figure><img loading="lazy" src="'+img(p.id)+'" alt="'+p.alt+'"></figure><strong>'+p.name+'</strong><small>'+p.city+' · '+p.type+'</small></a>').join('')+'</div></section>';
}
function about(){
  panel.innerHTML=`<article class="story bio">
    <figure><img src="${img('artur')}" alt="Артур Хамеев"></figure>
    <div class="copy"><h2 id="modalTitle">Артур Хамеев</h2>
    <p>Помогаю подобрать изделия и материалы для дворов, парков и набережных. Соберу предложение по вашему эскизу или ведомости и согласую с партнёрами цену и сроки.</p>
    <p><a class="serviceLink" href="#concrete">Архитектурный бетон</a>. Скамьи, урны, кашпо и изделия по чертежам. Возможность и стоимость доставки по России уточню по адресу.</p>
    <p><a class="serviceLink" href="#wood">Дерево и металл</a>. В Татарстане делаем террасы, фасады и ограждения из дерева и ДПК. Монтируем навесы и каркасы.</p>
    ${linkButton('contact','Связаться со мной')}
    <div class="refs"><a href="assets/artur-khameev.pdf" target="_blank" rel="noopener">Презентация PDF ${icon('down')}</a>
    <a href="https://www.99mpa.com/catalog.html" target="_blank" rel="noopener noreferrer">Каталог изделий ${icon('out')}</a>
    <a href="https://www.99mpa.com/portfolio.html" target="_blank" rel="noopener noreferrer">Архитектурный бетон ${icon('out')}</a>
    <a href="https://stroigradkzn.ru/" target="_blank" rel="noopener noreferrer">Сайт партнёра по дереву и ДПК ${icon('out')}</a></div></div></article>`;
}
function contact(){
  panel.innerHTML=`<section class="contactPage"><img src="${img('artur')}" alt="Артур Хамеев">
    <h2 id="modalTitle">Артур Хамеев</h2><p>Напишите, где находится объект, что нужно сделать и к какому сроку. Если есть эскиз или ведомость, приложите их к сообщению.</p>
    <div class="phone"><a href="tel:+79177636603">+7 917 763-66-03</a><button id="copyPhone" aria-label="Скопировать номер">${icon('copy')}</button></div>
    <div id="copied" role="status"></div>
    <a class="action" href="https://wa.me/79177636603" target="_blank" rel="noopener noreferrer">Написать в WhatsApp ${icon('out')}</a>
    <a class="under" href="#about">Обо мне и каталог</a></section>`;
  $('#copyPhone').onclick=async()=>{try{await navigator.clipboard.writeText('+79177636603');$('#copied').textContent='Номер скопирован'}
  catch{const r=document.createRange();r.selectNodeContents($('.phone a'));const s=getSelection();s.removeAllRanges();s.addRange(r);$('#copied').textContent='Номер выделен для копирования'}};
}
function route(){
  document.title=savedTitle;
  const hash=location.hash.slice(1),i=projects.findIndex(p=>p.id===hash);
  const grouped=Object.hasOwn(portfolioGroups,hash);
  const fn=grouped?()=>all(hash):({about,contact})[hash];
  active=-1;clearTimeout(wheelTimer);hover=-1;
  if(i<0&&!grouped&&!['about','contact'].includes(hash)){
    galleryScope='all';
    if(modal.open){modal.close();panel.replaceChildren()}
    for(const a of buttons)a.shown=false;
    target=Math.round(target);refresh();return;
  }
  $('#back').hidden=i<0;
  if(i>=0&&galleryScope!=='all'&&tradeOf(projects[i])!==galleryScope)galleryScope='all';
  $('#back').innerHTML=icon('arrow','flip')+portfolioGroups[galleryScope].title;
  if(i>=0)project(i);else fn();
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;$('#dismiss').focus({preventScroll:true});
}
$('#dismiss').onclick=closePanel;
$('#back').onclick=()=>go(galleryScope);
modal.addEventListener('cancel',e=>{e.preventDefault();closePanel()});
addEventListener('hashchange',route);
addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey)return;
  const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
  if(d){
    if(modal.open){if(active>=0){e.preventDefault();go(nearby(active,d))}}
    else{e.preventDefault();step(d)}
  }else if(!modal.open&&e.key==='Enter'&&document.activeElement===document.body)go(projects[index].id);
});
init();resize();updateTitle(0);route();
document.fonts.ready.then(()=>{fit();refresh()});
