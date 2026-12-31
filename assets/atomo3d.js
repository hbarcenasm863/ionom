/* IonNom · Modelos atómicos y orbitales exactos en 3D.
   Requiere assets/three.min.js (r149) y assets/orbitales-datos.js (generado con Blender a partir de las funciones de onda
   exactas del hidrógeno: herramientas/orbitales_isosuperficies.py + herramientas/blender/orbitales.py).
   Uso:  ATOMO3D.montar(elemento)
   Dos vistas: «Modelos atómicos» (Dalton, Thomson, Rutherford, Bohr con radios n² a escala, modelo cuántico) y
   «Orbitales» (superficie que encierra el 90 % de la probabilidad, con fase + azul y − rojo, o nube de puntos muestreada de |ψ|²).
   Unidades de los orbitales: radio de Bohr a0 = 0,0529 nm. */
(function(){
var T=window.THREE,D=window.ORBITALES_DATOS;
if(!T||!D){window.ATOMO3D=null;return;}
var A0=0.0529;                       // nm
function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer;}
var GEO={};
function geo(id,i){var k=id+'#'+i;if(GEO[k])return GEO[k];var p=D[id].partes[i],pos=new Int16Array(b64(p.p)),idx=new Uint16Array(b64(p.i)),f=new Float32Array(pos.length);
  for(var j=0;j<pos.length;j++)f[j]=pos[j]/500;var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(f,3));g.setIndex(new T.BufferAttribute(idx,1));g.computeVertexNormals();return(GEO[k]=g);}
function ext(id){var m=0;D[id].partes.forEach(function(p,i){var a=geo(id,i).attributes.position.array;for(var j=0;j<a.length;j++)m=Math.max(m,Math.abs(a[j]));});return m;}

/* funciones de onda exactas del hidrógeno (para la nube de puntos) */
function Rnl(n,l,r){var e=Math.exp(-r/n);
  if(n===1)return 2*e;
  if(n===2&&l===0)return (1/(2*Math.SQRT2))*(2-r)*e;
  if(n===2&&l===1)return (1/(2*Math.sqrt(6)))*r*e;
  if(n===3&&l===0)return (2/(81*Math.sqrt(3)))*(27-18*r+2*r*r)*e;
  if(n===3&&l===1)return (8/(27*Math.sqrt(6)))*r*(1-r/6)*e;
  if(n===3&&l===2)return (4/(81*Math.sqrt(30)))*r*r*e;
  return (1/(768*Math.sqrt(35)))*r*r*r*e;}
var ANG={'1s':function(){return 1/Math.sqrt(4*Math.PI);},'2s':function(){return 1/Math.sqrt(4*Math.PI);},'3s':function(){return 1/Math.sqrt(4*Math.PI);},
  '2pz':function(x,y,z,r){return Math.sqrt(3/(4*Math.PI))*z/r;},'3pz':function(x,y,z,r){return Math.sqrt(3/(4*Math.PI))*z/r;},
  '3dz2':function(x,y,z,r){return Math.sqrt(5/(16*Math.PI))*(3*z*z/(r*r)-1);},'3dxy':function(x,y,z,r){return Math.sqrt(15/(4*Math.PI))*x*y/(r*r);},
  '3dx2y2':function(x,y,z,r){return Math.sqrt(15/(16*Math.PI))*(x*x-y*y)/(r*r);},'4fz3':function(x,y,z,r){return Math.sqrt(7/(16*Math.PI))*(5*z*z*z/(r*r*r)-3*z/r);}};
