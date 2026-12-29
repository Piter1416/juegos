/* CARRERAS vistas desde atrás, con curvas y lomas.
   conf: modo 'tiempo' (llegar antes de que acabe el reloj) | 'puesto' (contra rivales) | 'caza' (embestir al que huye)
         | 'choque' (derribar autos) | 'taxi' (llevar pasajeros)
         coche, color, rivales, temas:[por etapa], vel, curva, loma, turbo, objetos, arma, energia, noche */
MOTORES.carrera=(m,c)=>{
const C=Consola,{px,caja,vela,degr,texto,centro,ancho,sombra,linea,disco}=C;
const AUTO={
 auto:['...ggggggg...','..gvvvvvvvg..','.gvvvvvvvvvg.','ccccccccccccc','crrcccccccrrc','ccccdddddcccc','kdddddddddddk','kkk.......kkk'],
 formula:['....ccccc....','.....ggg.....','kkk..gbg..kkk','kkkccccccckkk','kkkcdddddckkk','kkk.ddddd.kkk'],
 moto:['....bbb....','...bbbbb...','...cccccc..','..cccccccc.','..kccccck..','...drrrd...','....kkk....','....kkk....','....kkk....'],
 kart:['.....bbb.....','....bbbbb....','....ppppp....','..ccccccccc..','kkccccccccckk','kkcdddddddckk','kk.ddddddd.kk'],
 nave:['......c......','.....cgc.....','....ccgcc....','..ccccccccc..','ccddcccccddcc','cc..ff.ff..cc'],
 taxi:['.....aaa.....','..ggggggggg..','.gvvvvvvvvvg.','ccccccccccccc','ckckckckckckc','crrdddddddrrc','kdddddddddddk','kkk.......kkk'],
 camion:['ccccccccccccc','cdddddddddddc','cdcccccccccdc','cdcccccccccdc','cdcccccccccdc','cdddddddddddc','crrcccccccrrc','kkdddddddddkk','kkk.......kkk']};
const COSA={palma:['..vvv.vvv..','.vvVvvvVvv.','vv..vtv..vv','v...tt....v','....tt.....','....tT.....','....tT.....','....tT.....'],pino:['....v....','...vvv...','..vvvVv..','..vvVVv..','.vvvvVVv.','vvvvvVVVv','....t....','....t....'],
 cactus:['...v...','.v.vV..','.v.vV.v','.vvvV.v','...vVvv','...vV..','...vV..'],poste:['aaaa','a...','t...','t...','t...','t...','t...','t...'],letrero:['bbbbbbbbb','bcccbcccb','bbbbbbbbb','.t.....t.','.t.....t.','.t.....t.'],edificio:['ddddddd','dadadad','ddddddd','dadadad','ddddddd','dadddad','ddddddd','dadadad','ddddddd','dadadad','ddddddd'],hito:['b','b','b','b'],roca:['..ddd..','.dcccd.','dccccdd','ddddddd'],cristal:['...a...','..aba..','..abb..','.aabbb.','.aabbb.']};
const TEMA={
 playa:{cielo:['#58b8f0','#d8f4ff'],pasto:['#ecd28a','#e2c274'],via:['#707078','#686870'],borde:['#ffffff','#e04848'],monte:'#3aa0c8',cosas:['palma','palma','letrero'],pal:{v:'#2a9a48',V:'#1a7838',t:'#a87848',T:'#805830',b:'#3858c0',c:'#ffffff'}},
 campo:{cielo:['#6ab0f0','#e0f0ff'],pasto:['#58a848','#4c9a40'],via:['#707078','#686870'],borde:['#ffffff','#d83838'],monte:'#6a9ab0',cosas:['pino','letrero','pino'],pal:{v:'#2a7838',V:'#1a5828',t:'#7a5030',b:'#d83838',c:'#ffffff'}},
 desierto:{cielo:['#f09848','#ffe0a0'],pasto:['#d8a058','#cc9450'],via:['#8a7060','#806858'],borde:['#f0e0c0','#a85838'],monte:'#b86840',cosas:['cactus','roca','cactus'],pal:{v:'#4a9848',V:'#2a7038',d:'#905838',c:'#c08858'}},
 nieve:{cielo:['#88a8d8','#f0f4ff'],pasto:['#f4f8ff','#e4ecf8'],via:['#8890a0','#808898'],borde:['#d83838','#ffffff'],monte:'#b8c8e0',cosas:['pino','poste','pino'],pal:{v:'#488878',V:'#2a6058',t:'#7a5040',a:'#d83838'}},
 ciudad:{cielo:['#283070','#e08898'],pasto:['#585868','#505060'],via:['#484850','#424248'],borde:['#f0d040','#383840'],monte:'#383860',cosas:['edificio','poste','edificio'],pal:{d:'#404068',a:'#ffe080',t:'#909098'}},
 noche:{cielo:['#080c20','#182850'],pasto:['#101c18','#0e1814'],via:['#28282e','#24242a'],borde:['#e8e8f0','#585868'],monte:'#101838',cosas:['poste','edificio','poste'],pal:{d:'#1a2040',a:'#ffe080',t:'#606878'}},
 negro:{cielo:['#000000','#000000'],pasto:['#000000','#000000'],via:['#000000','#000000'],borde:['#000000','#000000'],monte:'#000000',cosas:[],pal:{b:'#ffffff'}},
 espacio:{cielo:['#100828','#583890'],pasto:['#1c1040','#24144c'],via:['#404878','#485088'],borde:['#40e0f0','#f050b0'],monte:'#38205c',cosas:['cristal','cristal','letrero'],pal:{a:'#a0f0ff',b:'#40a8e0',c:'#ffffff',t:'#808098'}},
 lava:{cielo:['#280808','#a83820'],pasto:['#401818','#481c18'],via:['#585058','#504850'],borde:['#ffb030','#702018'],monte:'#581810',cosas:['roca','poste','roca'],pal:{d:'#301010',c:'#803020',a:'#ffb030',t:'#584048'}}};
const VEL=(c.vel||1)*1.15,MODO=c.modo||'puesto',RIV=c.rivales??7,LARGO=c.largo||900,temas=c.temas||['campo','playa','desierto','noche'];
const COL=['#d83838','#3868d8','#e8b020','#38a858','#a048c8','#e87830','#30a8b8','#c8c8d8'];
const pal=(k,q)=>({c:k,d:tono(k,.62),g:'#c8e8f8',v:'#486888',k:'#18141c',r:q?'#ff4848':'#c02828',b:q?'#ffffff':'#e8e0d0',p:'#e8b088',a:'#ffe060',f:'#ff9030'});
function pista(e){const r=semilla(numero(m.id)+e*977),cu=[],al=[],co=[];let q=0;
 while(cu.length<LARGO){const n=26+r()*46|0,k=q++%2?(r()-.5)*2:(r()<.4?0:(r()-.5)*1.1),l=(r()-.5)*2;for(let i=0;i<n;i++){const s=Math.sin(i/n*Math.PI);cu.push(k*s*.05*(c.curva??1));al.push(l*Math.cos(i/n*Math.PI)*.02*(c.loma??1))}}
 cu.length=al.length=LARGO;const t=TEMA[temas[(e-1)%temas.length]];
 for(let i=0;i<LARGO;i++){if(t===TEMA.negro)co.push(i%2===0?[['hito',-1.12],['hito',1.12]]:null);else co.push(i%5===0&&t.cosas.length?[[t.cosas[r()*3|0],(r()<.5?-1:1)*(1.5+r()*1.4)]]:null)}
 return{cu,al,co,t}}
const seg=(l,i)=>l[(Math.floor(i)%LARGO+LARGO)%LARGO];
const VUE=c.vueltas||2,LEY={tiempo:'Llega a la meta antes de que se acabe el tiempo. Cada control da más segundos.',puesto:'Corre '+VUE+' vueltas y termina entre los tres primeros para abrir la etapa siguiente.',caza:'Alcanza al auto que huye y embístelo hasta detenerlo antes de que acabe el tiempo.',choque:'Embiste a los demás autos a toda velocidad. Cada choque da tiempo y puntos.',taxi:'Frena junto a quien espera, y luego en el cartel azul, antes de que acabe el tiempo.'}[MODO];
Juego({id:m.id,nombre:m.nombre,tono:m.tono,etapas:temas.length,niveles:['Fácil','Normal','Difícil'],nivel:0,
 ayuda:[LEY,'{5} o arriba acelera, abajo frena y {mover} a los lados gira. Fuera de la pista vas más lento.',c.objetos?'{1} usa el objeto de las cajas: impulso, escudo o disparo.':c.arma?'{1} dispara hacia adelante.':c.turbo?'{1} da un impulso; se recarga con el tiempo.':'En las curvas cerradas suelta el acelerador un momento.',...(c.energia?['Cada golpe gasta energía. Si se acaba, pierdes.']:[]),...(c.extra?[c.extra]:[])],
 portada(t){const P=portadaP;dibuja({P,p:t*.45,x:Math.sin(t*.02)*.4,ri:[],ob:[],ti:[],t,v:.6,gir:0})},
 robot(g){const d=[],k=seg(g.P.cu,g.p+3),adel=g.ri.filter(r=>{const z=r.p-g.p;return z>0&&z<14&&r.v<g.v+.05});let x=C.lim(-k*8,-.5,.5);
  if(MODO==='taxi'){const o=g.meta();if(o&&o.p-g.p<40)x=o.x*.95}else if(MODO==='caza'){const r=g.ri[0],z=r.p-g.p,o=adel.filter(q=>q!==r&&q.p<r.p).sort((a,b)=>a.p-b.p)[0];if(z<30)x=r.x;if(o&&Math.abs(o.x-x)<.55)x=o.x>0?o.x-.75:o.x+.75}else if(MODO==='choque'){const r=g.ri.filter(r=>r.p>g.p&&!r.ko).sort((a,b)=>a.p-b.p)[0];if(r&&r.p-g.p<16)x=r.x}
  else{for(const r of adel)if(Math.abs(r.x-x)<.5)x=r.x>0?r.x-.75:r.x+.75;const o=g.ob.find(o=>o.p>g.p&&o.p-g.p<14&&!o.u);if(o&&!adel.length)x=o.x}
  if(Math.abs(g.x-x)>.07)d.push(g.x<x?'right':'left');if(!(Math.abs(k)>.04&&g.v>VEL*.9))d.push('up');
  if(MODO==='taxi'){const o=g.meta(),z=o?o.p-g.p:99;if(z<g.v*g.v*22+1.5){const i=d.indexOf('up');if(i>=0)d.splice(i,1);if(g.v>.1)d.push('down');else if(z>.8)d.push('up')}}
  C.pulsa(...d);if((c.turbo||c.arma||c.objetos)&&g.t%40===0)C.toque('1')},
 inicio(op){const P=pista(op.etapa),dif=op.nivel,g={P,p:0,x:0,v:0,t:0,gir:0,ri:[],ob:[],ti:[],pts:0,seg:MODO==='taxi'?48:MODO==='tiempo'?0:62-dif*6,tur:0,car:100,cho:0,en:100,obj:null,esc:0,ctl:0,ini:60,ta:null,cta:0,ocho:true,msg:'',mt:0,
  total:MODO==='tiempo'?LARGO:LARGO*VUE,puesto(){return 1+this.ri.filter(r=>r.p>this.p).length},meta(){return this.ta},
  di(s,n=36){this.msg=s;this.mt=n},
  dano(n){this.cho=16;C.son('pum');if(c.energia&&!this.esc){this.en-=n*(1+dif*.3);if(this.en<=0)C.fin({titulo:'¡Fuera de carrera!',puntos:this.pts|0,gano:false})}},
  paso(){this.t++;if(this.mt)this.mt--;if(this.ini>0){this.ini--;if(this.ini%20===0)C.son(this.ini?[[440,90]]:[[880,200]]);return}
   const[mx,my]=C.mando(),ac=C.pul.has('5')||C.pul.has('tiro')||my<0,fu=Math.abs(this.x)>1.05,k=seg(P.cu,this.p+1);
   if(this.tur>0)this.tur--;this.car=Math.min(100,this.car+.25);if(this.esc)this.esc--;
   const max=VEL*(fu?.42:1)*(this.tur?1.4:1);if(my>0)this.v-=.035;else if(ac||this.tur)this.v+=(max-this.v)*(this.tur?.08:.022)+.002;else this.v-=.008;if(this.v>max)this.v-=.02;this.v=C.lim(this.v,0,VEL*1.5);if(this.cho)this.cho--;
   this.gir+=(mx-this.gir)*.3;this.x+=mx*.052*Math.min(1,this.v*2)-k*this.v*this.v*.62;if(Math.abs(this.x)>2.2)this.x=Math.sign(this.x)*2.2;
   this.p+=this.v;this.pts+=this.v*.5;if(fu&&this.v>.4&&this.t%5===0)C.son([[90,20]]);
   for(const[n,x]of seg(P.co,this.p+1)||[])if(n!=='hito'&&Math.abs(x-this.x)<.34&&this.v>.35&&!this.cho){this.v*=.2;this.dano(18)}
   for(const r of this.ri){if(r.ko){r.ko++;r.v*=.92;r.p+=r.v;continue}
    const ob=r.vm*(1-Math.min(.25,Math.abs(seg(P.cu,r.p))*2.5))*(MODO==='puesto'?1+C.lim((this.p-r.p)/260,-.07,.09):1);r.v+=(ob-r.v)*.03;if(r.stu){r.stu--;r.v*=.9}r.p+=r.v;r.x+=(r.ox-r.x)*.03;if(Math.random()<.01)r.ox=C.az(-.7,.7);
    const z=r.p-this.p;if(MODO==='puesto'&&z>0&&z<5&&Math.abs(r.x-this.x)<.4&&r.v<this.v)r.ox=C.lim(r.x+(r.x>this.x?.3:-.3),-.8,.8);
    if(Math.abs(z)<1.1&&Math.abs(r.x-this.x)<.4&&!r.t0){r.t0=14;const f=this.v-r.v;
     if(MODO==='choque'||(this.tur&&c.golpe)){if(f>.18||this.tur){r.ko=1;r.v=this.v*1.2;this.pts+=100;this.seg=Math.min(99,this.seg+5);this.cta++;this.di('¡Choque! +5 s');C.son('pum');this.v*=.8}else{this.v*=.7;C.son('toc')}}
     else if(MODO==='caza'&&r.malo){if(f>.05){r.vida-=this.tur?2:1;this.pts+=200;r.v+=.35;this.v*=.75;this.di(r.vida>0?'¡Dale otra vez!':'');C.son('pum');if(r.vida<=0){r.ko=1;this.pts+=this.seg*20;return C.fin({titulo:'¡Detenido!',puntos:this.pts|0,gano:true})}}}
     else{if(z>0){this.v=Math.min(this.v,r.v*.75);this.dano(12)}else{this.v+=.05}this.x+=(this.x>r.x?.12:-.12)}}
    if(r.t0)r.t0--;if((MODO==='tiempo'||MODO==='caza'||MODO==='choque'||MODO==='taxi')&&!r.malo&&(z<-5||r.ko>60))this.pon(r,this.p+30+Math.random()*50),this.pts+=MODO==='tiempo'&&z<-5?20:0}
   for(const o of this.ob){if(o.u){o.u--;continue}if(Math.abs(o.p-this.p%LARGO)<1&&Math.abs(o.x-this.x)<.35){o.u=200;if(!this.obj){this.obj=['turbo','escudo','tiro'][C.ent(3)];C.son('moneda');this.di({turbo:'Impulso',escudo:'Escudo',tiro:'Disparo'}[this.obj],24)}}}
   for(const s of this.ti){s.p+=2.2;s.n--;for(const r of this.ri)if(!r.ko&&Math.abs(r.p-s.p)<1.6&&Math.abs(r.x-s.x)<.4){s.n=0;this.pts+=50;C.son('pum');if(c.arma&&MODO!=='puesto'){r.ko=1}else{r.stu=30}}}this.ti=this.ti.filter(s=>s.n>0);
   if(MODO==='taxi'){const o=this.ta;if(o){const z=o.p-this.p;if(z<-3){this.nuevoTaxi(o.lleva)}else if(Math.abs(z)<2.6&&this.v<.16&&Math.abs(o.x-this.x)<.75){if(o.lleva){this.cta++;this.pts+=300+dif*50;this.seg=Math.min(99,this.seg+17-dif*2);this.di('¡Gracias! +'+(17-dif*2)+' s');C.son('gana');if(this.cta>=4+op.etapa)return C.fin({titulo:'¡Turno completo!',puntos:this.pts|0,detalle:this.cta+' viajes',gano:true});this.nuevoTaxi(false)}else{this.di('¡Arranca!');C.son('moneda');this.nuevoTaxi(true)}}}}
   if(MODO!=='puesto'&&this.t%30===0){this.seg--;if(this.seg<=5&&this.seg>0)C.son('pip');if(this.seg<=0)return C.fin({titulo:'¡Tiempo!',puntos:this.pts|0,detalle:MODO==='tiempo'?Math.floor(this.p/LARGO*100)+'% de la pista':null,gano:MODO==='choque'&&this.cta>=6+op.etapa*2})}
   if(MODO==='choque'&&this.cta>=8+op.etapa*2)return C.fin({titulo:'¡Imparable!',puntos:this.pts|0,detalle:this.cta+' choques',gano:true});
   if(MODO==='tiempo'){const n=Math.floor(this.p/(LARGO/4));if(n>this.ctl){this.ctl=n;if(n<4){this.seg=Math.min(99,this.seg+this.mas);this.di('¡Más tiempo!');C.son('moneda')}}}
   if(this.p>=this.total&&(MODO==='tiempo'||MODO==='puesto')){const u=this.puesto();if(MODO==='tiempo')this.pts+=this.seg*50;else this.pts+=(9-u)*200;C.fin({titulo:MODO==='tiempo'?'¡Meta!':'Puesto '+u,puntos:this.pts|0,gano:MODO==='tiempo'||u<=3})}},
  nuevoTaxi(ll){this.ta={p:this.p+(ll?70+C.ent(50):22+C.ent(25)),x:Math.random()<.5?-.95:.95,lleva:ll}},
  pon(r,p){r.p=p;r.x=r.ox=C.az(-.75,.75);r.ko=0;r.v=r.vm;r.t0=0},
  tecla(k){if(k!=='1'&&k!=='3')return;if(this.ini)return;
   if(c.objetos){const o=this.obj;if(!o)return;this.obj=null;if(o==='turbo'){this.tur=45;C.son('pop')}else if(o==='escudo'){this.esc=150;C.son('ok')}else{this.ti.push({p:this.p+1,x:this.x,n:22});C.son('pip')}return}
   if(c.arma){if(!this.ti.length||this.ti[this.ti.length-1].n<16){this.ti.push({p:this.p+1,x:this.x,n:22});C.son('pip')}return}
   if(c.turbo&&this.car>=60){this.car-=60;this.tur=40;C.son('pop')}},
  pinta(){dibuja(this);const w=C.W;
   if(MODO==='puesto'){C.marcador(this.puesto()+' de '+(RIV+1),Math.min(VUE,1+Math.floor(this.p/LARGO))+'/'+VUE,'')}else C.marcador(this.seg+' s',MODO==='choque'||MODO==='taxi'?this.cta+' de '+(MODO==='choque'?8+op.etapa*2:4+op.etapa):MODO==='caza'?'x'+this.ri[0].vida:String(this.pts|0),'');
   const b=(x,q,k)=>{caja(x,3,22,4,'#3a4070');caja(x,3,Math.round(22*C.lim(q,0,1)),4,k)};if(c.energia)b((w>>1)-11,this.en/100,'#ff5a6a');else if(c.turbo)b((w>>1)-11,this.car/100,'#40d8ff');else{const s=Math.round(this.v*170)+'';texto(s,(w-ancho(s))>>1,1,'#8fd8ff')}
   if(this.obj)disco(w-7,17,4,{turbo:'#ff9030',escudo:'#40d8ff',tiro:'#e8304a'}[this.obj]);
   if(this.ini)centro(this.ini>40?'3':this.ini>20?'2':'1',26,'#ffffff',1);else if(this.mt&&this.msg)sombra(this.msg,(w-ancho(this.msg,1))>>1,20,'#ffffff',1)}};
  if(MODO==='tiempo'){const n=LARGO/4/VEL/30;g.seg=Math.round(n*(1.95-dif*.2)+5);g.mas=Math.round(n*(1.4-dif*.1))}
  for(let i=0;i<RIV;i++){const f=MODO==='puesto'?(RIV>8?.79+i*.17/RIV:.86+i*.017)+dif*.028+op.etapa*.004:.42+(i%3)*.08,r={vm:VEL*f,k:COL[i%8],t0:0,ko:0,tp:c.trafico?c.trafico[i%c.trafico.length]:c.coche||'auto'};g.pon(r,MODO==='puesto'?3+(i>>1)*3+i*.4:26+i*17);if(MODO==='puesto'){r.x=r.ox=i%2?.45:-.45;r.v=0}g.ri.push(r)}
  if(MODO==='caza'){const r=g.ri[0];Object.assign(r,{malo:1,vm:VEL*(.74+dif*.03),vida:6+op.etapa,p:45,k:'#f0d020'})}
  if(c.objetos)for(let i=0;i<LARGO/60;i++)for(const x of[-.5,0,.5])g.ob.push({p:40+i*60,x,u:0});
  if(MODO==='taxi')g.nuevoTaxi(false);return g}});
const portadaP=pista(1);
function dibuja(g){const W=C.W,H=C.H,P=g.P,T=P.t,hz=Math.floor(H*.44),S=H-hz,N=62,f=g.p-Math.floor(g.p),b=Math.floor(g.p);
 degr(0,0,W,H,T.cielo[0],T.cielo[1]);let an=0,la=0,el=0,ea=0;const X=[],Y=[],E=[];
 let ac=0;for(let i=0;i<10;i++)ac+=seg(P.cu,b+i);g.fon=(g.fon||0)+ac*g.v*1.1;
 if(T.monte!=='#000000'){for(let x=0;x<W;x++){const u=x+Math.floor(g.fon*4),h=7+Math.sin(u*.05)*4+Math.sin(u*.13)*2+Math.sin(u*.31);caja(x,hz-h+2,1,h+4,T.monte)}if(T===TEMA.noche||T===TEMA.espacio)for(let i=0;i<30;i++)px((i*47+13+Math.floor(g.fon*2)%W+W*9)%W,12+(i*29)%(hz-20>4?hz-20:4),'#c8d0f0')}
 caja(0,hz,W,S,T.pasto[1]);
 for(let i=0;i<N;i++){const s=b+i;an+=seg(P.cu,s)*(i?1:1-f);la+=an;ea+=seg(P.al,s);el+=ea;const d=i+1.15-f;E[i]=S*1.12/d;X[i]=W/2+(la*1.0-g.x*1.0)*E[i]*1.25;Y[i]=hz+(1-el*.8)*E[i]}
 const ce=[];const mete=(p,fn)=>{const z=p-g.p;if(z>-.05&&z<N-2)(ce[Math.floor(p)-b]||=[]).push([z,fn])};
 for(const r of g.ri)mete(r.p+.0,(x,y,e)=>{const a=AUTO[r.tp]||AUTO.auto;escala(a,x+r.x*e*1.25,y-(r.ko?Math.min(20,r.ko)*e*.03:0),e*a.length/13*1.02,pal(r.k),r.ko&&r.ko>>2&1);if(r.malo&&g.t%16<10&&e>3)caja(x+r.x*e*1.25-1,y-e*.95,3,3,'#ff3030')});
 for(const o of g.ob||[])if(!o.u){let p=o.p+Math.floor(g.p/LARGO)*LARGO;if(p<g.p)p+=LARGO;mete(p,(x,y,e)=>{const q=Math.max(1,e*.2);caja(x+o.x*e*1.25-q/2,y-q*1.5,q,q,g.t%10<5?'#ffe060':'#ff70c0')})}
 for(const s of g.ti||[])mete(s.p,(x,y,e)=>disco(x+s.x*e*1.25,y-e*.2,Math.max(0,Math.round(e*.06)),'#ffe060'));
 if(g.ta)mete(g.ta.p,(x,y,e)=>{const q=x+g.ta.x*e*1.3;if(g.ta.lleva){caja(q-1,y-e*.9,2,e*.9,'#d0d8f0');caja(q-e*.25,y-e,e*.5,e*.35,'#2f7ae0')}else{caja(q-e*.06,y-e*.5,Math.max(1,e*.14),e*.35,'#e83878');disco(q,y-e*.56,Math.max(0,Math.round(e*.06)),'#e8b088');if(g.t%12<8)caja(q-e*.1,y-e*.85,Math.max(1,e*.2),Math.max(1,e*.14),'#40f070')}});
 for(let i=N-1;i>=0;i--){const y1=i+1<N?Y[i+1]:hz,y0=Y[i],x1=i+1<N?X[i+1]:X[i],e1=i+1<N?E[i+1]:E[i],s=b+i,q=(s>>1)&1,h=Math.max(1,Math.ceil(y0)-Math.floor(y1));
  if(y0>y1)for(let y=Math.floor(y1);y<Math.min(H,Math.ceil(y0));y++){const k=(y-y1)/Math.max(.01,y0-y1),x=x1+(X[i]-x1)*k,w=(e1+(E[i]-e1)*k)*1.25;caja(0,y,W,1,T.pasto[q]);if(T===TEMA.negro)continue;const bo=Math.max(1,w*.1);caja(x-w-bo,y,w*2+bo*2,1,T.borde[q]);caja(x-w,y,w*2,1,T.via[q]);const mt=MODO!=='taxi'&&(s%LARGO<2&&s>4);if(mt)for(let u=0;u<8;u++)caja(x-w+u*w/4,y,w/4+1,1,(u+s)&1?'#ffffff':'#18181c');else if(q&&w>5&&!c.sinraya)for(const l of[-.33,.33])caja(x+l*w,y,Math.max(1,w*.03),1,'#e8e8f0')}
  const xs=X[i],ys=Y[i],es=E[i];if(es>1.2)for(const[n,l]of seg(P.co,s)||[])escala(COSA[n],xs+l*es*1.25,ys,es*(n==='edificio'?1.9:n==='hito'?.22:n==='palma'||n==='pino'?1.35:.8),T.pal);
  if(ce[i])for(const[z,fn]of ce[i].sort((a,b)=>b[0]-a[0])){const d=z+1.15,e=S*1.12/d,k=i+1<N?C.lim(z+f-i,0,1):0;fn(xs+(x1-xs)*k,ys+(y1-ys)*k,e)}}
 const a=AUTO[c.coche||'auto'],e=S*.92/1.15,y=H-2-(g.v>.2&&g.t%4<2?1:0),x=W/2+(g.gir||0)*2;if(g.cho&&g.t%4<2)return;
 const pt={...pal(c.color||'#d83838',g.v&&C.pul.has('down'))};if(c.coche==='moto'&&g.gir){const q=a.map((l,j)=>{const n=Math.round((a.length-j)*.22*Math.abs(g.gir));return g.gir>0?('.'.repeat(n)+l).slice(0,l.length+3).padEnd(l.length+3,'.'):(l+'.'.repeat(n)).slice(-l.length-3).padStart(l.length+3,'.')});escala(q,x,y,e*.62,pt)}
 else escala(a,x,y,e*a.length/13*.98,pt);if(g.tur)for(const l of[-3,3])caja(x+l-1,y-1,3,2+g.t%3,g.t%4<2?'#ffe060':'#ff7030');if(g.esc)C.marco(x-13,y-15,26,16,g.t%6<3?'#40d8ff':'#ffffff')}
};
