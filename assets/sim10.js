/* ═══════════════════════════════════════════════════════════════════════
   IonNom — simulaciones en canvas de los temas de la SED para 10.°
   Cada página pone <div class="sim" data-sim="nombre"></div>:
   - vasoPH   (ph.html)        gotas de ácido fuerte, ácido débil y base
   - haber    (industria.html) reactor N₂ + 3 H₂ → 2 NH₃ y reactivo limitante
   - cilindro (modelos.html)   gas en un cilindro con émbolo: la presión sale
                               de los choques de las partículas (Boyle/Charles)
   - gases    (gases.html)     laboratorio con las leyes de Boyle, Charles,
                               Gay-Lussac, Avogadro, gas ideal y Dalton
   - disolucion, preparar (soluciones.html) proceso de disolución y
                               preparación/dilución de una solución
   Se ajustan al ancho de la pantalla, se pausan solas cuando no se ven y
   arrancan en pausa si el sistema pide «reducir movimiento». Son MODELOS:
   cada partícula representa muchísimas partículas reales.
   ═══════════════════════════════════════════════════════════════════════ */
(function(){
'use strict';
var PI2=Math.PI*2;
/* piezas 3D de Blender: r3d.js va antes en la página; si faltara, se carga aquí */
var YO=document.currentScript&&document.currentScript.src;
function conR3D(f){if(window.R3D||!YO)return f();var s=document.createElement('script');s.src=YO.replace(/[^\/]*$/,'')+'r3d.js'+(YO.match(/\?.*$/)||[''])[0];s.onload=s.onerror=f;document.head.appendChild(s);}
function el(tag,attrs,html){var x=document.createElement(tag);for(var k in attrs||{})x.setAttribute(k,attrs[k]);if(html!=null)x.innerHTML=html;return x;}
function coma(v,d){return v.toFixed(d).replace('.',',');}
function rnd(a,b){return a+Math.random()*(b-a);}
function gauss(){return (Math.random()+Math.random()+Math.random()-1.5)*1.15;}
function lienzo(box,ratio,alt){
  var cv=el('canvas',{role:'img','aria-label':alt||'Simulación'});cv.className='sim-cv';box.appendChild(cv);
  var ctx=cv.getContext('2d'),o={cv:cv,ctx:ctx,W:0,H:0};
  o.size=function(){var dpr=Math.min(window.devicePixelRatio||1,2),md=medida(box,ratio,22),w=md[0],r=md[1];
    o.W=w;o.H=Math.round(w*r);cv.style.width=w+'px';cv.style.height=o.H+'px';cv.width=Math.round(w*dpr);cv.height=Math.round(o.H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);};
  o.size();
  o.pos=function(e){var r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*o.W/r.width,y:(e.clientY-r.top)*o.H/r.height};};
  return o;
}
function animar(L,paso){
  var vis=true,corre=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ult=0,id=0;
  function cuadro(t){id=0;var dt=ult?Math.min(0.05,(t-ult)/1000):0.016;ult=t;paso(corre?dt:0);if(vis&&corre)pedir();else ult=0;}
  function pedir(){if(!id)id=requestAnimationFrame(cuadro);}
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)pedir();}).observe(L.cv);
  window.addEventListener('resize',function(){L.size();pedir();});
  /* también cuando una pestaña o tarjeta oculta se abre */
  if('ResizeObserver' in window){var anc=0;new ResizeObserver(function(){var w=L.cv.parentNode.clientWidth;if(Math.abs(w-anc)>2){anc=w;L.size();pedir();}}).observe(L.cv.parentNode);}
  R3D.alCargar(pedir);pedir();
  return {get corre(){return corre;},alternar:function(){corre=!corre;if(corre)pedir();return corre;},dibujar:pedir,play:function(){corre=true;pedir();}};
}
function botonPausa(A,cont){var b=el('button',{type:'button',class:'btn-s'},A.corre?'⏸ Pausar':'▶ Animar');
  b.addEventListener('click',function(){b.textContent=A.alternar()?'⏸ Pausar':'▶ Animar';});cont.appendChild(b);return b;}
function fila(box){var f=el('div',{class:'sim-ctl'});box.appendChild(f);return f;}
function deslizador(cont,etq,min,max,paso,val,fn){var l=el('label',{class:'sim-rng'});l.innerHTML='<span>'+etq+'</span>';
  var r=el('input',{type:'range',min:min,max:max,step:paso,value:val});var v=el('b');l.appendChild(r);l.appendChild(v);cont.appendChild(l);
  function upd(){v.textContent=fn(+r.value);}r.addEventListener('input',upd);upd();r._upd=upd;return r;}
function boton(cont,txt,cls,fn){var b=el('button',{type:'button',class:'btn-s'+(cls?' '+cls:'')},txt);b.addEventListener('click',fn);cont.appendChild(b);return b;}
function nota(box,html){var n=el('div',{class:'sim-msg','aria-live':'polite'},html);box.appendChild(n);return n;}
function mover(p,dt,x0,y0,x1,y1){p.x+=p.vx*dt;p.y+=p.vy*dt;var b=false;if(p.x<x0){p.x=x0;p.vx=Math.abs(p.vx);b=true;}if(p.x>x1){p.x=x1;p.vx=-Math.abs(p.vx);b=true;}if(p.y<y0){p.y=y0;p.vy=Math.abs(p.vy);b=true;}if(p.y>y1){p.y=y1;p.vy=-Math.abs(p.vy);b=true;}if(b&&p.a!=null)p.a=Math.atan2(p.vy,p.vx);}
/* si cambia el tamaño del lienzo (la página estaba oculta o se giró el celular), las partículas conservan su lugar relativo */
function reubica(L,ls){var a=L.ant;if(a&&(a[0]!==L.W||a[1]!==L.H)){ls.forEach(function(l){l.forEach(function(p){p.x*=L.W/a[0];p.y*=L.H/a[1];});});L.ant=[L.W,L.H];return true;}L.ant=[L.W,L.H];return false;}
function circ(ctx,x,y,r,c){ctx.beginPath();ctx.arc(x,y,r,0,PI2);ctx.fillStyle=c;ctx.fill();}
function texto(ctx,t,x,y,c,f,al){ctx.fillStyle=c||'#0d2d42';ctx.font=f||'700 11px Outfit,sans-serif';ctx.textAlign=al||'left';ctx.fillText(t,x,y);}

function pildoras10(cont,ops,ini,fn){var s=el('div',{class:'seg',role:'group'});ops.forEach(function(o){var b=el('button',{type:'button'},o[1]);b.dataset.k=o[0];if(o[0]===ini)b.classList.add('on');s.appendChild(b);});
  s.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;s.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b);});fn(b.dataset.k);});cont.appendChild(s);return s;}

/* ── Guía por pasos (mismo bloque en sim10.js y simx.js) ──────────────────
   Una idea por cuadro, como en los videos narrados: el estudiante avanza con
   «Anterior/Siguiente», cada paso tiene una frase corta y nada pasa solo al
   paso siguiente. Lo que no actúa se dibuja atenuado y cada rótulo va junto
   a lo que nombra (`rot` nunca deja que un rótulo se salga del lienzo). */
var INK='#0d2d42',MC={cat:'#E69F00',an:'#0072B2',oh:'#CC79A7',ox:'#009E73',catT:'#8a5f00',anT:'#00659e',ohT:'#8d5373',oxT:'#007253'};
(function(){if(document.getElementById('guia-css'))return;var s=document.createElement('style');s.id='guia-css';s.textContent=
'.guia{margin:8px 0 0}.guia-t{background:#eef6ff;border-left:5px solid #0f4c75;color:#0d2d42;border-radius:10px;padding:10px 12px;font-size:1rem;line-height:1.5;min-height:5.2em;box-sizing:border-box}'+
'.guia-t small{display:block;font-weight:700;color:#475569;font-size:.8rem}.guia-t b.guia-h{display:block;font-size:1.06rem}'+
'.guia-b{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;align-items:center}'+
'.guia-b button{font:700 .9rem/1.1 inherit;font-family:inherit;min-height:44px;padding:8px 14px;border-radius:999px;border:1.5px solid #94a3b8;background:#fff;color:#0d2d42;cursor:pointer}'+
'.guia-b button.sig{background:#0d2d42;border-color:#0d2d42;color:#fff}.guia-b button:disabled{opacity:.4;cursor:default}'+
'.guia-d{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:6px;margin-top:8px}'+
'.guia-d div{background:#fff;border:1.5px solid #cbd5e1;border-radius:10px;padding:6px 10px;color:#0d2d42;font-size:.8rem;line-height:1.3}'+
'.guia-d b{display:block;font-size:1.02rem}.guia-d .act{border-color:#0f4c75;background:#eef6ff}'+
'@media (orientation:landscape) and (max-height:500px){.en-pantalla.con-guia{display:grid!important;grid-template-columns:auto minmax(190px,1fr);grid-auto-rows:min-content;column-gap:12px}.en-pantalla.con-guia>canvas{grid-column:1;grid-row:1 / span 12;max-height:none!important;position:sticky;top:0}.en-pantalla.con-guia>*:not(canvas){grid-column:2;min-width:0}.en-pantalla.con-guia>*:not(canvas) *{min-width:0;max-width:100%}.en-pantalla.con-guia label{flex-wrap:wrap}.en-pantalla.con-guia input[type=range]{width:120px!important;flex:0 1 120px}.en-pantalla.con-guia .guia-t{font-size:.86rem;padding:7px 9px;min-height:0}}';document.head.appendChild(s);})();
/* tamaño del lienzo: en un celular horizontal en pantalla completa queda a la izquierda y el texto a la derecha */
function medida(box,ratio,resta){var cw=box.clientWidth,full=box.classList.contains('en-pantalla'),bajo=full&&window.innerHeight<=500&&window.innerWidth>window.innerHeight,g=box.classList.contains('con-guia');
  var r=typeof ratio==='function'?ratio(full&&!bajo?cw-40:bajo?900:cw>resta?cw-resta:640):ratio;
  var w=bajo&&g?Math.min((cw-40)*.68,(window.innerHeight-30)/r):full?Math.min(cw-40,1500,(window.innerHeight-(g?290:150))/r):Math.min(cw>resta?cw-resta:640,900);
  if(full&&!bajo&&g)w=Math.max(w,Math.min(cw-40,560));return [Math.round(Math.max(280,w)),r];}
function k01(u,a,b){var t=(u-a)/(b-a);t=t<0?0:t>1?1:t;return t*t*(3-2*t);}
function mix(a,b,t){return a+(b-a)*t;}
function tenue(ctx,a,f){var g=ctx.globalAlpha;ctx.globalAlpha=g*a;f();ctx.globalAlpha=g;}
function caja(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
/* rótulo: t texto o lista de renglones; (x,y) centro vertical; o={px,c,al,b:borde,f:0 sin fondo} */
function rot(ctx,t,x,y,o){o=o||{};var px=o.px||13,ls=[].concat(t),al=o.al||'center',lh=px*1.25,pd=o.f===0?0:px*.42,w=0,W=ctx.canvas.width/ctx.getTransform().a;ctx.font='800 '+px+'px Outfit,sans-serif';
  ls.forEach(function(s){w=Math.max(w,ctx.measureText(s).width);});var x0=al==='center'?x-w/2:al==='right'?x-w:x;x0=Math.max(4+pd,Math.min(W-w-pd-4,x0));var h=lh*ls.length;
  if(o.f!==0){caja(ctx,x0-pd,y-h/2-px*.12,w+pd*2,h+px*.24,px*.45);ctx.fillStyle=o.bg||'rgba(255,255,255,.93)';ctx.fill();if(o.b){ctx.strokeStyle=o.b;ctx.lineWidth=1.6;ctx.stroke();}}
  ctx.fillStyle=o.c||INK;ctx.textBaseline='middle';ctx.textAlign='center';ls.forEach(function(s,i){ctx.fillText(s,x0+w/2,y-h/2+lh*(i+.54));});ctx.textBaseline='alphabetic';ctx.textAlign='left';}
/* partícula con su símbolo escrito adentro */
function ion(ctx,x,y,r,t,c,tc){var gr=ctx.createRadialGradient(x-r*.3,y-r*.4,r*.1,x,y,r*1.25);gr.addColorStop(0,'rgba(255,255,255,.28)');gr.addColorStop(.6,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(13,45,66,.22)');
  ctx.beginPath();ctx.arc(x,y,r,0,PI2);ctx.fillStyle=c;ctx.fill();ctx.fillStyle=gr;ctx.fill();ctx.strokeStyle='rgba(13,45,66,.45)';ctx.lineWidth=1.2;ctx.stroke();ctx.lineWidth=1;if(!t)return;var px=r*.86;ctx.font='800 '+px+'px Outfit,sans-serif';var w=ctx.measureText(t).width;if(w>r*1.8){px*=r*1.8/w;ctx.font='800 '+px+'px Outfit,sans-serif';}
  ctx.fillStyle=tc||(c===MC.an||c===MC.ox?'#fff':INK);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,x,y+px*.06);ctx.textAlign='left';ctx.textBaseline='alphabetic';}
/* molécula escrita en una cápsula */
function mole(ctx,x,y,px,t,bg,bd,tc){ctx.font='800 '+px+'px Outfit,sans-serif';var w=ctx.measureText(t).width+px*1.1,h=px*1.75;caja(ctx,x-w/2,y-h/2,w,h,h/2);ctx.fillStyle=bg;ctx.fill();ctx.strokeStyle=bd;ctx.lineWidth=1.6;ctx.stroke();
  ctx.fillStyle=tc||INK;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,x,y+px*.06);ctx.textAlign='left';ctx.textBaseline='alphabetic';}
