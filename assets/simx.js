/* ═══ IonNom — simulaciones nuevas (simx.js)
   Cada página pone <div data-simx="nombre" data-titulo="…"></div> y este archivo arma el canvas,
   los controles y la animación (con botón de pantalla completa de pantalla.js):
   - titulacion    (ph.html)         bureta, lupa de partículas y curva, por pasos
   - pila          (reacciones, electroquimica) pila galvánica, por pasos
   - cambioEstado  (modelos.html)    curva de calentamiento del agua con partículas
   - colisiones    (reacciones, velocidad) choques efectivos y barrera, por pasos
   - cristal       (enlace.html)     cristal de NaCl en 3D que se gira con el dedo
   - equilibrio    (velocidad.html)  N₂O₄ ⇌ 2 NO₂: velocidades, Q, Kc y Le Châtelier
   - perfil        (velocidad, termoquimica) perfil de energía, Eₐ, ΔH y catalizador
   - electrolisis  (electroquimica.html) celda electrolítica por pasos y ley de Faraday
   Se pausan solas cuando no se ven y arrancan en pausa si el sistema pide «reducir movimiento».
   Son MODELOS: simplifican la realidad para mostrar la idea central. ═══ */
(function(){
'use strict';
var PI2=Math.PI*2,SIMX={};
/* piezas 3D de Blender: r3d.js va antes en la página; si faltara, se carga aquí */
var YO=document.currentScript&&document.currentScript.src;
function conR3D(f){if(window.R3D||!YO)return f();var s=document.createElement('script');s.src=YO.replace(/[^\/]*$/,'')+'r3d.js'+(YO.match(/\?.*$/)||[''])[0];s.onload=s.onerror=f;document.head.appendChild(s);}
var css='.sx{margin:14px 0;border:1.5px solid #cbd5e1;border-radius:14px;background:#fff;color:#0d2d42;padding:10px;overflow:hidden}'+
'.sx .sx-cv{display:block;margin:0 auto;border-radius:10px;touch-action:none;max-width:100%}'+
'.sx .sx-ctl{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin:8px 2px 0}'+
'.sx .sx-seg{display:inline-flex;flex-wrap:wrap;gap:4px}'+
'.sx .sx-seg button,.sx .sx-btn{font:700 .84rem/1.1 inherit;font-family:inherit;border:1.5px solid #94a3b8;background:#fff;color:#0d2d42;border-radius:999px;padding:7px 12px;min-height:34px;cursor:pointer}'+
'.sx .sx-seg button.on,.sx .sx-btn.on{background:#0d2d42;color:#fff;border-color:#0d2d42}'+
'.sx .sx-rng{display:flex;align-items:center;gap:8px;font-size:.85rem;font-weight:700;color:#334155}'+
'.sx .sx-rng input{width:210px;max-width:52vw}'+
'.sx .sx-rng b{font-family:monospace;color:#0f4c75;min-width:5.5em}'+
'.sx .sx-msg{margin-top:8px;font-size:.88rem;line-height:1.6;color:#334155;background:#f1f5f9;border-radius:10px;padding:9px 12px}'+
'@media(max-width:520px){.sx .sx-rng{flex-wrap:wrap;max-width:100%}.sx .sx-rng input{width:100%;max-width:100%;flex:1 1 160px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function el(tag,attrs,html){var x=document.createElement(tag);for(var k in attrs||{})x.setAttribute(k,attrs[k]);if(html!=null)x.innerHTML=html;return x;}
function coma(v,d){return v.toFixed(d).replace('.',',').replace('-','−');}
function rnd(a,b){return a+Math.random()*(b-a);}
function cl(x,a,b){return x<a?a:x>b?b:x;}
function sm(a,b,x){var t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t);}
/* Canvas nítido en cualquier pantalla; en pantalla completa se agranda a lo que quepa. */
function lienzo(box,ratio,alt){
  var cv=el('canvas',{role:'img','aria-label':alt||'Simulación'});cv.className='sx-cv';box.appendChild(cv);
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
  if('ResizeObserver' in window){var anc=0;new ResizeObserver(function(){var w=L.cv.parentNode.clientWidth;if(Math.abs(w-anc)>2){anc=w;L.size();pedir();}}).observe(L.cv.parentNode);}
  R3D.alCargar(pedir);pedir();
  return {get corre(){return corre;},alternar:function(){corre=!corre;if(corre)pedir();return corre;},dibujar:pedir,play:function(){corre=true;pedir();}};
}
function fila(box){var f=el('div',{class:'sx-ctl'});box.appendChild(f);return f;}
function boton(cont,txt,fn){var b=el('button',{type:'button',class:'sx-btn'},txt);b.addEventListener('click',function(){fn(b);});cont.appendChild(b);return b;}
function botonPausa(A,cont){return boton(cont,A.corre?'⏸ Pausar':'▶ Animar',function(b){b.textContent=A.alternar()?'⏸ Pausar':'▶ Animar';});}
function deslizador(cont,etq,min,max,paso,val,fn){var l=el('label',{class:'sx-rng'});l.innerHTML='<span>'+etq+'</span>';
  var r=el('input',{type:'range',min:min,max:max,step:paso,value:val});var v=el('b');l.appendChild(r);l.appendChild(v);cont.appendChild(l);
  function upd(){v.textContent=fn(+r.value);}r.addEventListener('input',upd);upd();r._upd=upd;return r;}
function pildoras(cont,ops,ini,fn){var s=el('div',{class:'sx-seg',role:'group'});ops.forEach(function(o){var b=el('button',{type:'button'},o[1]);b.dataset.k=o[0];if(o[0]===ini)b.classList.add('on');s.appendChild(b);});
  s.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;s.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b);});fn(b.dataset.k);});cont.appendChild(s);return s;}
function nota(box,html){var n=el('div',{class:'sx-msg','aria-live':'polite'},html);box.appendChild(n);return n;}
function circ(ctx,x,y,r,c){ctx.beginPath();ctx.arc(x,y,r,0,PI2);ctx.fillStyle=c;ctx.fill();}
function txt(ctx,t,x,y,c,f,al){ctx.fillStyle=c||'#0d2d42';ctx.font=f||'700 12px sans-serif';ctx.textAlign=al||'left';ctx.fillText(t,x,y);}
function bola(ctx,x,y,r,c){R3D.bola(ctx,x,y,r,c);}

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

/* ── 1. Titulación ácido-base (ph.html), paso a paso ─────────────────────
   25,0 mL de ácido 0,100 M en el matraz y NaOH 0,100 M en la bureta. El pH
   sale del balance de cargas [Na⁺] + [H⁺] = [A⁻] + [OH⁻] (ácido fuerte: A⁻
   no se hidroliza; débil: Ka del ácido acético = 1,8×10⁻⁵). La lupa muestra
   6 «unidades» del ácido y lo que queda de ellas: es un modelo de conteo. */
