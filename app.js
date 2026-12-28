const slides=[
['page-visuals','Визуальные модули','Откройте меню правым Shift. Найдите эффект через Ctrl+F, выберите цвет и добавьте модуль в избранное.'],
['layout','Редактор HUD','Перетаскивайте панели и меняйте их размер колесом мыши. Стрелки помогают выровнять элементы с точностью до одного шага.'],
['bindings','Управление клавишами','Схема клавиатуры и мыши показывает свободные кнопки, назначения игры и конфликтующие привязки. Откройте её через Ctrl+K в меню.'],
['page-pve','Выживание','Следите за запасом воздуха, сытостью и местом в рюкзаке. Индикатор крипера покажет расстояние и выделит того, кто уже готов взорваться.'],
['boost','Плавность игры','Задайте целевую частоту кадров или выберите готовый профиль. Сравните результаты во встроенном тесте длительностью 20 секунд.']
];
const $=s=>document.querySelector(s),tabs=[...document.querySelectorAll('.tabs button')],modal=$('dialog');
let selected=0;
function show(i){
 selected=(i+slides.length)%slides.length;
 const [file,title,desc]=slides[selected];
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===selected));
 $('#shot').src='assets/'+file+'.png'; $('#shot').alt=title; $('#name').textContent=title;$('#desc').textContent=desc;
 if(modal.open)full();
}
function full(){$('dialog img').src=$('#shot').src;$('dialog img').alt=$('#shot').alt;if(!modal.open)modal.showModal()}
tabs.forEach((b,i)=>b.onclick=()=>show(i));
document.querySelectorAll('.steps button').forEach((b,i)=>b.onclick=()=>show(selected+(i?1:-1)));
$('#enlarge').onclick=full;modal.onclick=()=>modal.close();
document.addEventListener('keydown',e=>{if((modal.open||tabs.includes(e.target))&&['ArrowRight','ArrowLeft'].includes(e.key)){show(selected+(e.key==='ArrowRight'?1:-1));if(!modal.open)tabs[selected].focus()}});
const canvas=$('canvas'),ctx=canvas.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)');
let seed=758,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const sphere=[],ring=[],stars=[];
for(let i=0;i<10500;i++){
 const y=1-2*(i+.5)/10500,a=i*2.39996323,r=Math.sqrt(1-y*y);
 sphere.push([r*Math.cos(a),y,r*Math.sin(a),rand()]);
}
for(let i=0;i<6300;i++){
 const a=rand()*6.283,r=1.19+rand()*.63;
 if(r>1.49&&r<1.53)continue;
 ring.push([r*Math.cos(a),r*Math.sin(a),(rand()-.5)*.043,rand()]);
}
for(let i=0;i<380;i++)stars.push([rand(),rand(),rand()]);
let angle=0,frame=0,last=0,visible=true;
function draw(){
 const w=canvas.width,h=canvas.height,r=Math.min(w*.265,h*.355),u=r/230;
 ctx.clearRect(0,0,w,h);ctx.save();ctx.fillStyle='#fff';
 for(const [x,y,t] of stars){ctx.globalAlpha=t*.53;ctx.fillRect(x*w,y*h,(t+1)*u,(t+1)*u)}
 ctx.translate(w*.52,h*.49);ctx.rotate(-.408);
 const cos=Math.cos(angle),sin=Math.sin(angle);
 function dot(x,y,a,s){ctx.globalAlpha=Math.min(1,a);ctx.fillRect(x*r,y*r,s*u,s*u)}
 function orbit(front){
 for(const [x,z,y,v] of ring){
 const xx=x*cos-z*sin,zz=z*cos+x*sin;
 if((zz>0)!==front)continue;
 dot(xx,zz*.21+y,(.24+v*.74)*(front?1:.53),.6+v*1.52)
 }}
 orbit(false);
 ctx.globalAlpha=1;
 let g=ctx.createRadialGradient(-r*.45,-r*.51,0,0,0,r);g.addColorStop(0,'#383d47');g.addColorStop(.55,'#111319');g.addColorStop(.96,'#08090d');g.addColorStop(1,'#282a30');
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#f9fbff';
 for(const [x,y,z,v] of sphere){
 const xx=x*cos-z*sin,zz=x*sin+z*cos;if(zz<0)continue;
 const l=Math.max(0,-xx*.42-y*.78+zz*.24),a=.12+.83*l+.6*(1-zz)**5;
 dot(xx,y,a*(.65+v*.55),1.2+1.42*l+.55*v);
 }
 orbit(true);
 ctx.globalAlpha=.25;ctx.strokeStyle='#e3e5ff';ctx.lineWidth=u*.72;
 for(const d of [1.91,2.025]){ctx.beginPath();ctx.ellipse(0,0,r*d,r*d*.21,0,-.96,Math.PI+.99);ctx.stroke()}
 ctx.restore()
}
function resize(){const s=Math.min(devicePixelRatio,2);canvas.width=canvas.clientWidth*s;canvas.height=canvas.clientHeight*s;draw()}
function tick(t){if(!visible||motion.matches||document.hidden){frame=0;return}if(t-last>40){angle+=Math.min(60,t-last)*.000083;last=t;draw()}frame=requestAnimationFrame(tick)}
function start(){if(!frame)frame=requestAnimationFrame(tick)}
resize();new ResizeObserver(resize).observe(canvas);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;start()}).observe(canvas);
motion.addEventListener('change',start);document.addEventListener('visibilitychange',start);