function electron(ctx,x,y,r){ion(ctx,x,y,r,'e⁻','#facc15');}
function flecha(ctx,x1,y1,x2,y2,c,g){g=g||3;var a=Math.atan2(y2-y1,x2-x1),d=Math.hypot(x2-x1,y2-y1),h=Math.min(d,g*3.6);if(d<2)return;ctx.strokeStyle=ctx.fillStyle=c;ctx.lineWidth=g;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2-Math.cos(a)*h*.8,y2-Math.sin(a)*h*.8);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-Math.cos(a-.45)*h,y2-Math.sin(a-.45)*h);ctx.lineTo(x2-Math.cos(a+.45)*h,y2-Math.sin(a+.45)*h);ctx.fill();ctx.lineWidth=1;}
/* punto a una fracción t del recorrido de una línea quebrada */
function camino(ps,t){var s=[],T=0;for(var i=1;i<ps.length;i++){var d=Math.hypot(ps[i][0]-ps[i-1][0],ps[i][1]-ps[i-1][1]);s.push(d);T+=d;}var q=T*Math.max(0,Math.min(1,t));for(i=0;i<s.length;i++){if(q<=s[i]||i===s.length-1){var f=s[i]?q/s[i]:0;return [mix(ps[i][0],ps[i+1][0],f),mix(ps[i][1],ps[i+1][1],f)];}q-=s[i];}}
/* recuadros de datos: rótulo arriba y valor abajo, fuera del dibujo */
function datos(box){var d=el('div',{class:'guia-d'}),u='';box.appendChild(d);return function(l){var h=l.map(function(q){return '<div'+(q[2]?' class="act"':'')+'>'+q[0]+'<b>'+q[1]+'</b></div>';}).join('');if(h!==u){u=h;d.innerHTML=h;}};}
/* P: lista de {h:título, t:texto o función}. an(): la animación. cambio(i): se llama al entrar a un paso.
   g.i es el paso (−1 = exploración libre) y g.u los segundos que lleva. */
function guia(box,P,an,cambio){box.classList.add('con-guia');
  var d=el('div',{class:'guia'}),t=el('div',{class:'guia-t','aria-live':'polite'}),b=el('div',{class:'guia-b'}),g={i:0,u:window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches?99:0},ult='';/* con «reducir movimiento», cada paso abre en su cuadro final */d.appendChild(t);d.appendChild(b);box.appendChild(d);
  function bt(x,f,c){var q=el('button',{type:'button'},x);if(c)q.className=c;q.addEventListener('click',f);b.appendChild(q);return q;}
  var bA=bt('◀ Anterior',function(){g.ir(g.i<0?P.length-1:g.i-1);}),bS=bt('Siguiente ▶',function(){g.ir(g.i<0||g.i===P.length-1?0:g.i+1);},'sig'),
      bR=bt('↻ Repetir',function(){g.u=0;if(cambio)cambio(g.i,true);an().play();}),bP=bt('⏸ Pausar',function(){an().alternar();g.pinta();});
  function val(q){return typeof q==='function'?q():q;}
  g.pinta=function(){var i=g.i,p=i<0?g.lib:P[i],h=(i<0?'':'<small>Paso '+(i+1)+' de '+P.length+'</small>')+'<b class="guia-h">'+val(p.h)+'</b>'+val(p.t);if(h!==ult){ult=h;t.innerHTML=h;}
    bA.disabled=i===0;bS.textContent=i<0?'Ver los pasos':i===P.length-1?'↺ Volver al paso 1':'Siguiente ▶';bR.style.display=i<0?'none':'';var A=an();if(A)bP.textContent=A.corre?'⏸ Pausar':'▶ Animar';};
  g.ir=function(i){g.i=Math.max(0,Math.min(P.length-1,i));g.u=an()&&!an().corre?99:0;if(cambio)cambio(g.i);g.pinta();if(an())an().dibujar();};
  /* si la persona mueve un control, se sale de los pasos y se explora */
  g.libre=function(h,t){g.lib={h:h,t:t};g.i=-1;g.u=0;g.pinta();if(an())an().dibujar();};
  g.tic=function(dt){g.u+=dt;g.pinta();};
  box._ver=function(i,u){if(i!=null)g.ir(i);if(an().corre)an().alternar();g.u=u;an().dibujar();};box._g=g;
  return g;}

var SIM={};

/* ── 1. Un vaso con agua: ácido, base y neutralización, paso a paso ──────
   Cada gota aporta 6 «partículas modelo» y cada una representa 1 × 10⁻⁴ mol/L:
   HCl → 6 H₃O⁺ + 6 Cl⁻ (fuerte); NaOH → 6 OH⁻ + 6 Na⁺; CH₃COOH → 6 moléculas
   de las que se ioniza más o menos 1 (con 6 × 10⁻⁴ mol/L y Ka = 1,8 × 10⁻⁵,
   [H₃O⁺] ≈ 1 × 10⁻⁴). Después de los pasos se puede jugar con las gotas; el
   primer choque H₃O⁺ + OH⁻ se muestra solo y en cámara lenta. */
SIM.vasoPH=function(box){
  box.classList.add('con-guia');
  var L=lienzo(box,function(w){return w<520?1.18:.58;},'Vaso con agua: iones H₃O⁺ y OH⁻ con su nombre escrito, que al chocar forman agua; al lado, un pH-metro y la escala de pH'),ctx=L.ctx,A=null;
  var P=[],fl=[],exceso=0,pHm=7,lento=null,visto=false,aviso='';
  var T={H:{c:MC.cat,t:'H₃O⁺',k:1.12},OH:{c:MC.oh,t:'OH⁻',k:1.05},Cl:{c:MC.an,t:'Cl⁻',k:.8,s:1},Na:{c:MC.cat,t:'Na⁺',k:.8,s:1}};
  var PS=[
    {h:'Una gota de ácido fuerte: HCl',t:'El HCl se <b>ioniza por completo</b>: cada molécula cede su H⁺ al agua y forma un ion hidronio, <b>H₃O⁺</b>. Más H₃O⁺, menor pH. Los Cl⁻ no cambian el pH.'},
    {h:'Una gota de base fuerte: NaOH',t:'El NaOH se <b>disocia por completo</b>: libera iones hidróxido, <b>OH⁻</b>. Más OH⁻, mayor pH. Los Na⁺ no cambian el pH.'},
    {h:'Neutralización, en cámara lenta',t:'El H₃O⁺ <b>cede un H⁺</b> al OH⁻. Los dos quedan convertidos en agua: H₃O⁺ + OH⁻ → 2 H₂O. Si no sobra ninguno, el pH es 7.'},
    {h:'Una gota de ácido débil: vinagre',t:'El ácido acético, CH₃COOH, se ioniza <b>solo en parte</b>: aquí 1 de cada 6 moléculas. Hay menos H₃O⁺ que con el HCl y el pH baja menos.'}];
  var g=guia(box,PS,function(){return A;},function(){lento=null;});
  function libre(){if(g.i>=0){P=[];fl=[];exceso=0;pHm=7;}g.libre(function(){return lento?'Primer choque, en cámara lenta':'Agrega gotas y observa';},function(){return lento?'El H₃O⁺ cede un H⁺ al OH⁻ y se forman 2 moléculas de agua. Eso mismo ocurre en cada choque marcado «se forma agua».':aviso;});}
  function agregar(t,q){var a=area();for(var i=0;i<q;i++)P.push({t:t,x:a.x+a.w*rnd(.2,.8),y:a.y+a.h*rnd(.2,.34),vx:rnd(-40,40),vy:rnd(30,90),a:rnd(0,PI2),cd:.5});}
  function echar(l){libre();if(P.length>62){aviso='El vaso está lleno. Vacíalo para seguir probando.';return;}l.forEach(function(q){agregar(q[0],q[1]);});A.play();}
  var c1=fila(box);
  boton(c1,'💧 Gota de HCl (ácido fuerte)','prim',function(){echar([['H',6],['Cl',6]]);});
  boton(c1,'💧 Gota de vinagre (ácido débil)','',function(){echar([['HA',6]]);});
  boton(c1,'💧 Gota de NaOH (base fuerte)','',function(){echar([['OH',6],['Na',6]]);});
  boton(c1,'↺ Vaciar el vaso','',function(){libre();P=[];fl=[];exceso=0;pHm=7;lento=null;visto=false;});
  nota(box,'<b>Neutralización:</b> H₃O⁺ + OH⁻ → 2 H₂O. Prueba una gota de HCl y luego una de NaOH: ¿qué pH queda? <small>Es un modelo: cada partícula representa 1 × 10⁻⁴ mol/L y no se dibujan las moléculas de agua del vaso. En el vinagre de cocina, mucho más concentrado, se ioniza menos del 1 % del ácido.</small>');
  function area(){var W=L.W,H=L.H;return W<520?{x:W*.05,y:H*.3,w:W*.9,h:H*.66}:{x:W*.05,y:H*.12,w:W*.56,h:H*.82};}
  function color(p){var c=[[2,'#e11d48'],[4,'#db2777'],[6,'#a855f7'],[7.5,'#7c3aed'],[9,'#2563eb'],[11,'#0d9488'],[14,'#ca8a04']];for(var i=0;i<c.length;i++)if(p<=c[i][0])return c[i][1];return '#ca8a04';}
  function pHde(e){return Math.max(0,Math.min(14,e>.05?-Math.log10(e*1e-4):e<-.05?14+Math.log10(-e*1e-4):7));}
  /* con ácido acético en el vaso el pH sale del balance de cargas: [H⁺] + [Na⁺] = [Cl⁻] + [CH₃COO⁻] + [OH⁻] */
  function pHdebil(tt,s){var lo=0,hi=14;for(var i=0;i<50;i++){var m=(lo+hi)/2,h=Math.pow(10,-m);if(h+s*1e-4-tt*1e-4*1.8e-5/(1.8e-5+h)-1e-14/h>0)lo=m;else hi=m;}return lo;}
  function dib(p,x,y,R){if(p==='HA')mole(ctx,x,y,R*.72,'CH₃COOH','#e2e8f0','#64748b');else if(p==='A')mole(ctx,x,y,R*.72,'CH₃COO⁻','#f8fafc','#64748b','#475569');else ion(ctx,x,y,R*T[p].k,T[p].t,T[p].c);}
  /* un solo choque, grande: u de 0 a 6 s */
  function choque(cx,cy,R,u,f){var a=k01(u,.3,2.2),t=k01(u,2.6,4),b=k01(u,4.2,5.2),d=mix(R*3,R*1.02,a)+R*.5*b;
    if(t<.98){ion(ctx,cx-d,cy,R,t>.05?'H₂O':'H₃O⁺',t>.05?'#bae6fd':MC.cat);ion(ctx,cx+d,cy,R,t>.95?'H₂O':'OH⁻',MC.oh);}else{ion(ctx,cx-d,cy,R,'H₂O','#bae6fd');ion(ctx,cx+d,cy,R,'H₂O','#bae6fd');}
    if(t>.05&&t<.98)ion(ctx,mix(cx-d+R*.62,cx+d-R*.62,t),cy-R*.82-Math.sin(t*Math.PI)*R*.5,R*.42,'H⁺',MC.cat);
    rot(ctx,u<2.4?'se acercan: cargas contrarias se atraen':u<4.1?'el H⁺ pasa al OH⁻':'se formaron 2 H₂O',cx,cy-R*2.35,{px:f*1.08,b:u<4.1?'#94a3b8':'#0369a1',c:u<4.1?INK:'#075985'});
    rot(ctx,'H₃O⁺ + OH⁻ → 2 H₂O',cx,cy+R*1.9,{px:f*1.2});}
  var REAC=/^(H\+OH|OH\+H|HA\+OH|OH\+HA|H\+A|A\+H)$/;function anc(p){return p.t==='HA'||p.t==='A'?2.3:1.15;}function alt(p){return p.t==='HA'||p.t==='A'?.8:1.15;}
  function fisica(dt,R,a){
    var x0=a.x+R+6,x1=a.x+a.w-R-6,y0=a.y+a.h*.14+R,y1=a.y+a.h-R-8;
    P.forEach(function(p){p.a+=gauss()*4*dt;var sp=p.t==='HA'||p.t==='A'?48:62;p.vx+=(Math.cos(p.a)*sp-p.vx)*Math.min(1,3*dt);p.vy+=(Math.sin(p.a)*sp-p.vy)*Math.min(1,3*dt);var ex=p.t==='HA'||p.t==='A'?R*1.2:0;mover(p,dt,x0+ex,y0,x1-ex,y1);if(p.cd>0)p.cd-=dt;});
    /* las que no reaccionan entre sí se apartan para que se lean los nombres */
    for(var r1=0;r1<P.length;r1++)for(var r2=r1+1;r2<P.length;r2++){var g1=P[r1],g2=P[r2];if(REAC.test(g1.t+'+'+g2.t))continue;var lx=(anc(g1)+anc(g2))*R,ly=(alt(g1)+alt(g2))*R,ux=(g2.x-g1.x)/lx,uy=(g2.y-g1.y)/ly,ud=Math.hypot(ux,uy);if(ud>=1||ud<1e-3)continue;var em=(1-ud)*dt*260/ud;g1.x-=ux*em;g2.x+=ux*em;g1.y-=uy*em;g2.y+=uy*em;}
    /* ácido débil: se ioniza poco y se vuelve a formar, hasta 1 de cada 6 */
    var tot=P.filter(function(p){return p.t==='HA'||p.t==='A';}).length,io=P.filter(function(p){return p.t==='A';}).length,hs=P.filter(function(p){return p.t==='H';}).length;
    if(io<tot/6&&hs<=io)P.slice().forEach(function(p){if(io<tot/6&&p.t==='HA'&&p.cd<=0&&Math.random()<.35*dt){p.t='A';p.cd=2.5;io++;P.push({t:'H',x:p.x+R*1.6,y:p.y,vx:rnd(-60,60),vy:rnd(-60,60),a:rnd(0,PI2),cd:2.5});}});
    for(var i=P.length-1;i>=0;i--){var q=P[i];if(!q||q.cd>0)continue;for(var j=i-1;j>=0;j--){var b=P[j];if(!b||b.cd>0)continue;var s=q.t+'+'+b.t;if(!REAC.test(s)||Math.hypot(q.x-b.x,q.y-b.y)>R*2)continue;
      var mx=(q.x+b.x)/2,my=(q.y+b.y)/2;
      if(s==='H+OH'||s==='OH+H'){P.splice(i,1);P.splice(j,1);if(!visto){visto=true;lento={u:0};}else fl.push({x:mx,y:my,t:2});return;}
      if(s==='HA+OH'||s==='OH+HA'){(q.t==='HA'?q:b).t='A';P.splice(q.t==='OH'?i:j,1);fl.push({x:mx,y:my,t:2});return;}
      if(Math.random()<.5){(q.t==='A'?q:b).t='HA';(q.t==='HA'?q:b).cd=2.5;P.splice(q.t==='H'?i:j,1);return;}q.cd=1;}}
  }
  var ESC=[[['H',.2,.36],['H',.5,.3],['H',.8,.38],['H',.24,.78],['H',.55,.7],['H',.82,.76],['Cl',.35,.52],['Cl',.65,.5],['Cl',.1,.58],['Cl',.4,.86],['Cl',.69,.88],['Cl',.92,.56]],null,null,
    [['HA',.14,.32],['HA',.5,.28],['HA',.86,.34],['HA',.2,.84],['HA',.76,.86],['A',.42,.52],['H',.86,.6]]];
  ESC[1]=ESC[0].map(function(q){return [q[0]==='H'?'OH':'Na',q[1],q[2]];});
  function paso(dt){g.tic(dt);
    var W=L.W,H=L.H,nar=W<520,p=g.i,u=g.u,f=nar?12.5:Math.min(17,W/54),R=nar?17:Math.min(24,W/38),a=area(),ph,nH,nO,cx=a.x+a.w/2;
    reubica(L,[P,fl]);
    if(p<0){if(lento){lento.u+=dt;if(lento.u>6.5)lento=null;}else if(dt)fisica(dt,R,a);fl.forEach(function(q){q.t-=dt;});fl=fl.filter(function(q){return q.t>0;}).slice(-3);
      nH=cta('H');nO=cta('OH');var tt=cta('HA')+cta('A'),k8=dt>0?Math.min(1,dt/.8):1;exceso+=((nH-nO)-exceso)*k8;pHm+=((tt&&!nO?pHdebil(tt,cta('Na')-cta('Cl')):pHde(exceso))-pHm)*k8;ph=pHm;
      if(P.length<=62||nH+nO===0)aviso='pH ≈ <b>'+coma(ph,1)+'</b> ('+(ph<6.9?'ácido: hay más H₃O⁺ que OH⁻'+(nH?'':', aunque son muy pocos para dibujarlos'):ph>7.1?'básico: hay más OH⁻ que H₃O⁺'+(nO?'':'; el acetato forma unos pocos con el agua, muy pocos para dibujarlos'):'neutro')+').'+(tt?' Del ácido acético, <b>'+cta('A')+' de '+tt+'</b> '+(cta('A')===1?'está':'están')+' como acetato, CH₃COO⁻.':'')+(P.length?'':' Empieza con una gota de HCl.');}
    else{var on=k01(u,1.4,2.4);nH=p===0?6*(u>1.4):p===3?1*(u>3.6):0;nO=p===1?6*(u>1.4):0;ph=p===0?mix(7,3.2,on):p===1?mix(7,10.8,on):p===3?mix(7,4,k01(u,3.6,4.6)):7;}
    function cta(t){return P.filter(function(q){return q.t===t;}).length;}
    ctx.clearRect(0,0,W,H);ctx.fillStyle='#f8fbff';ctx.fillRect(0,0,W,H);
    var solo=p===2||lento;
    tenue(ctx,solo?.35:1,function(){R3D.liquido(ctx,a.x,a.y+a.h*.1,a.w,a.h*.9,color(ph),.16);
      if(p<0)P.forEach(function(q){tenue(ctx,T[q.t]&&T[q.t].s?.5:1,function(){dib(q.t,q.x,q.y,R);});});R3D.vaso(ctx,a.x,a.y,a.w,a.h);});
    if(p<0&&!lento)fl.forEach(function(q){tenue(ctx,Math.min(1,q.t*1.5),function(){rot(ctx,'se forma agua',Math.max(a.x+f*4,Math.min(a.x+a.w-f*4,q.x)),q.y,{px:f,b:'#0369a1',c:'#075985'});});});
    if(solo)choque(cx,a.y+a.h*.55,nar?30:Math.min(46,W/19),p===2?u:lento.u,f);
    else if(p>=0){/* gota que cae y luego sus partículas repartidas */
      var q=Math.min(1,u/1.2),nom=['HCl','NaOH','','CH₃COOH'][p];if(u<1.4){var gy=mix(a.y-H*.06,a.y+a.h*.2,q*q);R3D.img(ctx,'gota',cx-R*.6,gy-R,R*1.2,R*2,{c:'#93c5fd'})||R3D.bola(ctx,cx,gy,R*.8,'#93c5fd');rot(ctx,'gota de '+nom,cx+R*1.4,gy,{px:f,al:'left'});}
      else ESC[p].forEach(function(o,i){var s=k01(u,1.4,3),x=mix(cx,a.x+a.w*(.06+.88*o[1]),s)+Math.sin(u*.9+i)*3,y=mix(a.y+a.h*.22,a.y+a.h*o[2],s)+Math.cos(u*.8+i*2)*3,t=o[0];
        if(p===3&&u<3.6){if(t==='H')return;if(t==='A')t='HA';}
        tenue(ctx,T[t]&&T[t].s?.45:1,function(){dib(t,x,y,R);});});
      if(p===3&&u>=3.6){rot(ctx,'esta sí se ionizó',a.x+a.w*.43,a.y+a.h*.52+R*1.7,{px:f,b:'#94a3b8'});}
      if(u>3&&p<2)rot(ctx,p?'6 OH⁻ de 6 NaOH':'6 H₃O⁺ de 6 HCl',cx,a.y+a.h*.13,{px:f,b:p?MC.oh:MC.cat,c:p?MC.ohT:MC.catT});}
    /* pH-metro y escala */
    tenue(ctx,solo&&!(p===2&&u>4.2)?.4:1,function(){var mx=nar?a.x:W*.66,mw=nar?W*.32:W*.3,my=nar?H*.03:H*.07,mh=nar?H*.17:H*.2;caja(ctx,mx,my,mw,mh,10);ctx.fillStyle=INK;ctx.fill();rot(ctx,'pH',mx+f*1.4,my+mh/2,{px:f*1.1,c:'#cbd5e1',f:0});rot(ctx,coma(ph,1),mx+mw*.63,my+mh*.52,{px:nar?25:Math.min(44,W/21),c:'#4ade80',f:0});
      if(nar){var ex=W*.44,ew=W*.5,ey=H*.1;for(var i=0;i<14;i++){ctx.fillStyle=color(i+.5);ctx.fillRect(ex+ew*i/14,ey,ew/14+.5,H*.035);}rot(ctx,'0 ácido',ex,ey+H*.06,{px:11.5,al:'left',f:0});rot(ctx,'7',ex+ew/2,ey+H*.06,{px:11.5,f:0});rot(ctx,'básico 14',ex+ew,ey+H*.06,{px:11.5,al:'right',f:0});flecha(ctx,ex+ew*ph/14,ey-H*.055,ex+ew*ph/14,ey-2,INK,3.5);}
      else{var sx=W*.72,sy=H*.36,sh=H*.54,sw=W*.035;for(i=0;i<14;i++){ctx.fillStyle=color(i+.5);ctx.fillRect(sx,sy+sh*i/14,sw,sh/14+.5);}[[0,'0 · muy ácido'],[7,'7 · neutro'],[14,'14 · muy básico']].forEach(function(e){rot(ctx,e[1],sx+sw+10,sy+sh*e[0]/14,{px:f,al:'left',f:0});});flecha(ctx,sx-W*.05,sy+sh*ph/14,sx-4,sy+sh*ph/14,INK,5);}});
  }
  box._agregar=function(t,q){libre();agregar(t,q);};
  A=animar(L,paso);g.pinta();
};