SIMX.titulacion=function(box){
  box.classList.add('con-guia');
  var L=lienzo(box,function(w){return w<520?1.5:.56;},'Titulación: una bureta agrega NaOH a un matraz con ácido; una lupa muestra las partículas y una curva muestra el pH'),ctx=L.ctx,A=null;
  var acido='fuerte',ind='fenolftaleina',V=0,meta=null,auto=false,vio=false,Kw=1e-14,gota=0;
  var IND={fenolftaleina:{n:'Fenolftaleína',lo:8.2,hi:10,a:[246,248,250],b:[219,39,119]},
           bromotimol:{n:'Azul de bromotimol',lo:6.0,hi:7.6,a:[250,204,21],m:[34,160,84],b:[37,99,235]},
           metilo:{n:'Anaranjado de metilo',lo:3.1,hi:4.4,a:[220,38,38],b:[250,204,21]}};
  function pH(v){var Ca=2.5/(25+v),Na=0.1*v/(25+v),Ka=acido==='fuerte'?1e6:1.8e-5,lo=-14,hi=0;
    for(var i=0;i<60;i++){var m=(lo+hi)/2,h=Math.pow(10,m),f=Na+h-Ca*Ka/(Ka+h)-Kw/h;if(f>0)hi=m;else lo=m;}return -(lo+hi)/2;}
  function color(p){var I=IND[ind],t=cl((p-I.lo)/(I.hi-I.lo),0,1),a=I.a,b=I.b;/* el azul de bromotimol pasa por verde */if(I.m){if(t<.5){b=I.m;t*=2;}else{a=I.m;t=t*2-1;}}return 'rgb('+[0,1,2].map(function(i){return Math.round(a[i]+(b[i]-a[i])*t);}).join(',')+')';}
  function eq(){return Math.abs(V-25)<.02;}
  function fu(){return acido==='fuerte';}
  function sob(){return fu()?'H₃O⁺':'CH₃COOH';}
  function P2(v){return coma(pH(v),2);}
  var VS=[0,12.5,24.5,25,25.5,40],PS=[
    {h:'Antes de empezar',t:function(){return 'En el matraz hay 25,0 mL de '+(fu()?'HCl 0,100 M. La lupa muestra lo que importa: los <b>H₃O⁺</b> del ácido. El pH es '+P2(0)+'.':'ácido acético 0,100 M. Es débil: casi todo está como moléculas de <b>CH₃COOH</b>. El pH es '+P2(0)+'.');}},
    {h:'Mitad del ácido neutralizada',t:function(){return 'Cada OH⁻ que cae neutraliza '+(fu()?'un H₃O⁺ y se forma agua':'una molécula de CH₃COOH y deja un ion acetato, CH₃COO⁻')+'. Todavía sobra mucho ácido: el pH va en '+P2(12.5)+'.';}},
    {h:'Casi en la equivalencia: 24,5 mL',t:function(){return 'Queda muy poco '+sob()+' sin neutralizar. El pH es '+P2(24.5)+'. Desde aquí, <b>cada gota cuenta</b>.';}},
    {h:'Punto de equivalencia: 25,0 mL',t:function(){return 'Los moles de OH⁻ agregados igualan a los del ácido: <b>no sobra ninguno</b>. '+(fu()?'Quedan agua, Na⁺ y Cl⁻: el pH es 7,00.':'El acetato es una base débil y forma un poco de OH⁻ con el agua: el pH es '+P2(25)+', básico.');}},
    {h:'Un poco de más: 25,5 mL',t:function(){return 'Ya no hay ácido que neutralice: los OH⁻ que caen <b>sobran</b>. En solo 1,0 mL el pH saltó de '+P2(24.5)+' a '+P2(25.5)+'.';}},
    {h:'Exceso de base',t:function(){return 'Siguen sobrando OH⁻, pero agregar más ya cambia poco el pH ('+P2(40)+'). Por eso la curva vuelve a ser casi plana.';}}];
  var g=guia(box,PS,function(){return A;},function(i,rep){auto=false;bt();if(rep)poner(i?VS[i-1]:0);meta=VS[i];if(A&&!A.corre)poner(meta);});
  function poner(v){V=v;if(rg){rg.value=v;rg._upd();}}
  var LIB=['Explora con el control',function(){var p=pH(V),I=IND[ind];return (eq()?'<b>Punto de equivalencia:</b> no sobra ni ácido ni base. ':V<25?'Todavía sobra ácido. ':'Ya sobra base. ')+'Con '+coma(V,1)+' mL el pH es <b>'+coma(p,2)+'</b> y el indicador '+(p>=I.hi?'ya cambió del todo.':p>=I.lo?'está cambiando.':'todavía no cambia.');}];
  var c1=fila(box);
  pildoras(c1,[['fuerte','Ácido fuerte (HCl)'],['debil','Ácido débil (vinagre)']],acido,function(k){acido=k;vio=V>=25;g.pinta();A.dibujar();});
  pildoras(c1,[['fenolftaleina','Fenolftaleína'],['bromotimol','Azul de bromotimol'],['metilo','Anaranjado de metilo']],ind,function(k){ind=k;notaInd();g.pinta();A.dibujar();});
  var c2=fila(box);
  var rg=deslizador(c2,'NaOH agregado',0,50,0.1,0,function(v){return coma(v,1)+' mL';});
  rg.addEventListener('input',function(){V=+rg.value;meta=null;auto=false;bt();g.libre(LIB[0],LIB[1]);});
  var bA=boton(c2,'▶ Agregar solo',function(){auto=!auto;meta=null;if(auto&&V>=50)poner(0);vio=V>=25;bt();g.libre(LIB[0],LIB[1]);if(auto)A.play();});
  boton(c2,'↺ Reiniciar',function(){poner(0);g.ir(0);});
  function bt(){if(bA)bA.textContent=auto?'⏸ Detener':'▶ Agregar solo';}
  var D=datos(box),msg=nota(box,'');
  function notaInd(){msg.innerHTML='<b>'+IND[ind].n+':</b> cambia de color entre pH '+coma(IND[ind].lo,1)+' y '+coma(IND[ind].hi,1)+'. Un indicador sirve si ese intervalo (franja morada) cae en la parte vertical de la curva. '+(ind==='metilo'?'Con vinagre no sirve: cambia mucho antes de la equivalencia.':ind==='bromotimol'?'Con vinagre no es buena elección: cambia un poco antes de la equivalencia (pH 8,7).':'Sirve con los dos ácidos.');}
  notaInd();
  function paso(dt){g.tic(dt);
    var cae=false;
    if(auto&&dt){var v0=V,v1=Math.min(50,V+dt*(Math.abs(V-25)<2?.5:2.5));if(v0<25&&v1>=25&&!vio){v1=25;auto=false;vio=true;bt();}poner(v1);if(V>=50){auto=false;bt();}cae=true;}
    else if(meta!=null){if(Math.abs(meta-V)<.01){poner(meta);meta=null;}else if(dt){var ve=Math.max(.35,Math.abs(VS[Math.max(0,g.i)]-(VS[g.i-1]||0))/3.2);poner(V<meta?Math.min(meta,V+dt*ve):Math.max(meta,V-dt*12));cae=V<meta;}}
    if(cae)gota+=dt*60;
    var W=L.W,H=L.H,nar=W<520,p=pH(V),f=nar?12:Math.min(16,W/56),I=IND[ind];
    ctx.clearRect(0,0,W,H);ctx.fillStyle='#f8fbff';ctx.fillRect(0,0,W,H);
    /* zona del montaje: ancho mW, alto mH */
    var mW=nar?W*.42:W*.23,mH=nar?H*.52:H,fx=mW*.5,bw=nar?15:Math.max(16,W*.026),by=mH*(nar?.14:.09),bh=mH*(nar?.37:.42),lv=bh*(1-V/50),iw=bw/.65,bx=fx-bw/2;
    R3D.liquido(ctx,bx,by+bh-lv,bw,lv,'#60a5fa',.9);if(!R3D.img(ctx,'bureta',bx-iw*.08,by-mH*.012,iw,bh/.83)){ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.strokeRect(bx,by,bw,bh);}
    rot(ctx,'NaOH 0,100 M',fx,by-mH*.05,{px:f});rot(ctx,coma(V,1)+' mL',bx+bw+8,Math.max(by+bh-lv,by+f*1.1),{px:f,al:'left',c:'#1d4ed8'});
    var mh=mH*.32,mw=mh*318/406,mx=fx-mw/2,my=mH*.93-mh;
    if(cae)R3D.img(ctx,'gota',fx-4,by+bh+mH*.09+(gota%(mH*.13)),8,13,{c:'#60a5fa'});
    var ns=.72-.10*V/50,hs=mw*(.5-(.355-(ns-.32)*.565)),hf=mw*.495,ys=my+mh*ns,yf=my+mh*.93,rs=hs*.13,rf=mh*.055;
    ctx.fillStyle=color(p);ctx.beginPath();ctx.moveTo(fx-hs,ys);ctx.lineTo(fx-hf,yf);ctx.ellipse(fx,yf,hf,rf,0,Math.PI,0,true);ctx.lineTo(fx+hs,ys);ctx.ellipse(fx,ys,hs,rs,0,0,Math.PI,false);ctx.fill();
    ctx.beginPath();ctx.ellipse(fx,ys,hs,rs,0,0,PI2);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.fill();ctx.strokeStyle='rgba(13,45,66,.25)';ctx.lineWidth=1;ctx.stroke();
    R3D.img(ctx,'matraz',mx,my,mw,mh);
    /* lupa */
    var lr=nar?Math.min(W*.265,mH*.4):Math.min(W*.135,H*.3),lx=nar?W-lr-8:W*.245+lr,ly=nar?mH*.5:H*.5;
    ctx.fillStyle='rgba(15,76,117,.10)';ctx.beginPath();ctx.moveTo(fx+mw*.2,my+mh*.85);ctx.lineTo(lx-lr*.55,ly-lr*.82);ctx.lineTo(lx-lr*.3,ly+lr*.94);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.arc(lx,ly,lr,0,PI2);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#0f4c75';ctx.lineWidth=4;ctx.stroke();ctx.lineWidth=1;
    var qd=V<25-1e-6?Math.max(1,Math.ceil((25-V)/25*6-1e-6)):0,oh=V>25+1e-6?Math.min(4,Math.ceil((V-25)/6)):0,r=lr*.19,k=lr*.47;
    for(var i=0;i<6;i++){var an=-Math.PI/2+i*PI2/6,x=lx+Math.cos(an)*lr*(fu()?.64:.57),y=ly+Math.sin(an)*lr*.62;
      if(i<qd){if(fu())ion(ctx,x,y,r,'H₃O⁺',MC.cat);else mole(ctx,x,y,lr*.115,'CH₃COOH','#e2e8f0','#64748b');}
      else tenue(ctx,qd?.45:oh?.35:1,function(){if(fu())mole(ctx,x,y,lr*.13,'H₂O','#e0f2fe','#7dd3fc','#075985');else mole(ctx,x,y,lr*.115,'CH₃COO⁻','#f1f5f9','#94a3b8','#475569');});}
    for(i=0;i<oh;i++){var q=oh===1?0:k*.6;ion(ctx,lx+Math.cos(i*PI2/oh)*q,ly+Math.sin(i*PI2/oh)*q,r*.95,'OH⁻',MC.oh);}
    rot(ctx,eq()?'no sobra ninguno':qd?'sobra '+sob():'sobran OH⁻',lx,ly-lr-f*1.05,{px:f*1.02,c:eq()?'#15803d':qd?(fu()?MC.catT:'#475569'):MC.ohT,b:eq()?'#15803d':qd?(fu()?MC.cat:'#64748b'):MC.oh});
    var pc=Math.abs(V-25)/25*100,pt=coma(pc,pc<1||pc%1>.05&&pc<10?1:0)+' %';rot(ctx,[eq()?'no queda ácido ni sobra base':V<25?(V<.05?'está todo el ácido: 100 %':'queda el '+pt+' del ácido'):'OH⁻ de más: '+pt,nar?'(lupa: modelo)':'lupa (modelo, sin escala)'],lx,ly+lr+f*1.5,{px:f*.92,c:INK,f:0});
    /* curva */
    var gx=nar?40:W*.585,gw=(nar?W-54:W*.395),gy=nar?H-40:H*.86,gh=nar?H*.33:H*.72,X=function(v){return gx+gw*v/50;},Y=function(h){return gy-gh*h/14;};
    ctx.fillStyle='#fff';ctx.fillRect(gx,gy-gh,gw,gh);ctx.fillStyle='rgba(168,85,247,.16)';ctx.fillRect(gx,Y(I.hi),gw,Y(I.lo)-Y(I.hi));
    ctx.strokeStyle='#94a3b8';ctx.lineWidth=1.5;ctx.strokeRect(gx,gy-gh,gw,gh);
    for(var t=0;t<=14;t+=(nar?7:2))rot(ctx,String(t),gx-6,Y(t),{px:f*.88,al:'right',f:0,c:'#475569'});for(t=0;t<=50;t+=25)rot(ctx,String(t),X(t),gy+f*.8,{px:f*.88,f:0,c:'#475569'});
    rot(ctx,'pH',gx-6,gy-gh-f*.9,{px:f,al:'right',f:0});rot(ctx,'NaOH agregado (mL)',gx+gw/2,gy+f*2.05,{px:f*.92,f:0,c:'#475569'});
    var izq=ind!=='metilo';rot(ctx,nar?'cambio de color':'el indicador cambia aquí',izq?gx+8:gx+gw-6,(Y(I.lo)+Y(I.hi))/2,{px:f*.88,al:izq?'left':'right',c:'#7e22ce',f:0});
    function cur(a,b,c,w,d){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.setLineDash(d);ctx.beginPath();for(var v=a,pr=1;;v+=.1){if(v>b)v=b;pr?ctx.moveTo(X(v),Y(pH(v))):ctx.lineTo(X(v),Y(pH(v)));pr=0;if(v>=b)break;}ctx.stroke();ctx.setLineDash([]);ctx.lineWidth=1;}
    cur(0,50,'#94a3b8',1.5,[4,4]);if(V>0)cur(0,V,'#2563eb',3.5,[]);
    ctx.strokeStyle='#15803d';ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(X(25),gy);ctx.lineTo(X(25),gy-gh);ctx.stroke();ctx.setLineDash([]);rot(ctx,'equivalencia',X(25)-5,gy-gh+f*.9,{px:f*.92,al:'right',c:'#15803d',f:0});
    bola(ctx,X(V),Y(p),8,'#dc2626');rot(ctx,'pH '+coma(p,2),X(V)+(V<30?14:-14),Y(p)+(V>25.2?f*(nar&&V>30?2.3:1.6):0)-(V<20?f*1.1:0),{px:f*1.12,al:V<30?'left':'right',b:'#dc2626'});
    D([['NaOH agregado',coma(V,1)+' mL'],['pH',coma(p,2),1],['Indicador',p>=I.hi?'ya cambió':p>=I.lo?'está cambiando':'sin cambiar']]);
  }
  A=animar(L,paso);g.pinta();
};

/* ── 2. Pila galvánica, paso a paso ──────────────────────────────────────
   Dos semiceldas unidas por un puente salino (KNO₃) y un cable. Se siguen
   siempre 2 electrones: cada paso muestra una sola parte de la historia, el
   sexto las junta (bombillo encendido) y el séptimo mide el voltaje con el
   voltímetro en paralelo y el bombillo desconectado. Gana el electrodo de mayor potencial (cátodo). */
