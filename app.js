const slides=[
['page-visuals','Визуальные модули','Откройте меню правым Shift. Найдите эффект через Ctrl+F, выберите цвет и добавьте модуль в избранное.'],
['layout','Редактор HUD','Перетаскивайте панели и меняйте их размер колесом мыши. Стрелки помогают выровнять элементы с точностью до одного шага.'],
['bindings','Управление клавишами','Схема клавиатуры и мыши показывает свободные кнопки, назначения игры и конфликтующие привязки. Откройте её через Ctrl+K в меню.'],
['page-pve','Выживание','Соберите комплект для вылазки. Pinger остановит добычу до поломки кирки, а навигатор покажет путь к нужным координатам.'],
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
 const shot=$('#shot');shot.classList.remove('reveal');void shot.offsetWidth;shot.classList.add('reveal');if(modal.open)full();
}
function full(){$('dialog img').src=$('#shot').src;$('dialog img').alt=$('#shot').alt;if(!modal.open)modal.showModal()}
tabs.forEach((b,i)=>b.onclick=()=>show(i));
document.querySelectorAll('.steps button').forEach((b,i)=>b.onclick=()=>show(selected+(i?1:-1)));
$('#enlarge').onclick=full;modal.onclick=()=>modal.close();
document.addEventListener('keydown',e=>{if((modal.open||tabs.includes(e.target))&&['ArrowRight','ArrowLeft'].includes(e.key)){show(selected+(e.key==='ArrowRight'?1:-1));if(!modal.open)tabs[selected].focus()}});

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