/* ── 2. Síntesis de amoníaco: N₂ + 3 H₂ → 2 NH₃, paso a paso ─────────────
   Las moléculas se ordenan en filas para poder contarlas: cada N₂ con sus
   3 H₂ y sus 2 NH₃. Lo que no completa una fila queda encerrado: sobró.
   Se supone reacción completa (la real es reversible y llega al equilibrio). */
SIM.haber=function(box){
  box.classList.add('con-guia');
  var L=lienzo(box,function(w){return w<520?1.5:.6;},'Moléculas de N₂ y H₂ que se agrupan de a 1 y 3 para formar 2 NH₃; las que sobran quedan encerradas'),ctx=L.ctx,A=null;
  var nN=4,nH=9,pred='',AZ='#1d4ed8';
  function k(){return Math.min(nN,Math.floor(nH/3));}
  function lim(){return nH<3*nN?'H':nH>3*nN?'N':'ninguno';}
  function sobra(){var a=[];if(nN-k())a.push((nN-k())+' N₂');if(nH-3*k())a.push((nH-3*k())+' H₂');return a.join(' y ');}
  var PS=[
    {h:'Lo que entra al reactor',t:function(){return 'Hay <b>'+nN+' N₂</b> y <b>'+nH+' H₂</b>. Cada N₂ necesita <b>3 H₂</b>. ¿Cuál se acabará primero? Elige tu predicción y avanza.';}},
    {h:'La reacción, una sola vez',t:'Sobre el hierro (<b>catalizador</b>) se rompen los enlaces de 1 N₂ y 3 H₂. Los mismos 8 átomos forman enlaces N–H: quedan <b>2 NH₃</b> (amoníaco).'},
    {h:'Se repite hasta que algo se acaba',t:function(){return k()?'Cada fila gasta 1 N₂ y 3 H₂ y produce 2 NH₃. Alcanza para <b>'+k()+(k()===1?' fila':' filas')+'</b>.':'Con menos de 3 H₂ no se completa ni una fila: <b>no hay reacción completa</b>.';}},
    {h:function(){return lim()==='ninguno'?'¿Qué sobró? Nada':'¿Qué sobró y cuál fue el limitante?';},t:function(){var l=lim();return l==='ninguno'?'No sobró nada: había justo 3 H₂ por cada N₂ (proporción estequiométrica). Se formaron <b>'+2*k()+' NH₃</b>.':'El <b>reactivo limitante</b> es '+(l==='H'?'el H₂: '+(nH<3?'no alcanza ni para un grupo de 3':nH%3?'los que quedan no completan otro grupo de 3':'se acabó primero'):'el N₂: se acabó primero')+'. Se formaron <b>'+2*k()+' NH₃</b> y '+(nN-k()+nH-3*k()===1?'sobró ':'sobraron ')+sobra()+'.';}}];
  var g=guia(box,PS,function(){return A;},function(i){if(msg)revisa(i);});
  var c1=fila(box);
  var rN=deslizador(c1,'N₂ al inicio',1,10,1,nN,function(x){nN=x;return x+(x===1?' molécula':' moléculas');});
  var rH=deslizador(c1,'H₂ al inicio',1,30,1,nH,function(x){nH=x;return x+(x===1?' molécula':' moléculas');});
  [rN,rH].forEach(function(r){r.addEventListener('input',function(){g.ir(0);});});
  var c2=fila(box);
  var sel=el('select',{'aria-label':'Tu predicción del reactivo limitante'});sel.innerHTML='<option value="">Mi predicción: el limitante será…</option><option value="N">el N₂</option><option value="H">el H₂</option><option value="ninguno">ninguno (proporción justa)</option>';c2.appendChild(sel);
  boton(c2,'▶ Iniciar la reacción','prim',function(){g.ir(2);A.play();});
  var D=datos(box),msg=nota(box,'');
  function revisa(i){pred=sel.value;var l=lim(),b='Se necesitan 3 × '+nN+' = <b>'+3*nN+' H₂</b> para gastar todo el N₂, y hay <b>'+nH+'</b>.';
    msg.innerHTML=i===3?(pred?(pred===l?'✅ <b>¡Tu predicción fue correcta!</b> ':'🔎 <b>Tu predicción no coincidió.</b> '):'')+b+' <small>En la industria la reacción es reversible: no se gasta todo, sino que llega al equilibrio.</small>':'Elige cuántas moléculas de cada gas habrá, predice el limitante y sigue los pasos.';}
  revisa(0);
  function N2(x,y,r){ion(ctx,x-r*.85,y,r,'N',AZ,'#fff');ion(ctx,x+r*.85,y,r,'N',AZ,'#fff');}
  function H2(x,y,r){ion(ctx,x-r*.6,y,r*.72,'H','#ffffff');ion(ctx,x+r*.6,y,r*.72,'H','#ffffff');}
  function NH3(x,y,r){[[0,-1.45],[-1.26,.73],[1.26,.73]].forEach(function(o){ion(ctx,x+o[0]*r,y+o[1]*r,r*.7,'H','#ffffff');});ion(ctx,x,y,r,'N',AZ,'#fff');}
  function panel(x,y,w,h,bd,bg){caja(ctx,x,y,w,h,12);ctx.fillStyle=bg||'#fff';ctx.fill();ctx.strokeStyle=bd;ctx.lineWidth=2;ctx.stroke();ctx.lineWidth=1;}
  /* reparte n moléculas en una cuadrícula dentro de x,y,w,h */
  function cuadr(n,x,y,w,h,a){var c=1;while(c<n&&(w/c)/(h/Math.ceil(n/c))>a)c++;var fi=Math.ceil(n/c),cw=w/c,ch=h/fi,r=[];for(var i=0;i<n;i++)r.push([x+cw*(i%c+.5),y+ch*(Math.floor(i/c)+.5)]);r.cel=Math.min(cw/4.3,ch/2.3);return r;}
  function paso(dt){g.tic(dt);
    var W=L.W,H=L.H,nar=W<520,p=g.i,u=g.u,f=nar?12.5:Math.min(17,W/54),K=k(),m=10;
    ctx.clearRect(0,0,W,H);ctx.fillStyle='#f8fbff';ctx.fillRect(0,0,W,H);
    if(p===0){var A1=nar?[m,m,W-2*m,H*.36]:[m,m,W*.4-m,H-2*m],B1=nar?[m,H*.36+m*2,W-2*m,H*.64-m*3]:[W*.4+m,m,W*.6-2*m,H-2*m];
      [[A1,nN,'N₂ (nitrógeno): '+nN,N2],[B1,nH,'H₂ (hidrógeno): '+nH,H2]].forEach(function(q){var a=q[0];panel(a[0],a[1],a[2],a[3],'#94a3b8');rot(ctx,q[2],a[0]+a[2]/2,a[1]+f*1.3,{px:f*1.1,f:0});var c=cuadr(q[1],a[0]+8,a[1]+f*2.5,a[2]-16,a[3]-f*3,1.6),r=Math.min(nar?15:24,c.cel);c.forEach(function(o,i){q[3](o[0],o[1]+Math.sin(u*1.6+i)*2,r);});});}
    else if(p===1){var cx=W/2,cy=H*(nar?.47:.5),r=nar?19:Math.min(34,W/26),z=k01(u,1.2,2.6),v=k01(u,3,4.8),hy=r*2.7,X=nar?W*.2:W*.25,sp=nar?r*3.1:r*3.4;
      /* 2 N y 6 H: posiciones al inicio, sueltos y al final */
      var N=[[-1,-.85],[1,.85]],F=[cx-X*1.05,cx+X*1.05];
      if(z<1)rot(ctx,u<1.2?'1 N₂ + 3 H₂':'los enlaces se rompen',cx,f*1.7,{px:f*1.2,b:'#94a3b8'});else rot(ctx,v<1?'se forman enlaces N–H':'2 NH₃ (amoníaco)',cx,f*1.7,{px:f*1.2,b:v<1?'#94a3b8':'#0d9488',c:v<1?INK:'#0f766e'});
      var hs=[];for(var j=0;j<3;j++)for(var s=-1;s<=1;s+=2){var hx=cx+(j-1)*sp*1.05+s*r*.6,hy0=cy+hy*.85;hs.push([hx,hy0,cx+(j-1)*sp*1.05+s*sp*.2625,cy+hy*.55]);}
      var fin=[];[0,1].forEach(function(i){[[0,-1.45],[-1.26,.73],[1.26,.73]].forEach(function(o){fin.push([F[i]+o[0]*r,cy+o[1]*r]);});});
      var dest=[fin[1],fin[0],fin[2],fin[4],fin[3],fin[5]];
      hs.forEach(function(h,i){var x=mix(mix(h[0],h[2],z),dest[i][0],v),y=mix(mix(h[1],h[3],z),dest[i][1],v);ion(ctx,x,y,r*.7,'H','#ffffff');});
      [0,1].forEach(function(i){var x0=cx+N[i][1]*r,x1=cx+N[i][0]*r*2.2;ion(ctx,mix(mix(x0,x1,z),F[i],v),mix(cy-hy*.7,cy,v),r,'N',AZ,'#fff');});
      var yc=H*(nar?.82:.86);caja(ctx,cx-W*(nar?.42:.32),yc,W*(nar?.84:.64),f*1.3,5);ctx.fillStyle='#a8a29e';ctx.fill();ctx.strokeStyle='#57534e';ctx.stroke();rot(ctx,'hierro (Fe), el catalizador: no se gasta',cx,yc+f*2.4,{px:f,f:0,c:'#57534e'});}
    else{var hech=p===3?K:Math.min(K,Math.floor(Math.max(0,u-.6)/1.3)),fr=p===3?1:Math.max(0,((u-.6)/1.3)%1),fin2=p===3||hech>=K,
        RA=nar?[m,m,W-2*m,H*.66-m]:[m,m,W*.66-m,H-2*m],SO=nar?[m,H*.66+m,W-2*m,H*.34-2*m]:[W*.66+m,m,W*.34-2*m,H-2*m];
      tenue(ctx,p===3?.4:1,function(){panel(RA[0],RA[1],RA[2],RA[3],'#94a3b8');rot(ctx,'1 N₂  +  3 H₂   →   2 NH₃',RA[0]+RA[2]/2,RA[1]+f*1.3,{px:f*1.1,f:0});
        var rh=Math.min((RA[3]-f*3.2)/Math.max(K,1),nar?56:96),r=Math.min(rh/3.3,RA[2]/(nar?25:26)),y0=RA[1]+f*2.6;
        for(var i=0;i<K;i++){var y=y0+rh*(i+.5),est=i<hech?1:(i===hech&&u>.6?fr:-1);if(est<0)continue;var ap=k01(est,0,.35),pr=i<hech?1:k01(est,.55,.95),x=RA[0]+RA[2]*.12;
          tenue(ctx,ap*(pr>.9?.5:1),function(){N2(x,y,r);for(var j=0;j<3;j++)H2(x+r*3.6+j*r*3.05,y,r);});tenue(ctx,ap,function(){flecha(ctx,RA[0]+RA[2]*.6,y,RA[0]+RA[2]*.66,y,'#475569',nar?2.5:3.5);});
          tenue(ctx,pr,function(){NH3(RA[0]+RA[2]*.76,y+r*.2,r*.86);NH3(RA[0]+RA[2]*.9,y+r*.2,r*.86);});}
        if(!K)rot(ctx,'no se completa ninguna fila',RA[0]+RA[2]/2,RA[1]+RA[3]/2,{px:f,f:0,c:'#475569'});});
      var us=p===3?K:Math.min(K,hech+(u>.6&&hech<K?1:0)),qN=nN-us,qH=nH-3*us,nada=qN+qH===0;
      panel(SO[0],SO[1],SO[2],SO[3],fin2?(nada?'#15803d':'#c2410c'):'#94a3b8',fin2&&!nada?'#fff7ed':'#fff');if(p===3&&!nada){ctx.lineWidth=4;ctx.strokeStyle='#c2410c';caja(ctx,SO[0],SO[1],SO[2],SO[3],12);ctx.stroke();ctx.lineWidth=1;}
      rot(ctx,fin2?(nada?'no sobró nada':'sobró: '+sobra()):'sin reaccionar',SO[0]+SO[2]/2,SO[1]+f*1.3,{px:f*1.1,f:0,c:fin2?(nada?'#15803d':'#c2410c'):INK});
      if(!nada){var c=cuadr(qN+qH,SO[0]+6,SO[1]+f*2.5,SO[2]-12,SO[3]-f*3,1.6),rr=Math.min(nar?13:20,c.cel);c.forEach(function(o,i){(i<qN?N2:H2)(o[0],o[1],rr);});}
      }
    var fz=p===3?1:0;D(p<2?[['N₂ al inicio',nN],['H₂ al inicio',nH],['H₂ necesarios (3 × N₂)',3*nN]]:[['Reactivo limitante',fz?(lim()==='H'?'H₂':lim()==='N'?'N₂':'ninguno'):'¿?',fz],['NH₃ formado',2*(p===3?K:hech),1],['Cálculo (2 NH₃ por fila)','2 × '+K+' = '+2*K]]);
  }
  A=animar(L,paso);g.pinta();
};