SIMX.pila=function(box){
  box.classList.add('con-guia');
  var L=lienzo(box,function(w){return w<520?1.16:.6;},'Pila galvánica: dos vasos con una lámina de metal cada uno, unidos por un cable con un bombillo y un puente salino; al final, un voltímetro conectado a las dos láminas'),ctx=L.ctx,A=null;
  var M={Mg:{E:-2.37,q:2,c:'#cbd5e1',n:'magnesio'},Zn:{E:-0.76,q:2,c:'#94a3b8',n:'zinc'},Fe:{E:-0.44,q:2,c:'#78716c',n:'hierro',tc:'#fff',sol:'#dcfce7'},Cu:{E:0.34,q:2,c:'#c2410c',n:'cobre',tc:'#fff',sol:'#bfdbfe'},Ag:{E:0.80,q:1,c:'#e5e7eb',n:'plata'}};
  var PARES=[['Zn','Cu'],['Zn','Ag'],['Mg','Cu'],['Fe','Cu'],['Cu','Ag'],['Mg','Ag']],par=PARES[0],est='ok';
  function sup(q){return q===1?'⁺':'²⁺';}
  function a0(){return M[par[0]];}function c0(){return M[par[1]];}
  function ia(){return par[0]+sup(a0().q);}function ic(){return par[1]+sup(c0().q);}
  function V(){return c0().E-a0().E;}
  var PS=[
    {h:'El montaje',t:function(){return 'El '+a0().n+' y '+(par[1]==='Ag'?'la plata':'el '+c0().n)+' están en vasos separados. El cable une las láminas y pasa por un bombillo; el puente salino une las soluciones.';}},
    {h:'Oxidación en el ánodo (−)',t:function(){return 'Un átomo de '+a0().n+' <b>pierde 2 electrones</b> y pasa a la solución como ion '+ia()+'. Por eso la lámina se desgasta.';}},
    {h:'Los electrones van por el cable',t:'Los 2 electrones salen del ánodo (−) y llegan al cátodo (+). Ese movimiento es la <b>corriente eléctrica</b>, que enciende el bombillo. No viajan por la solución.'},
    {h:'Reducción en el cátodo (+)',t:function(){return c0().q===2?'Un ion '+ic()+' de la solución <b>gana los 2 electrones</b> y queda como átomo de '+c0().n+' sobre la lámina, que crece.':'Dos iones '+ic()+' de la solución <b>ganan un electrón cada uno</b> y quedan como átomos de plata sobre la lámina, que crece.';}},
    {h:'El puente salino compensa las cargas',t:function(){return 'En el ánodo sobra carga positiva ('+ia()+') y en el cátodo sobra negativa (NO₃⁻). Del puente salen <b>NO₃⁻ hacia el ánodo</b> y <b>K⁺ hacia el cátodo</b>.';}},
    {h:'Todo a la vez',t:function(){return est==='abierto'?'<b>Cable abierto:</b> los electrones no tienen por dónde pasar. No hay corriente: el bombillo se apaga y las reacciones se detienen.':est==='sin'?'<b>Sin puente salino:</b> la carga se acumula en cada vaso y frena a los electrones. La corriente se detiene casi de inmediato y el bombillo se apaga.':'Los tres movimientos ocurren al mismo tiempo y el bombillo alumbra mientras duren los reactivos. Prueba a abrir el cable o a quitar el puente.';}},
    {h:'Medir el voltaje',t:function(){return 'El voltímetro va <b>en paralelo</b>: un cable fino a cada lámina. Con el bombillo desconectado casi no pasa corriente, y marca el voltaje de la pila: <b>'+coma(V(),2)+' V</b>.';}}];
  var g=guia(box,PS,function(){return A;},function(i){if(i!==5&&est!=='ok'){est='ok';marca();}});
  var c1=fila(box);
  pildoras(c1,PARES.map(function(p,i){return [String(i),p[0]+' | '+p[1]];}),'0',function(k){par=PARES[+k];nota2();g.u=0;g.pinta();A.dibujar();});
  var c2=fila(box),sE=pildoras(c2,[['ok','🔌 Circuito cerrado'],['abierto','✂️ Cable abierto'],['sin','🚫 Sin puente']],'ok',function(k){est=k;g.ir(5);});
  function marca(){sE.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x.dataset.k===est);});}
  var msg=nota(box,'');
  function nota2(){var a=a0(),c=c0(),n=2/c.q;
    msg.innerHTML='<b>Ánodo:</b> '+par[0]+' → '+ia()+' + 2 e⁻. <b>Cátodo:</b> '+(n>1?'2 ':'')+ic()+' + 2 e⁻ → '+(n>1?'2 ':'')+par[1]+'.<br><b>Voltaje</b> = E° cátodo − E° ánodo = '+coma(c.E,2)+' V − ('+coma(a.E,2)+' V) = <b>'+coma(V(),2)+' V</b> (soluciones 1 M, 25 °C).';}
  nota2();
  function paso(dt){g.tic(dt);
    var W=L.W,H=L.H,nar=W<520,p=g.i,u=g.u,an=a0(),ca=c0(),f=nar?12:Math.min(17,W/54),R=nar?15:Math.min(21,W/42),re=Math.max(10,R*.62);
    var todo=p===5,mide=p===6,vivo=todo&&est==='ok',s=.25;
    ctx.clearRect(0,0,W,H);ctx.fillStyle='#f8fbff';ctx.fillRect(0,0,W,H);
    var by=H*(nar?.43:.46),bh=H*(nar?.35:.38),bw=W*.35,x1=W*.04,x2=W*.61,wy=H*.135,ex=nar?[x1+bw*.2,x2+bw*.8]:[x1+bw*.3,x2+bw*.7],ew=W*(nar?.075:.055),pt=H*.23,pb=by+bh*.76,mx=W/2,rv=H*(nar?.054:.068),vy=pt+(nar?5:H*.02);
    /* cable */
    tenue(ctx,p===0||p===2||todo?1:mide?.45:s,function(){var cable=[[ex[0],pt+6],[ex[0],wy],[ex[1],wy],[ex[1],pt+6]];ctx.strokeStyle='#475569';ctx.lineWidth=nar?4:6;ctx.lineJoin='round';ctx.beginPath();cable.forEach(function(q,i){i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);});ctx.stroke();ctx.lineWidth=1;
      var ab=mide||(todo&&est==='abierto'),hb=wy*1.12;if(ab){var hx=mix(mx,ex[1],.62);ctx.fillStyle='#f8fbff';ctx.fillRect(hx-16,wy-10,32,20);if(todo)rot(ctx,'cable abierto',hx,wy+f*1.7,{px:f,c:'#b91c1c'});}
      R3D.bombillo(ctx,mx,wy-hb*.5,hb,ab||(todo&&est==='sin')?0:1);});
    if(p===0)rot(ctx,'bombillo',mx+wy*.5,wy*.5,{px:f*.95,al:'left',c:'#475569',f:0});if(mide)rot(ctx,nar?['bombillo','desconectado']:'bombillo desconectado',mx+wy*.45,wy*.5,{px:f*.95,al:'left',c:'#475569',f:0});
    /* vasos y láminas */
    [0,1].forEach(function(i){var x=i?x2:x1,m=i?ca:an,act=p===0||todo||mide||p===4||(i?p===3:p===1);tenue(ctx,act?1:s,function(){
      if(!R3D.img(ctx,'barra',ex[i]-ew/2,pt,ew,pb-pt,{c:m.c})){ctx.fillStyle=m.c;ctx.fillRect(ex[i]-ew/2,pt,ew,pb-pt);}
      R3D.liquido(ctx,x,by+bh*.12,bw,bh*.88,m.sol||'#dcebf7',.55);R3D.vaso(ctx,x,by,bw,bh);
      (i||p===1||p===4||vivo?[.24,.7]:[.24,.47,.7]).forEach(function(q){ion(ctx,ex[i],by+bh*q-R*.2,R*.92,par[i],m.c,m.tc);});
      rot(ctx,'solución de '+(i?ic():ia()),x+bw/2,by+bh*.91,{px:nar?11:f*.86,c:'#334155'});
      rot(ctx,nar?(i?['CÁTODO (+)','reducción']:['ÁNODO (−)','oxidación']):(i?'CÁTODO (+) · reducción':'ÁNODO (−) · oxidación'),x+bw/2,by+bh+f*(nar?1.7:1.35),{px:f,c:i?'#15803d':'#b91c1c',f:0});
      if(p!==0)rot(ctx,i?(ca.q===2?ic()+' + 2 e⁻ → '+par[1]:'2 '+ic()+' + 2 e⁻ → 2 '+par[1]):par[0]+' → '+ia()+' + 2 e⁻',x+bw/2,by+bh+f*(nar?3.7:2.9),{px:nar?12:f,c:INK,f:0});
      else rot(ctx,nar?par[i]:'lámina de '+m.n,ex[i],pt+(by-pt)*.42,{px:f,b:'#94a3b8'});});});
    /* puente salino */
    var sx1=x1+bw*(nar?.84:.76),sx2=x2+bw*(nar?.16:.24),py=H*(nar?.31:.34),lg=by+bh*.5,gp=(sx2-sx1)/.9*.1;
    if(!(todo&&est==='sin'))tenue(ctx,p===0||p===4||todo||mide?1:s,function(){if(!R3D.img(ctx,'puente',sx1-gp/2,py-gp*.55,(sx2-sx1)/.9,lg-py+gp*.55)){ctx.strokeStyle='#cbd5e1';ctx.lineWidth=gp;ctx.beginPath();ctx.moveTo(sx1,lg);ctx.lineTo(sx1,py);ctx.lineTo(sx2,py);ctx.lineTo(sx2,lg);ctx.stroke();ctx.lineWidth=1;}
      rot(ctx,nar?['puente','salino']:'puente salino (KNO₃)',mx,py+(nar?f*2.2:f*2.4),{px:f});});
    /* 1 · oxidación */
    function oxida(u){var y=by+bh*.47-R*.2,x=ex[0]+ew*.1,a=k01(u,1,2.2),b=k01(u,2.4,4.6),fx=mix(x,x1+bw*(nar?.55:.6),b),fy=mix(y,by+bh*(nar?.72:.71),b);
      if(a<.5)ion(ctx,fx,fy,R*mix(.92,1.05,a),par[0],an.c,an.tc);else ion(ctx,fx,fy,R*1.05,ia(),MC.cat);
      if(a>0)[-1,1].forEach(function(q){var e=k01(u,1.2,2.4),v=k01(u,2.6,4.8);electron(ctx,mix(x-R*.7,ex[0]+(nar?0:q*re*.6),e),y+q*re*mix(.95,1.05,e)+(by-re*2.2-y)*v,re);});
      if(u>2.2&&!vivo)rot(ctx,'2 e⁻ quedan en la lámina',ex[0]+ew*.9+(nar?4:8),pt+(by-pt)*.4,{px:f*.95,al:'left',c:'#854d0e'});}
    /* 2 · electrones por el cable */
    function corre(u){[0,.09].forEach(function(d){var q=camino([[ex[0],by-re],[ex[0],wy],[ex[1],wy],[ex[1],by-re]],u-d*(nar?1.4:1));electron(ctx,q[0],q[1],re);});}
    /* 3 · reducción */
    function reduce(u){var n=2/ca.q,x=ex[1]-ew/2-R*.75;for(var j=0;j<n;j++){var ty=by+bh*(n===1?.47:.3+j*.33)-R*.2,b=k01(u,.6,2.8),v=k01(u,1.2,3.1),z=k01(u,3.1,3.9),ix=mix(x2+bw*.2,x,b),iy=mix(by+bh*(n===1?.6:.36+j*.3),ty,b);
        if(z<.5)ion(ctx,ix,iy,R*1.05,ic(),MC.cat);else ion(ctx,ix,iy,R,par[1],ca.c,ca.tc);
        if(z<.6)(n===1?[-1,1]:[0]).forEach(function(q){electron(ctx,mix(ex[1]+(n===1?q*re*(nar?.5:.8):0),ix+R*1.25,v),mix(by-re*(1.6+j*2),iy+q*re,v),re);});}
      if(u>3.9&&!vivo)rot(ctx,ca.q===2?'gana 2 e⁻':'ganan 2 e⁻',ex[1]-ew*.7-(nar?2:8),pt+(by-pt)*.4,{px:f*.95,al:'right',c:'#854d0e'});}
    /* 4 · iones del puente */
    function puente(u){if(!vivo){ion(ctx,x1+bw*(nar?.55:.6),by+bh*.71,R*1.05,ia(),MC.cat);for(var h=0;h<2/ca.q;h++)ion(ctx,ex[1]-ew/2-R*.75,by+bh*(ca.q===2?.47:.3+h*.33)-R*.2,R,par[1],ca.c,ca.tc);[0,1].forEach(function(j){ion(ctx,x2+bw*((nar?.13:.18)+j*(nar?.32:.24)),by+bh*(nar?.73:.74),R*.95,'NO₃⁻',MC.ox);});}
      [0,1].forEach(function(j){var q=k01(u,.6+j*1.6,4+j*1.6),r=R*(nar?.86:.92),n=camino([[mx-R*1.1-j*R*2,py],[sx1,py],[sx1,by+bh*.45],[sx1-bw*(nar?(j?0:.3):j?.02:.3),by+bh*(nar?(j?.52:.24):j?.46:.36)]],q),k=camino([[mx+R*1.1+j*R*2,py],[sx2,py],[sx2,by+bh*.45],[sx2+bw*(nar?(vivo&&j?.12:j?0:.2):j?(vivo?.1:.02):.18),by+bh*(j?(vivo?.74:nar?.5:.46):nar?.21:.3)]],q);
        ion(ctx,n[0],n[1],r,'NO₃⁻',MC.ox);ion(ctx,k[0],k[1],r,'K⁺',MC.cat);});
      if(!vivo){flecha(ctx,mx-W*.03,py-R*1.35,mx-W*.13,py-R*1.35,MC.ox,3);flecha(ctx,mx+W*.03,py-R*1.35,mx+W*.13,py-R*1.35,MC.cat,3);}}
    if(p===1)oxida(u);if(p===2)corre((u%8)/6.2);if(p===3)reduce(u);if(p===4)puente(u);
    if(vivo){var z=u===99?8:u%9;oxida(z);if(z>4.6)corre((z-4.6)/4.2);reduce(z*.75);puente(z);}
    if(p===2){flecha(ctx,mix(ex[0],mx,.3),wy+f*1.3,mix(ex[0],mx,.68),wy+f*1.3,'#a16207',3);flecha(ctx,mix(mx,ex[1],.32),wy+f*1.3,mix(mx,ex[1],.7),wy+f*1.3,'#a16207',3);}
    /* voltímetro, solo al medir: en paralelo, con cables finos a las dos láminas */
    if(mide){ctx.strokeStyle='#b91c1c';ctx.lineWidth=2;[[ex[1]-ew/2,mx+rv],[ex[0]+ew/2,mx-rv]].forEach(function(q){ctx.beginPath();ctx.moveTo(q[0],vy);ctx.lineTo(q[1],vy);ctx.stroke();bola(ctx,q[0],vy,nar?3.5:5,'#475569');ctx.strokeStyle='#1e293b';});ctx.lineWidth=1;
      if(!R3D.img(ctx,'voltimetro',mx-rv,vy-rv,rv*2,rv*2.1)){ctx.fillStyle='#fff';ctx.strokeStyle=INK;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(mx,vy,rv,0,PI2);ctx.fill();ctx.stroke();ctx.lineWidth=1;}
      rot(ctx,coma(V(),2)+' V',mx,vy,{px:nar?11:f*.95,f:0});rot(ctx,'voltímetro',mx-rv-(nar?5:12),vy-f*1.05,{px:f*.95,al:'right',c:INK,f:0});}
  }
  A=animar(L,paso);g.pinta();
};

