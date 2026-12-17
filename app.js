const paths={
home:'M3 4Q8 2 12 5Q16 2 21 4V20Q16 18 12 21Q8 18 3 20ZM12 5V21',
builds:'M3 3L7 4L19 16L16 19L4 7ZM14 20L20 14M18 18L22 22M14 8L18 4L21 3L20 7L16 11M4 14L10 20M9 15L2 22',
atlas:'M2 5L8 2L16 5L22 2V19L16 22L8 19L2 22ZM8 2V19M16 5V22',
breach:'M12 2L20 9L18 17L12 22L4 15L6 7ZM13 6L9 13H14L11 18',
filters:'M2 4H22L14 13V20L10 22V13Z',
tools:'M9 8L13 4A5 5 0 0 1 20 11L16 15M8 9L4 13A5 5 0 0 0 11 20L15 16M8 16L16 8',
checklist:'M9 5H5V22H19V5H15M9 2H15V7H9ZM8 14L11 17L16 11',
search:'M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M16 16L22 22',
sheet:'M4 3H20V21H4ZM4 9H20M4 15H20M10 9V21',
twitch:'M4 2H22V15L16 21H11L7 24V21H2V6ZM11 7V14M17 7V14',
out:'M6 18L19 5M7 5H19V17',close:'M4 4L20 20M20 4L4 20',
play:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M10 8L16 12L10 16Z'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
const $=s=>document.querySelector(s),q=$('input'),main=$('main'),modal=$('dialog')
document.querySelectorAll('[data-icon]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.icon)))
let filter='Все',checked=new Set()
try{checked=new Set(JSON.parse(localStorage.madaraTasks||'[]'))}catch{}
const normalize=s=>s.toLowerCase().replaceAll('ё','е')
function card([title,desc,links=[],pics=[]],page,i,search){
const pic=pics.map(n=>'<button data-img="'+n+'"><img loading="lazy" src="'+n+'.webp" alt="'+title+' — иллюстрация '+(pics.indexOf(n)+1)+'"></button>').join('')
const actions=links.map(([u,t])=>{
let href=urls[u]||u,ext=href.startsWith('https://')
return '<a href="'+(ext?href:'#'+href)+'" '+(ext?'target="_blank" rel="noopener noreferrer"':'')+'>'+t+icon(ext?'out':'home')+'</a>'
}).join('')
let body='<p>'+desc+'</p>'
if(!page&&i>=2&&!search)body='<details><summary>Тактика и таблички</summary>'+body+'</details>'
return '<article>'+(search?'<a href="#'+ids[page]+'">'+sections[page]+'</a>':'')+'<h3>'+icon(page?ids[page]:['play','builds','atlas','breach'][i])+title+'</h3>'+(desc?body:'')+(actions?'<div class="links">'+actions+'</div>':'')+(pic?'<div class="pics">'+pic+'</div>':'')+'</article>'
}
function draw(){
let page=Math.max(0,ids.indexOf(location.hash.slice(1))),s=normalize(q.value.trim()),result='',bar=''
if(page===1&&!s)bar='<div class="chips">'+['Все',video,lv,end].map(t=>'<button class="'+(filter===t?'on':'')+'" data-filter="'+t+'">'+t+'</button>').join('')+'</div>'
pages.forEach((list,p)=>list.forEach((item,i)=>{
if(s){
let hay=normalize([sections[p],item,p===6?tasks:'',item[2]?.map(([n])=>urls[n]?new URL(urls[n]).hostname:'')].join(' '))
if(!s.split(/\s+/).every(w=>hay.includes(w)))return
}else if(p!==page||p===1&&filter!=='Все'&&!item[2].some(([,t])=>normalize(t).includes(normalize(filter))))return
result+=card(item,p,i,s)
}))
if(page===6&&!s)result+='<article><h3 id="count"></h3>'+tasks.map((t,i)=>'<label class="task"><input type="checkbox" value="'+i+'" '+(checked.has(i)?'checked':'')+'>'+t+'</label>').join('')+'<button id="reset">Сбросить отметки</button></article>'
main.innerHTML='<h2>'+(s?'Результаты поиска':['Главные материалы','Стартовые билды','Атлас и стратегии','Разлом в эндгейме','Лут-фильтры','Полезные ресурсы','Чек-лист'][page])+'</h2>'+bar+'<div class="grid">'+(result||'<p>Ничего не найдено. Попробуй другое название.</p>')+'</div>'
if($('#count'))count()
}
function count(){$('#count').textContent='Готово '+checked.size+' из '+tasks.length;try{localStorage.madaraTasks=JSON.stringify([...checked])}catch{}}
function route(){
filter='Все';q.value=''
let page=Math.max(0,ids.indexOf(location.hash.slice(1)))
$('nav div').innerHTML=ids.map((k,i)=>'<a class="'+(i===page?'on':'')+'" href="#'+k+'">'+icon(k)+sections[i]+'</a>').join('')
draw();$('nav .on').scrollIntoView({inline:'center',block:'nearest'});scrollTo(0,page?$('section').offsetHeight+$('header').offsetHeight:0)
}
document.addEventListener('click',e=>{
let a=e.target.closest('a')
if(a&&a.hash&&a.hash===location.hash&&a.origin===location.origin)route()
let b=e.target.closest('button')
if(e.target===modal||b?.closest('dialog'))modal.close()
if(!b)return
if(b.dataset.img){$('dialog img').src=b.firstChild.src;$('dialog img').alt=b.firstChild.alt;modal.showModal()}
if(b.dataset.filter){filter=b.dataset.filter;draw()}
if(b.id==='reset'){checked.clear();draw()}
})
main.onchange=e=>{let i=Number(e.target.value);if(e.target.checked)checked.add(i);else checked.delete(i);count()}
q.oninput=draw;window.onhashchange=route;route()