/* ── 3. Gas en un cilindro con émbolo ────────────────────────────────────
   Partículas que chocan contra las paredes (sin chocar entre ellas). La
   presión se MIDE con el impulso que las partículas transfieren a las
   paredes por unidad de tiempo, promediado en 1,5 s, y se expresa en atm
   tomando como referencia 1,00 atm a 50 mL y 300 K. La rapidez de las
   partículas es ∝ √T. Mover el émbolo cambia el volumen (Boyle); el control
   de temperatura cambia la rapidez (Charles y Gay-Lussac). */
/* cilindro de vidrio con émbolo de acero (piezas de Blender); xr = cara del émbolo que toca el gas */
function camara(ctx,g,xr){var fin=g.x0+g.wmax+12;
  R3D.vara(ctx,xr+8,g.y0+g.h/2,fin+16,g.y0+g.h/2,11,'#94a3b8');
  if(!R3D.img(ctx,'embolo',xr,g.y0+1,14,g.h-2)){ctx.fillStyle='#475569';ctx.fillRect(xr,g.y0+2,10,g.h-4);}
  if(!R3D.img(ctx,'cilindro',g.x0-5,g.y0-5,fin-g.x0+8,g.h+10)){ctx.strokeStyle='#334155';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(fin,g.y0);ctx.lineTo(g.x0,g.y0);ctx.lineTo(g.x0,g.y0+g.h);ctx.lineTo(fin,g.y0+g.h);ctx.stroke();ctx.lineWidth=1;}}
SIM.cilindro=function(box){
  var L=lienzo(box,function(w){return w<520?1.25:.6;},'Cilindro con un gas: partículas que chocan contra las paredes y un émbolo que se puede mover'),ctx=L.ctx;
  var N=70,P=[],T=300,V=50,imp=[],pts=[],arr=false,Pmed=1,Lc=0,tMed=0;
  var c1=fila(box);
  var rV=deslizador(c1,'Volumen',15,100,1,V,function(x){V=x;return x+' mL';});
  var rT=deslizador(c1,'Temperatura',150,600,10,T,function(x){var old=T;T=x;var f=Math.sqrt(T/old);P.forEach(function(p){p.vx*=f;p.vy*=f;});return x+' K';});
  var c2=fila(box);
  boton(c2,'📋 Registrar punto (P, V)','prim',function(){if(tMed<1.4){msg.innerHTML='Espera un momento: el sensor todavía está midiendo los choques con el volumen nuevo.';return;}pts.push([V,Pmed,T]);});
  boton(c2,'↺ Borrar puntos','',function(){pts=[];});
  var msg=nota(box,'');
  function geo(){var W=L.W,H=L.H,nar=W<520,x0=20,y0=26,h=nar?H*.34:H-60,wmax=W*(nar?.74:.56);return {x0:x0,y0:y0,h:h,w:wmax*V/100,wmax:wmax};}
  function cargar(){var g=geo();P=[];var v0=150;for(var i=0;i<N;i++){var a=rnd(0,PI2),s=v0*Math.sqrt(T/300)*(0.6+Math.random()*0.8);P.push({x:g.x0+rnd(5,g.w-5),y:g.y0+rnd(5,g.h-5),vx:Math.cos(a)*s,vy:Math.sin(a)*s});}
    /* misma energía en horizontal y en vertical (ver «gases»): si no, la P medida queda siempre corrida */
    var ex=0,ey=0;P.forEach(function(p){ex+=p.vx*p.vx;ey+=p.vy*p.vy;});var em=(ex+ey)/2;P.forEach(function(p){p.vx*=Math.sqrt(em/ex);p.vy*=Math.sqrt(em/ey);});}
  cargar();
  L.cv.addEventListener('pointerdown',function(e){var g=geo(),p=L.pos(e);if(Math.abs(p.x-(g.x0+g.w))<22&&p.y>g.y0&&p.y<g.y0+g.h){arr=true;L.cv.setPointerCapture(e.pointerId);}});
  L.cv.addEventListener('pointermove',function(e){if(!arr)return;var g=geo(),p=L.pos(e);V=Math.round(Math.max(15,Math.min(100,(p.x-g.x0)/g.wmax*100)));rV.value=V;rV._upd();imp=[];tMed=0;P.forEach(function(q){if(q.x>g.x0+g.wmax*V/100)q.x=g.x0+g.wmax*V/100-rnd(1,8);});A.dibujar();});
  L.cv.addEventListener('pointerup',function(){arr=false;});
  // referencia: impulso por tiempo y por perímetro esperado a 50 mL y 300 K
  var REF=null;
  function paso(dt){
    if(reubica(L,[P])){imp=[];tMed=0;}
    var W=L.W,H=L.H,nar=W<520,g=geo(),xr=g.x0+g.w;
    P.forEach(function(p){if(p.x>xr)p.x=xr-rnd(1,8);if(p.y>g.y0+g.h)p.y=g.y0+g.h-rnd(1,8);});
    if(dt>0){var J=0,sub=3,h=dt/sub;
      for(var k=0;k<sub;k++)P.forEach(function(p){p.x+=p.vx*h;p.y+=p.vy*h;
        if(p.x<g.x0){p.x=g.x0;p.vx=Math.abs(p.vx);J+=2*Math.abs(p.vx);}
        if(p.x>xr){p.x=xr;J+=2*Math.abs(p.vx);p.vx=-Math.abs(p.vx);}
        if(p.y<g.y0){p.y=g.y0;p.vy=Math.abs(p.vy);J+=2*Math.abs(p.vy);}
        if(p.y>g.y0+g.h){p.y=g.y0+g.h;J+=2*Math.abs(p.vy);p.vy=-Math.abs(p.vy);}});
      var per=2*(g.w+g.h);imp.push([dt,J/per]);var tt=0,jj=0;for(var i=imp.length-1;i>=0;i--){tt+=imp[i][0];jj+=imp[i][1];if(tt>8){imp.splice(0,i);break;}}
      var pr=jj/Math.max(tt,1e-3);
      if(!REF)REF=P.reduce(function(s,p){return s+p.vx*p.vx+p.vy*p.vy;},0)/N*300/T;
      var ref=N*REF/(2*(g.wmax*0.5)*g.h);
      tMed=tt;if(tt>0.5)Pmed=pr/ref;}
    ctx.clearRect(0,0,W,H);
    // cilindro y émbolo
    ctx.fillStyle='#eff6ff';ctx.fillRect(g.x0,g.y0,g.w,g.h);
    var col=T<250?'#2563eb':T<400?'#7c3aed':'#dc2626';P.forEach(function(p){R3D.bola(ctx,p.x,p.y,4.4,col);});
    camara(ctx,g,xr);R3D.bola(ctx,xr+7,g.y0+g.h/2,10,'#f59e0b');
    texto(ctx,'Arrastra el émbolo ↔',g.x0+4,g.y0-8,'#334155','11px Outfit,sans-serif');
    // lecturas
    var lx=nar?16:g.x0+g.wmax+44,lw=nar?W-32:W-lx-10,ly=nar?g.y0+g.h+18:g.y0,pe=nar?'13px':'11px';ctx.fillStyle='#0d2d42';ctx.fillRect(lx,ly,lw,62);
    texto(ctx,tMed<1.4?'P: midiendo…':'P = '+coma(Pmed,2)+' atm',lx+8,ly+20,'#4ade80','800 15px JetBrains Mono,monospace');
    texto(ctx,'V = '+V+' mL · T = '+T+' K',lx+8,ly+38,'#e2e8f0',pe+' Outfit,sans-serif');
    texto(ctx,'P × V = '+coma(Pmed*V,1)+' atm·mL',lx+8,ly+55,'#fde68a',pe+' Outfit,sans-serif');
    // gráfica P contra V
    var gx=lx+26,gy=ly+(nar?86:80),gw=lw-34,gh=nar?H-gy-22:g.h-90,X=function(v){return gx+v/100*gw;},Y=function(p){return gy+gh-p/4*gh;};
    if(gh>40){ctx.strokeStyle='#94a3b8';ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx,gy+gh);ctx.lineTo(gx+gw,gy+gh);ctx.stroke();
      if(nar)texto(ctx,'P (atm)',gx-10,gy-9,'#334155','700 12px Outfit,sans-serif');else texto(ctx,'P',gx-14,gy-6,'#334155');texto(ctx,'V (mL)',gx+gw,gy+gh+14,'#334155','700 '+(nar?12:11)+'px Outfit,sans-serif','right');[1,2,3,4].forEach(function(p){texto(ctx,String(p),gx-4,Y(p)+3,'#475569',(nar?12:10)+'px Outfit,sans-serif','right');});
      ctx.strokeStyle='rgba(124,58,237,.5)';ctx.setLineDash([4,3]);ctx.beginPath();for(var v=12;v<=100;v+=2){var pp=50*T/300/v;if(v===12)ctx.moveTo(X(v),Y(Math.min(4,pp)));else ctx.lineTo(X(v),Y(Math.min(4,pp)));}ctx.stroke();ctx.setLineDash([]);
      pts.forEach(function(q){circ(ctx,X(q[0]),Y(Math.min(4,q[1])),4,q[2]===T?'#dc2626':'#94a3b8');});
      texto(ctx,'- - ley de Boyle a '+T+' K',nar?gx+gw:gx+4,gy+10,'#6d28d9',(nar?12:10)+'px Outfit,sans-serif',nar?'right':'left');}
    msg.innerHTML='La presión <b>no se calcula con la fórmula</b>: se mide contando los choques de las partículas contra las paredes. '+(pts.length<3?'Registra puntos con volúmenes distintos y mira si caen sobre la curva de Boyle.':'Tus '+pts.length+' puntos siguen la curva: P × V se mantiene casi constante, salvo por fluctuaciones, porque hay pocas partículas en el modelo.')+' Si subes la temperatura, las partículas van más rápido y la presión aumenta (Gay-Lussac).';
  }
  var A=animar(L,paso);botonPausa(A,c2);
  rT.addEventListener('input',function(){imp=[];tMed=0;});
  rV.addEventListener('input',function(){imp=[];tMed=0;var g=geo();P.forEach(function(p){if(p.x>g.x0+g.w)p.x=g.x0+g.w-rnd(1,8);});});
  box._prueba=function(seg,vol){if(vol){V=vol;rV.value=vol;rV._upd();rV.dispatchEvent(new Event('input'));}for(var t=0;t<seg;t+=0.02)paso(0.02);return {P:Pmed,V:V,T:T};};
};