function psi(id,x,y,z){var r=Math.sqrt(x*x+y*y+z*z)||1e-9;return Rnl(D[id].n,D[id].l,r)*ANG[id](x,y,z,r);}
function nube(id,N,L){
  // muestreo por rechazo de |psi|² en el cubo [−L,L]³
  var max=0,i,x,y,z,s=0;for(i=0;i<20000;i++){x=(Math.random()*2-1)*L;y=(Math.random()*2-1)*L;z=(Math.random()*2-1)*L;var p=psi(id,x,y,z);max=Math.max(max,p*p);}
  var P=new Float32Array(N*3),C=new Float32Array(N*3),k=0,tries=0;
  while(k<N&&tries<4e6){tries++;x=(Math.random()*2-1)*L;y=(Math.random()*2-1)*L;z=(Math.random()*2-1)*L;var v=psi(id,x,y,z);
    if(Math.random()*max*1.1<v*v){P[3*k]=x;P[3*k+1]=y;P[3*k+2]=z;var c=v>0?[0.2,0.5,1]:[0.95,0.3,0.3];C[3*k]=c[0];C[3*k+1]=c[1];C[3*k+2]=c[2];k++;}}
  var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P.subarray(0,3*k),3));g.setAttribute('color',new T.BufferAttribute(C.subarray(0,3*k),3));return g;}

var NOMBRES={'1s':'1s','2s':'2s','2pz':'2p (pz)','3s':'3s','3pz':'3p (pz)','3dz2':'3d (dz²)','3dxy':'3d (dxy)','3dx2y2':'3d (dx²−y²)','4fz3':'4f (fz³)'};
var LETRA=['s','p','d','f'];
var MODELOS=[
 ['dalton','Dalton (1803)'],['thomson','Thomson (1904)'],['rutherford','Rutherford (1911)'],['bohr','Bohr (1913)'],['cuantico','Cuántico (1926)']];

function mat(c,a,e){return new T.MeshStandardMaterial({color:c,roughness:0.4,metalness:0,transparent:a<1,opacity:a,side:T.DoubleSide,depthWrite:a>=1,emissive:new T.Color(c),emissiveIntensity:e||0.05});}
function esfera(r,c,a,e){return new T.Mesh(new T.SphereGeometry(r,32,20),mat(c,a,e));}