/* ── 3. Cambios de estado y curva de calentamiento del agua ──────────────
   Se agrega calor a 1 g de hielo a −20 °C. Mientras se funde o hierve, la
   temperatura no sube: el calor rompe atracciones, no acelera partículas. */
SIMX.cambioEstado=function(box){
  var L=lienzo(box,0.6,'Partículas de agua que pasan de sólido a líquido y a gas mientras se agrega calor, con la curva de calentamiento'),ctx=L.ctx;
  var QS=[0,41.8,375.8,793.8,3049.8,3089.8];/* J por gramo */
  var Q=0,N=36,P=[],auto=false;
  function T(q){if(q<=QS[1])return -20+q/2.09;if(q<=QS[2])return 0;if(q<=QS[3])return (q-QS[2])/4.18;if(q<=QS[4])return 100;return 100+(q-QS[4])/2.0;}
  function fase(q){return q<QS[1]?'Hielo (sólido)':q<QS[2]?'Fusión: sólido + líquido':q<QS[3]?'Agua líquida':q<QS[4]?'Ebullición: líquido + gas':'Vapor (gas)';}
  var c1=fila(box);
  var rg=deslizador(c1,'Calor agregado',0,QS[5],1,0,function(v){Q=v;return Math.round(v)+' J';});
  rg.addEventListener('input',function(){auto=false;A.dibujar();});
  var bA=boton(c1,'▶ Calentar solo',function(b){auto=!auto;if(auto&&Q>=QS[5])Q=0;b.textContent=auto?'⏸ Detener':'▶ Calentar solo';A.play();});
  boton(c1,'↺ Reiniciar',function(){Q=0;auto=false;rg.value=0;rg._upd();bA.textContent='▶ Calentar solo';});
  var msg=nota(box,'');
  for(var i=0;i<N;i++)P.push({hx:(i%6),hy:Math.floor(i/6),x:0,y:0,vx:Math.random()-.5,vy:Math.random()-.5,u:i/N});
  function paso(dt){
    if(auto){Q=Math.min(QS[5],Q+dt*QS[5]/(Q>QS[1]&&Q<QS[2]||Q>QS[3]&&Q<QS[4]?10:5.5)*(Q>QS[1]&&Q<QS[2]?.6:Q>QS[3]&&Q<QS[4]?.45:1));rg.value=Q;rg._upd();if(Q>=QS[5]){auto=false;bA.textContent='▶ Calentar solo';}}
    var W=L.W,H=L.H,tp=T(Q),fm=sm(0,1,cl((Q-QS[1])/(QS[2]-QS[1]),0,1)),fb=cl((Q-QS[3])/(QS[4]-QS[3]),0,1);
    if(Q>=QS[4])fb=1;if(Q<=QS[1])fm=0;if(Q>=QS[2])fm=1;
    var bx=W*.04,bw=W*.36,by=H*.08,bh=H*.74;
    ctx.clearRect(0,0,W,H);ctx.fillStyle='#f8fbff';ctx.fillRect(0,0,W,H);
    if(fm>0&&fm<1||(Q>QS[2]&&Q<QS[4]))R3D.liquido(ctx,bx,by+bh*.5,bw,bh*.5,'#3b82f6',.16);
    var amp=cl((tp+20)/60,0,1.6)*3+1,sp=18+cl(tp+20,0,120)*.8,r=Math.min(bw/16,9);
    P.forEach(function(p,i){
      var tx,ty,modo=p.u<fb?2:p.u<fm?1:0;
      if(modo===0){tx=bx+bw*.13+p.hx*bw*.148;ty=by+bh-r*2.2-(5-p.hy)*bw*.115;p.x+=(tx-p.x)*Math.min(1,dt*6)+rnd(-1,1)*amp*dt*18;p.y+=(ty-p.y)*Math.min(1,dt*6)+rnd(-1,1)*amp*dt*18;if(p.x===0||isNaN(p.x)){p.x=tx;p.y=ty;}}
      else{var y0=modo===2?by+r:by+bh*.5,vmax=modo===2?sp*(Q>=QS[4]?1.6+(tp-100)/50:1.3):sp*.55;
        if(!p.m||p.m!==modo){p.m=modo;p.vx=rnd(-1,1)*vmax;p.vy=rnd(-1,1)*vmax;}
        p.vx+=rnd(-1,1)*200*dt;p.vy+=rnd(-1,1)*200*dt+(modo===1?60*dt:0);var v=Math.hypot(p.vx,p.vy);if(v>vmax){p.vx*=vmax/v;p.vy*=vmax/v;}
        p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<bx+r){p.x=bx+r;p.vx=Math.abs(p.vx);}if(p.x>bx+bw-r){p.x=bx+bw-r;p.vx=-Math.abs(p.vx);}if(p.y<y0){p.y=y0;p.vy=Math.abs(p.vy);}if(p.y>by+bh-r){p.y=by+bh-r;p.vy=-Math.abs(p.vy);}}
      if(modo===0&&p.m){p.m=0;}
      bola(ctx,p.x,p.y,r,modo===0?'#7dd3fc':modo===1?'#3b82f6':'#94a3b8');});
    R3D.vaso(ctx,bx,by,bw,bh);
    if(auto){var fh=H*.075;for(var f=0;f<3;f++)R3D.llama(ctx,bx+bw*(.12+f*.38),by+bh+fh+6,fh,performance.now()/1000+f);}
    txt(ctx,fase(Q),bx+bw/2,by+bh+H*.17-Math.max(15,H*.055),'#0d2d42','800 '+Math.max(11,Math.round(W/55))+'px sans-serif','center');
    txt(ctx,coma(tp,1)+' °C',bx+bw/2,by+bh+H*.17,'#b91c1c','800 '+Math.max(13,Math.round(W/45))+'px sans-serif','center');
    /* curva de calentamiento */
    var gx=W*.52,gw=W*.43,gy=H*.82,gh=H*.68;ctx.fillStyle='#fff';ctx.fillRect(gx,gy-gh,gw,gh);ctx.strokeStyle='#94a3b8';ctx.lineWidth=1.5;ctx.strokeRect(gx,gy-gh,gw,gh);
    function X(q){return gx+gw*q/QS[5];}function Y(t){return gy-gh*(t+30)/160;}
    [-20,0,50,100,120].forEach(function(v){txt(ctx,String(v).replace('-','−')+'°',gx-4,Y(v)+4,'#64748b','10px sans-serif','right');ctx.strokeStyle='#e2e8f0';ctx.beginPath();ctx.moveTo(gx,Y(v));ctx.lineTo(gx+gw,Y(v));ctx.stroke();});
    ctx.strokeStyle='#2563eb';ctx.lineWidth=2.5;ctx.beginPath();for(var q=0;q<=QS[5];q+=10){q?ctx.lineTo(X(q),Y(T(q))):ctx.moveTo(X(q),Y(T(q)));}ctx.stroke();
    bola(ctx,X(Q),Y(tp),7.5,'#dc2626');
    txt(ctx,'Temperatura (°C)',gx,gy-gh-6,'#475569','700 11px sans-serif');txt(ctx,W<460?'calor (J/g) →':'calor agregado a 1 g de agua (J) →',gx+gw,gy+16,'#475569','700 11px sans-serif','right');
    txt(ctx,'fusión',X((QS[1]+QS[2])/2),Y(0)-8,'#0369a1','700 10px sans-serif','center');txt(ctx,'ebullición',X((QS[3]+QS[4])/2),Y(100)-8,'#0369a1','700 10px sans-serif','center');
    msg.innerHTML=(Q>QS[1]&&Q<QS[2])?'<b>Fusión:</b> la temperatura se queda en 0 °C mientras entra calor. Ese calor (334 J por gramo) rompe las atracciones del cristal de hielo; las partículas no se mueven más rápido todavía.':
      (Q>QS[3]&&Q<QS[4])?'<b>Ebullición:</b> se queda en 100 °C. Aquí se invierte la mayor cantidad de energía (2256 J por gramo): las partículas se separan por completo y salen como gas.':
      Q<=QS[1]?'En el hielo las partículas solo vibran en su lugar. Más calor → vibran más fuerte y sube la temperatura.':Q<QS[3]?'En el líquido las partículas se deslizan unas sobre otras. Más calor → más rápidas, y sube la temperatura.':'En el vapor las partículas están muy separadas y se mueven rápido por todo el recipiente.';
  }
  var A=animar(L,paso);
};

/* ── 4. Rapidez de reacción: choques efectivos, paso a paso ──────────────
   A + B → AB solo ocurre si el choque tiene la energía de activación. Tres
   choques aislados en cámara lenta (poca energía, suficiente, con
   catalizador) junto a su barrera de energía, y luego muchas partículas con
   cada choque marcado: «rebota» o «reacciona». */