/* ── 4. Laboratorio de gases ─────────────────────────────────────────────
   Un cilindro con émbolo y partículas que chocan contra las paredes. La
   presión se MIDE con el impulso de los choques (como un manómetro) y se
   compara con P = nRT/V. Cada mol es un grupo de 40 partículas modelo; la
   rapidez es ∝ √T. Cada ley tiene tres pasos: estado inicial, un solo cambio
   (al doble o a la mitad) y el porqué. El estado inicial queda en gris y los
   recuadros dicen «antes → después», con candado en lo que no cambia.
   R = 0,082 atm·L/(mol·K). */
SIM.gases=function(box){
  box.classList.add('con-guia');
  var L=lienzo(box,function(w){return w<520?1.12:.5;},'Cilindro con gas y émbolo: en gris, la posición inicial; al lado, la gráfica de la ley'),ctx=L.ctx,A=null;
  var R=0.08206,modo='boyle',n=1,n2=0,T=273,V=22.4,Vd=22.4,Vmax=60,P=[],imp=[],tMed=0,Pmed=1,pts=[],arr=false,v0=150,REF=v0*v0*1.0533,mov=null,ini0=null;
  var MOD={
    boyle:{t:'Boyle',x:'V',y:'P',ley:'P₁V₁ = P₂V₂',a:{V:22.4,T:273,n:1,n2:0},b:{V:11.2},fijo:['T','n'],h:'Volumen a la mitad',
      c:'El émbolo baja el volumen de 22,4 L a 11,2 L, sin cambiar T ni n. La presión pasa de 1,00 a <b>2,00 atm: el doble</b>.',q:'Las mismas partículas, con la misma rapidez, tienen la mitad del espacio: <b>chocan el doble de veces</b> contra las paredes. P y V son inversamente proporcionales.'},
    charles:{t:'Charles',x:'T',y:'V',ley:'V₁/T₁ = V₂/T₂',a:{V:22.4,T:273,n:1,n2:0},b:{T:546},fijo:['P','n'],h:'Temperatura absoluta al doble',
      c:'Se calienta de 273 K a 546 K con el émbolo libre (P constante). El volumen pasa de 22,4 L a <b>44,8 L: el doble</b>.',q:'Las partículas van más rápido y empujan el émbolo libre hasta que la presión vuelve a ser 1 atm. La recta, prolongada, llega a V = 0 en −273 °C: el <b>cero absoluto</b>.'},
    gay:{t:'Gay-Lussac',x:'T',y:'P',ley:'P₁/T₁ = P₂/T₂',a:{V:22.4,T:273,n:1,n2:0},b:{T:546},fijo:['V','n'],h:'Temperatura al doble, émbolo fijo',
      c:'Se calienta de 273 K a 546 K, pero el volumen no puede cambiar. La presión pasa de 1,00 a <b>2,00 atm: el doble</b>.',q:'Las partículas van más rápido: chocan <b>más seguido y con más fuerza</b>. Por eso sube la presión de una olla a presión o de una llanta caliente.'},
    avog:{t:'Avogadro',x:'n',y:'V',ley:'V₁/n₁ = V₂/n₂',a:{V:22.4,T:273,n:1,n2:0},b:{n:2},fijo:['P','T'],h:'El doble de moles',
      c:'Se agrega gas: de 1 mol a 2 mol, con P y T constantes. El volumen pasa de 22,4 L a <b>44,8 L: el doble</b>.',q:'Más partículas chocan más y empujan el émbolo libre hasta que la presión vuelve a 1 atm. A 0 °C y 1 atm, 1 mol de gas ideal ocupa 22,4 L.'},
    ideal:{t:'Gas ideal',x:'V',y:'P',ley:'PV = nRT',a:{V:22.4,T:273,n:1,n2:0},b:{V:44.8,T:546},fijo:['n'],h:'Volumen y temperatura al doble',
      c:'V pasa de 22,4 L a 44,8 L y T, de 273 K a 546 K. La presión <b>queda igual</b>: los dos efectos se compensan.',q:'Más espacio baja los choques; más rapidez los sube. <b>PV = nRT</b> junta todas las leyes: el cociente PV/nT siempre da R = 0,082 atm·L/(mol·K).'},
    dalton:{t:'Dalton',x:'n',y:'P',ley:'P total = P(N₂) + P(O₂)',a:{V:40,T:300,n:1,n2:0},b:{n2:1},fijo:['V','T'],h:'Se agrega un segundo gas',
      c:'Había 1 mol de N₂ y se agrega 1 mol de O₂, con V y T constantes. La presión total pasa a <b>ser el doble</b>.',q:'Cada gas choca por su cuenta, como si el otro no estuviera. La presión total es la <b>suma de las presiones parciales</b>.'}};
  function m(){return MOD[modo];}
  function pt(v,t,a){return a*R*t/v;}
  function Pt(){return pt(Vd,T,n+n2);}
  function fijo(){var q=m().fijo;return q.map(function(x){return {P:'la presión',V:'el volumen',T:'la temperatura',n:'los moles'}[x];}).join(' y ');}
  var PS=[
    {h:function(){return modo==='ideal'?'Gas ideal: estado inicial':'Ley de '+m().t+': estado inicial';},t:function(){return '🔒 No '+(m().fijo.length>1?'cambian':'cambia ')+(m().fijo.length>1?' '+fijo():'la cantidad de gas (n)')+'. Mira dónde está el émbolo y cuánto marca la presión. ¿Qué pasará al hacer un cambio?';}},
    {h:function(){return m().h;},t:function(){return m().c;}},
    {h:'¿Por qué? Mira los choques',t:function(){return m().q;}}];
  var g=guia(box,PS,function(){return A;},function(i,rep){if(!ini0&&!rV)return;if(i===0||(i===1&&rep)){pone(m().a);mov=null;fijaV(V);ajustarN();}
    if(i>=1){var f=i===2||g.u>50;if(f)pone(m().b);else mov={t:0,de:{V:V,T:T,n:n,n2:n2}};}});
  var c0=fila(box);pildoras10(c0,Object.keys(MOD).map(function(k){return [k,MOD[k].t];}),modo,function(k){modo=k;preparar();});
  var c1=fila(box);
  function mio(){mov=null;g.libre('Explora',function(){return 'Compara con el estado inicial, que quedó en gris. Registra puntos: ¿caen sobre la línea de <b>'+m().ley+'</b>?';});}
  var rV=deslizador(c1,'Volumen',5,60,0.1,V,function(x){V=x;return coma(x,1)+' L';});
  var rT=deslizador(c1,'Temperatura',100,600,1,T,function(x){var f=Math.sqrt(x/T);T=x;P.forEach(function(p){p.vx*=f;p.vy*=f;});return x+' K ('+String(Math.round(x-273)).replace('-','−')+' °C)';});
  var rN=deslizador(c1,'Moles de gas',0.25,2.5,0.25,n,function(x){n=x;return coma(x,2)+' mol';});
  var rN2=deslizador(c1,'Moles de O₂',0,2,0.25,n2,function(x){n2=x;return coma(x,2)+' mol';});
  var D=datos(box),c2=fila(box);
  boton(c2,'📋 Registrar punto','prim',function(){if(tMed<1.4){msg.innerHTML='Espera un momento: el manómetro todavía está midiendo los choques.';return;}var k=m();pts.push([k.x==='V'?Vd:k.x==='T'?T:n,k.y==='P'?Pmed:Vd]);msg.innerHTML='Punto registrado ('+pts.length+'). Cambia la variable y registra otro.';A.dibujar();});
  boton(c2,'↺ Borrar puntos','',function(){pts=[];A.dibujar();});
  var msg=nota(box,'');
  function val(r,x){r.value=x;r._upd();}
  function pone(o){if(o.V!=null)val(rV,o.V);if(o.T!=null)val(rT,o.T);if(o.n!=null)val(rN,o.n);if(o.n2!=null)val(rN2,o.n2);if(o.n!=null||o.n2!=null)ajustarN();reloj();}
  function fijaV(v){var q=geo(),z=v/Vd;P.forEach(function(p){p.x=q.x0+(p.x-q.x0)*z;});Vd=v;}
  function reloj(){imp=[];tMed=0;}
  function mostrar(r,si){r.parentNode.style.display=si?'':'none';}
  function preparar(){pts=[];mov=null;
    mostrar(rV,modo==='boyle'||modo==='ideal');mostrar(rT,modo==='charles'||modo==='gay'||modo==='ideal');mostrar(rN,modo==='avog'||modo==='ideal'||modo==='dalton');mostrar(rN2,modo==='dalton');
    rN.parentNode.querySelector('span').textContent=modo==='dalton'?'Moles de N₂':'Moles de gas';
    pone(m().a);Vd=V;P=[];ajustarN();ini0={V:V,T:T,n:n+n2,P:pt(V,T,n+n2)};
    msg.innerHTML='Cada punto de color representa muchísimas partículas. <b>Presión (nRT/V)</b> es el valor calculado con la ecuación. La <b>P medida</b> cuenta los choques de estos pocos puntos contra las paredes: por eso sube y baja cerca del valor calculado. En un gas real chocan tantísimas partículas que esa variación no se nota.';g.ir(0);}
  /* misma energía en horizontal y en vertical: como las partículas no chocan entre sí, un reparto desigual dejaría la P medida siempre corrida */
  function normaliza(){if(!P.length)return;['vx','vy'].forEach(function(k){var m2=P.reduce(function(s,p){return s+p[k]*p[k];},0)/P.length,f=Math.sqrt(REF*T/273/2/m2);P.forEach(function(p){p[k]*=f;});});}
  function ajustarN(){var q=geo(),c={a:Math.round(n*40),b:Math.round(n2*40)};['a','b'].forEach(function(e){var act=P.filter(function(p){return p.e===e;});
    while(act.length<c[e]){var a=rnd(0,PI2),s=v0*(0.6+Math.random()*0.8),p={u:Math.random(),w:Math.random(),x:0,y:0,vx:Math.cos(a)*s,vy:Math.sin(a)*s,e:e};p.x=q.x0+4+p.u*(q.w-8);p.y=q.y0+4+p.w*(q.h-8);P.push(p);act.push(p);}
    while(act.length>c[e])P.splice(P.indexOf(act.pop()),1);});normaliza();reloj();}
  function geo(){var W=L.W,H=L.H,nar=W<520,wm=nar?W-74:W*.5,h=nar?H*.35:H*.6,y0=nar?H*.09:H*.16;return {x0:16,y0:y0,h:h,w:wm*Vd/Vmax,wmax:wm};}
  [rV,rT].forEach(function(r){r.addEventListener('input',function(){reloj();mio();});});[rN,rN2].forEach(function(r){r.addEventListener('input',function(){ajustarN();mio();});});
  L.cv.addEventListener('pointerdown',function(e){if(!(modo==='boyle'||modo==='ideal'))return;var q=geo(),p=L.pos(e);if(Math.abs(p.x-(q.x0+q.w))<26&&p.y>q.y0&&p.y<q.y0+q.h){arr=true;L.cv.setPointerCapture(e.pointerId);mio();}});
  L.cv.addEventListener('pointermove',function(e){if(!arr)return;var q=geo(),p=L.pos(e);val(rV,Math.round(Math.max(5,Math.min(60,(p.x-q.x0)/q.wmax*Vmax))*2)/2);reloj();A.dibujar();});
  ['pointerup','pointercancel'].forEach(function(k){L.cv.addEventListener(k,function(){arr=false;});});
  var gAnt=null;
  function paso(dt){g.tic(dt);
    /* cambio lento del paso 2: 1,5 s quieto y 4 s de movimiento */
    if(mov){mov.t+=dt;var z=dt>0||mov.t?k01(mov.t,1.5,5.5):1,b=m().b,o={};['V','T'].forEach(function(k){if(b[k]!=null)o[k]=mix(mov.de[k],b[k],z);});if(o.V!=null||o.T!=null)pone(o);
      ['n','n2'].forEach(function(k){if(b[k]!=null&&mov.t>1.5){var q={};q[k]=Math.min(b[k],mov.de[k]+Math.round((b[k]-mov.de[k])*z*4)/4);if((k==='n'?n:n2)!==q[k])pone(q);}});if(z>=1){pone(b);mov=null;}}
    if(modo==='charles'||modo==='avog')V=Math.min(Vmax,Math.max(5,n*R*T));
    var va=Vd;Vd+=(V-Vd)*(dt>0?Math.min(1,dt*2.5):1);if(Math.abs(Vd-V)<.02)Vd=V;if(Math.abs(Vd-va)>0.05){imp=[];tMed=Math.min(tMed,0.3);}
    var W=L.W,H=L.H,nar=W<520,q=geo(),xr=q.x0+q.w,f=nar?12.5:Math.min(16,W/56);
    /* si cambió el tamaño del lienzo, las partículas se reubican en proporción */
    if(gAnt&&(gAnt.wmax!==q.wmax||gAnt.h!==q.h)){P.forEach(function(p){p.x=q.x0+(p.x-gAnt.x0)*q.wmax/gAnt.wmax;p.y=q.y0+(p.y-gAnt.y0)*q.h/gAnt.h;});reloj();}gAnt=q;
    if(dt>0){var J=0,h=dt/3;P.forEach(function(p){if(p.x>xr)p.x=xr-rnd(1,6);});
      for(var k=0;k<3;k++)P.forEach(function(p){p.x+=p.vx*h;p.y+=p.vy*h;
        if(p.x<q.x0){p.x=q.x0;p.vx=Math.abs(p.vx);J+=2*p.vx;}if(p.x>xr){p.x=xr;J+=2*Math.abs(p.vx);p.vx=-Math.abs(p.vx);p.g=.35;}
        if(p.y<q.y0){p.y=q.y0;p.vy=Math.abs(p.vy);J+=2*p.vy;}if(p.y>q.y0+q.h){p.y=q.y0+q.h;J+=2*Math.abs(p.vy);p.vy=-Math.abs(p.vy);}});
      imp.push([dt,J/(2*(q.w+q.h))]);var tt=0,jj=0;for(var i=imp.length-1;i>=0;i--){tt+=imp[i][0];jj+=imp[i][1];if(tt>8){imp.splice(0,i);break;}}tMed=tt;
      /* impulso esperado para 1 mol (40 partículas) a 273 K en 22,4 L = 1 atm */
      if(tMed>0.5)Pmed=jj/tt/(40*REF/(2*(q.wmax*22.4/Vmax)*q.h));}
    ctx.clearRect(0,0,W,H);ctx.fillStyle='#f8fbff';ctx.fillRect(0,0,W,H);
    ctx.fillStyle=T<250?'#dbeafe':T<400?'#eff6ff':'#fee2e2';ctx.fillRect(q.x0,q.y0,q.w,q.h);
    var otro=ini0&&(Math.abs(Vd-ini0.V)>.4);
    if(otro){var xg=q.x0+q.wmax*ini0.V/Vmax;ctx.strokeStyle='#94a3b8';ctx.lineWidth=5;ctx.setLineDash([9,7]);ctx.beginPath();ctx.moveTo(xg,q.y0);ctx.lineTo(xg,q.y0+q.h);ctx.stroke();ctx.setLineDash([]);ctx.lineWidth=1;}
    if(dt===0&&Math.abs(Vd-va)>.05)P.forEach(function(p){p.x=q.x0+(p.x-q.x0)*Vd/va;});
    P.forEach(function(p){if(p.g>0)p.g-=dt;var c=p.e==='a'?'#7c3aed':'#dc2626';ctx.beginPath();ctx.arc(p.x,p.y,nar?3.8:5,0,PI2);ctx.fillStyle=c;ctx.fill();if(g.i===2&&p.g>0){ctx.strokeStyle='#f59e0b';ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x,p.y,(nar?8:11)-p.g*8,0,PI2);ctx.stroke();ctx.lineWidth=1;}});
    camara(ctx,q,xr);
    if(otro)rot(ctx,'antes: '+coma(ini0.V,1)+' L',xg+(nar&&Vd>ini0.V+17?28:0),Vd>ini0.V+17?q.y0-f*1.3:q.y0+q.h+f*1.3,{al:nar&&Vd>ini0.V+17?'right':'center',px:f,c:'#475569',b:'#94a3b8'});
    rot(ctx,(otro?'ahora: ':'')+coma(Vd,1)+' L',xr+7,q.y0-f*1.3,{px:f*1.05,b:INK});
    if(modo==='boyle'||modo==='ideal'){R3D.bola(ctx,xr+7,q.y0+q.h/2,11,'#f59e0b');if(g.i<=0&&!otro)rot(ctx,nar?'arrastra ↔':'arrastra el émbolo ↔',xr+24,q.y0+q.h/2,{px:f,al:'left'});}
    else if(g.i===0)rot(ctx,modo==='charles'||modo==='avog'?(nar?['émbolo libre','(P = 1 atm)']:'émbolo libre (P = 1 atm)'):'🔒 émbolo fijo',xr+24,q.y0+q.h/2,{px:f,al:'left'});
    if(modo==='dalton'){[['N₂ morado','#7c3aed'],['O₂ rojo','#dc2626']].forEach(function(e,i){rot(ctx,e[0],q.x0+8+i*f*7,q.y0+q.h+f*1.3,{px:f,al:'left',c:e[1],f:0});});}
    /* fuego y termómetro escrito */
    if((modo==='charles'||modo==='gay'||modo==='ideal')&&T>300){var fl=Math.min(1,(T-300)/300);for(i=0;i<(nar?3:4);i++){var fh=(nar?12:18)+(nar?12:24)*fl;R3D.llama(ctx,q.x0+20+i*(otro&&Vd<=ini0.V+17?Math.min(q.w,q.wmax*ini0.V/Vmax-f*5):q.w-40)/(nar?3.4:4),q.y0+q.h+10+fh,fh,performance.now()/1000);}}
    /* gráfica: estado inicial en gris, actual en rojo */
    var K=m(),gx=nar?44:W*.63,gw=nar?W-64:W*.34,gy=nar?H*.6:H*.14,gh=nar?H*.29:H*.66;
    if(modo!=='dalton'){var XR=K.x==='V'?[0,60]:K.x==='T'?[-300,350]:[0,2.6],YR=K.y==='P'?[0,4]:[0,60],X=function(x){return gx+(x-XR[0])/(XR[1]-XR[0])*gw;},Y=function(y){return gy+gh-(Math.min(YR[1],y)-YR[0])/(YR[1]-YR[0])*gh;};
      ctx.fillStyle='#fff';ctx.fillRect(gx,gy,gw,gh);ctx.strokeStyle='#64748b';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx,gy+gh);ctx.lineTo(gx+gw,gy+gh);ctx.stroke();
      rot(ctx,K.y==='P'?'P (atm)':'V (L)',gx-28,gy-f,{px:f,al:'left',f:0});rot(ctx,K.x==='V'?'V (L)':K.x==='T'?'T (°C)':'n (mol)',gx+gw,gy+gh+f*(nar?2.1:2.2),{px:f,al:'right',f:0});
      (K.x==='V'?[0,20,40,60]:K.x==='T'?[-273,0,273]:[0,1,2]).forEach(function(v){rot(ctx,String(v).replace('-','−'),X(v),gy+gh+f*.9,{px:f*.88,f:0,c:'#475569'});});(K.y==='P'?[0,1,2,3,4]:[0,20,40,60]).forEach(function(v){rot(ctx,String(v),gx-6,Y(v),{px:f*.88,al:'right',f:0,c:'#475569'});});
      ctx.strokeStyle='#7c3aed';ctx.setLineDash([6,4]);ctx.lineWidth=2;ctx.beginPath();var pr=true;for(i=0;i<=80;i++){var xv=XR[0]+(XR[1]-XR[0])*i/80,yv=K.x==='V'?(xv>0?(n+n2)*R*T/xv:99):modo==='charles'?n*R*(xv+273):modo==='gay'?n*R*(xv+273)/V:xv*R*T;if(yv<YR[0]||yv>YR[1]){pr=true;continue;}if(pr){ctx.moveTo(X(xv),Y(yv));pr=false;}else ctx.lineTo(X(xv),Y(yv));}ctx.stroke();ctx.setLineDash([]);ctx.lineWidth=1;
      rot(ctx,K.ley,K.x==='V'?gx+gw-4:gx+gw*.04,gy+f*.9,{px:f*1.05,al:K.x==='V'?'right':'left',c:'#6d28d9',f:0});
      pts.forEach(function(o){circ(ctx,X(K.x==='T'?o[0]-273:o[0]),Y(o[1]),4.5,'#0d2d42');});
      var pun=function(v,t,a){return [K.x==='V'?v:K.x==='T'?t-273:a,K.y==='P'?pt(v,t,a):v];},A0=pun(ini0.V,ini0.T,ini0.n),A1=pun(Vd,T,n+n2);
      if(Math.hypot(X(A0[0])-X(A1[0]),Y(A0[1])-Y(A1[1]))>16){circ(ctx,X(A0[0]),Y(A0[1]),8,'#94a3b8');rot(ctx,'antes',X(A0[0])+13,Y(A0[1])+(K.x==='V'?-f*.9:f*.9),{px:f,al:'left',c:'#475569'});}circ(ctx,X(A1[0]),Y(A1[1]),8,'#dc2626');rot(ctx,'ahora',X(A1[0])+(K.x==='V'?13:-13),Y(A1[1])-(K.x==='V'?f*.9:f*.5),{px:f,al:K.x==='V'?'left':'right',c:'#b91c1c'});}
    else{var pa=[['N₂',pt(Vd,T,n),'#7c3aed'],['O₂',pt(Vd,T,n2),'#dc2626'],['total',Pt(),INK]],bw=gw/4.4,mxp=Math.max(1.3,Pt()*1.35);ctx.strokeStyle='#64748b';ctx.beginPath();ctx.moveTo(gx,gy+gh);ctx.lineTo(gx+gw,gy+gh);ctx.stroke();
      pa.forEach(function(e,i){var x=gx+gw*(i+.5)/3,hb=gh*e[1]/mxp;ctx.fillStyle=e[2];ctx.fillRect(x-bw/2,gy+gh-hb,bw,hb);rot(ctx,coma(e[1],2)+' atm',x,gy+gh-hb-f*.9,{px:f,f:0});rot(ctx,e[0],x,gy+gh+f*1.1,{px:f*1.05,f:0,c:e[2]});if(i<2)rot(ctx,i?'=':'+',gx+gw*(i+1)/3,gy+gh+f*1.1,{px:f*1.2,f:0});});rot(ctx,'presiones parciales',gx+gw/2,gy-f*.5,{px:f,f:0,c:'#475569'});}
    /* antes → después, con candado en lo que no cambia */
    function tar(k,nom,a,b,un,d){var fj=K.fijo.indexOf(k)>=0,r=b/a,ig=Math.abs(r-1)<.02,x=ig?'igual':Math.abs(r-2)<.03?'el doble':Math.abs(r-.5)<.01?'la mitad':'× '+coma(r,2);return [(fj?'🔒 ':'')+nom,ig?coma(b,d)+' '+un:coma(a,d)+' → '+coma(b,d)+' '+un+'<small style="display:block;color:'+(x==='el doble'||x==='la mitad'?'#b91c1c':'#475569')+'">'+x+'</small>',!fj&&!ig];}
    D([tar('P','Presión (nRT/V)',ini0.P,Pt(),'atm',2),tar('V','Volumen',ini0.V,Vd,'L',1),tar('T','Temperatura',ini0.T,T,'K',0),tar('n','Moles',ini0.n,n+n2,'mol',2),['P medida (choques)',tMed<1.4?'midiendo…':coma(Pmed,2)+' atm'],['PV/nT (con P medida)',tMed<1.4?'…':'≈ '+coma(Pmed*Vd/((n+n2)*T),3)]]);
  }
  preparar();A=animar(L,paso);g.pinta();
};

