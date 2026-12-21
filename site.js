'use strict';
const projects=[
  {
    id:'serova', name:'Бульвар Серова', city:'Казань', type:'Зона отдыха и стенд', focus:.48,
    wood:'serova', concrete:'serova-guide',
    work:'Под круглыми навесами устроили зону отдыха. Деревянные детали обработали, подогнали по месту и закрепили на основании.',
    detail:'Для бульвара изготовили информационный стенд. На наклонной плите из светлого бетона закрепили латунную панель с гравировкой об истории Казани.',
    estimate:'Для зоны отдыха я учту площадь настила, форму скамеек и готовность основания. Для стенда отдельно рассчитаю бетонную часть, панель и гравировку.',
    photos:[
      ['serova','Скамьи и деревянный настил под круглыми навесами'],
      ['serova-guide','Латунная панель с гравировкой на бетонном стенде'],
      ['serova-profile','Наклонная плита стенда и бетонные опоры']
    ]
  },
  {
    id:'bolgar', name:'Парк в Болгаре', city:'Болгар', type:'Арки и мощение', focus:.48, year:2025,
    concrete:'bolgar',
    work:'У входа в парк установили стрельчатые арки из светлого бетона. Орнамент отлили вместе с арками. В центре композиции рисунок продолжается в ажурной решётке.',
    detail:'В мощение встроили историческую карту с названиями улиц и кварталов. Для беседок изготовили бетонные основания и рельефные панели, к которым примыкают деревянные детали.',
    estimate:'Для похожих арок я уточню размеры проёмов, рисунок рельефа и способ крепления решёток. Для карты отдельно посчитаю плиты по схеме раскладки.',
    photos:[
      ['bolgar','Рельефный орнамент и ажурная вставка в центральной арке'],
      ['bolgar-map','Фрагмент исторической карты в мощении парка'],
      ['bolgar-pavilion','Бетонные основания беседок и деревянные сиденья'],
      ['bolgar-arches','Арки со стороны прогулочной дорожки'],
      ['bolgar-park','Входная композиция с металлическими решётками']
    ]
  },
  {
    id:'baumann', name:'Улица Баумана', city:'Казань', type:'Сиденья из лиственницы', focus:.48,
    wood:'baumann',
    work:'На пешеходной улице места для отдыха устроили прямо вокруг клумб и деревьев. Для скамеек изготовили сиденья из лиственницы, обработали древесину и закрепили планки на месте.',
    detail:'Вдоль прямых бортов клумбы идут узкие сиденья. У дерева скамья шире, а со стороны ствола у неё есть спинка.',
    estimate:'Сначала я уточню периметр клумбы, ширину сиденья и участки, где нужна спинка. Если основание уже есть, проверю, как к нему закрепить планки.',
    photos:[
      ['baumann','Сиденья из лиственницы вдоль бортов клумбы'],
      ['baumann-tree','Широкая скамья со спинкой вокруг дерева'],
      ['baumann-guard','Сиденье по периметру металлического ограждения']
    ]
  },
  {
    id:'avtory', name:'ЖК «Авторы»', city:'Казань', type:'Мебель из терраццо', focus:.39, year:2026,
    concrete:'avtory',
    work:'Для двора изготовили два пуфа в форме песочных часов, низкий круглый столик и изогнутую барную стойку. У всей мебели тёмная основа, а на рабочих поверхностях виден рисунок камня.',
    detail:'В столешницу стойки добавили четыре вида цветного мрамора. После шлифовки и полировки на чёрном фоне проступили светлые, серые, розовые и изумрудные вкрапления.',
    estimate:'Я подберу оттенок основы и мраморную крошку. Для расчёта важны длина и изгиб столешницы, количество предметов и площадь полировки.',
    photos:[
      ['avtory','Столик, два пуфа и барная стойка во дворе'],
      ['avtory-counter','Изгиб стойки и полированная столешница до установки']
    ]
  },
  {
    id:'elmay', name:'Парк «Елмай»', city:'Казань', type:'Скамьи и дорожки', focus:.48,
    concrete:'elmay', wood:'elmay-path',
    work:'Вдоль прогулочных дорожек и у павильона поставили скамьи и цилиндрические урны. У них одинаковая светло-серая фактура бетона. У скамеек скруглили торцы основания, а сиденья и спинки сделали из дерева.',
    detail:'Для дорожек в детской песочной зоне выбрали палубную доску из сибирской лиственницы сорта AB. Доски закрепили саморезами, а на стыке с брусчаткой подрезали по изгибу дорожки.',
    estimate:'Для мебели я посчитаю количество скамеек и урн по зонам. Для дорожек учту площадь, изгибы, основание и длину стыков с другими покрытиями.',
    photos:[
      ['elmay','Скамья с деревянной спинкой и бетонная урна у павильона'],
      ['elmay-path','Изгиб деревянной дорожки в детской зоне'],
      ['elmay-boardwalk','Край настила на стыке с мощением'],
      ['elmay-play','Переход с деревянной дорожки на игровую площадку']
    ]
  },
  {
    id:'kukmor', name:'Сквер у библиотеки', city:'Кукмор', type:'Площадка из бетона', focus:.49, year:2026,
    concrete:'kukmor',
    work:'Для сквера у центральной библиотеки изготовили квадратные плиты двух цветов. При укладке светлые и терракотовые плиты чередовали, как клетки шахматной доски.',
    detail:'На площадке расставили бетонные кольца, кубы и фигуры с наклонными гранями. Для фигур выбрали те же два оттенка, что и для плит. На боковых гранях видны зёрна камня.',
    estimate:'Я посчитаю плиты по схеме укладки, а объёмные элементы по форме и количеству. Для выбора толщины плит уточню основание и нагрузку на покрытие.',
    photos:[
      ['kukmor','Вид на площадку у библиотеки и шахматную раскладку плит'],
      ['kukmor-paving','Кольца, кубы и наклонные грани на двухцветном покрытии']
    ]
  },
  {
    id:'luzhniki', name:'«Лужники»', city:'Москва', type:'Вазоны для деревьев', focus:.58, year:2026,
    concrete:'luzhniki',
    work:'Для площади у стадиона изготовили 12 бетонных вазонов под деревья. Размеры каждого вазона составляют 1,2 × 1,2 × 1,2 м. Один вазон весит 1,5 тонны. Общая масса партии составила 18 тонн.',
    detail:'У вазонов широкий скруглённый борт, а основание немного уже верхней части. Бетон отшлифовали, чтобы на поверхности стали видны мелкие зёрна камня.',
    estimate:'Для крупного вазона я уточню размер корневого кома и место установки. При расчёте доставки учту массу партии, подъезд грузовой машины и условия разгрузки.',
    photos:[
      ['luzhniki','Вазоны с деревьями на площади перед стадионом'],
      ['luzhniki-edge','Скруглённый борт и мелкие зёрна камня на поверхности'],
      ['luzhniki-yard','Готовые вазоны на поддонах перед отгрузкой']
    ]
  },
  {
    id:'kazanka', name:'Берег Казанки', city:'Казань', type:'Скамьи у воды', focus:.5, year:2025,
    concrete:'kazanka-bench',
    work:'У храма-памятника на Казанке оборудовали места для отдыха у воды. Для берега изготовили длинные скамьи и отдельные компактные сиденья из архитектурного бетона.',
    detail:'Длинные скамьи развернули вдоль берега. Деревянный настил уже бетонной плиты, поэтому у торцов остаются открытые участки светлого бетона.',
    estimate:'Я подберу длину скамеек и число отдельных мест с учётом ширины дорожки. Для расчёта уточню материал настила и путь доставки до самой набережной.',
    photos:[
      ['kazanka-bench','Скамья с деревянным настилом на берегу Казанки'],
      ['kazanka-view','Подход к храму-памятнику со стороны набережной']
    ]
  },
  {
    id:'kaban', name:'Набережная Кабана', city:'Казань', type:'Ступени и ограждения', focus:.5,
    wood:'kaban',
    work:'На набережной озера Кабан смонтировали металлический каркас для дорожек, ступеней и смотровой площадки. Поверх него уложили доски из сибирской лиственницы.',
    detail:'На смотровой площадке деревом обшили боковые поверхности. В ограждение над деревянной частью установили стеклянную панель, через которую видно озеро.',
    estimate:'Я отдельно посчитаю каркас, настил и ограждение. На стоимость влияют перепад высот, число ступеней, площадь обшивки и длина стеклянных секций.',
    photos:[
      ['kaban','Широкие ступени из сибирской лиственницы у озера'],
      ['kaban-platform','Опоры и обшивка смотровой площадки со стороны воды'],
      ['kaban-fence','Стеклянная секция ограждения и диагональная обшивка']
    ]
  },
  {
    id:'kamashevo', name:'Парк «Камашево»', city:'Менделеевск', type:'Скамьи вдоль аллеи', focus:.5, year:2025,
    concrete:'kamashevo',
    work:'Во время второго этапа благоустройства парка у спортивной площадки установили прямые скамьи без спинок. На серых бетонных основаниях закрепили деревянные сиденья.',
    detail:'Скамьи расставили между деревьями вдоль дорожки. Между соседними скамьями оставили проходы к спортивной площадке.',
    estimate:'Я подберу длину секций и расстояния между ними по плану аллеи. В расчёте учту число скамеек, отделку дерева и возможность подъезда к месту установки.',
    photos:[
      ['kamashevo','Прямые скамьи рядом со спортивной площадкой'],
      ['kamashevo-alley','Расположение скамеек вдоль аллеи и фонарей']
    ]
  },
  {
    id:'leninogorsk', name:'Парк в Лениногорске', city:'Лениногорск', type:'Модульные скамьи', focus:.34, year:2026,
    concrete:'leninogorsk',
    work:'Длинные скамьи вдоль парковой дорожки собрали из отдельных бетонных секций. Каждую секцию поставили вплотную к соседней. Так получился непрерывный ряд сидений без спинок.',
    detail:'Для скамеек и декоративных деталей опор навеса выбрали один терракотовый оттенок бетона. Верхняя плита сиденья немного выступает над основанием по всей длине скамьи.',
    estimate:'Я разложу общую длину скамьи на секции и уточню места стыков. Отдельно подберу оттенок бетона и посчитаю декоративные детали для опор.',
    photos:[
      ['leninogorsk','Стыки терракотовых секций вдоль парковой дорожки']
    ]
  },
  {
    id:'wave', name:'«Новая волна»', city:'Казань', type:'Мебель для площадки', focus:.52, year:2025,
    concrete:'wave',
    work:'Для концертной площадки конкурса изготовили 30 скамеек и 30 урн. Скамейки с урнами расставили вдоль прогулочных маршрутов и перед концертной площадкой.',
    detail:'У скамеек бетонные основания, а на сиденьях и спинках закреплены деревянные планки. В каждую цилиндрическую урну установили металлический вкладыш.',
    estimate:'Для площадки я уточню количество мест, состав комплекта и дату открытия. Отдельно согласую график поставки и время, когда на территорию может заехать машина.',
    photos:[
      ['wave','Ряд скамеек на территории конкурса'],
      ['wave-seats','Скамья и цилиндрическая урна перед концертной площадкой'],
      ['wave-detail','Деревянные планки на спинке и бетонное основание']
    ]
  },
  {
    id:'kamal', name:'Театр Камала', city:'Казань', type:'Дорожки и скамьи', focus:.5,
    wood:'kamal', concrete:'kamal-bench',
    work:'У нового здания театра Камала проложили пешеходные дорожки над водой. Для настила изготовили доски из лиственницы. При монтаже их подогнали друг к другу, выровняли и закрепили на основании.',
    detail:'Для детского парка рядом с театром изготовили скамьи из архитектурного бетона с деревянными сиденьями. На площадке есть отдельные скамьи и длинные секции со спинками.',
    estimate:'Для дорожек я уточню ширину маршрута, длину настила и состояние основания. Для парка отдельно посчитаю секции скамеек и участки со спинками.',
    photos:[
      ['kamal','Дорожки над водой у нового здания театра'],
      ['kamal-bench','Скамья с деревянным сиденьем в детском парке'],
      ['kamal-park','Длинные секции со спинками у детской площадки']
    ]
  }
];
const $=s=>document.querySelector(s), icon=(name,cl='')=>'<svg aria-hidden="true" class="'+cl+'"><use href="#'+name+'"/></svg>';
const img=id=>'assets/images/'+id+'.webp', N=projects.length, pad=i=>String(i+1).padStart(2,'0');
const deck=$('#deck'), modal=$('#modal'),panel=$('#panel'),canvas=$('#lens'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const mod=(x,n)=>((x%n)+n)%n, wrap=x=>mod(x+N/2,N)-N/2;
const limit=(v,l,h)=>Math.min(Math.max(v,l),h);
const smooth=(v,a,b)=>{const t=limit((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const meta=p=>icon('pin')+'<span>'+p.city+'</span><i></i><span>'+p.type+'</span>';
let pointer=null, position=0,target=0,index=-1,hover=-1,raf,previous=0,started=performance.now(),lastPaint=0;
let w,h,pitch,cardWidth,compact,renderer=null,lastSound=-Infinity,ctx,sound=true,wheelTimer;
const buttons=projects.map((p,i)=>{
  const button=document.createElement('button');button.className='tile';button.hidden=true;
  button.setAttribute('aria-label','Открыть проект. '+p.name+', '+p.city);
  button.innerHTML='<span class="label"><span>'+pad(i)+'</span>'+p.name+'</span><span class="backup"><img alt="" draggable="false" src="'+img(p.photos[0][0])+'" style="object-position:'+p.focus*100+'% center"></span><span class="focus-plus">'+icon('plus')+'</span>';
  const image=button.querySelector('img');image.fetchPriority=Math.abs(wrap(i))<=1?'high':(Math.abs(wrap(i))>2?'low':'auto');
  button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!pointer){hover=i;refresh()}});
  button.addEventListener('pointerleave',()=>{if(hover===i){hover=-1;refresh()}});
  button.addEventListener('click',e=>{if(e.detail===0||!blockClick)location.hash=p.id});
  deck.append(button);
  const item={button,label:button.firstElementChild,img:image,focus:p.focus,index:i,hover:0,shown:false,progress:0};
  image.addEventListener('load',()=>{item.birth=performance.now();refresh()});
  return item;
});
const soundButton=$('.sound');
let pendingTick=null;
function playPending(){
  if(!pendingTick||ctx?.state!=='running')return;
  const {frequency,time}=pendingTick;
  pendingTick=null;
  if(sound&&performance.now()-time<700)blip(frequency);
}
function enableAudio(){
  if(!sound||ctx?.state==='running')return;
  try{
    if(!ctx||ctx.state==='closed'){
      ctx=new (window.AudioContext||window.webkitAudioContext)();
      ctx.onstatechange=playPending;
    }
    if(ctx.state==='running')playPending();
    else ctx.resume().then(playPending).catch(()=>{});
  }catch{sound=false;soundButton.hidden=true}
}
function blip(f=680){
  if(!sound||document.hidden)return;
  if(ctx?.state!=='running'){
    if(ctx||pointer)pendingTick={frequency:f,time:performance.now()};
    return;
  }
  pendingTick=null;
  const osc=ctx.createOscillator(),gain=ctx.createGain(),now=ctx.currentTime;
  osc.frequency.value=f;osc.type='sine';gain.gain.setValueAtTime(.035,now);gain.gain.exponentialRampToValueAtTime(.0001,now+.067);
  osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(now+.07);
}
// Start audio on a gesture. Touch browsers can defer playback until the finger lifts.
function unlockAudio(e){
  if(!sound||soundButton.contains(e.target))return;
  if(e.type==='pointerup'&&pointer?.moved&&pendingTick)pendingTick.time=performance.now();
  enableAudio();
}
for(const type of ['pointerdown','pointerup','touchend','keydown','click']){
  document.addEventListener(type,unlockAudio,{capture:true,passive:true});
}
soundButton.onclick=()=>{
  sound=!sound;pendingTick=null;
  const label=sound?'Выключить звук':'Включить звук';
  soundButton.setAttribute('aria-pressed',String(sound));
  soundButton.setAttribute('aria-label',label);
  soundButton.title=label;soundButton.querySelector('span').textContent=label;
  if(sound){enableAudio();blip()}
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
  if(!ctx)enableAudio();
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
const portfolioGroups={
  all:{title:'Все проекты',tab:'Все',description:'В каждом проекте можно рассмотреть детали и узнать, от чего зависит стоимость. На бульваре Серова, в парке «Елмай» и у театра Камала есть работы по обоим направлениям.'},
  concrete:{title:'Архитектурный бетон',tab:'Бетон',description:'Скамьи, столы, урны, вазоны, мощение и изделия по чертежам. Для объектов по России уточню возможность поставки, стоимость и срок доставки по адресу.'},
  wood:{title:'Дерево и металл',tab:'Дерево и металл',description:'В Татарстане организую изготовление и монтаж настилов, скамеек, ступеней и ограждений. Для настила подберу древесину или доску из древесно-полимерного композита (ДПК).'}
};
let galleryScope='all';
const inGroup=key=>projects.filter(p=>key==='all'||p[key]);
const storyPath=(p,group)=>group==='all'?p.id:group+'/'+p.id;
const coverOf=(p,group)=>p.photos.find(([key])=>key===p[group])||p.photos[0];
const previewTypes={
  serova:{concrete:'Стенд с гравировкой',wood:'Зона отдыха под навесами'},
  elmay:{concrete:'Скамьи и урны',wood:'Дорожки из лиственницы'},
  kamal:{concrete:'Скамьи в детском парке',wood:'Настил над водой'}
};
function nearby(i,delta){
  const rows=inGroup(galleryScope),k=rows.indexOf(projects[i]);
  return storyPath(rows[mod(k+delta,rows.length)],galleryScope)
}
function renderPhoto(delta=0){
  photo=mod(photo+delta,sequence.length);
  const [key,alt]=sequence[photo],el=$('#photo');
  el.src=img(key);el.alt=alt;
  $('#caption').textContent=alt;
  document.querySelectorAll('.thumb').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===photo)));
}
const linkButton=(hash,text)=>'<a class="action" href="#'+hash+'">'+text+icon('out')+'</a>';
async function copyValue(value,status,success){
  try{
    await navigator.clipboard.writeText(value);
    status.textContent=success;
  }catch{
    const input=document.createElement(value.includes('\n')?'textarea':'input');
    input.readOnly=true;input.className='copyFallback';input.value=value;
    status.replaceChildren('Скопируйте выделенный текст',input);
    input.focus();input.select();input.setSelectionRange(0,value.length);
  }
}
function project(i){
  const p=projects[i],rows=inGroup(galleryScope),lead=coverOf(p,galleryScope);
  active=i;position=target=i;updateTitle(i);
  sequence=[lead,...p.photos.filter(pair=>pair!==lead)];photo=0;
  const reversed=lead!==p.photos[0],type=previewTypes[p.id]?.[galleryScope]||p.type;
  const body=reversed?[p.detail,p.work]:[p.work,p.detail];
  const groups=['concrete','wood'].filter(key=>p[key]);
  const tags=groups.map(key=>'<a class="projectType" href="#'+key+'">'+portfolioGroups[key].title+icon('out')+'</a>').join('');
  const pictures=sequence.map(([id,alt],j)=>'<button class="thumb" aria-label="Фото '+(j+1)+' из '+sequence.length+'. '+alt+'"><img alt="" src="'+img(id)+'"></button>').join('');
  document.title=p.name+' | Артур Хамеев';
  panel.innerHTML=`<article class="story project">
    <figure class="scene"><img id="photo" alt="">
      ${sequence.length>1?'<div class="thumbs" role="group" aria-label="Фотографии объекта">'+pictures+'</div>':''}
      <figcaption id="caption" aria-live="polite"></figcaption>
    </figure>
    <div class="copy">
      <div class="kicker">${meta({...p,type})}${p.year?'<i></i><span>'+p.year+'</span>':''}</div>
      <h2 id="modalTitle">${p.name}</h2>
      <p>${body[0]}</p><p>${body[1]}</p>
      <details class="estimate"><summary>От чего зависит стоимость ${icon('plus')}</summary><p>${p.estimate}</p></details>
      <div class="related">${tags}<a class="projectType" href="#catalog${groups.length===1?'/'+groups[0]:galleryScope==='all'?'':'/'+galleryScope}">Каталог ${icon('book')}</a></div>
      <div class="storyActions">${linkButton('contact','Обсудить проект')}
      <button id="copyProject" class="under">${icon('copy')}Скопировать ссылку</button></div>
      <div class="status" id="linkStatus" role="status"></div>
      <div class="advance"><button class="under" id="further">Следующий проект ${icon('arrow')}</button><span>${pad(rows.indexOf(p))} / ${rows.length}</span></div>
    </div></article>`;
  renderPhoto();
  document.querySelectorAll('.thumb').forEach((b,j)=>b.onclick=()=>renderPhoto(j-photo));
  $('#further').onclick=()=>go(nearby(i,1));
  $('#copyProject').onclick=()=>copyValue('https://djhamkzn.github.io/artur-urban/#'+storyPath(p,galleryScope),$('#linkStatus'),'Ссылка на проект скопирована');
  blip(535);
}
function all(group='all'){
  galleryScope=group;
  const spec=portfolioGroups[group],list=inGroup(group);
  document.title=spec.title+' | Артур Хамеев';
  const pages=Object.entries(portfolioGroups).map(([k,info])=>'<a href="#'+k+'"'+(group===k?' aria-current="page"':'')+'>'+info.tab+' <span>'+inGroup(k).length+'</span></a>').join('');
  panel.innerHTML='<section class="gallery"><h2 id="modalTitle">'+spec.title+' <sup>'+list.length+'</sup></h2>'+
    '<nav class="directions" aria-label="Выбор работ">'+pages+'</nav>'+
    '<div class="projectLead"><p>'+spec.description+'</p><div class="leadLinks"><a class="under" href="#catalog'+(group==='all'?'':'/'+group)+'">'+icon('book')+'Каталог</a><a class="under" href="#contact">Обсудить объект '+icon('out')+'</a></div></div>'+
    '<div class="collection">'+list.map(p=>{
      const [key,alt]=coverOf(p,group),label=previewTypes[p.id]?.[group]||p.type;
      return '<a class="entry" href="#'+storyPath(p,group)+'"><figure><img loading="lazy" src="'+img(key)+'" alt="'+alt+'"></figure><strong>'+p.name+'</strong><small>'+p.city+' · '+label+'</small></a>';
    }).join('')+'</div></section>';
}
function about(){
  document.title='Обо мне | Артур Хамеев';
  panel.innerHTML=`<article class="story bio">
    <figure><img src="${img('artur')}" alt="Артур Хамеев"></figure>
    <div class="copy"><h2 id="modalTitle">Артур Хамеев</h2>
    <p>Занимаюсь благоустройством дворов, парков и набережных. Подбираю изделия и материалы, считаю стоимость и согласую сроки. Со мной можно обсудить и одну скамью, и комплект для целого парка.</p>
    <p><a class="serviceLink" href="#concrete">Архитектурный бетон</a>. Подберу скамьи, столы, урны и вазоны или рассчитаю изделия по чертежам. Для доставки по России уточню маршрут и стоимость.</p>
    <p><a class="serviceLink" href="#wood">Дерево и металл</a>. В Татарстане организую изготовление и монтаж настилов, ступеней, навесов и ограждений.</p>
    <details class="estimate"><summary>Как я готовлю предложение ${icon('plus')}</summary><p>Сначала уточню, где находится объект, что нужно сделать и к какому сроку. Подберу изделия, согласую с вами размеры и материалы. В предложении отдельно укажу стоимость изделий, доставки и монтажа, если он нужен.</p></details>
    ${linkButton('contact','Связаться со мной')}
    <div class="refs"><a href="#all">Все проекты ${icon('grid')}</a>
    <a href="#catalog">Каталог ${icon('book')}</a>
    <a href="assets/artur-khameev.pdf?v=4" target="_blank" rel="noopener">Презентация PDF ${icon('down')}</a></div></div></article>`;
}
const phoneNumber='+79178636603';
function contact(){
  document.title='Связаться со мной | Артур Хамеев';
  panel.innerHTML=`<section class="contactPage">
    <img src="${img('artur')}" alt="Артур Хамеев">
    <h2 id="modalTitle">Артур Хамеев</h2>
    <p>Обсудим ваш объект. Подскажу, какие изделия подойдут и от чего зависят цена и сроки.</p>
    <div class="contactList">
      <a href="tel:${phoneNumber}"><span>Телефон</span><strong>+7 917 863-66-03</strong>${icon('out')}</a>
      <button id="copyPhone" aria-label="Скопировать номер для MAX" aria-describedby="maxHelp"><span>MAX</span><strong>Скопировать номер</strong>${icon('copy')}</button>
      <a href="https://t.me/artur_ham" target="_blank" rel="noopener noreferrer"><span>Telegram</span><strong>@artur_ham</strong>${icon('out')}</a>
    </div>
    <div id="maxHelp" class="status" role="status">Вставьте номер в поиск MAX и выберите «Найти по номеру».</div>
    </section>`;
  catalog.addRequest();
  $('#copyPhone').onclick=()=>copyValue(phoneNumber,$('#maxHelp'),'Номер скопирован. Вставьте его в поиск MAX и выберите «Найти по номеру».');
}
let returnTo='',previousPage='';
function route(){
  document.title=savedTitle;
  const hash=location.hash.slice(1),match=hash.match(/^(?:(concrete|wood)\/)?([a-z]+)$/);
  const scope=match?.[1]||'all';
  const i=projects.findIndex(p=>p.id===match?.[2]&&(scope==='all'||p[scope]));
  const grouped=Object.hasOwn(portfolioGroups,hash);
  const fn=grouped?()=>all(hash):({about,contact})[hash];
  active=-1;clearTimeout(wheelTimer);hover=-1;
  const catalogView=catalog.enter(hash,previousPage);
  if(!catalogView&&i<0&&!grouped&&!['about','contact'].includes(hash)){
    galleryScope='all';previousPage='';returnTo='';
    if(modal.open){modal.close();panel.replaceChildren()}
    for(const a of buttons)a.shown=false;
    target=Math.round(target);refresh();return;
  }
  if(i>=0)galleryScope=scope;
  if(catalogView)returnTo=catalogView.back;
  else if(i>=0)returnTo=catalog.page(previousPage)==='item'?previousPage:galleryScope;
  else returnTo=hash==='contact'&&previousPage!=='contact'?previousPage:'';
  $('#back').hidden=!returnTo;
  $('#back').innerHTML=icon('arrow','flip')+(catalogView?.label||catalog.backLabel(returnTo)||portfolioGroups[returnTo]?.title||(returnTo==='about'?'Обо мне':'К проекту'));
  previousPage=hash;
  if(i>=0)project(i);else if(!catalogView)fn();
  if(!modal.open)modal.showModal();
  modal.scrollTop=catalogView?.restore||0;if(modal.onscroll)modal.onscroll();$('#dismiss').focus({preventScroll:true});
}
$('#dismiss').onclick=closePanel;
$('#back').onclick=()=>go(returnTo);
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