SIMX.colisiones=function(box){
  box.classList.add('con-guia');
  var L=lienzo(box,function(w){return w<520?1.3:.56;},'Una partícula A y una B chocan; al lado, la barrera de energía que deben superar para formar AB'),ctx=L.ctx,A=null;
  var Tk=300,n=12,cat=false,lenta=false,P=[],Ev=[],eff=0,tot=0,hist=[],acu=0;
  var PS=[
    {h:'Choque con poca energía',t:'A y B chocan <b>despacio</b>. La energía del choque no alcanza la cima de la barrera (la <b>energía de activación</b>, Eₐ): rebotan y siguen siendo A y B.'},
    {h:'Choque efectivo',t:'A y B chocan <b>rápido</b>. La energía supera la barrera: se forma un enlace y aparece el producto AB. Ese es un <b>choque efectivo</b>.'},
    {h:'Con catalizador',t:'El choque es <b>tan lento como el primero</b>, pero ahora sirve: el catalizador ofrece otro camino con una <b>barrera más baja</b>, y no se gasta.'},
    {h:'Ahora con muchas partículas',t:function(){return 'Cada choque queda marcado: gris si <b>rebota</b> y morado si <b>reacciona</b>. Sube la temperatura o pon el catalizador y mira qué pasa con la efectividad.';}}];
  var g=guia(box,PS,function(){return A;},function(i){if(i===3)ini();});
  var c1=fila(box);
  var rT=deslizador(c1,'Temperatura',250,450,10,Tk,function(v){Tk=v;return String(Math.round(v-273)).replace('-','−')+' °C';});
  var rn=deslizador(c1,'Cantidad de cada reactivo',4,24,1,n,function(v){n=v;return v+' + '+v;});
  rT.addEventListener('input',function(){if(g.i!==3)g.ir(3);});rn.addEventListener('input',function(){if(g.i!==3)g.ir(3);else ini();});
  var c2=fila(box);boton(c2,'⚗️ Catalizador: no',function(b){cat=!cat;b.textContent='⚗️ Catalizador: '+(cat?'sí':'no');b.classList.toggle('on',cat);if(g.i!==3)g.ir(3);A.dibujar();});
  boton(c2,'🐢 Cámara lenta: no',function(b){lenta=!lenta;b.textContent='🐢 Cámara lenta: '+(lenta?'sí':'no');b.classList.toggle('on',lenta);if(g.i!==3)g.ir(3);});
  boton(c2,'↺ Reiniciar',function(){if(g.i!==3)g.ir(3);else ini();});
  var D=datos(box);nota(box,'<b>Más temperatura:</b> partículas más rápidas, más choques y, sobre todo, más choques con energía suficiente. <b>Más cantidad:</b> más choques por segundo. <b>Catalizador:</b> barrera más baja. En la realidad el choque también necesita una <b>orientación adecuada</b>; este modelo solo tiene en cuenta la energía.');
  function gs(){return (Math.random()+Math.random()+Math.random()-1.5)*1.15;}
  function area(){var W=L.W,H=L.H,nar=W<520;return nar?{x:8,y:8,w:W-16,h:H*.5}:{x:8,y:8,w:W*.55,h:H-16};}
  function ini(){P=[];Ev=[];eff=0;tot=0;hist=[];var a=area();for(var i=0;i<n;i++)['A','B'].forEach(function(k){P.push({k:k,x:rnd(12,a.w-12),y:rnd(12,a.h-12),vx:gs()*90,vy:gs()*90});});if(A)A.dibujar();}
  var ROJ='#ef4444',AZU='#60a5fa',MOR='#7e22ce';
  function par(x,y,r,an){var c=Math.cos(an),s=Math.sin(an);ctx.beginPath();ctx.ellipse(x,y,r*2.25,r*1.45,an,0,PI2);ctx.fillStyle='rgba(168,85,247,.22)';ctx.fill();ctx.strokeStyle=MOR;ctx.lineWidth=2;ctx.stroke();ctx.lineWidth=1;ion(ctx,x-c*r*.85,y-s*r*.85,r,'A',ROJ,'#fff');ion(ctx,x+c*r*.85,y+s*r*.85,r,'B',AZU);}
  /* barrera de energía: e = altura que alcanza el choque (1 = Eₐ sin catalizador), v = avance */
  function barrera(x,y,w,h,conCat,e,v,f,chica){var y0=y+h*.72,k=h*.5,fin=-.22;function Y(q){return y0-k*q;}function cu(E){return function(t){return t<.5?E*k01(t,.12,.5):fin+(E-fin)*(1-k01(t,.5,.88));};}
    ctx.fillStyle='#fff';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#94a3b8';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+h);ctx.lineTo(x+w,y+h);ctx.stroke();
    function tr(E,c,d){var q=cu(E);ctx.strokeStyle=c;ctx.lineWidth=3.5;ctx.setLineDash(d||[]);ctx.beginPath();for(var t=0;t<=1.001;t+=.02)t?ctx.lineTo(x+w*t,Y(q(t))):ctx.moveTo(x,Y(q(t)));ctx.stroke();ctx.setLineDash([]);ctx.lineWidth=1;}
    if(conCat){tr(1,'#94a3b8',[7,6]);tr(.45,'#15803d');}else tr(1,'#1d4ed8');
    if(!chica)rot(ctx,'energía ↑',x+4,y+f*.9,{px:f*.9,al:'left',c:'#475569',f:0});rot(ctx,'A + B',x+w*.1,Y(0)+f*1.1,{px:f,f:0});rot(ctx,'AB',x+w*.92,Y(fin)+f*1.1,{px:f,f:0,c:MOR});
    if(conCat){rot(ctx,chica?'sin catalizador':'Eₐ sin catalizador',x+w*.5,Y(1)-f*.95,{px:f*.92,c:'#64748b',f:0});rot(ctx,chica?['con','cat.']:['Eₐ con','catalizador'],x+w*.5,Y(.45)+f*1.9,{px:f*.92,c:'#15803d',f:0});}else if(chica)rot(ctx,'barrera (Eₐ)',x+w*.5,Y(1)-f,{px:f,c:'#1d4ed8',f:0});else rot(ctx,['barrera: energía de','activación (Eₐ)'],x+w*.5,Y(1)-f*1.55,{px:f*.95,c:'#1d4ed8',f:0});
    if(e!=null){var E=conCat?.45:1,q=cu(E),t;if(e>=E)t=v;else{var tm=.12;while(q(tm)<e&&tm<.5)tm+=.005;t=v<.5?mix(0,tm,v*2):mix(tm,0,(v-.5)*2);}bola(ctx,x+w*Math.max(.04,Math.min(.96,t)),Y(q(t))-9,9,'#f59e0b');
      ctx.strokeStyle='#b45309';ctx.setLineDash([4,4]);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,Y(e));ctx.lineTo(x+w*(conCat?.27:.3),Y(e));ctx.stroke();ctx.setLineDash([]);ctx.lineWidth=1;rot(ctx,['energía','del choque'],x+w*.02,Y(e)+f*(e>1?1.45:-1.45),{px:f*.92,al:'left',c:'#92400e',f:0});}}
  function paso(dt){g.tic(dt);
    var W=L.W,H=L.H,nar=W<520,p=g.i,u=g.u,a=area(),f=nar?12:Math.min(17,W/54);
    var dx=nar?26:a.x+a.w+W*.035,dw=nar?W-46:W-dx-14,dy=nar?a.y+a.h+16:H*.08,dh=nar?H-dy-14:H*.82;
    ctx.clearRect(0,0,W,H);ctx.fillStyle='#f8fbff';ctx.fillRect(0,0,W,H);ctx.fillStyle='#fff';ctx.fillRect(a.x,a.y,a.w,a.h);
    if(p!==3){D([]);var ef=p>0,rap=p===1,tc=rap?2:3,R=nar?26:Math.min(42,W/21),cx=a.x+a.w/2,cy=a.y+a.h*.52,d0=a.w*.5-R*1.4,q=Math.min(1,u/tc),d=mix(d0,R,rap?q*q:q);
      if(p===2){rot(ctx,'catalizador',cx,a.y+a.h-f*1.5,{px:f,c:'#15803d',f:0});caja(ctx,a.x+a.w*.18,a.y+a.h-f*3.6,a.w*.64,f*1.1,5);ctx.fillStyle='#86efac';ctx.fill();ctx.strokeStyle='#15803d';ctx.stroke();cy=a.y+a.h-f*3.6-R*1.35;}
      if(u<tc){ion(ctx,cx-d,cy,R,'A',ROJ,'#fff');ion(ctx,cx+d,cy,R,'B',AZU);var fl=rap?R*2.1:R*.95;if(d>R*2.2){flecha(ctx,cx-d-fl*.35,cy-R*1.45,cx-d+fl*.65,cy-R*1.45,'#475569',4);flecha(ctx,cx+d+fl*.35,cy-R*1.45,cx+d-fl*.65,cy-R*1.45,'#475569',4);rot(ctx,rap?'rápido':'lento',cx,cy-R*1.45,{px:f*1.1,c:'#475569',f:0});}}
      else if(!ef){var b=mix(R,d0*.8,k01(u,tc+.5,tc+4));ion(ctx,cx-b,cy,R,'A',ROJ,'#fff');ion(ctx,cx+b,cy,R,'B',AZU);rot(ctx,['rebota:','poca energía'],cx,a.y+f*2.1,{px:f*1.15,c:'#475569',b:'#94a3b8',bg:'#f1f5f9'});}
      /* el producto aparece cuando el punto ya pasó la cima de la barrera */
      else if(u<tc+1.35){ion(ctx,cx-R,cy,R,'A',ROJ,'#fff');ion(ctx,cx+R,cy,R,'B',AZU);rot(ctx,'chocan',cx,a.y+f*1.5,{px:f*1.15,c:'#475569',b:'#94a3b8'});}
      else{par(cx,cy-(p===2?R*k01(u,tc+1.5,tc+3)*.8:0),R,0);rot(ctx,'reacciona: se forma AB',cx,a.y+f*1.5,{px:f*1.15,c:MOR,b:MOR,bg:'#faf5ff'});}
      R3D.marco(ctx,a.x,a.y,a.w,a.h,5);
      barrera(dx,dy,dw,dh,p===2,p===1?1.12:.6,u<tc?0:Math.min(1,(u-tc)/2.6),f);return;}
    /* muchas partículas */
    var r=nar?9:11,th=1.8*8100*(cat?.45:1),sc=Math.sqrt(Tk/300)*(lenta?.22:.8),kv=Math.sqrt(Tk/300);
    if(dt>0){acu+=dt;
      P.forEach(function(o){var m=o.k==='C'?r*2:r;o.x+=o.vx*sc*dt;o.y+=o.vy*sc*dt;if(o.x<m){o.x=m;o.vx=Math.abs(o.vx);}if(o.x>a.w-m){o.x=a.w-m;o.vx=-Math.abs(o.vx);}if(o.y<m){o.y=m;o.vy=Math.abs(o.vy);}if(o.y>a.h-m){o.y=a.h-m;o.vy=-Math.abs(o.vy);}});
      for(var i=0;i<P.length;i++)for(var j=i+1;j<P.length;j++){var x=P[i],y=P[j],ex=y.x-x.x,ey=y.y-x.y,dd=Math.hypot(ex,ey),RR=(x.k==='C'?1.6:1)*r+(y.k==='C'?1.6:1)*r;
        if(dd<RR&&dd>0){var nx=ex/dd,ny=ey/dd,rv=(y.vx-x.vx)*nx+(y.vy-x.vy)*ny;if(rv>=0)continue;
          if(x.k!=='C'&&y.k!=='C'&&x.k!==y.k){tot++;var e2=(Math.pow(y.vx-x.vx,2)+Math.pow(y.vy-x.vy,2))*kv*kv,ok=e2>th,ev={x:(x.x+y.x)/2,y:(x.y+y.y)/2,t:ok?1.8:1.1,ok:ok};
            if(ok||!Ev.some(function(z){return !z.ok&&z.t>.55;}))Ev.push(ev);
            if(ok){eff++;P[i]={k:'C',a:Math.atan2(ny,nx),x:ev.x,y:ev.y,vx:(x.vx+y.vx)/2,vy:(x.vy+y.vy)/2};P.splice(j,1);j--;continue;}}
          x.vx+=rv*nx;x.vy+=rv*ny;y.vx-=rv*nx;y.vy-=rv*ny;}}
      Ev.forEach(function(e){e.t-=dt*(lenta?.6:1);});Ev=Ev.filter(function(e){return e.t>0;}).slice(-6);
      if(acu>.25){acu=0;hist.push(P.filter(function(o){return o.k==='C';}).length/n*100);if(hist.length>240)hist.shift();}}
    ctx.save();ctx.translate(a.x,a.y);
    P.forEach(function(o){if(o.k==='C')par(o.x,o.y,r*.92,o.a);else ion(ctx,o.x,o.y,r,o.k,o.k==='A'?ROJ:AZU,o.k==='A'?'#fff':INK);});
    Ev.forEach(function(e){ctx.strokeStyle=e.ok?MOR:'#64748b';ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.x,e.y,r*2.7,0,PI2);ctx.stroke();ctx.lineWidth=1;rot(ctx,e.ok?'reacciona':'rebota',Math.max(f*3,Math.min(a.w-f*3,e.x)),e.y>r*5?e.y-r*3.8:e.y+r*3.8,{px:f*.95,c:e.ok?MOR:'#475569',b:e.ok?MOR:'#94a3b8',bg:e.ok?'#faf5ff':'#f1f5f9'});});
    ctx.restore();R3D.marco(ctx,a.x,a.y,a.w,a.h,5);
    var bh=nar?dh:dh*.56,bwd=nar?dw*.56:dw;barrera(dx,dy,bwd,bh,cat,null,0,nar?11:f*.9,nar);
    var gx=nar?dx+bwd+38:dx+34,gw=nar?W-gx-10:dw-34,gy=nar?dy+f*1.8:dy+bh+f*2.6,gh=nar?bh-f*1.8-f*1.6:dy+dh-gy-f*1.2;
    ctx.strokeStyle='#94a3b8';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx,gy+gh);ctx.lineTo(gx+gw,gy+gh);ctx.stroke();
    rot(ctx,'100',gx-5,gy,{px:f*.85,al:'right',f:0,c:'#475569'});rot(ctx,'0',gx-5,gy+gh,{px:f*.85,al:'right',f:0,c:'#475569'});rot(ctx,'% de AB',gx+4,gy-f*.95,{px:f*.92,al:'left',f:0,c:MOR});rot(ctx,'tiempo →',gx+gw,gy+gh+f*.95,{px:f*.85,al:'right',f:0,c:'#475569'});
    ctx.strokeStyle='#a855f7';ctx.lineWidth=2.5;ctx.beginPath();hist.forEach(function(h,i){var x=gx+gw*i/240,y=gy+gh-gh*h/100;i?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.stroke();ctx.lineWidth=1;
    D([['Choques A–B',tot],['Choques efectivos',eff,1],['Efectividad',(tot?Math.round(eff/tot*100):0)+' %',1]]);
  }
  ini();A=animar(L,paso);g.pinta();
};