/* ── 5. Disolución en vivo ───────────────────────────────────────────────
   Un cristal en el fondo de un vaso con moléculas de agua (O rojo δ−, H
   blancos δ+). Las moléculas se orientan: el O hacia los cationes (Na⁺) y
   los H hacia los aniones (Cl⁻). Una partícula del borde del cristal se
   suelta cuando la rodean suficientes moléculas de agua (hidratación); la
   rapidez crece con la temperatura y al agitar. Si la solución llega a su
   límite (saturada), las partículas vuelven al cristal tan rápido como
   salen: equilibrio. Azúcar: se separan moléculas enteras (no iones).
   Aceite: apolar, no se disuelve y queda flotando. */
SIM.disolucion=function(box){
  var L=lienzo(box,function(w){return w<520?.88:.62;},'Vaso con agua y un cristal que se disuelve: las moléculas de agua rodean las partículas'),ctx=L.ctx;
  var sust='nacl',T=20,agita=0,Wm=[],C=[],libres=[],sat=false;
  var DAT={nacl:{n:'Sal (NaCl)',cap:function(T){return 15+T*0.03;}},azucar:{n:'Azúcar (sacarosa)',cap:function(T){return 9+T*0.18;}},aceite:{n:'Aceite',cap:function(){return 0;}}};
  var c1=fila(box);pildoras10(c1,[['nacl','🧂 Sal (iónica)'],['azucar','🍬 Azúcar'],['aceite','🛢️ Aceite (apolar)']],sust,function(k){sust=k;iniciar();});
  var c2=fila(box);
  deslizador(c2,'Temperatura',0,100,1,T,function(x){T=x;return x+' °C';});
  boton(c2,'🥄 Agitar','prim',function(){agita=2.5;A.play();});
  boton(c2,'↺ Empezar de nuevo','',function(){iniciar();});
  var msg=nota(box,'');
  function iniciar(){var W=L.W,H=L.H;Wm=[];C=[];libres=[];
    for(var i=0;i<70;i++)Wm.push({x:rnd(0.06,0.94)*W,y:rnd(0.25,0.9)*H,vx:rnd(-40,40),vy:rnd(-40,40),a:rnd(0,PI2)});
    var cols=6,filas=4,s=17,x0=W*0.5-cols*s/2,y0=H*0.93-filas*s;
    if(sust==='aceite'){for(i=0;i<24;i++)C.push({x:W*0.5+rnd(-60,60),y:H*0.22+rnd(-6,6),t:'o',fijo:true});}
    else for(var f=0;f<filas;f++)for(var c=0;c<cols;c++)C.push({gx:c,gy:f,x:x0+c*s+s/2,y:y0+f*s+s/2,t:sust==='nacl'?((c+f)%2?'cl':'na'):'s',enCristal:true});
    A&&A.dibujar();}
  function borde(p){if(!p.enCristal)return false;var vec=C.filter(function(q){return q.enCristal&&Math.abs(q.gx-p.gx)+Math.abs(q.gy-p.gy)===1;});return vec.length<4&&!C.some(function(q){return q.enCristal&&q.gx===p.gx&&q.gy===p.gy-1;});}
  function paso(dt){
    if(reubica(L,[Wm,C,libres]))C.forEach(function(p){if(p.enCristal){p.x=L.W*.5-51+p.gx*17+8.5;p.y=L.H*.93-68+p.gy*17+8.5;}});
    var W=L.W,H=L.H,top=H*0.19,fondo=H*0.95,izq=W*0.04,der=W*0.96,v=40+T*1.4+agita*90;
    if(dt>0){agita=Math.max(0,agita-dt);
      Wm.forEach(function(m){m.vx+=gauss()*v*3*dt;m.vy+=gauss()*v*3*dt;var sp=Math.hypot(m.vx,m.vy);if(sp>v){m.vx*=v/sp;m.vy*=v/sp;}
        if(agita>0){var cx=W/2,cy=H*0.55,dx=m.x-cx,dy=m.y-cy;m.vx+=-dy*0.9*dt*agita;m.vy+=dx*0.9*dt*agita;}
        mover(m,dt,izq+8,top+6,der-8,fondo-W*0.05*Math.pow(Math.abs(m.x-W/2)/(W*0.46),4));
        // orientación: hacia el ion más cercano
        var cerca=null,dmin=34;C.concat(libres).forEach(function(q){if(q.t==='o')return;var d=Math.hypot(q.x-m.x,q.y-m.y);if(d<dmin){dmin=d;cerca=q;}});
        var obj=cerca?Math.atan2(cerca.y-m.y,cerca.x-m.x)+(cerca.t==='cl'?Math.PI:0):m.a+gauss()*2*dt;var da=Math.atan2(Math.sin(obj-m.a),Math.cos(obj-m.a));m.a+=da*Math.min(1,6*dt);});
      var cap=DAT[sust].cap(T),nlib=libres.length;sat=nlib>=cap;
      C.forEach(function(p){if(!p.enCristal||sat||sust==='aceite'||!borde(p))return;var rodea=Wm.filter(function(m){return Math.hypot(m.x-p.x,m.y-p.y)<30;}).length;
        if(rodea>=2&&Math.random()<(0.6+T*0.025+agita*1.2)*dt){p.enCristal=false;p.vx=rnd(-30,30);p.vy=rnd(-60,-20);libres.push(p);}});
      C=C.filter(function(p){return p.enCristal||p.t==='o';});
      // equilibrio: si hay más disuelto que el límite, algunas vuelven al cristal
      if(libres.length>cap&&sust!=='aceite'){var hueco=null;libres.forEach(function(q,i){if(hueco||Math.random()>0.6*dt)return;var cand=libres[i];var cols=6,s=17,x0=W*0.5-cols*s/2,y0=H*0.93-4*s;
        for(var f=3;f>=0&&!hueco;f--)for(var c=0;c<cols;c++){if(!C.some(function(z){return z.gx===c&&z.gy===f;})&&(f===3||C.some(function(z){return z.gx===c&&z.gy===f+1;}))&&(sust!=='nacl'||((c+f)%2?'cl':'na')===cand.t)){hueco={c:c,f:f,x:x0+c*s+s/2,y:y0+f*s+s/2,q:cand};break;}}});
        if(hueco){var q=hueco.q;libres.splice(libres.indexOf(q),1);q.enCristal=true;q.gx=hueco.c;q.gy=hueco.f;q.x=hueco.x;q.y=hueco.y;C.push(q);}}
      libres.forEach(function(p){p.vx+=gauss()*v*2*dt;p.vy+=gauss()*v*2*dt;var sp=Math.hypot(p.vx,p.vy),mx=v*0.6;if(sp>mx){p.vx*=mx/sp;p.vy*=mx/sp;}
        if(agita>0){var cx=W/2,cy=H*0.55,dx=p.x-cx,dy=p.y-cy;p.vx+=-dy*0.9*dt*agita;p.vy+=dx*0.9*dt*agita;}mover(p,dt,izq+10,top+8,der-10,fondo-6-W*0.05*Math.pow(Math.abs(p.x-W/2)/(W*0.46),4));});
      if(sust==='aceite')C.forEach(function(o){o.x+=gauss()*8*dt;o.y=Math.max(top+4,Math.min(top+26,o.y+gauss()*6*dt));});}
    ctx.clearRect(0,0,W,H);R3D.liquido(ctx,izq,top,der-izq,fondo-top+4,'#c3e6fa',0.75);
    function dibuja(p){if(p.t==='na')R3D.bola(ctx,p.x,p.y,7,'#E69F00');else if(p.t==='cl')R3D.bola(ctx,p.x,p.y,9.5,'#0072B2');else if(p.t==='s'){if(R3D.img(ctx,'grumo',p.x-9.5,p.y-9.5,19,19,{c:'#d97706'}))return;ctx.fillStyle='#d97706';ctx.beginPath();for(var k=0;k<6;k++){var a=k*Math.PI/3;ctx.lineTo(p.x+Math.cos(a)*8,p.y+Math.sin(a)*8);}ctx.closePath();ctx.fill();}else R3D.bola(ctx,p.x,p.y,8.5,'#facc15');}
    libres.forEach(function(p){ctx.strokeStyle='rgba(37,99,235,.35)';ctx.setLineDash([2,3]);ctx.beginPath();ctx.arc(p.x,p.y,15,0,PI2);ctx.stroke();ctx.setLineDash([]);});
    C.forEach(dibuja);libres.forEach(dibuja);
    Wm.forEach(function(m){var ox=m.x,oy=m.y,a=m.a;R3D.bola(ctx,ox,oy,5.6,'#ef4444');[0.95,-0.95].forEach(function(d){R3D.bola(ctx,ox-Math.cos(a+d)*6,oy-Math.sin(a+d)*6,3.6,'#ffffff');});});
    // bombillo de conductividad
    var ion=sust==='nacl'?libres.length:0,brillo=Math.min(1,ion/12);var bo=Math.max(30,Math.min(56,H*0.125)),ex=der-bo*1.1,ey=bo*0.42;
    [-1,1].forEach(function(q){ctx.strokeStyle='#475569';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ex+q*bo*0.1,ey+bo*0.5);ctx.quadraticCurveTo(ex+q*bo*0.45,ey+bo*0.55,ex+q*bo*0.45,top+bo*0.25);ctx.stroke();ctx.lineWidth=1;R3D.img(ctx,'barra',ex+q*bo*0.45-bo*0.09,top+bo*0.2,bo*0.18,bo*1.05,{c:'#64748b'});});
    R3D.vaso(ctx,izq,top-20,der-izq,fondo-top+20);R3D.bombillo(ctx,ex,ey,bo,brillo);
    texto(ctx,brillo>0.1?'conduce':'no conduce',ex-bo*0.55,ey+4,brillo>0.1?'#a16207':'#334155','800 12px Outfit,sans-serif','right');
    var nar=W<520,lim=sust==='aceite'?'':'límite a '+T+' °C ≈ '+Math.round(DAT[sust].cap(T)),ft='700 '+(nar?12.5:12)+'px Outfit,sans-serif';texto(ctx,'Disuelto: '+libres.length+(lim&&!nar?' · '+lim:''),izq+4,14,'#0d2d42',ft);if(nar&&lim)texto(ctx,lim,izq+4,30,'#0d2d42',ft);
    var restan=C.filter(function(p){return p.enCristal;}).length;
    msg.innerHTML=sust==='aceite'?'El aceite es <b>apolar</b>: las moléculas de agua se atraen entre ellas (puentes de hidrógeno) y no rodean al aceite, que queda flotando. <b>Semejante disuelve a semejante.</b>'
      :(sust==='nacl'?'Las moléculas de agua se orientan: el <b>O (δ−)</b> hacia el Na⁺ y los <b>H (δ+)</b> hacia el Cl⁻. Cuando varias rodean un ion del borde, lo arrancan del cristal: <b>disociación e hidratación</b>. Los iones libres hacen que la solución <b>conduzca</b> la electricidad.':'El azúcar se disuelve como <b>moléculas enteras</b> (no se separa en iones): por eso la solución <b>no conduce</b> la electricidad. El agua la rodea por puentes de hidrógeno con sus −OH.')
      +' '+(restan===0?'Se disolvió todo: la solución es <b>insaturada</b>.':sat?'La solución está <b>saturada</b>: ya no se disuelve más a esta temperatura (las partículas vuelven al cristal tan rápido como salen). Sube la temperatura y observa.':'Todavía se está disolviendo: <b>insaturada</b>. Agita o calienta para hacerlo más rápido.');
  }
  var A=null;A=animar(L,paso);botonPausa(A,c2);iniciar();
  box._prueba=function(seg,cfg){if(cfg&&cfg.sust&&cfg.sust!==sust){sust=cfg.sust;iniciar();}if(cfg&&cfg.T!=null)T=cfg.T;for(var t=0;t<seg;t+=0.05)paso(0.05);return {libres:libres.length,cristal:C.filter(function(p){return p.enCristal;}).length,sat:sat};};
};

