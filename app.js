const slides=[
['page-visuals','Визуальные модули','Откройте меню правым Shift. Найдите эффект через Ctrl+F, выберите цвет и добавьте модуль в избранное.'],
['arrange','Редактор HUD','Перетаскивайте панели и меняйте их размер колесом мыши. Стрелки помогают выровнять элементы с точностью до одного шага.'],
['bindings','Управление клавишами','Схема клавиатуры и мыши показывает свободные кнопки, назначения игры и конфликтующие привязки. Откройте её через Ctrl+K в меню.'],
['pinger','Защита инструментов','Выберите кирку по значку и укажите остаток прочности. Pinger заблокирует добычу при достижении порога. После ремонта можно продолжать.'],
['playeresp','Подсветка игроков','Меняйте рамку, размер метки и дальность детализации. Предпросмотр справа показывает результат до выхода из настроек.'],
['events','События и шахты','Уведомления из чата собираются в одном журнале. Выберите координаты рядом с таймером, чтобы построить маршрут. На снимке показаны тестовые события.'],
['boost','Плавность игры','Задайте целевую частоту кадров или выберите готовый профиль. Сравните результаты во встроенном тесте длительностью 20 секунд.']
];
const $=s=>document.querySelector(s),tabs=[...document.querySelectorAll('.tabs button')],modal=$('dialog');
let selected=0;
function show(i){
 selected=(i+slides.length)%slides.length;
 const [file,title,desc]=slides[selected];
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===selected));
 $('#shot').src='assets/'+file+'.png'; $('#shot').alt=title; $('#name').textContent=title;$('#desc').textContent=desc;
 $('#page').textContent=String(selected+1).padStart(2,'0')+' / 07';
 const shot=$('#shot');shot.classList.remove('reveal');void shot.offsetWidth;shot.classList.add('reveal');if(modal.open)full();
}
function full(){$('dialog img').src=$('#shot').src;$('dialog img').alt=$('#shot').alt;if(!modal.open)modal.showModal()}
tabs.forEach((b,i)=>b.onclick=()=>show(i));
document.querySelectorAll('.steps button').forEach((b,i)=>b.onclick=()=>show(selected+(i?1:-1)));
$('#enlarge').onclick=full;modal.onclick=()=>modal.close();
document.addEventListener('keydown',e=>{if((modal.open||tabs.includes(e.target))&&['ArrowRight','ArrowLeft'].includes(e.key)){show(selected+(e.key==='ArrowRight'?1:-1));if(!modal.open)tabs[selected].focus()}});

const demo=$('#demo'),scene=$('.scene');
function updateScene(){
 const meters=+$('#range').value,hp=+$('#health').value;
 scene.dataset.box=demo.elements.box.value;
 scene.classList.toggle('ghost',$('#ghost').checked);
 scene.style.setProperty('--scale',Math.min(1.1,Math.sqrt(12/meters)));
 scene.style.setProperty('--life',hp*5+'%');
 $('#readout').textContent=$('#meters').value=meters+' м';
 $('#points').value=hp+' HP';
 $('.tag b').textContent='♥ '+hp;
}
demo.addEventListener('input',updateScene);
demo.addEventListener('reset',()=>requestAnimationFrame(updateScene));
updateScene();
let touch;
$('#shot').addEventListener('touchstart',e=>{touch=e.touches[0].clientX},{passive:true});
$('#shot').addEventListener('touchend',e=>{
 const delta=e.changedTouches[0].clientX-touch;
 if(Math.abs(delta)>60)show(selected+(delta<0?1:-1));
},{passive:true});
const sky=$('canvas'),g=sky.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)');
const stars=Array.from({length:120},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);
let visible=false,frame=0,last=0;
function paint(time){
 frame=0;if(motion.matches||!visible||document.hidden)return;
 if(time-last>32){
 last=time;g.clearRect(0,0,sky.width,sky.height);g.fillStyle='white';
 for(const [x,y,a,v] of stars){
 const dx=(x+time*.000001*(1+v))%1;
 g.globalAlpha=(.5+.5*Math.sin(a*80+time*.0009))*.68;g.fillRect(dx*sky.width,y*sky.height*.79,1+a,1+a);
 }}
 start()
}
function start(){if(!frame)frame=requestAnimationFrame(paint)}
new ResizeObserver(()=>{sky.width=sky.clientWidth;sky.height=sky.clientHeight;start()}).observe(sky);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;start()}).observe(sky);
motion.addEventListener('change',()=>{g.clearRect(0,0,sky.width,sky.height);start()});document.addEventListener('visibilitychange',start);