/* ── 5. Cristal de NaCl en 3D (enlace.html) ───────────────────────────── */
SIMX.cristal=function(box){
  var L=lienzo(box,function(w){return w<520?.92:.66;},'Cristal de cloruro de sodio en 3D: iones sodio pequeños y cloruro grandes alternados'),ctx=L.ctx;
  var n=4,sep=true,vecinos=false,ry=.7,rx=-.45,auto=true,drag=null;
  var c1=fila(box);
  deslizador(c1,'Tamaño del cristal',3,6,1,n,function(v){n=v;return v+'×'+v+'×'+v+' iones';});
  var bS=boton(c1,'Bolas: separadas',function(b){sep=!sep;b.textContent='Bolas: '+(sep?'separadas':'más grandes (en el cristal real se tocan)');A.play();});
  var bV=boton(c1,'🔍 Mostrar los 6 vecinos',function(b){vecinos=!vecinos;b.textContent=vecinos?'Ver todo el cristal':'🔍 Mostrar los 6 vecinos';A.play();});
  var bA=boton(c1,'⏸ Girar solo',function(b){auto=!auto;b.textContent=auto?'⏸ Girar solo':'▶ Girar solo';A.play();});
  var msg=nota(box,'');
  L.cv.style.cursor='grab';
  L.cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY};L.cv.setPointerCapture(e.pointerId);auto=false;bA.textContent='▶ Girar solo';});
  L.cv.addEventListener('pointermove',function(e){if(!drag)return;ry+=(e.clientX-drag.x)*.012;rx+=(e.clientY-drag.y)*.012;drag={x:e.clientX,y:e.clientY};A.dibujar();});
  ['pointerup','pointercancel'].forEach(function(k){L.cv.addEventListener(k,function(){drag=null;});});
  function paso(dt){
    if(auto&&!drag)ry+=dt*.5;
    var W=L.W,H=L.H,nar=W<520,hc=nar?H-52:H,s=nar?hc/(n*1.9-1):Math.min(W,H*1.5)/(n+3.4),c=(n-1)/2,mid=Math.floor(n/2);
    ctx.clearRect(0,0,W,H);ctx.fillStyle='#f8fbff';ctx.fillRect(0,0,W,H);
    var cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx),it=[];
    for(var i=0;i<n;i++)for(var j=0;j<n;j++)for(var k=0;k<n;k++){
      var x=i-c,y=j-c,z=k-c,x1=x*cy+z*sy,z1=-x*sy+z*cy,y1=y*cx-z1*sx,z2=y*sx+z1*cx,f=1/(1-z2*.045),na=(i+j+k)%2===0;
      var vec=(Math.abs(i-mid)+Math.abs(j-mid)+Math.abs(k-mid))<=1;
      it.push({i:i,j:j,k:k,x:W/2+x1*s*f,y:hc/2+y1*s*f,z:z2,f:f,na:na,vec:vec,cen:i===mid&&j===mid&&k===mid});}
    if(sep){var ix={};it.forEach(function(p){ix[p.i+','+p.j+','+p.k]=p;});it.slice().forEach(function(p){[[1,0,0],[0,1,0],[0,0,1]].forEach(function(d){var q=ix[(p.i+d[0])+','+(p.j+d[1])+','+(p.k+d[2])];if(q)it.push({u:p,v:q,z:(p.z+q.z)/2-.01,f:(p.f+q.f)/2,vec:p.vec&&q.vec&&(p.cen||q.cen)});});});}
    it.sort(function(a,b){return a.z-b.z;});
    it.forEach(function(p){if(p.u){ctx.globalAlpha=vecinos&&!p.vec?.06:.55;R3D.vara(ctx,p.u.x,p.u.y,p.v.x,p.v.y,s*.045*p.f,'#94a3b8');ctx.globalAlpha=1;return;}var r=s*(sep?(p.na?.17:.27):(p.na?.36:.64))*p.f*(sep?1:.7),dim=vecinos&&!p.vec;
      ctx.globalAlpha=dim?.12:1;bola(ctx,p.x,p.y,r,p.na?'#E69F00':'#0072B2');
      if(vecinos&&p.vec){ctx.strokeStyle=p.cen?'#facc15':'#0d2d42';ctx.lineWidth=p.cen?4:2;ctx.beginPath();ctx.arc(p.x,p.y,r+3,0,PI2);ctx.stroke();}ctx.globalAlpha=1;});
    bola(ctx,16,H-34,7,'#E69F00');txt(ctx,'Na⁺ (pequeño: 102 pm)',30,H-30,'#0d2d42','700 '+(nar?13:12)+'px Outfit,sans-serif');
    bola(ctx,16,H-14,9,'#0072B2');txt(ctx,'Cl⁻ (grande: 181 pm)',30,H-10,'#0d2d42','700 '+(nar?13:12)+'px Outfit,sans-serif');
    msg.innerHTML=vecinos?'Cada ion está rodeado por <b>6 iones de carga contraria</b> (número de coordinación 6): ese es el ion central con sus vecinos. Ninguna pareja Na⁺−Cl⁻ es «una molécula»: el cristal entero es una red de atracciones electrostáticas.':
      'Los iones se alternan en las tres direcciones, así las cargas opuestas quedan cerca y las iguales lejos. Por eso el NaCl es <b>duro, frágil</b> y funde a 801 °C. Fórmula: <b>NaCl</b> es solo la proporción 1 : 1. Arrastra para girarlo.';
  }
  var A=animar(L,paso);
};

/* ── 6. Equilibrio N₂O₄ ⇌ 2 NO₂ (velocidad.html) ────────────────────────
   Modelo de velocidades: v directa = k₁[N₂O₄], v inversa = k₂[NO₂]² y k₁/k₂ = Kc.
   Kc(25 °C) = 4,6×10⁻³ (mol/L) y ΔH° = +57,2 kJ (van 't Hoff). Las partículas se
   dibujan en proporción a los moles (cada una representa 0,0025 mol). */