/* ── 6. Prepara y diluye una solución, paso a paso ───────────────────────
   Sulfato de cobre(II) anhidro, CuSO₄ (159,6 g/mol): polvo blanco que da una
   solución azul; el color depende de la concentración. Cada punto representa
   0,5 g de soluto. Pasos: pesar, disolver, completar hasta la marca y diluir
   (antes y después lado a lado, con los mismos puntos: C₁V₁ = C₂V₂). */
SIM.preparar=function(box){
  box.classList.add('con-guia');
  var L=lienzo(box,function(w){return w<520?.92:.5;},'Preparación de una solución de sulfato de cobre: pesar, disolver, completar hasta la marca y diluir'),ctx=L.ctx,A=null;
  var M=159.6,m=8,Vs=250,agua=0,pts=[],reto=null,oculta=false;/* oculta: hay un reto sin revisar y no se muestran los valores calculados */
  /* moles con 4 decimales, como se muestran, para que la cuenta del cuaderno dé lo mismo que la pantalla */
  function n(){return Math.round(m/M*1e4)/1e4;}function C1(){return n()/(Vs/1000);}function C2(){return n()/((Vs+agua)/1000);}function sat(){return C1()>1.27;}function satV(){return n()/(Vs*.6/1000)>1.27;}
  var PS=[
    {h:'Pesar el soluto',t:function(){return 'Se pesan <b>'+coma(m,1)+' g</b> de sulfato de cobre(II) anhidro, un polvo blanco. '+(oculta?'¿Cuántos moles son? Calcúlalo en tu cuaderno.':'En moles: '+coma(m,1)+' g ÷ 159,6 g/mol = <b>'+coma(n(),4)+' mol</b>.');}},
    {h:'Disolver en un vaso',t:function(){return 'Se disuelve en <b>menos agua</b> de la que tendrá la solución final ('+Vs+' mL). Los iones Cu²⁺, rodeados por agua, le dan el color azul.'+(satV()?' Aquí es tanto soluto que en el vaso <b>queda polvo sin disolver</b>.':'');}},
    {h:'Pasar al matraz y completar hasta la marca',t:function(){return sat()?'<b>No se disuelve todo:</b> a 20 °C caben cerca de 1,3 mol por litro. Usa menos soluto o más volumen.':'Se agrega agua hasta la marca de aforo: <b>'+Vs+' mL de solución</b>. '+(oculta?'Llevas '+coma(m,1)+' g. ¿Cuál es la molaridad? Ajusta los controles y pulsa <b>«Revisar el reto»</b>.':'Molaridad = '+coma(n(),4)+' mol ÷ '+coma(Vs/1000,3)+' L = <b>'+coma(C1(),3)+' mol/L</b>.');}},
    {h:'Diluir: antes y después',t:function(){return sat()?'<b>Primero prepara una solución sin polvo en el fondo:</b> baja la masa o sube el volumen. Si queda soluto sin disolver, esta cuenta no sirve.':'Se agregan '+agua+' mL de agua. <b>Los puntos son los mismos</b> ('+pts.length+'): el soluto no cambia, solo se reparte en más volumen. Por eso C₁V₁ = C₂V₂.';}}];
  var g=guia(box,PS,function(){return A;},function(i){if(i===3&&agua===0)pone(Math.min(500,Vs));});
  var c1=fila(box);
  var rm=deslizador(c1,'Masa de CuSO₄',0.5,40,0.5,m,function(x){m=x;ajustar();return coma(x,1)+' g';});
  var rv=deslizador(c1,'Volumen de solución',50,500,10,Vs,function(x){Vs=x;return x+' mL';});
  var rA=deslizador(c1,'Agua para diluir',0,500,10,0,function(x){agua=x;return '+'+x+' mL';});
  function pone(x){rA.value=x;rA._upd();}
  [rm,rv].forEach(function(r){r.addEventListener('input',function(){oculta=!!reto;g.pinta();});});
  rm.addEventListener('input',function(){if(A)A.dibujar();});rv.addEventListener('input',function(){if(g.i<2)g.ir(2);g.u=99;A.dibujar();});rA.addEventListener('input',function(){if(g.i!==3)g.ir(3);g.u=99;A.dibujar();});
  var D=datos(box),c2=fila(box);
  boton(c2,'🎯 Reto','prim',function(){var vs=[100,200,250,500],cs=[0.1,0.2,0.25,0.4];reto={V:vs[Math.floor(Math.random()*4)],C:cs[Math.floor(Math.random()*4)]};oculta=true;bX.style.display='';g.ir(2);
    rev.innerHTML='🎯 <b>Reto:</b> prepara <b>'+reto.V+' mL</b> de CuSO₄ <b>'+coma(reto.C,2)+' M</b>. Calcula primero en tu cuaderno los gramos y luego ajusta la masa y el volumen de solución.';});
  boton(c2,'✔ Revisar el reto','',function(){if(!reto){rev.innerHTML='Primero pulsa «Reto».';return;}var C=C1(),gok=reto.C*reto.V/1000*M;oculta=false;g.pinta();A.dibujar();
    if(Math.abs(Vs-reto.V)<1&&Math.abs(m-gok)<=Math.max(.26,gok*.03)){rev.innerHTML='✅ <b>¡Bien preparada!</b> '+coma(reto.C,2)+' mol/L × '+coma(reto.V/1000,3)+' L = '+coma(reto.C*reto.V/1000,4)+' mol × 159,6 g/mol = <b>'+coma(gok,2)+' g</b>'+(Math.abs(m-gok)>.005?' (esta balanza va de 0,5 en 0,5 g: '+coma(m,1)+' g es lo más cercano)':'')+'.';reto=null;bX.style.display='none';}
    else rev.innerHTML='🔎 Todavía no: tu solución es '+coma(C,3)+' M en '+Vs+' mL. Pista: moles = M × V (en litros); gramos = moles × 159,6 g/mol.';});
  var bX=boton(c2,'✕ Salir del reto','',function(){reto=null;oculta=false;bX.style.display='none';rev.innerHTML=INI;g.pinta();A.dibujar();});bX.style.display='none';
  var INI='Cada punto representa 0,5 g de soluto. Se supone que los volúmenes se suman al diluir.',rev=nota(box,INI);
  function ajustar(){var k=Math.round(m/0.5);while(pts.length<k){var i=pts.length+1;pts.push({u:(i*.75488)%1,w:(i*.56984)%1,f:i});}pts.length=k;}
  ajustar();
  function azul(C){return Math.min(.9,.06+C/.5*.8);}
  function polvo(cx,yb,k){var w=k*Math.pow(m/40,1/3)*1.5+6,h=w*.42;ctx.beginPath();ctx.moveTo(cx-w,yb);ctx.quadraticCurveTo(cx-w*.35,yb-h*.6,cx,yb-h*1.15);ctx.quadraticCurveTo(cx+w*.35,yb-h*.6,cx+w,yb);ctx.closePath();ctx.fillStyle='#fbfdff';ctx.fill();ctx.strokeStyle='#94a3b8';ctx.lineWidth=1.5;ctx.stroke();ctx.lineWidth=1;return h;}
  function puntos(x,y,w,h,t,k){var q=k==null?1:k;pts.forEach(function(p,i){if(i>=pts.length*q)return;ctx.beginPath();ctx.arc(x+p.u*w+Math.sin(t+p.f)*2,y+p.w*h+Math.cos(t*.8+p.f)*2,3.4,0,PI2);ctx.fillStyle='#1e3a8a';ctx.fill();ctx.strokeStyle='#fff';ctx.stroke();});}
  /* vaso con solución: llega hasta la fracción q de su altura */
  function vaso(x,y,w,h,q,C,t){var hl=h*q,yl=y+h-hl;R3D.liquido(ctx,x,yl,w,hl,'#e0f2fe',.6);R3D.liquido(ctx,x,yl,w,hl,'#2563eb',azul(C));if(hl>14)puntos(x+10,yl+w*.05+6,w-20,hl-w*.1-14,t);R3D.vaso(ctx,x,y,w,h);return yl;}
  function paso(dt){g.tic(dt);
    var W=L.W,H=L.H,nar=W<520,p=g.i,u=g.u,f=nar?12.5:Math.min(17,W/54),t=performance.now()/1000,cx=W/2;
    ctx.clearRect(0,0,W,H);ctx.fillStyle='#f8fbff';ctx.fillRect(0,0,W,H);
    if(p===0){var bw=Math.min(W*.62,360),by=H*.62,bh=H*.24,k=k01(u,.6,2.4);
      caja(ctx,cx-bw/2,by,bw,bh,14);ctx.fillStyle='#cbd5e1';ctx.fill();ctx.strokeStyle='#64748b';ctx.lineWidth=2;ctx.stroke();ctx.lineWidth=1;
      caja(ctx,cx-bw*.27,by+bh*.24,bw*.54,bh*.54,8);ctx.fillStyle=INK;ctx.fill();rot(ctx,coma(m*k,1)+' g',cx,by+bh*.52,{px:f*1.5,c:'#4ade80',f:0});
      ctx.fillStyle='#94a3b8';ctx.fillRect(cx-bw*.36,by-9,bw*.72,9);ctx.beginPath();ctx.ellipse(cx,by-18,bw*.27,bw*.045,0,0,PI2);ctx.fillStyle='#e0f2fe';ctx.fill();ctx.strokeStyle='#7dd3fc';ctx.lineWidth=2;ctx.stroke();ctx.lineWidth=1;
      if(k>0)tenue(ctx,k,function(){polvo(cx,by-16,bw*.13);});
      rot(ctx,nar?['CuSO₄ anhidro','(polvo blanco)']:'CuSO₄ anhidro (polvo blanco)',cx,by-bw*.13-f*(nar?3.4:2.6),{px:f,b:'#94a3b8'});rot(ctx,'balanza',cx,by+bh+f*1.2,{px:f,f:0,c:'#475569'});}
    else if(p===1){var w=Math.min(W*.5,H*.62),h=w*.82,x=cx-w/2,y=H*.5-h*.42,dm=satV()?.7:1,d=k01(u,1,5)*dm,q=.5;
      R3D.liquido(ctx,x,y+h*(1-q),w,h*q,'#e0f2fe',.6);R3D.liquido(ctx,x,y+h*(1-q),w,h*q,'#2563eb',azul(n()/(Vs*.6/1000))*d);
      if(d<1)tenue(ctx,1-d,function(){polvo(cx,y+h*.95,w*.17);});puntos(x+12,y+h*(1-q)+16,w-24,h*q-34,t,d);R3D.vaso(ctx,x,y,w,h);
      var a=u<6?Math.sin(u*2.2)*.16:.16;ctx.save();ctx.translate(cx+w*.12,y+h*.9);ctx.rotate(a+.2);ctx.fillStyle='rgba(148,163,184,.75)';caja(ctx,-4,-h*1.12,8,h*1.12,4);ctx.fill();ctx.restore();
      rot(ctx,nar?'varilla':'varilla de agitación',cx+w*.2+(nar?w*.22:w*.36),y-h*(nar?.2:.13),{px:f,al:'left',f:0,c:'#475569'});rot(ctx,d<dm?'se está disolviendo…':dm<1?'queda polvo sin disolver':'todo disuelto',cx,y+h+f*1.5,{px:f,c:'#1d4ed8',f:0});}
    else if(p===2){/* matraz aforado */
      var R=Math.min(W*.21,H*.27),yb=H*.9,cy=yb-R*.92,nw=R*.17,yt=H*.05,ym=yt+(cy-R-yt)*.42,z=k01(u,.8,5),yl0=cy+R*.1,yl=mix(yl0,ym,z),col=azul(mix(C1()*1.8,C1(),z));
      function forma(){ctx.beginPath();ctx.moveTo(cx-nw,yt);ctx.lineTo(cx-nw,cy-R*.93);ctx.bezierCurveTo(cx-nw,cy-R*.75,cx-R,cy-R*.7,cx-R,cy);ctx.bezierCurveTo(cx-R,cy+R*.6,cx-R*.72,yb,cx-R*.55,yb);ctx.lineTo(cx+R*.55,yb);ctx.bezierCurveTo(cx+R*.72,yb,cx+R,cy+R*.6,cx+R,cy);ctx.bezierCurveTo(cx+R,cy-R*.7,cx+nw,cy-R*.75,cx+nw,cy-R*.93);ctx.lineTo(cx+nw,yt);}
      ctx.save();forma();ctx.closePath();ctx.fillStyle='rgba(255,255,255,.9)';ctx.fill();ctx.clip();ctx.fillStyle='#e0f2fe';ctx.fillRect(cx-R,yl,R*2,yb-yl);ctx.globalAlpha=col;ctx.fillStyle='#2563eb';ctx.fillRect(cx-R,yl,R*2,yb-yl);ctx.globalAlpha=1;ctx.restore();
      puntos(cx-R*.62,cy+R*.16-R*.5*z,R*1.24,R*(.62+.5*z),t);
      forma();ctx.strokeStyle='#64748b';ctx.lineWidth=3;ctx.stroke();ctx.strokeStyle='#dc2626';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx-nw*1.5,ym);ctx.lineTo(cx+nw*1.5,ym);ctx.stroke();ctx.lineWidth=1;
      rot(ctx,nar?['marca de','aforo: '+Vs+' mL']:'marca de aforo: '+Vs+' mL',cx+nw*1.5+10,ym,{px:f,al:'left',c:'#b91c1c'});
      if(z>0&&z<1)rot(ctx,'agua ↓',cx-nw-10,yt+f,{px:f,al:'right',c:'#0369a1'});if(z===1)rot(ctx,oculta?'¿? mol/L':coma(C1(),3)+' mol/L',cx-R-8,nar?cy-R*1.05:cy,{px:f*1.15,al:'right',b:'#2563eb'});rot(ctx,nar?['matraz','aforado']:'matraz aforado',cx+R+8,cy+R*.5,{px:f,al:'left',f:0,c:'#475569'});}
    else{var vw=nar?W*.32:Math.min(W*.27,250),vh=H*.62,vy=H*.17,Vt=Vs+agua,z2=k01(u,1,4.5),xa=W*(nar?.21:.27)-vw/2,xb=W*(nar?.79:.73)-vw/2,e=.88/Vt,qa=Math.max(.12,Vs*e),qb=mix(qa,Math.max(.12,Vt*e),z2),Vn=Vs+agua*z2;
      vaso(xa,vy,vw,vh,qa,C1(),t);vaso(xb,vy,vw,vh,qb,n()/(Vn/1000),t);flecha(ctx,xa+vw+W*.035,vy+vh*.5,xb-W*.035,vy+vh*.5,'#0369a1',nar?4:6);rot(ctx,'+ agua',W/2,vy+vh*.5-f*1.6,{px:f,c:'#0369a1',f:0});
      rot(ctx,'ANTES',xa+vw/2,vy-f*1.9,{px:f*1.1,f:0});rot(ctx,'DESPUÉS',xb+vw/2,vy-f*1.9,{px:f*1.1,f:0});
      [[xa,Vs,C1()],[xb,Math.round(Vn),n()/(Vn/1000)]].forEach(function(o){rot(ctx,[o[1]+' mL',oculta?'¿? mol/L':coma(o[2],3)+' mol/L'],o[0]+vw/2,vy+vh+f*2.1,{px:f*1.1,f:0,c:'#1d4ed8'});});}
    if(oculta)D([['Masa',coma(m,1)+' g'],['Volumen de solución',Vs+' mL'],['Molaridad','¿? (pulsa Revisar)',1]]);
    else if(p===3)D([['Moles de soluto (no cambian)',coma(n(),4)+' mol',1],['C₁ × V₁',coma(C1(),4)+' M × '+Vs+' mL = '+coma(C1()*Vs,1)+' mmol'],['C₂ × V₂',coma(C2(),4)+' M × '+(Vs+agua)+' mL = '+coma(C2()*(Vs+agua),1)+' mmol']]);
    else D([['Moles de soluto',coma(n(),4)+' mol',p===0],['Molaridad',sat()?'no se disuelve todo':coma(C1(),3)+' mol/L',p===2],['% m/v',coma(m/Vs*100,2)+' %'],['g/L',coma(m/(Vs/1000),1)+' g/L'],['ppm (mg/L)',Math.round(m*1000/(Vs/1000)).toLocaleString('es-CO')]]);
  }
  A=animar(L,paso);g.pinta();
};

function iniciar(){document.querySelectorAll('.sim[data-sim]').forEach(function(b){if(b.dataset.listo)return;b.dataset.listo='1';var f=SIM[b.dataset.sim];if(f)try{f(b);}catch(e){b.innerHTML='<p>No se pudo iniciar la simulación.</p>';if(window.console)console.error(e);}});}
function empezar(){conR3D(iniciar);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',empezar);else empezar();
window.SIM10=SIM;
})();
