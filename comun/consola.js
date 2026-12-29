/* =====================================================================
   CONSOLA: pantalla de 96x68, letra, sonido y teclas.
   La usan todos los juegos. Cada página la carga así:
   <script src="../comun/consola.js" data-nombre="Fútbol" data-botones="1:Tiro,3:Tiro,5:Pase"></script\>
   El último botón de la lista es el grande y amarillo.
   (o con window.CONSOLA={nombre,botones} antes de cargarla)
   Un juego es un conjunto de escenas {pinta, tecla?, paso?, toca?, soft?, ocho?}
   ===================================================================== */
const Consola=(()=>{
  let W=96,H=68,E=8,ox=0,oy=0,org=false;   // en PC la pantalla crece hasta llenar la ventana; en celular es de 96x68
  const $=i=>document.getElementById(i);
  // abierto dentro de la página de juegos ('portal'), como muestra que se juega sola ('demo') o como foto fija (#foto-300)
  const cfg=window.CONSOLA||document.currentScript.dataset,EN=parent!==window?window.name.split(':')[0]:'',FOTO=+(location.hash.match(/^#foto-(\d+)/)||[])[1]||0,DEMO=EN==='demo'||!!FOTO,PORTAL=EN==='portal',salir=()=>parent.postMessage('portal:salir','*');
  if(!DEMO){const l=document.createElement('link');l.rel='stylesheet';l.href='../comun/movil.css';l.media='(pointer:coarse)';l.onload=()=>medir();document.head.append(l)}
  {const bs=(cfg.botones||'5:Elegir').split(',').map(b=>b.split(':')),n=bs.length;
  document.body.insertAdjacentHTML('afterbegin',`<main><h1>${cfg.nombre}</h1><div class="con"><section class="tel" id="tel" aria-label="Consola">
    <div class="ala"><div class="fila"><button class="soft" data-k="izq" id="sizq"></button></div>
      <div class="cruz" id="cruz" role="group" aria-label="Mover: 2 arriba, 4 izquierda, 6 derecha, 8 abajo"><i data-d="up">2</i><i data-d="left">4</i><i data-d="right">6</i><i data-d="down">8</i></div></div>
    <div class="marco"><canvas id="lcd" width="768" height="544" role="img" aria-label="Pantalla de ${cfg.nombre}"></canvas></div>
    <div class="ala"><div class="fila"><button class="soft" data-k="der" id="sder"></button><button id="pant" aria-label="Pantalla completa"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3"><path d="M2 7V2h5M13 2h5v5M18 13v5h-5M7 18H2v-5"/></svg></button></div>
      <div class="accion${n===1?' uno':''}">${bs.map(([k,t],i)=>`<button data-k="${k}"${i===n-1&&n!==2?' class="gran"':''}>${k}<small>${t}</small></button>`).join('')}</div></div>
  </section></div></main>`)}
  const lcd=$('lcd'),vis=lcd.getContext('2d',{alpha:false}),mem=document.createElement('canvas'),mc=mem.getContext('2d'),reja=document.createElement('canvas'),tactil=matchMedia(DEMO?'not all':'(pointer:coarse)');
  let img,fb;
  function medir(){
    const d=window.devicePixelRatio||1,vw=Math.round(innerWidth*d),vh=Math.round(innerHeight*d);
    if(tactil.matches){W=96;H=68;lcd.style.width=lcd.style.height='';
      // cada cuadro del juego ocupa un número justo de puntos de la pantalla, para que se vea nítido
      const x=(lcd.clientHeight||340)*d/68;E=Math.min(16,Math.max(4,Math.floor(x)));if(E/x>.93&&E/x<=1){lcd.style.height=68*E/d+'px';lcd.style.width=96*E/d+'px'}else E=Math.min(16,Math.max(6,Math.ceil(x)))}
    else{E=Math.max(1,Math.floor(Math.min(vw/96,vh/68)));W=Math.ceil(vw/E);H=Math.ceil(vh/E);lcd.style.width=W*E/d+'px';lcd.style.height=H*E/d+'px'}
    mem.width=W;mem.height=H;lcd.width=reja.width=W*E;lcd.height=reja.height=H*E;vis.imageSmoothingEnabled=false;
    img=mc.createImageData(W,H);fb=new Uint32Array(img.data.buffer);
    const g=reja.getContext('2d'),l=Math.max(1,Math.round(E/8));g.fillStyle='#0000002e';if(E>2){for(let y=0;y<H;y++)g.fillRect(0,y*E+E-l,W*E,l);for(let x=0;x<W;x++)g.fillRect(x*E+E-l,0,l,H*E)}
    if(esc)pintaTodo()}
  // centrar(true): lo que se dibuje después usa un cuadro de 96x68 en medio de la pantalla
  const mx=()=>(W-96)>>1,my=()=>(H-68)>>1,centrar=v=>{org=v;ox=v?mx():0;oy=v?my():0};
  const cc=new Map(),col=c=>{let v=cc.get(c);if(v===undefined){const n=parseInt(c.slice(1),16);v=(255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0;cc.set(c,v)}return v};
  const px=(x,y,c)=>{x=Math.floor(x)+ox;y=Math.floor(y)+oy;if(x>=0&&y>=0&&x<W&&y<H)fb[y*W+x]=col(c)};
  const caja=(x,y,w,h,c)=>{x=Math.round(x)+ox;y=Math.round(y)+oy;w=Math.round(w);const k=col(c);for(let j=Math.max(0,y);j<Math.min(H,y+h);j++)for(let i=Math.max(0,x);i<Math.min(W,x+w);i++)fb[j*W+i]=k};
  const mix=(a,b,t)=>{const f=s=>Math.round((a>>s&255)+((b>>s&255)-(a>>s&255))*t);return(255<<24|f(16)<<16|f(8)<<8|f(0))>>>0};
  const vela=(x,y,w,h,c,t)=>{x+=ox;y+=oy;const k=col(c);for(let j=Math.max(0,y);j<Math.min(H,y+h);j++)for(let i=Math.max(0,x);i<Math.min(W,x+w);i++)fb[j*W+i]=mix(fb[j*W+i],k,t)};
  const degr=(x,y,w,h,a,b)=>{x+=ox;y+=oy;const p=col(a),q=col(b);for(let j=0;j<h;j++){const k=mix(p,q,h>1?j/(h-1):0);if(y+j>=0&&y+j<H)for(let i=Math.max(0,x);i<Math.min(W,x+w);i++)fb[(y+j)*W+i]=k}};
  // letra propia: ancho y luego una fila por carácter en base 32 (bit alto = columna izquierda)
  const F={};('A4ciiuiii B4siisiis C4cigggic D4siiiiis E4uggsggu F4uggsggg G4eggmiie H4iiiuiii I1ggggggg J344444k8 K4ikookii L4ggggggu M5hrllhhh N4iqqmmii O4ciiiiic P4siisggg Q4ciiiime R4siiskii S4eggc22s T5v444444 U4iiiiiic V5hhhhaa4 W5hhhllla X5hha4ahh Y5hha4444 Z4u2248gu '+
   'a400c2eie b4ggsiiis c300cgggc d422eiiie e400ciuge f3c8s8888 g400eiiie2c h4ggsiiii i1g0ggggg j280888888g k4ggikoki l1ggggggg m500qllll n400siiii o400ciiic p400siiisgg q400eiiie22 r300koggg s400egc2s t388s888c u400iiiie v500hhaa4 w500hllla x400iicii y400iiiie2c z400u48gu '+
   '04ciiiiic 148o8888s 24ci248gu 34ci2c2ic 4426aiu22 54ugs22ic 64cggsiic 74u224488 84ciiciic 94ciie22c !1ggggg0g :100g000g .1000000g ,200000088g -3000s000 /344888gg >30g848g0 ?4ci24808 ¡100g0ggggg á448c2eie é448ciuge í280ggggg ó448ciiic ú448iiiie ñ4a0siiii Ñ4c0iqmii').split(' ').forEach(s=>F[s[0]]=[+s[1],[...s.slice(2)].map(c=>parseInt(c,32))]);
  const G={m:'0 0 fe db db db db',w:'0 0 db db db ff 66',M:'c6 ee fe d6 c6 c6 c6',W:'c6 c6 c6 d6 fe ee c6',N:'c6 e6 f6 de ce c6 c6'};  // letras anchas en negrita, 8 bits por fila
  for(const c in G)G[c]=[c<'a'?7:8,G[c].split(' ').map(v=>parseInt(v,16))];
  Object.assign(F,{'=':[3,[0,0,28,0,28,0,0]],'%':[5,[17,2,4,4,8,17,0]],'(':[2,[8,16,16,16,16,16,8]],')':[2,[16,8,8,8,8,8,16]],'×':[3,[0,0,20,8,20,0,0]],'+':[3,[0,0,8,28,8,0,0]],'<':[3,[0,4,8,16,8,4,0]],';':[2,[0,0,8,0,0,8,16]],'¿':[4,[4,0,4,8,16,18,12]]});
  for(const[a,b]of ['ÁA','ÉE','ÍI','ÓO','ÚU','üu'])F[a]=F[b];
  const ancho=(s,b=0)=>{let n=-1;for(const c of String(s))n+=c===' '?3:b&&G[c]?G[c][0]+1:((F[c]||F['?'])[0]+1+b);return n};
  function texto(s,x,y,c,b=0){x=Math.round(x);for(const ch of String(s)){if(ch===' '){x+=3;continue}if(b&&G[ch]){const[w,r]=G[ch];r.forEach((v,j)=>{for(let i=0;i<w;i++)if(v>>(7-i)&1)px(x+i,y+j,c)});x+=w+1;continue}const[w,r]=F[ch]||F['?'];
    r.forEach((v,j)=>{for(let i=0;i<w;i++)if(v>>(4-i)&1){px(x+i,y+j,c);if(b)px(x+i+1,y+j,c)}});x+=w+1+b}}
  const centro=(s,y,c,b=0,x=org?48:W/2)=>texto(s,Math.round(x-ancho(s,b)/2),y,c,b);

  /* sonido */
  let ac=null;const op={son:true,verde:false};
  try{const v=JSON.parse(localStorage.getItem('consola-op')||'null');if(v){op.son=v.son!==false;op.verde=!!v.verde}}catch{}
  const guardaOp=()=>{try{localStorage.setItem('consola-op',JSON.stringify(op))}catch{}};
  const cambioVerde=()=>{op.verde=!op.verde;guardaOp();clic()};
  const lee=(k,d=null)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},guarda=(k,v)=>{if(!DEMO)try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
  const suena=l=>{if(!op.son||!ac)return;let t=ac.currentTime+.01;for(const[f,ms]of l){if(f){const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=f;g.gain.value=.045;o.connect(g).connect(ac.destination);o.start(t);o.stop(t+ms/1000*.92)}t+=ms/1000}};
  const clic=()=>suena([[1250,26]]);

  /* teclas */
  const pul=new Set();let esc=null,reloj=0;
  const cambioSon=()=>{op.son=!op.son;guardaOp();api.alCambiar?.();clic()};
  function baja(k){
    if(!ac)try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch{}
    if(ac?.state==='suspended')ac.resume().catch(()=>{});
    if(k==='mudo')return cambioSon();
    pul.add(k);
    const m=k==='5'||k==='tiro'||k==='ok'?'izq':k;   // en los menús, 5 y Enter eligen
    esc.tecla?.(k,m);
  }
  const sube=k=>pul.delete(k);
  const mando=()=>[(pul.has('right')?1:0)-(pul.has('left')?1:0),(pul.has('down')?1:0)-(pul.has('up')?1:0)];
  const TEC={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right',Digit2:'up',Digit8:'down',Digit4:'left',Digit6:'right',
    Numpad8:'up',Numpad2:'down',Numpad4:'left',Numpad6:'right',Numpad7:'1',Numpad9:'3',Numpad5:'5',Digit1:'1',Digit3:'3',Digit5:'5',KeyZ:'5',Space:'tiro',KeyX:'1',KeyC:'3',Enter:'ok',NumpadEnter:'ok',Escape:'der',KeyP:'der',Backspace:'der',KeyM:'mudo'};
  const luz=(k,si)=>document.querySelector(`[data-k="${k==='ok'?'izq':k}"],[data-d="${k}"]`)?.classList.toggle('on',si);
  addEventListener('keydown',e=>{const k=TEC[e.code];if(!k||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();if(!e.repeat){if(k!=='der')primera();luz(k,true);baja(k)}});
  addEventListener('keyup',e=>{const k=TEC[e.code];if(k){luz(k,false);sube(k)}});
  const vibra=()=>{try{navigator.vibrate?.(9)}catch{}};
  const aprieta=(b,e)=>{if(e.button)return;e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch{}b.classList.add('on');vibra();baja(b.dataset.k)};
  document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k,fin=()=>{b.classList.remove('on');sube(k)};
    b.addEventListener('pointerdown',e=>aprieta(b,e));
    for(const n of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,fin);
    b.addEventListener('click',e=>{if(e.detail===0){baja(k);sube(k)}})});   // lectores de pantalla
  // un toque cerca de un botón de acción, aunque no le dé justo, también cuenta
  {const ac=document.querySelector('.accion'),bs=[...ac.children];ac.closest('.ala').addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;
    const[d,b]=bs.map(b=>{const r=b.getBoundingClientRect();return[Math.hypot(Math.max(r.left-e.clientX,0,e.clientX-r.right),Math.max(r.top-e.clientY,0,e.clientY-r.bottom)),b]}).sort((p,q)=>p[0]-q[0])[0];if(d<34)aprieta(b,e)})}
  // el sonido del celular solo se puede encender al levantar el dedo
  for(const n of['pointerup','touchend','click'])addEventListener(n,()=>{if(ac&&ac.state!=='running')ac.resume().catch(()=>{})},{passive:true});
  // posición dentro de un elemento, de -1 a 1, aunque la consola esté girada
  const girada=()=>new DOMMatrix(getComputedStyle(document.querySelector('.con')).transform).b>.5;
  const dentro=(el,e)=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.x)/r.width*2-1,y=(e.clientY-r.y)/r.height*2-1;return girada()?[y,-x]:[x,y]};
  const cruz=$('cruz');let dedo=null;
  const apunta=e=>{const[x,y]=dentro(cruz,e),d=Math.hypot(x,y),n=new Set();
    if(d>.2){if(esc.ocho){const a=Math.abs(x)/d,b=Math.abs(y)/d;if(a>.38)n.add(x>0?'right':'left');if(b>.38)n.add(y>0?'down':'up')}
      else n.add(Math.abs(x)>Math.abs(y)?(x>0?'right':'left'):(y>0?'down':'up'))}
    for(const k of['up','down','left','right'])if(n.has(k)!==pul.has(k)){luz(k,n.has(k));if(n.has(k)){vibra();baja(k)}else sube(k)}};
  const sueltaCruz=()=>{dedo=null;for(const k of['up','down','left','right']){luz(k,false);sube(k)}};
  cruz.closest('.ala').addEventListener('pointerdown',e=>{if(e.button||e.target.closest('button'))return;e.preventDefault();dedo=e.pointerId;try{cruz.setPointerCapture(dedo)}catch{}apunta(e)});   // vale todo el lado izquierdo, no solo el círculo
  cruz.addEventListener('pointermove',e=>{if(e.pointerId===dedo)apunta(e)});
  for(const n of['pointerup','pointercancel','lostpointercapture'])cruz.addEventListener(n,e=>{if(e.pointerId===dedo)sueltaCruz()});
  $('lcd').addEventListener('pointerdown',e=>{e.preventDefault();const[a,b]=dentro($('lcd'),e),x=(a+1)*W/2,y=(b+1)*H/2;
    if(!ac){baja('nada');sube('nada')}
    if(esc.soft&&y>H-13&&!esc.ocho){const k=x<W/2?'izq':'der';baja(k);sube(k)}else esc.toca?.(x,y)});
  $('tel').addEventListener('contextmenu',e=>e.preventDefault());
  document.addEventListener('touchmove',e=>{if(e.target.closest?.('#tel'))e.preventDefault()},{passive:false});
  const perder=()=>{if(DEMO)return;pul.clear();dedo=null;document.querySelectorAll('.on').forEach(b=>b.classList.remove('on'));esc?.pierde?.()};
  addEventListener('blur',perder);document.addEventListener('visibilitychange',()=>{if(document.hidden)perder()});
  /* pantalla completa: se pide con el primer toque o tecla (el navegador no la permite antes) */
  const pant=$('pant');let pedida=false;
  const completa=async()=>{pedida=true;try{await document.documentElement.requestFullscreen();await screen.orientation?.lock?.('landscape')}catch{}};
  const primera=()=>{if(!pedida&&document.fullscreenEnabled&&!document.fullscreenElement)completa()};
  const alterna=()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else completa()};
  if(!document.fullscreenEnabled)pant.style.display='none';
  pant.addEventListener('click',alterna);
  $('tel').addEventListener('pointerup',e=>{if(!e.target.closest('#pant'))primera()});
  addEventListener('keydown',e=>{if(e.code==='KeyF'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey)alterna()});
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)perder()});   // Esc sale y deja el juego en pausa
  addEventListener('resize',()=>medir());tactil.addEventListener('change',()=>medir());

  /* menús con el aspecto de aquellos teléfonos: título, tres filas, barra y teclas de función */
  const TINTA='#20202c';
  function fondo(tit,num){degr(0,0,W,H,'#ffffff','#d9def0');degr(0,0,W,11,'#e9ecf8','#c3cae4');centro(tit,2,TINTA);if(num)texto(num,W-ancho(num)-2,2,TINTA)}
  function pie(a,b){degr(0,H-13,W,13,'#dfe4f4','#b4bde0');caja(0,H-13,W,1,'#9aa4cc');caja(W/2,H-12,1,12,'#9aa4cc');centro(a,H-10,TINTA,1,W/4);centro(b,H-10,TINTA,1,W*3/4)}
  const barra=(x,y,w,h)=>op.verde?caja(x,y,w,h,'#101010'):degr(x,y,w,h,'#f28aa0','#cf1f3e');   // renglón elegido
  function lista(tit,items,atras){let i=0,o=0;const FI=()=>Math.max(3,Math.floor((H-25)/14));
    const ver=()=>{const n=items().length;i=Math.min(i,n-1);o=Math.max(0,Math.min(o,i,Math.max(0,n-FI())));if(i>o+FI()-1)o=i-FI()+1};
    return{soft:()=>['Elegir',atras?'Atrás':''],entra(){ver()},alInicio(){i=o=0},
      tecla(_,k){const l=items();if(k==='up')i=(i+l.length-1)%l.length;else if(k==='down')i=(i+1)%l.length;else if(k==='izq'){clic();return l[i][1]()}else if(k==='der'&&atras){clic();return atras()}else return;ver();clic()},
      toca(_,y){const r=Math.floor((y-12)/14),l=items();if(r>=0&&r<FI()&&l[o+r]){i=o+r;ver();clic();l[i][1]()}},
      pinta(){const l=items();ver();fondo(tit,i+1);
        const n=FI(),al=n*14;for(let r=0;r<n&&l[o+r];r++){const y=12+r*14,s=o+r===i;if(s)barra(0,y,W-4,14);texto(l[o+r][0],3,y+3,s?'#ffffff':TINTA,1)}
        caja(W-3,12,3,al,'#c3cae4');if(l.length>n)caja(W-3,12+Math.round(o/(l.length-n)*(al-16)),3,16,'#4a5fae');
        pie('Elegir',atras?'Atrás':'')}}}

  // la pantalla verde de los primeros teléfonos: cuatro tonos según la luz de cada punto
  const VER=['#1c2a10','#4c6124','#87a03c','#b4cb5c'];
  function verdea(){const v=VER.map(col);for(let i=0;i<fb.length;i++){const c=fb[i],l=(c&255)*.3+(c>>8&255)*.59+(c>>16&255)*.11;fb[i]=v[l<62?0:l<118?1:l<178?2:3]}}
  // dibujo por filas de letras: pal dice el color de cada letra y '.' es transparente
  function sprite(f,x,y,pal,flip,e=1){x=Math.round(x);y=Math.round(y);f.forEach((l,j)=>{for(let i=0;i<l.length;i++){const c=pal[l[flip?l.length-1-i:i]];if(c)caja(x+i*e,y+j*e,e,e,c)}})}
  const disco=(x,y,r,c)=>{x=Math.round(x);y=Math.round(y);for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt((r+.4)*(r+.4)-j*j));caja(x-w,y+j,w*2+1,1,c)}};
  const linea=(x0,y0,x1,y1,c)=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)px(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),c)};
  const marco=(x,y,w,h,c)=>{caja(x,y,w,1,c);caja(x,y+h-1,w,1,c);caja(x,y,1,h,c);caja(x+w-1,y,1,h,c)};
  const sombra=(s,x,y,c='#ffffff',b=0,d='#10142c')=>{texto(s,x+1,y+1,d,b);texto(s,x,y,c,b)};
  function parte(s,w,b=0){const r=[];let l='';for(const p of s.split(' ')){const n=l?l+' '+p:p;if(ancho(n,b)>w&&l){r.push(l);l=p}else l=n}if(l)r.push(l);return r}

  let sa='';
  function pintaTodo(){centrar(false);esc.pinta();centrar(false);if(op.verde)verdea();mc.putImageData(img,0,0);vis.globalAlpha=.8;vis.drawImage(mem,0,0,W*E,H*E);vis.globalAlpha=1;vis.drawImage(reja,0,0);
    const s=esc.soft?.()||['',''],j=s.join('|');if(j!==sa){sa=j;$('sizq').textContent=s[0];$('sder').textContent=s[1]}}
  function tick(){reloj++;esc.paso?.()}
  let ult=0,ac2=0;
  function bucle(t){ac2+=Math.min(120,t-ult);ult=t;let n=0;while(ac2>=1000/30){ac2-=1000/30;tick();n++}if(n)pintaTodo();requestAnimationFrame(bucle)}
  const api={barra,sprite,disco,linea,marco,sombra,parte,lee,guarda,cambioVerde,get org(){return org},get W(){return W},get H(){return H},get mx(){return mx()},get my(){return my()},get tactil(){return tactil.matches},centrar,px,caja,vela,degr,texto,centro,ancho,suena,clic,op,pul,mando,lista,fondo,pie,TINTA,cambioSon,baja,sube,tick,pintaTodo,
    ir(s){esc=s;s.entra?.()},get esc(){return esc},get reloj(){return reloj},DEMO,PORTAL,salir,
    arranca(s){medir();api.ir(s);const quieto=FOTO||(DEMO&&matchMedia('(prefers-reduced-motion:reduce)').matches?170:0);if(quieto){for(let i=0;i<quieto;i++)tick();for(let i=0;i<7;i++)pintaTodo();document.title='listo';return}requestAnimationFrame(bucle)}};
  medir();   // la muestra crea su partida antes de arrancar: necesita ya el tamaño real
  return api;
})();