SIMX.equilibrio=function(box){
  var L=lienzo(box,function(w){return w<520?.95:.6;},'Cilindro con émbolo donde N₂O₄ incoloro y NO₂ pardo se transforman uno en otro, con la gráfica de las dos velocidades'),ctx=L.ctx;
  var Tc=25,V=1,a=.1,b=0,hist=[],P=[],acu=0,tm=0,ant='Al inicio solo hay N₂O₄: únicamente ocurre la reacción directa.';
  function K(){return 4.6e-3*Math.exp(-57200/8.314*(1/(Tc+273.15)-1/298.15));}
  var c1=fila(box),rT=deslizador(c1,'Temperatura',0,100,1,Tc,function(v){if(v!==Tc)ant=v>Tc?'Subiste la temperatura: la reacción directa absorbe calor (endotérmica) y se favorece; K aumenta.':'Bajaste la temperatura: se favorece la reacción inversa, que libera calor; K disminuye.';Tc=v;if(A)A.dibujar();return v+' °C';});
  var rV=deslizador(c1,'Volumen',.5,2,.1,V,function(v){if(v!==V)ant=v<V?'Redujiste el volumen: sube la presión y se favorece el lado con menos moles de gas (N₂O₄). K no cambia.':'Aumentaste el volumen: baja la presión y se favorece el lado con más moles de gas (NO₂). K no cambia.';V=v;if(A)A.dibujar();return coma(v,1)+' L';});
  var c2=fila(box);
  boton(c2,'➕ Agregar NO₂',function(){if(2*a+b>.4){ant='Ya no cabe más gas en el modelo: reinicia para volver a probar.';}else{b+=.04;ant='Agregaste NO₂: se consume una parte y se forma N₂O₄, hasta un nuevo equilibrio. K no cambia.';}A.play();});
  boton(c2,'➕ Agregar N₂O₄',function(){if(2*a+b>.4){ant='Ya no cabe más gas en el modelo: reinicia para volver a probar.';}else{a+=.03;ant='Agregaste N₂O₄: se consume una parte y se forma NO₂, hasta un nuevo equilibrio. K no cambia.';}A.play();});
  boton(c2,'↺ Reiniciar',function(){a=.1;b=0;hist=[];tm=0;Tc=25;V=1;rT.value=25;rV.value=1;rT._upd();rV._upd();ant='Al inicio solo hay N₂O₄: únicamente ocurre la reacción directa.';A.play();});
  var msg=nota(box,''),A=null,ult='';
  function paso(dt){
    var W=L.W,H=L.H,k=K(),k2=6,k1=k2*k,vd=0,vi=0;
    var n=Math.max(1,Math.ceil(dt/.002));for(var s=0;s<n;s++){var ca=a/V,cb=b/V;vd=k1*ca;vi=k2*cb*cb;var d=(vd-vi)*V*dt*9/n;d=Math.max(-b/2,Math.min(a,d));a-=d;b+=2*d;}
    if(dt===0){vd=k1*a/V;vi=k2*Math.pow(b/V,2);}
    if(dt>0){acu+=dt;tm+=dt;if(acu>.12){acu=0;hist.push([vd,vi]);if(hist.length>150)hist.shift();}}
    ctx.clearRect(0,0,W,H);ctx.fillStyle='#f8fbff';ctx.fillRect(0,0,W,H);
    var bx=W*.05,bw=W*.36,yb=H*.86,hc=H*.72*(V/2)+H*.02,yt=yb-hc,cN=b/V;
    ctx.fillStyle='#fff';ctx.fillRect(bx,yt,bw,hc);ctx.fillStyle='rgba(154,82,20,'+Math.min(.62,cN*2.6).toFixed(3)+')';ctx.fillRect(bx,yt,bw,hc);
    var nA=Math.round(a/.0025),nB=Math.round(b/.0025),r=Math.max(3.5,W/150);
    while(P.length<nA+nB)P.push({x:Math.random(),y:Math.random(),vx:rnd(-1,1),vy:rnd(-1,1)});P.length=nA+nB;
    var sp=.22*Math.sqrt((Tc+273)/298);
    P.forEach(function(p,i){p.x+=p.vx*sp*dt;p.y+=p.vy*sp*dt;if(p.x<0){p.x=0;p.vx=Math.abs(p.vx);}if(p.x>1){p.x=1;p.vx=-Math.abs(p.vx);}if(p.y<0){p.y=0;p.vy=Math.abs(p.vy);}if(p.y>1){p.y=1;p.vy=-Math.abs(p.vy);}
      var x=bx+r*2+p.x*(bw-r*4),y=yt+r*2+p.y*(hc-r*4);if(i<nA){bola(ctx,x-r*.7,y,r,'#93c5fd');bola(ctx,x+r*.7,y,r,'#93c5fd');}else bola(ctx,x,y,r,'#b45309');});
    ctx.strokeStyle='#64748b';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(bx,H*.1);ctx.lineTo(bx,yb);ctx.lineTo(bx+bw,yb);ctx.lineTo(bx+bw,H*.1);ctx.stroke();
    ctx.fillStyle='#475569';ctx.fillRect(bx+2,yt-H*.03,bw-4,H*.03);ctx.fillRect(bx+bw*.46,H*.03,bw*.08,Math.max(0,yt-H*.06));
    var nar=W<520,f='700 '+(nar?12:Math.max(11,Math.round(W/62)))+'px Outfit,sans-serif',ly=nar?H*.905:H*.93,l2=nar?H*.96:ly;
    bola(ctx,bx+6,ly,4.5,'#93c5fd');bola(ctx,bx+12,ly,4.5,'#93c5fd');txt(ctx,'N₂O₄ (incoloro)',bx+21,ly+4,'#0d2d42',f);var lx=nar?bx+9:bx+bw*.58;bola(ctx,lx,l2,4.5,'#b45309');txt(ctx,'NO₂ (pardo)',lx+(nar?12:9),l2+4,'#0d2d42',f);
    /* gráfica de velocidades */
    var gx=W*.5,gw=W*.46,gy=H*.5,gh=H*.4,mx=1e-9;hist.forEach(function(h){mx=Math.max(mx,h[0],h[1]);});
    ctx.fillStyle='#fff';ctx.fillRect(gx,gy-gh,gw,gh);ctx.strokeStyle='#94a3b8';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(gx,gy-gh);ctx.lineTo(gx,gy);ctx.lineTo(gx+gw,gy);ctx.stroke();
    [['#1d4ed8',0,[]],['#b45309',1,[6,4]]].forEach(function(s){ctx.strokeStyle=s[0];ctx.setLineDash(s[2]);ctx.lineWidth=2.6;ctx.beginPath();hist.forEach(function(h,i){var x=gx+gw*i/150,y=gy-gh*.9*h[s[1]]/mx;i?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.stroke();});ctx.setLineDash([]);
    txt(ctx,nar?'velocidad (relativa)':'velocidad (escala relativa)',gx,gy-gh-5,'#475569',f);txt(ctx,'tiempo →',gx+gw,gy+14,'#475569',f,'right');txt(ctx,'— directa',gx+gw-4,gy-gh+14,'#1d4ed8',f,'right');txt(ctx,'- - inversa',gx+gw-4,gy-gh+30,'#92400e',f,'right');
    /* barras de concentración */
    var by=H*.88,bh=H*.26,m=.42;[['[N₂O₄]',a/V,'#60a5fa'],['[NO₂]',b/V,'#b45309']].forEach(function(s,i){var x=gx+gw*(nar?i*.33:.08+i*.26),hh=Math.min(bh,bh*s[1]/m);ctx.fillStyle=s[2];ctx.fillRect(x,by-hh,gw*.15,hh);txt(ctx,s[0],x+gw*.075,by+15,'#0d2d42',f,'center');txt(ctx,coma(s[1],3),x+gw*.075,by-hh-5,'#0d2d42',f,'center');});
    ctx.strokeStyle='#94a3b8';ctx.beginPath();ctx.moveTo(gx,by);ctx.lineTo(gx+gw*.5,by);ctx.stroke();txt(ctx,'mol/L',gx,by+30,'#475569',f);
    var Q=a>0?Math.pow(b/V,2)/(a/V):0,q=Math.abs(Q/k-1)<.04;
    txt(ctx,'Q = '+Q.toPrecision(2).replace('.',','),gx+gw*.56,by-bh*.75,'#0d2d42',f);txt(ctx,'Kc = '+k.toPrecision(2).replace('.',','),gx+gw*.56,by-bh*.45,'#0d2d42',f);txt(ctx,q?'⇌ equilibrio':W<460?(Q<k?'Q < Kc →':'Q > Kc ←'):Q<k?'Q < Kc: avanza →':'Q > Kc: retrocede ←',gx+gw*.56,by-bh*.12,q?'#15803d':'#b91c1c',f);
    var h=ant+(q?' <b>Ahora hay equilibrio:</b> las dos velocidades son iguales y las concentraciones ya no cambian, pero las dos reacciones siguen ocurriendo.':' <b>Todavía no hay equilibrio:</b> una de las dos velocidades es mayor.');if(h!==ult){ult=h;msg.innerHTML=h;}
  }
  A=animar(L,paso);botonPausa(A,c2);
};

/* ── 7. Perfil de energía: Eₐ, ΔH y catalizador (velocidad, termoquímica) ── */
SIMX.perfil=function(box){
  var L=lienzo(box,box.clientWidth<460?.78:.56,'Diagrama de energía de una reacción: reactivos, estado de transición y productos'),ctx=L.ctx;
  var dH=-80,Ea=70,cat=false,t=0,A=null,ult='';var c1=fila(box);
  deslizador(c1,'ΔH de la reacción',-130,130,10,dH,function(v){dH=v;if(rE){rE.min=Math.max(20,v+20);if(Ea<+rE.min)Ea=+rE.min;rE.value=Ea;}if(A)A.dibujar();return (v>0?'+':v<0?'−':'')+Math.abs(v)+' kJ';});
  var rE=deslizador(c1,'Energía de activación',20,170,10,Ea,function(v){Ea=v;if(A)A.dibujar();return Math.max(v,dH>0?dH+20:0)+' kJ';});
  var c2=fila(box);boton(c2,'⚗️ Catalizador: no',function(b){cat=!cat;b.textContent='⚗️ Catalizador: '+(cat?'sí':'no');A.play();});
  var msg=nota(box,'');
  function paso(dt){t+=dt*.22;var W=L.W,H=L.H,E=Math.max(Ea,dH>0?dH+20:0),Ec=Math.max(E*.55,dH>0?dH+8:0);rE.nextSibling.textContent=E+' kJ';
    ctx.clearRect(0,0,W,H);ctx.fillStyle='#f8fbff';ctx.fillRect(0,0,W,H);
    var gx=W*.09,gw=W*.86,Y=function(e){return H*.47-e/170*H*.37;},X=function(u){return gx+gw*u;};
    function cv(e){return function(u){if(u<.22)return 0;if(u>.78)return dH;if(u<.5)return e*sm(.22,.5,u);return dH+(e-dH)*(1-sm(.5,.78,u));};}
    ctx.strokeStyle='#94a3b8';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(gx,H*.05);ctx.lineTo(gx,H*.9);ctx.lineTo(gx+gw,H*.9);ctx.stroke();
    function traza(fn,c,d){ctx.strokeStyle=c;ctx.lineWidth=3;ctx.setLineDash(d||[]);ctx.beginPath();for(var u=0;u<=1.001;u+=.01){u?ctx.lineTo(X(u),Y(fn(u))):ctx.moveTo(X(u),Y(fn(u)));}ctx.stroke();ctx.setLineDash([]);}
    traza(cv(E),'#1d4ed8');if(cat)traza(cv(Ec),'#15803d',[7,5]);
    var f='700 '+Math.max(10,Math.round(W/60))+'px sans-serif';
    function flecha(x,e1,e2,c,tx,al){ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,Y(e1));ctx.lineTo(x,Y(e2));var s=e2>e1?1:-1;ctx.moveTo(x-5,Y(e2)+7*s);ctx.lineTo(x,Y(e2));ctx.lineTo(x+5,Y(e2)+7*s);ctx.stroke();if(al==='c')txt(ctx,tx,x,Y(e2)-10,c,f,'center');else txt(ctx,tx,x+(al==='right'?-8:8),Y((e1+e2)/2)+4,c,f,al);}
    ctx.strokeStyle='#cbd5e1';ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(X(0),Y(0));ctx.lineTo(X(1),Y(0));ctx.stroke();ctx.setLineDash([]);
    flecha(X(.5),0,E,'#1d4ed8','Eₐ = '+E+' kJ','c');if(cat){flecha(X(.44),0,Ec,'#15803d','','right');txt(ctx,'Eₐ con catalizador = '+Math.round(Ec)+' kJ',X(.6),Y(0)+(dH>0?32:17),'#15803d',f,'right');}
    if(dH){flecha(X(.96),0,dH,dH<0?'#b91c1c':'#7e22ce','','right');txt(ctx,'ΔH = '+(dH>0?'+':'−')+Math.abs(dH)+' kJ',X(1),Y(0)+(dH<0?-8:17),dH<0?'#b91c1c':'#7e22ce',f,'right');}
    txt(ctx,'reactivos',X(.02),Y(0)-8,'#0d2d42',f);txt(ctx,'productos',X(.93),Y(dH)+(dH<0?16:-9),'#0d2d42',f,'right');txt(ctx,'energía',gx+6,H*.05+8,'#475569',f);txt(ctx,'avance de la reacción →',gx+gw,H*.9+16,'#475569',f,'right');
    var u=t%1;bola(ctx,X(u),Y((cat?cv(Ec):cv(E))(u))-8,8,'#f59e0b');
    var h=(dH<0?'<b>Exotérmica (ΔH &lt; 0):</b> los productos tienen menos energía que los reactivos; la diferencia sale como calor.':dH>0?'<b>Endotérmica (ΔH &gt; 0):</b> los productos tienen más energía que los reactivos; hay que darle energía al sistema.':'<b>ΔH = 0:</b> reactivos y productos tienen la misma energía.')+' La Eₐ es la «loma» que hay que subir: decide qué tan <b>rápida</b> es la reacción, no cuánto calor libera.'+(cat?' El catalizador ofrece otro camino con menor Eₐ. <b>ΔH no cambia.</b>':'');if(h!==ult){ult=h;msg.innerHTML=h;}
  }
  A=animar(L,paso);
};

/* ── 8. Electrólisis de CuCl₂ con electrodos de grafito, paso a paso ─────
   Se siguen un Cu²⁺ y dos Cl⁻ (2 electrones). En el último paso corre el
   tiempo y se aplica la ley de Faraday: m = I·t·M ÷ (n·F), con
   F = 96.485 C/mol y M(Cu) = 63,55 g/mol. */
SIMX.electrolisis=function(box){
  box.classList.add('con-guia');
  var L=lienzo(box,function(w){return w<520?1.08:.58;},'Celda electrolítica con una fuente: los Cl⁻ van al ánodo y forman burbujas de Cl₂; los Cu²⁺ van al cátodo y se depositan como cobre'),ctx=L.ctx,A=null;
  var I=2,q=0,tr=0,on=true;
  var PS=[
    {h:'El montaje',t:'La solución de CuCl₂ tiene <b>2 Cl⁻ por cada Cu²⁺</b>. Los electrodos son de grafito. La fuente hace positivo al ánodo y negativo al cátodo.'},
    {h:'Cada ion va al electrodo contrario',t:'Los <b>Cl⁻</b> (negativos) van hacia el ánodo (+). Los <b>Cu²⁺</b> (positivos) van hacia el cátodo (−).'},
    {h:'Oxidación en el ánodo (+)',t:'Dos Cl⁻ <b>dejan un electrón cada uno</b> y los dos átomos se unen: se forma una molécula de cloro, Cl₂, que sale como burbuja.'},
    {h:'Reducción en el cátodo (−)',t:'Un Cu²⁺ <b>recibe 2 electrones</b> y queda como átomo de cobre pegado al electrodo.'},
    {h:'Todo a la vez: ley de Faraday',t:function(){return !on?'<b>Fuente apagada:</b> la reacción se detiene. No ocurre sola: necesita energía eléctrica.':'Cuantos más electrones pasan, más cobre se deposita. El tiempo va acelerado: cada segundo tuyo son 4 minutos de la celda'+(tr>=120?' (terminó el ensayo de 2 horas).':'.');}}];
  var g=guia(box,PS,function(){return A;},function(i,rep){if(i===4&&rep){q=0;tr=0;}});
  var c1=fila(box);var rI=deslizador(c1,'Corriente',.5,5,.5,I,function(v){I=v;return coma(v,1)+' A';});rI.addEventListener('input',function(){if(g.i!==4)g.ir(4);A.dibujar();});
  boton(c1,'🔌 Fuente encendida',function(b){on=!on;b.textContent=on?'🔌 Fuente encendida':'⛔ Fuente apagada';g.ir(4);});
  boton(c1,'↺ Celda nueva',function(){q=0;tr=0;g.ir(4);});
  var D=datos(box),msg=nota(box,'<b>Ánodo:</b> 2 Cl⁻ → Cl₂ + 2 e⁻. <b>Cátodo:</b> Cu²⁺ + 2 e⁻ → Cu. La masa se divide entre 2 porque cada Cu²⁺ necesita 2 electrones: m = I · t · 63,55 ÷ (2 · 96.485). Aquí la electricidad <b>obliga</b> a ocurrir una reacción que no ocurre sola.');
  function paso(dt){g.tic(dt);
    var W=L.W,H=L.H,nar=W<520,p=g.i,u=g.u,todo=p===4,vivo=todo&&on&&tr<120,f=nar?12:Math.min(17,W/54),R=nar?16:Math.min(23,W/39),re=Math.max(10,R*.6),s=.25;
    if(vivo&&dt){var t0=tr;tr=Math.min(120,tr+dt*4);q+=I*(tr-t0)*60;}var m=q*63.55/(2*96485);
    ctx.clearRect(0,0,W,H);ctx.fillStyle='#f8fbff';ctx.fillRect(0,0,W,H);
    var bx=W*(nar?.05:.14),bw=W*(nar?.9:.72),by=H*.33,bh=H*(nar?.47:.5),xa=bx+bw*.2,xc=bx+bw*.8,ew=W*(nar?.07:.045),yt=H*.2,yb=by+bh*.84,wy=H*.09,cy=by+bh*.52;
    function aten(ok,fn){tenue(ctx,ok?1:s,fn);}
    R3D.liquido(ctx,bx,by+bh*.1,bw,bh*.9,'#93c5fd',.45);R3D.vaso(ctx,bx,by,bw,bh);
    /* electrodos y cable */
    [[xa,p===2],[xc,p===3]].forEach(function(e,i){aten(p<2||todo||e[1],function(){ctx.strokeStyle='#475569';ctx.lineWidth=nar?4:6;ctx.beginPath();ctx.moveTo(e[0],yt+4);ctx.lineTo(e[0],wy);ctx.lineTo(W/2+(i?1:-1)*W*.08,wy);ctx.stroke();ctx.lineWidth=1;
      caja(ctx,e[0]-ew/2,yt,ew,yb-yt,4);ctx.fillStyle='#334155';ctx.fill();
      if(i&&m>0){var gr=Math.min(ew*.6,2+m*(nar?1.2:2.4));ctx.fillStyle='#c2410c';caja(ctx,e[0]-ew/2-gr/2,by+bh*.22,ew+gr,yb-by-bh*.22+gr/2,4);ctx.fill();}
      rot(ctx,i?'−':'+',e[0],yt+f*1.1,{px:f*1.5,c:'#fff',f:0});
      rot(ctx,nar?(i?['CÁTODO (−)','reducción']:['ÁNODO (+)','oxidación']):(i?'CÁTODO (−) · reducción':'ÁNODO (+) · oxidación'),e[0],by+bh+f*(nar?1.8:1.4),{px:f,c:i?'#15803d':'#b91c1c',f:0});
      if(p>1)rot(ctx,i?'Cu²⁺ + 2 e⁻ → Cu':'2 Cl⁻ → Cl₂ + 2 e⁻',e[0],by+bh+f*(nar?3.8:2.9),{px:f,f:0});});});
    if(p===0){rot(ctx,'grafito',xa+ew*.8,by-f*1.1,{px:f,al:'left'});rot(ctx,'grafito',xc-ew*.8,by-f*1.1,{px:f,al:'right'});}
    aten(true,function(){var sw=W*(nar?.36:.2),sh=H*.11;caja(ctx,W/2-sw/2,wy-sh/2,sw,sh,8);ctx.fillStyle=INK;ctx.fill();rot(ctx,'+   '+(todo?(on?coma(I,1)+' A':'0 A'):'fuente')+'   −',W/2,wy,{px:f*1.05,c:'#fff',f:0});});
    function burb(x,y,k){ctx.beginPath();ctx.ellipse(x,y,R*1.55*k,R*1.25*k,0,0,PI2);ctx.fillStyle='rgba(236,252,203,.92)';ctx.fill();ctx.strokeStyle='#4d7c0f';ctx.lineWidth=2;ctx.stroke();ctx.lineWidth=1;rot(ctx,'Cl₂',x,y,{px:R*.82*k,f:0,c:'#365314'});}
    /* iones quietos o viajando */
    if(p<2){var v=p===1?k01(u,.6,4.6):0;[['Cl⁻',.36,.26],['Cl⁻',.64,.34],['Cl⁻',.36,.68],['Cl⁻',.64,.76],['Cu²⁺',.5,.46],['Cu²⁺',.5,.86]].forEach(function(o,i){var c=o[0]==='Cu²⁺',x0=bx+bw*o[1],y0=by+bh*(o[2]*.86+.06),x=mix(x0,c?xc-ew/2-R*1.2:xa+ew/2+R*1.15+(i%2)*R*2.1,v),y=mix(y0,c?by+bh*(i===4?.38:.68):by+bh*(i<2?.34:.66),v)+(p?0:Math.sin(u*1.4+i)*3);
        ion(ctx,x,y,R*(c?1:.95),o[0],c?MC.cat:MC.an);});
      if(p===1&&u<4.6){flecha(ctx,W/2-W*.02,by+bh*.94,W/2-W*.14,by+bh*.94,MC.an,3);flecha(ctx,W/2+W*.02,by+bh*.94,W/2+W*.14,by+bh*.94,MC.cat,3);}}
    function anodo(u){var a=k01(u,.4,2),e=k01(u,2.2,3.6),j=k01(u,3.4,4.4),s2=k01(u,4.6,7),x=xa+ew/2+R,y=cy;
      if(j<1){[-1,1].forEach(function(z){var ix=mix(bx+bw*(.42),x,a)+R*.55*j,iy=mix(y+z*R*1.5,y+z*R*1.12,a)-z*R*.42*j;ion(ctx,ix,iy,R*.95,e>.35?'Cl':'Cl⁻',e>.35?'#a3b18a':MC.an,e>.35?INK:'#fff');});}
      else burb(x+R*.55,mix(y,by+bh*.13,s2),1);
      if(u>2.2)[-1,1].forEach(function(z){var k=k01(u,3.6,6);electron(ctx,mix(x-R*.6,xa,e),mix(y+z*R*1.1,mix(y+z*re*1.05,yt+re*(2.6+z),k),e),re);});
      if(!vivo&&u>4.4)rot(ctx,nar?'burbuja de cloro':'burbuja de cloro (gas)',x+R*2.5,mix(y,by+bh*.13,s2)+(nar?R*1.8:0),{px:f,al:'left',c:'#365314'});
      if(!vivo&&u>3.6)rot(ctx,'2 e⁻ suben a la fuente',xa+ew*.8,yt+f*.9,{px:f*.95,al:'left',c:'#854d0e'});}
    function catodo(u){var a=k01(u,.4,2.4),e=k01(u,1,3),z=k01(u,3,3.8),x=xc-ew/2-R*.85,ix=mix(bx+bw*.55,x,a),iy=cy;
      if(z<.5)ion(ctx,ix,iy,R,'Cu²⁺',MC.cat);else ion(ctx,ix,iy,R*.95,'Cu','#c2410c','#fff');
      if(z<.6)[-1,1].forEach(function(k){electron(ctx,mix(xc,ix+R*1.25,k01(u,2,3.1)),mix(yt+re*(2.6+k),iy+k*re*1.05,e),re);});
      if(!vivo&&u>3.8)rot(ctx,'átomo de cobre',x-R*1.4,iy,{px:f,al:'right',c:'#9a3412'});
      if(!vivo&&u<3.2)rot(ctx,'2 e⁻ bajan de la fuente',xc-ew*.8,yt+f*.9,{px:f*.95,al:'right',c:'#854d0e'});}
    if(p===2)anodo(u);if(p===3)catodo(u);
    if(todo){if(vivo){var per=Math.max(3.4,14/(I+1)),z=(u%per)/per;anodo(z*7);catodo(z*4.6);}
      D([['Corriente',coma(on?I:0,1)+' A'],['Tiempo de la celda',Math.round(tr)+' min'],['Carga que pasó',Math.round(q).toLocaleString('es-CO')+' C'],['Electrones',coma(q/96485,4)+' mol'],['Cobre depositado',coma(m,2)+' g',1]]);}else D([]);
  }
  A=animar(L,paso);g.pinta();
};

function iniciar(){document.querySelectorAll('[data-simx]').forEach(function(b){if(b.dataset.listo)return;b.dataset.listo='1';b.classList.add('sx');
  if(!b.getAttribute('data-pantalla'))b.setAttribute('data-pantalla',b.getAttribute('data-titulo')||'la simulación');
  var f=SIMX[b.dataset.simx];if(f)try{f(b);}catch(e){b.innerHTML='<p>No se pudo iniciar la simulación.</p>';if(window.console)console.error(e);}});
  if(window.PANTALLA_MONTAR)window.PANTALLA_MONTAR();}
function empezar(){conR3D(iniciar);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',empezar);else empezar();
window.SIMX=SIMX;
})();