function montar(el){
  var cont=document.createElement('div');cont.className='a3-w';el.appendChild(cont);
  var vista=document.createElement('div');vista.className='a3-vista';cont.appendChild(vista);
  var cv=document.createElement('canvas');cv.className='a3-cv';cv.tabIndex=0;cv.setAttribute('role','img');
  cv.setAttribute('aria-label','Modelo atómico en 3D. Arrastra o usa las flechas para girar, más y menos para acercar.');vista.appendChild(cv);
  var ctl=document.createElement('div');ctl.className='a3-ctl';cont.appendChild(ctl);
  var rend=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'low-power'});rend.setClearColor(0,0);rend.localClippingEnabled=true;
  var sc=new T.Scene(),cam=new T.PerspectiveCamera(34,1.3,0.01,500);
  sc.add(new T.HemisphereLight(0xffffff,0x8fa3b8,1.0));var dl=new T.DirectionalLight(0xffffff,0.85);dl.position.set(4,6,7);sc.add(dl);
  var raiz=new T.Group();sc.add(raiz);
  var est={vista:'modelos',modelo:'dalton',orb:'2pz',n:1,nubeP:false,corte:false,auto:true},vi={th:0.7,ph:1.2,R:10,base:10},sucio=true,visible=true,ult=0;
  var anim=[];                                       // funciones de animación por cuadro
  var plano=new T.Plane(new T.Vector3(0,-1,0),0);    // corte: se quita y>0

  function fila(cls){var d=document.createElement('div');d.className=cls;ctl.appendChild(d);return d;}
  var msg=fila('a3-msg'),fVista=fila('a3-seg'),fSel=fila('a3-seg'),fOpc=fila('a3-opc'); /* el texto va primero, pegado al dibujo que explica */msg.setAttribute('aria-live','polite');
  function chip(padre,txt,fn){var b=document.createElement('button');b.type='button';b.textContent=txt;b.addEventListener('click',fn);padre.appendChild(b);return b;}
  var bVm=chip(fVista,'Modelos atómicos',function(){est.vista='modelos';armar();});
  var bVo=chip(fVista,'Orbitales exactos',function(){est.vista='orbitales';armar();});
  var barra=document.createElement('div');barra.className='a3-bar';vista.appendChild(barra);
  function bt(txt,tit,fn){var b=document.createElement('button');b.type='button';b.textContent=txt;b.title=tit;b.setAttribute('aria-label',tit);b.addEventListener('click',fn);barra.appendChild(b);return b;}
  var bG=bt('⟳ Girar','Giro automático',function(){est.auto=!est.auto;bG.classList.toggle('on',est.auto);});bG.classList.add('on');
  bt('＋','Acercar',function(){vi.R=Math.max(vi.base*0.25,vi.R/1.2);sucio=true;});bt('－','Alejar',function(){vi.R=Math.min(vi.base*3,vi.R*1.2);sucio=true;});
  bt('⌂','Restablecer la vista',function(){vi.th=0.7;vi.ph=1.2;vi.R=vi.base;sucio=true;});
  var tl=document.createElement('input');tl.type='range';tl.min=20;tl.max=290;tl.value=Math.round(vi.ph*100);tl.className='a3-tilt';tl.setAttribute('aria-label','Inclinación vertical (en pantallas táctiles)');tl.addEventListener('input',function(){vi.ph=tl.value/100;sucio=true;});barra.appendChild(tl);
  var ley=document.createElement('div');ley.className='a3-ley';vista.appendChild(ley);

  function limpiar(){while(raiz.children.length){var o=raiz.children[0];raiz.remove(o);o.traverse(function(x){if(x.material)x.material.dispose();if(x.userData.propia&&x.geometry)x.geometry.dispose();});}anim=[];}
  function chips(){
    fSel.innerHTML='';fOpc.innerHTML='';
    bVm.classList.toggle('on',est.vista==='modelos');bVo.classList.toggle('on',est.vista==='orbitales');
    if(est.vista==='modelos'){
      MODELOS.forEach(function(m){var b=chip(fSel,m[1],function(){est.modelo=m[0];armar();});b.classList.toggle('on',est.modelo===m[0]);});
      if(est.modelo==='bohr'){var l=document.createElement('span');l.textContent='Nivel del electrón n = ';fOpc.appendChild(l);
        [1,2,3,4,5].forEach(function(k){var b=chip(fOpc,String(k),function(){est.n=k;armar();});b.classList.toggle('on',est.n===k);});}
    }else{
      Object.keys(NOMBRES).forEach(function(k){var b=chip(fSel,NOMBRES[k],function(){est.orb=k;armar();});b.classList.toggle('on',est.orb===k);});
      var b1=chip(fOpc,'Nube de puntos',function(){est.nubeP=!est.nubeP;armar();});b1.classList.toggle('on',est.nubeP);b1.title='Muestrea puntos donde |ψ|² es grande: más puntos = más probable';
      var b2=chip(fOpc,'✂ Corte',function(){est.corte=!est.corte;armar();});b2.classList.toggle('on',est.corte);b2.title='Corta el orbital para ver su interior (nodos)';
    }
  }
  function leyenda(items){ley.innerHTML=items.map(function(x){return '<span><i style="background:'+x[0]+'"></i>'+x[1]+'</span>';}).join('');}

  /* ── escenas ── */
  function armar(){
    limpiar();chips();var m=est.modelo;
    if(est.vista==='orbitales'){armarOrbital();ajustarR();sucio=true;return;}
    if(m==='dalton'){
      var s=esfera(1.6,'#8d99ae',1,0.05);raiz.add(s);vi.base=9;
      leyenda([['#8d99ae','esfera maciza e indivisible']]);
      msg.innerHTML='<b>Dalton (1803):</b> los átomos son esferas macizas, indivisibles e indestructibles; los de un mismo elemento son idénticos. <b>Ya no se acepta:</b> el átomo sí tiene partes (electrones, protones, neutrones) y los átomos de un mismo elemento pueden tener distinta masa (isótopos).';
    }else if(m==='thomson'){
      var pud=esfera(2.0,'#f9a8d4',0.35,0.1);raiz.add(pud);vi.base=10;
      var el=[],i;for(i=0;i<9;i++){var e=esfera(0.17,'#2563eb',1,0.25);var u=i*2.399963,z=1-2*(i+.5)/9,rr=Math.sqrt(1-z*z)*1.2;e.position.set(rr*Math.cos(u),z*1.2,rr*Math.sin(u));e.userData.o=e.position.clone();e.userData.f=Math.random()*6;raiz.add(e);el.push(e);}
      anim.push(function(t){el.forEach(function(e){e.position.copy(e.userData.o).add(new T.Vector3(Math.sin(t*2+e.userData.f),Math.cos(t*2.3+e.userData.f),Math.sin(t*1.7+e.userData.f)).multiplyScalar(0.07));});});
      leyenda([['#f9a8d4','carga positiva repartida'],['#2563eb','electrones incrustados']]);
      msg.innerHTML='<b>Thomson (modelo del «budín de pasas»):</b> una esfera con carga positiva repartida y electrones incrustados. <b>Evidencia:</b> rayos catódicos (existen electrones). <b>Lo refutó</b> el experimento de la lámina de oro: la carga positiva no está repartida.';
    }else if(m==='rutherford'){
      var nu=esfera(0.09,'#ef4444',1,0.5);raiz.add(nu);vi.base=13;
      var ors=[];[[2.6,0.3,0],[3.6,1.2,0.5],[4.6,2.0,1.1]].forEach(function(o,k){var g=new T.Group();g.rotation.set(o[1],o[2],o[0]*0.1);
        var anillo=new T.Mesh(new T.RingGeometry(o[0]-0.012,o[0]+0.012,128),new T.MeshBasicMaterial({color:0x94a3b8,transparent:true,opacity:0.5,side:T.DoubleSide}));g.add(anillo);
        var e=esfera(0.14,'#2563eb',1,0.3);g.add(e);raiz.add(g);ors.push([e,o[0],1.4/Math.sqrt(o[0])+k*0.2]);});
      anim.push(function(t){ors.forEach(function(o){var a=t*o[2];o[0].position.set(Math.cos(a)*o[1],Math.sin(a)*o[1],0);});});
      leyenda([['#ef4444','núcleo (positivo, minúsculo)'],['#2563eb','electrones']]);
      msg.innerHTML='<b>Rutherford (1911):</b> <b>evidencia:</b> la dispersión de partículas α por una lámina de oro (Geiger y Marsden). Toda la carga positiva y casi toda la masa están en un <b>núcleo diminuto</b>; los electrones giran lejos, en un átomo casi vacío. <b>Fuera de escala:</b> el núcleo real es unas 10⁵ veces más pequeño que el átomo. <b>Problema:</b> un electrón que gira emitiría energía y caería al núcleo.';
    }else if(m==='bohr'){
      // radios r_n = n² a0 (a escala entre sí); el electrón gira en el nivel elegido
      var u0=1.1;vi.base=Math.max(6,est.n*est.n*u0*0.8*2.6);
      raiz.add(esfera(0.16,'#ef4444',1,0.5));
      for(var k=1;k<=5;k++){var r0=k*k*u0*0.8;var an=new T.Mesh(new T.RingGeometry(r0-0.02,r0+0.02,160),new T.MeshBasicMaterial({color:k===est.n?0x2563eb:0x94a3b8,transparent:true,opacity:k===est.n?0.95:0.4,side:T.DoubleSide}));an.rotation.x=Math.PI/2;raiz.add(an);}
      var re=est.n*est.n*u0*0.8,e2=esfera(0.28,'#2563eb',1,0.35);raiz.add(e2);
      anim.push(function(t){var a=t*1.2/(est.n*est.n*est.n)*3;e2.position.set(Math.cos(a)*re,0,Math.sin(a)*re);});
      leyenda([['#ef4444','protón'],['#2563eb','electrón en n = '+est.n]]);
      var rn=est.n*est.n*A0;
      msg.innerHTML='<b>Bohr (1913), átomo de hidrógeno</b> (el tamaño del protón y del electrón no está a escala)<b>:</b> el electrón solo puede estar en órbitas permitidas. Aquí los radios <b>sí están a escala entre sí</b>: r<sub>n</sub> = n² · a₀. Para n = '+est.n+': r = '+(est.n*est.n)+' a₀ = '+(rn<0.1?rn.toFixed(4):rn.toFixed(3)).replace('.',',')+' nm. Energía E<sub>n</sub> = −13,6 eV / n² = '+(-13.6/(est.n*est.n)).toFixed(2).replace('.',',')+' eV. <b>Limitación:</b> solo funciona bien para átomos de un electrón.';
    }else{ // cuántico: nube 1s a escala y superficie del 90 %
      est.orb='1s';mostrarCuantico();
    }
    ajustarR();sucio=true;
  }
  function ajustarR(){var a=Math.max(0.3,vista.clientWidth/Math.max(1,vista.clientHeight||1));vi.R=vi.base*Math.max(1,1.3/a);}
  function mostrarCuantico(){
    var L=ext('1s')*1.4,g=nube('1s',5200,L),pt=new T.Points(g,new T.PointsMaterial({size:0.07,vertexColors:true,transparent:true,opacity:0.75,depthWrite:false}));pt.userData.propia=true;raiz.add(pt);
    var nu=esfera(0.05,'#ef4444',1,0.6);raiz.add(nu);
    var s=new T.Mesh(geo('1s',0),mat('#3b82f6',0.14,0.05));s.userData.propia=false;raiz.add(s);
    // marca del radio de Bohr a0 (el radio más probable del 1s)
    var an=new T.Mesh(new T.RingGeometry(1-0.01,1+0.01,128),new T.MeshBasicMaterial({color:0x0f172a,transparent:true,opacity:0.7,side:T.DoubleSide}));an.rotation.x=Math.PI/2;raiz.add(an);
    vi.base=9;leyenda([['#3b82f6','nube de probabilidad |ψ|²'],['#0f172a','anillo r = a₀: capa esférica más probable'],['#ef4444','protón']]);
    msg.innerHTML='<b>Modelo mecánico-cuántico (Schrödinger, con Heisenberg y Born, 1925–1926):</b> no hay órbitas. El electrón es una <b>nube de probabilidad</b>: cada punto es un lugar posible donde podría estar: hay más puntos donde es más probable. En el 1s la nube es esférica y <b>más densa junto al núcleo</b>, pero ahí hay muy poco volumen. Si se cuenta la probabilidad por capas esféricas, la distancia al núcleo <b>más probable</b> es a₀ = 0,0529 nm (igual al radio de la primera órbita de Bohr, aunque aquí no es una trayectoria).';
  }
  function armarOrbital(){
    var id=est.orb,o=D[id],L=ext(id),i;vi.base=Math.max(8,L*3.7);
    var cp=est.corte?[plano]:null;
    if(est.nubeP){
      var g=nube(id,7500,L*1.15),pt=new T.Points(g,new T.PointsMaterial({size:Math.max(0.05,L*0.016),vertexColors:true,transparent:true,opacity:0.8,depthWrite:false}));pt.userData.propia=true;
      if(cp){pt.material.clippingPlanes=cp;}raiz.add(pt);
    }else{
      o.partes.forEach(function(p,k){var m=mat(p.f>0?'#3b82f6':'#ef4444',est.corte?0.9:0.4,0.12);if(cp){m.clippingPlanes=cp;}var me=new T.Mesh(geo(id,k),m);me.renderOrder=2;raiz.add(me);});
    }
    raiz.add(esfera(Math.max(0.1,L*0.012),'#111827',1,0.2));
    leyenda([['#3b82f6','fase + de ψ'],['#ef4444','fase − de ψ']]);
    var nom=NOMBRES[id],nr=o.nr,na=o.l;
    msg.innerHTML='<b>Orbital '+nom+'</b> · n = '+o.n+', l = '+o.l+' ('+LETRA[o.l]+'). <b>Nodos radiales:</b> n − l − 1 = '+nr+'. <b>Nodos angulares:</b> l = '+na+'. Se muestra la superficie que encierra el <b>90 %</b> de la probabilidad de encontrar al electrón (átomo de hidrógeno; 1 unidad = a₀ = 0,0529 nm; alcance máximo desde el núcleo, o radio de la superficie del 90 %, ≈ '+(L*A0).toFixed(2).replace('.',',')+' nm). '+
      'Los colores son el <b>signo de ψ</b> (fase), no cargas eléctricas.'+(id==='2s'||id==='3s'?' <b>Fíjate:</b> hay una esfera interior y una cáscara de signo contrario: la zona entre ambas es el <b>nodo radial</b> (probabilidad cero).':'')+(est.corte?' Con el corte (se quita la mitad y > 0) ves el interior.':'');
  }

  /* ── cámara / entrada ── */
  var ptrs=new Map(),arr=null,p0=0,R0=0,tac=false;
  function pos(){var s=Math.sin(vi.ph);cam.position.set(vi.R*s*Math.sin(vi.th),vi.R*Math.cos(vi.ph),vi.R*s*Math.cos(vi.th));cam.lookAt(0,0,0);}
  cv.addEventListener('pointerdown',function(e){cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});tac=e.pointerType==='touch';
    if(ptrs.size===1)arr={x:e.clientX,y:e.clientY,th:vi.th,ph:vi.ph};else if(ptrs.size===2){var q=Array.from(ptrs.values());p0=Math.hypot(q[0].x-q[1].x,q[0].y-q[1].y);R0=vi.R;arr=null;}
    est.auto=false;bG.classList.remove('on');});
  cv.addEventListener('pointermove',function(e){if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(ptrs.size===2){var q=Array.from(ptrs.values()),d=Math.hypot(q[0].x-q[1].x,q[0].y-q[1].y);if(p0){vi.R=Math.max(vi.base*0.25,Math.min(vi.base*3,R0*p0/d));sucio=true;}return;}
    if(!arr)return;vi.th=arr.th-(e.clientX-arr.x)*0.009;if(!tac)vi.ph=Math.max(0.2,Math.min(2.9,arr.ph-(e.clientY-arr.y)*0.009));sucio=true;});
  function fin(e){ptrs.delete(e.pointerId);if(ptrs.size===1){var q=Array.from(ptrs.values())[0];arr={x:q.x,y:q.y,th:vi.th,ph:vi.ph};}else arr=null;}
  cv.addEventListener('pointerup',fin);cv.addEventListener('pointercancel',fin);
  cv.addEventListener('wheel',function(e){if(!e.ctrlKey&&!e.shiftKey)return;e.preventDefault();vi.R=Math.max(vi.base*0.25,Math.min(vi.base*3,vi.R*(e.deltaY>0?1.1:1/1.1)));sucio=true;},{passive:false});
  cv.addEventListener('keydown',function(e){var k=e.key,h=true;if(k==='ArrowLeft')vi.th-=.15;else if(k==='ArrowRight')vi.th+=.15;else if(k==='ArrowUp')vi.ph=Math.max(.2,vi.ph-.12);else if(k==='ArrowDown')vi.ph=Math.min(2.9,vi.ph+.12);else if(k==='+'||k==='=')vi.R=Math.max(vi.base*.25,vi.R/1.15);else if(k==='-')vi.R=Math.min(vi.base*3,vi.R*1.15);else h=false;if(h){e.preventDefault();est.auto=false;bG.classList.remove('on');sucio=true;}});
  var redu=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(redu){est.auto=false;bG.classList.remove('on');}
  var dim=false,t0=performance.now();
  function marco(ts){
    if(!cont.isConnected)return;requestAnimationFrame(marco);if(!visible||document.hidden)return;
    var W=vista.clientWidth,H=vista.clientHeight;if(!W||!H)return;var dpr=Math.min(2,window.devicePixelRatio||1);
    if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){rend.setPixelRatio(dpr);rend.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();sucio=true;}
    if(!dim){dim=true;ajustarR();}
    var dt=Math.min(0.05,(ts-ult)/1000||0.016);ult=ts;
    if(est.auto&&!redu){vi.th+=dt*0.2;sucio=true;}
    if(anim.length&&!redu){var t=(ts-t0)/1000;anim.forEach(function(f){f(t);});sucio=true;}
    if(!sucio)return;sucio=false;pos();rend.render(sc,cam);
  }
  if(window.IntersectionObserver)new IntersectionObserver(function(es){visible=es[0].isIntersecting;sucio=true;}).observe(cont);
  armar();requestAnimationFrame(marco);
  return {armar:armar};
}

if(!document.getElementById('a3-css')){
  var st=document.createElement('style');st.id='a3-css';
  st.textContent='.a3-w{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:14px;align-items:start}@media(max-width:820px){.a3-w{grid-template-columns:1fr}}'+
  '.a3-vista{position:relative;height:min(62vh,500px);min-height:330px;background:radial-gradient(circle at 50% 40%,#fff,#dde8f3 80%);border:1px solid #cbd5e1;border-radius:14px;overflow:hidden}'+
  '.a3-cv{width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.a3-cv:focus-visible{outline:3px solid #2563eb;outline-offset:-3px}'+
  '.a3-bar{position:absolute;top:8px;left:8px;display:flex;gap:5px}.a3-tilt{display:none}@media(pointer:coarse){.a3-tilt{display:block;width:110px;min-height:44px;pointer-events:auto}}.a3-bar button{font:600 12px Outfit,system-ui,sans-serif;padding:5px 10px;min-height:44px;min-width:44px;border-radius:8px;border:1px solid #94a3b8;background:rgba(255,255,255,.93);color:#0f172a;cursor:pointer}.a3-bar button.on{background:#0f172a;color:#fff;border-color:#0f172a}'+
  '.a3-ley{position:absolute;left:8px;bottom:8px;display:flex;flex-wrap:wrap;gap:4px 10px;font:600 13px Outfit,system-ui,sans-serif;color:#0f172a;background:rgba(255,255,255,.9);border-radius:8px;padding:5px 9px;pointer-events:none;max-width:92%}'+
  '.a3-ley i{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:4px;vertical-align:-1px;border:1px solid rgba(15,23,42,.4)}'+
  '.a3-ctl{display:flex;flex-direction:column;gap:10px}.a3-seg,.a3-opc{display:flex;flex-wrap:wrap;gap:6px;align-items:center}'+
  '.a3-seg button,.a3-opc button{font:600 .9rem Outfit,system-ui,sans-serif;padding:8px 12px;min-height:44px;border-radius:10px;border:1.5px solid #94a3b8;background:#fff;color:#0f172a;cursor:pointer}'+
  '.a3-seg button.on,.a3-opc button.on{background:#0f172a;color:#fff;border-color:#0f172a}'+
  '.a3-msg{font-size:.95rem;line-height:1.55;background:#f8fafc;border:1px solid #e2e8f0;border-left:5px solid #0e7490;border-radius:10px;padding:10px 12px;color:#0f172a}';
  document.head.appendChild(st);
}
window.ATOMO3D={montar:montar};
})();
