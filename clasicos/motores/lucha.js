/* LUCHA uno contra uno, a rondas.
   conf: yo, rivales:[{n,...ropa, estilo}], fondos, rondas, arma (espadas), punto (un golpe = un punto), aro (se puede caer del borde),
         caida (los golpes empujan cada vez más lejos), equipo (3 contra 3), planos (cambiar de fondo a frente), cadena (combos), remate, furia, anchos */
MOTORES.lucha=(m,c)=>{
const C=Consola,{px,caja,vela,degr,texto,centro,ancho,sombra,linea,disco}=C;
const P={p1:'#e8b088',p2:'#c98a5c',p3:'#8a5636',p4:'#f0c8a0'};
const YO={n:'Tú',piel:P.p1,pelo:'#2a1a14',ropa:'#f4f4f4',pan:'#f4f4f4',cinto:'#20141c',vincha:'#d83030',...c.yo};
const BASE=[{n:'Bruno',piel:P.p2,pelo:'#20141c',ropa:'#d83838',pan:'#d83838',cinto:'#f0d040',e:0},{n:'Kata',piel:P.p4,pelo:'#c86820',ropa:'#3868c8',pan:'#28488a',e:1},{n:'Tino',piel:P.p3,pelo:'#20141c',ropa:'#e8b020',pan:'#583878',gordo:2,e:2},{n:'Sable',piel:P.p1,pelo:'#e8e8f0',ropa:'#383848',pan:'#383848',vincha:'#50c878',e:1},{n:'Rocco',piel:P.p2,pelo:'#603010',ropa:'#2f8a48',pan:'#e8e8e8',gordo:1,e:0},{n:'Maestro',piel:P.p4,pelo:'#d0d0d8',ropa:'#682888',pan:'#30184a',cinto:'#f0d040',capa:'#c02838',e:3}];
const RIV=(c.rivales||BASE).map((r,i)=>({...BASE[i%6],...r}));
const FON={dojo:[['#f0dcb0','#d8b880'],'#a86830','#8a5020'],calle:[['#384878','#c87868'],'#686870','#585860'],templo:[['#f0a060','#f8e0b0'],'#b89868','#988050'],noche:[['#101838','#404878'],'#4a4a68','#3a3a55'],bosque:[['#78b8d8','#d8f0e0'],'#5a9a48','#488038'],barco:[['#58a8e0','#e0f4ff'],'#a87848','#8a5c30'],cueva:[['#281828','#583048'],'#684858','#503444'],anillo:[['#282038','#584068'],'#d8d8e8','#b0b0c8'],nieve:[['#90a8d0','#f0f4ff'],'#e8f0ff','#c8d4ec']};
const fon=c.fondos||['dojo','calle','templo','barco','bosque','noche'];
function escenario(k,t){const f=FON[k]||FON.dojo,W=C.W,H=C.H,s=H-13,al=s-10;degr(0,0,W,s,f[0][0],f[0][1]);
 if(k==='dojo'){for(let x=4;x<W;x+=22){caja(x,14,18,al-12,'#fbf2dc');for(let i=0;i<18;i+=6)caja(x+i,14,1,al-12,'#c8a068');caja(x,22,18,1,'#c8a068');caja(x-2,10,2,al+1,'#7a4818')}}
 else if(k==='calle'||k==='noche'){for(let i=0;i*15<W;i++){const h=14+(i*37%19),q=k==='calle'?'#30284c':'#141a3a';caja(i*15,s-h,14,h,q);for(let y=s-h+3;y<s-2;y+=4)for(let x=2;x<12;x+=4)if((i*7+x*3+y*5)%4<2)caja(i*15+x,y,2,2,'#f8d878')}}
 else if(k==='templo'){disco(W*.7,24,8,'#fff4d0');for(let i=0;i<2;i++){const x=W*.2+i*W*.5;caja(x-14,s-20,28,3,'#a83820');caja(x-10,s-24,20,4,'#c84828');caja(x-9,s-17,2,17,'#c84828');caja(x+7,s-17,2,17,'#c84828')}}
 else if(k==='bosque'||k==='nieve'){for(let i=0;i*11<W+8;i++){const h=16+i*29%13,q=k==='nieve'?'#a8b8d8':'#2f7a50';for(let j=0;j<h;j++)caja(i*11-j*.35,s-h+j,1+j*.7,1,q)}}
 else if(k==='barco'){caja(0,s-9,W,9,'#2878b8');for(let x=0;x<W;x+=9)caja((x+t*.2)%W,s-6,4,1,'#a8e0ff');caja(W*.3,10,2,s-10,'#7a4818');caja(W*.3+3,13,18,16,'#f4f0e0')}
 else if(k==='cueva'){for(let x=0;x<W;x+=5){const h=6+x*31%11;caja(x,10,5,h,'#180c18');caja(x+1,10+h,3,2,'#180c18')}for(const x of[W*.2,W*.8]){caja(x,s-14,2,14,'#584038');disco(x,s-16-(t>>2&1),2,'#ffb030')}}
 else if(k==='anillo'){for(let y=0;y<4;y++)for(let x=0;x<W;x+=4)caja(x+(y&1)*2,s-22+y*4,3,3,['#6a5888','#8a6878','#58688a'][(x+y*3)%3]);}
 degr(0,s,W,H-s,f[1],f[2]);for(let x=(k==='anillo'?0:3);x<W;x+=k==='anillo'?W:13)caja(x,s+3,6,1,f[2]);if(k==='anillo')for(let i=0;i<3;i++)caja(0,s-14+i*5,W,1,['#e83838','#f4f4f4','#3868d8'][i])}
const AT={puno:{ini:3,act:3,fin:6,al:13,d:6,emp:1.3,pose:'puno',y:-15,s:'pip'},patada:{ini:5,act:3,fin:9,al:16,d:9,emp:2,pose:'patada',y:-13},gancho:{ini:5,act:4,fin:13,al:11,d:12,emp:2.2,pose:'gancho',y:-18,alza:2.6},barrida:{ini:5,act:3,fin:11,al:15,d:7,emp:1,pose:'barrida',y:-3,tumba:1},aire:{ini:2,act:12,fin:2,al:14,d:9,emp:1.8,pose:'alta',y:-8},poder:{ini:9,act:2,fin:14,al:0,d:0,pose:'poder'},tajo:{ini:6,act:3,fin:11,al:22,d:13,emp:2,pose:'arma',y:-14},furia:{ini:8,act:16,fin:14,al:16,d:7,emp:2.4,pose:'puno',y:-14,multi:1}};
if(c.arma){AT.puno={ini:4,act:3,fin:8,al:21,d:8,emp:1.4,pose:'arma',y:-15};AT.barrida.al=20}
const ay=[c.punto?'Un golpe limpio vale un punto. Gana quien llegue primero a tres.':c.caida?'Cada golpe empuja más lejos al rival. Sácalo de la plataforma tres veces.':'Vacía la energía del rival para ganar la ronda.',(c.arma?'{5} espada, ':'{5} puño, ')+'{1} patada, {3} '+(c.punto?'gancho':'ataque especial, que gasta la barra azul')+'.','Arriba salta, abajo se agacha. Camina hacia atrás para cubrirte.','Abajo con {1} barre los pies; en el aire, cualquier ataque pega más.',...(c.aro?['Si sacas al rival del borde ganas la ronda.']:[]),...(c.equipo?['Peleas con tres luchadores, uno tras otro.']:[]),...(c.cadena?['Encadena golpes sin pausa: cada uno suma al combo.']:[]),...(c.furia?['Con poca energía, el especial es una ráfaga mucho más fuerte.']:[]),...(c.remate?['Al ganar la última ronda, acércate y pulsa {3} para el remate.']:[])];
Juego({id:m.id,nombre:m.nombre,tono:m.tono,etapas:RIV.length,niveles:['Fácil','Normal','Difícil'],nivel:0,ayuda:ay,
 portada(t){escenario(fon[0],t);const y=C.H-9,k=t%60;const a=entrePoses(POSE.quieto,POSE[c.arma?'arma':'puno'],k<10?k/10:k<20?1:Math.max(0,1-(k-20)/10));const f=c.arma?{filo:'#e8f0ff'}:{};muneco(C.W/2-15,y,a,1,{...YO,...f});muneco(C.W/2+15,y,k>8&&k<26?POSE.guarda:POSE.quieto,-1,{...RIV[0],...f})},
 robot(g){const[x,y,b]=piensa(g,g.a,g.b,.95);C.pulsa(x>0?'right':x<0?'left':'',y>0?'down':y<0?'up':'');if(b)C.toque(b)},
 inicio(op){const r=RIV[op.etapa-1],eq=c.equipo?3:1,g={t:0,ronda:1,g1:0,g2:0,fase:'listo',ft:0,pro:[],chi:[],ganar:c.rondas||2,eq1:0,eq2:0,pts:0,com:0,ct:0,rem:0,tie:c.caida?90:60,msg:'',mt:0,ocho:true,
  luch(q,x,d,n){return{q,x,y:0,vx:0,vy:0,dir:d,vid:100,vis:100,esp:c.punto?0:40,st:'quieto',at:null,k:0,stun:0,inv:0,dan:0,pos:POSE.quieto.slice(),n,cub:0,ko:0,plano:0,golp:0,ia:0}},
  sale(){const W=C.W;const q2=eq>1?RIV[(op.etapa-1+this.eq2*2)%RIV.length]:r;const A=this.a,B=this.b;this.a=this.luch({...YO,...(this.eq1?[{},{ropa:'#30a860',pan:'#205838',pelo:'#e8c040'},{ropa:'#a048c0',pan:'#482060',pelo:'#803018'}][this.eq1]:{})},W/2-22,1,1);this.b=this.luch(q2,W/2+22,-1,2);if(eq>1&&A){if(!A.ko)this.a.vid=this.a.vis=Math.min(100,A.vid+15);if(B&&!B.ko)this.b.vid=this.b.vis=Math.min(100,B.vid+15)}this.fase='listo';this.ft=0;this.pro=[];this.tie=c.caida?90:60},
  ataca(f,k){const n=k==='5'?'puno':k==='1'?'patada':'poder',ai=f.y<0;if(f.stun||f.ko||(f.at&&!(c.cadena&&f.dio&&f.k>=AT[f.at].ini+1&&f.sig<4)))return;
   let a=ai?'aire':f.baja?(n==='patada'?'barrida':n==='puno'?'gancho':'poder'):n;if(a==='poder'){if(c.punto||c.arma&&!c.rayo)a=c.arma?'tajo':'gancho';if(c.furia&&f.vid<35&&f.esp>=50)a='furia';if(a!=='gancho'){const co=c.arma?25:35;if(f.esp<co)a=c.arma?'puno':'patada';else f.esp-=co}}
   f.sig=f.at?f.sig+1:0;f.at=a;f.k=0;f.dio=0;if(a==='puno'||a==='tajo')C.son([[700,18]]);else if(a!=='poder')C.son([[420,24]])},
  mueve(f,o,x,y){const W=C.W;f.baja=false;if(f.ko){f.ko++;f.y=Math.min(0,f.y+f.vy);f.vy+=.32;f.x+=f.vx;f.vx*=.9;return}
   if(f.inv)f.inv--;f.cub=0;if(f.stun){f.stun--;if(!f.stun&&f.tum){f.tum=0;f.inv=12}}
   else if(!f.at||f.y<0){if(!f.at&&f.y===0)f.dir=o.x>f.x?1:-1;if(f.y===0){f.vx=x*(x===f.dir?.95:.75)*(f.q.vel||1);if(y<0){f.vy=-3.5*(c.salto||1);f.vx=x*1.3;C.son([[300,20],[480,20]]);if(c.caida)f.dob=1}else if(y>0){f.baja=true;f.vx=0}if(x===-f.dir&&!f.at)f.cub=1}else if(c.caida){f.vx+=x*.09;f.vx=C.lim(f.vx,-1.5,1.5);if(y<0&&f.dob&&f.vy>0){f.dob=0;f.vy=-3.4}}}
   else f.vx*=.7;
   if(f.at&&f.y===0&&f.at!=='aire')f.vx*=.8;f.x+=f.vx;if(f.stun)f.vx*=.86;const b1=c.caida?W*.16:0,b2=c.caida?W*.84:W,fu=c.caida&&(f.x<b1||f.x>b2);
   if(f.y<0||f.vy<0||fu){f.y+=f.vy;f.vy+=c.caida?.24:.31;if(f.y>=0&&!(fu||f.hondo)){f.y=0;f.vy=0;if(f.at==='aire')f.at=null;f.dob=1}else if(f.y>4)f.hondo=1}else f.y=0;
   if(!c.caida){if(c.aro&&(f.x<3||f.x>W-3)&&f.stun){f.ko=1;f.vy=-1;return this.cae(f,'¡Fuera!')}f.x=C.lim(f.x,6,W-6)}
   else if(f.y>C.H*.6||f.x<-20||f.x>W+20){f.vid=0;f.ko=1;return this.cae(f,'¡Fuera!')}
   if(f.at){const a=AT[f.at];f.k++;if(f.at==='poder'&&f.k===a.ini&&!f.dio){f.dio=1;this.pro.push({x:f.x+f.dir*9,y:f.y-14,d:f.dir,f,t:0});C.son([[900,40],[600,50],[400,60]])}
    if(f.at==='furia'){f.x+=f.dir*.7;if((f.k-a.ini)%4===0)f.dio=0}
    if(a.al&&f.k>=a.ini&&f.k<a.ini+a.act&&!f.dio&&Math.abs(o.x-f.x)<a.al&&(o.x-f.x)*f.dir>-3&&Math.abs((o.y)-(f.y+(f.at==='aire'?4:0)))<16)if(this.pega(f,o,a))f.dio=1;
    if(f.k>=a.ini+a.act+a.fin&&f.at!=='aire')f.at=null}
   if(!f.at&&!c.punto)f.esp=Math.min(100,f.esp+.09)},
  pega(f,o,a,pro){if(o.inv||o.ko||this.fase!=='pelea')return false;const bar=a===AT.barrida,al=f.y<0;const cu=o.cub&&!o.stun&&!(bar)&&o.y===0;const X=o.x-f.dir*4,Y=C.H-9+o.y+(a.y||-13);
   if(cu){o.stun=5;o.vx=f.dir*1.2;o.vid=Math.max(1,o.vid-a.d*.1);C.son('toc');this.chi.push({x:X,y:Y,t:0,c:'#a8d8ff'});return true}
   let d=a.d*(f.n===2?.72+op.nivel*.2+op.etapa*.03:1.05)*(c.furia&&f.vid<30?1.15:1);if(f===this.a){this.com=this.ct>0?this.com+1:1;this.ct=26;this.pts+=Math.round(d*10*this.com);if(this.com>1)d*=.85}
   f.esp=Math.min(100,f.esp+8);o.at=null;o.dan+=d;
   if(c.punto){o.vid=0;o.ko=1;o.vx=f.dir*1.6;o.vy=-1.5;C.son('pum');this.chi.push({x:X,y:Y,t:0,c:'#ffe060'});this.cae(o,'¡Punto!');return true}
   if(c.caida){const e=(1+o.dan*.035)*(a.emp||1)*.75;o.vx=f.dir*e;o.vy=-Math.min(5,1+e*.5);o.stun=10+Math.min(16,e*3)}
   else{o.vid-=d;o.vx=f.dir*(a.emp||1)*(c.aro?1.5:1);o.stun=pro?14:11;if(a.alza){o.vy=-a.alza;o.y=-.1;o.stun=22;o.tum=1}if(a.tumba){o.stun=24;o.tum=1}}
   if(c.cadena)o.stun+=3;C.son(d>9?'pum':[[160,40],[110,40]]);for(let i=0;i<(d>9?3:1);i++)this.chi.push({x:X+C.az(-3,3),y:Y+C.az(-3,3),t:-i,c:c.sangre||'#ffe060'});
   if(!c.caida&&o.vid<=0){o.vid=0;o.ko=1;o.vy=-2.2;o.vx=f.dir*1.6;this.cae(o,'¡Fuera de combate!')}return true},
  cae(o,s){if(this.fase!=='pelea')return;this.fase='cae';this.ft=0;this.msg=s;const p=o===this.b;p?this.g1++:this.g2++;if(p)this.pts+=300+Math.round(this.a.vid*5);C.son(p?'gana':'pierde');this.gan=p?this.a:this.b;
   if(eq>1){p?this.eq2++:this.eq1++}if(c.remate&&p&&this.g1>=this.ganar)this.rem=1},
  meta(){return c.punto||c.caida?3:eq>1?3:this.ganar},
  paso(){this.t++;const{a,b}=this;if(this.ct)this.ct--;this.chi=this.chi.filter(h=>++h.t<7);for(const f of[a,b])f.vis+=(f.vid-f.vis)*.12;
   if(this.fase==='listo'){this.ft++;if(this.ft===1)C.son('ok');if(this.ft>34){this.fase='pelea';C.son([[880,160]])}}
   else if(this.fase==='pelea'){const[x,y]=C.mando();this.mueve(a,b,x,y);const[u,v,k]=piensa(this,b,a,.12+op.nivel*.24+op.etapa*.055);this.mueve(b,a,u,v);if(k)this.ataca(b,k);
    const d=b.x-a.x;if(Math.abs(d)<7&&Math.abs(a.y-b.y)<14&&!a.ko&&!b.ko){const e=(7-Math.abs(d))/2*(d<0?-1:1);a.x-=e;b.x+=e}
    for(const p of this.pro){p.x+=p.d*2.4;p.t++;const o=p.f===a?b:a;if(Math.abs(p.x-o.x)<6&&o.y>-13&&!(o.baja&&c.agacha)){if(this.pega(p.f,o,{d:12,emp:2.2,y:-13},1)||o.inv)p.t=99}for(const q of this.pro)if(q!==p&&q.f!==p.f&&Math.abs(q.x-p.x)<5){p.t=q.t=99;this.chi.push({x:p.x,y:C.H-22,t:0,c:'#fff'})}}this.pro=this.pro.filter(p=>p.t<90&&p.x>-8&&p.x<C.W+8);
    if(this.t%30===0&&--this.tie<=0){this.cae(c.caida?(a.dan<b.dan?b:a):a.vid>=b.vid?b:a,'¡Tiempo!')}}
   else{this.ft++;for(const f of[a,b])if(f.ko)this.mueve(f,f===a?b:a,0,0);else{f.y=Math.min(0,f.y+2.5)}
    if(this.rem===1&&this.ft>12){this.msg='¡Remátalo!';b.ko=0;b.vid=0;b.st='mareo';if(this.ft>95){this.rem=3}}
    if(this.rem===2&&this.ft===20)this.rem=3;
    if(this.ft>70&&(!this.rem||this.rem===3)){const M=this.meta();if(this.g1>=M||this.g2>=M){const w=this.g1>=M;return C.fin({titulo:w?'¡Victoria!':'Perdiste',puntos:this.pts,detalle:r.n+' '+this.g1+':'+this.g2,gano:w})}this.ronda++;this.sale()}}
   for(const f of[a,b])f.pos=entrePoses(f.pos,this.pose(f),f.at?.6:.35)},
  pose(f){const p=POSE;if(f.ko)return p.suelo;if(f.st==='mareo'&&this.rem===1)return this.t%20<10?p.golpe:p.quieto;if(f.stun)return f.tum?p.suelo:f.cub?p.guarda:p.golpe;if(this.fase==='cae'&&f===this.gan&&this.ft>16)return p.gana;
   if(f.at){const a=AT[f.at];if(f.at==='furia')return f.k%4<2?p.puno:p.patada;return f.k<a.ini-1?p[f.at==='poder'?'guarda':'quieto']:f.k<a.ini+a.act+2?p[a.pose]:p.quieto}
   if(f.y<0)return p.salto;if(f.baja)return p.agacha;if(f.cub&&Math.abs(this.a.x-this.b.x)<24)return p.guarda;if(Math.abs(f.vx)>.2)return this.t%12<6?p.paso1:p.paso2;const q=p.quieto.slice();q[0]+=Math.sin(this.t*.2)*2;q[1]+=Math.sin(this.t*.2)*4;return q},
  tecla(k){if(this.rem===1&&k==='3'&&Math.abs(this.a.x-this.b.x)<60){this.rem=2;this.ft=0;const b=this.b;this.msg='¡Remate!';b.ko=1;b.vy=-5.5;b.vx=this.a.dir*1.2;this.pts+=1000;this.a.at='gancho';C.son('pum');for(let i=0;i<8;i++)this.chi.push({x:b.x+C.az(-8,8),y:C.H-22+C.az(-8,8),t:-i,c:i&1?'#ffe060':'#ff6040'});return}
   if(this.fase==='pelea'&&(k==='5'||k==='1'||k==='3'))this.ataca(this.a,k)},
  pinta(t){const W=C.W,H=C.H,y=H-9,{a,b}=this;escenario(fon[(op.etapa-1)%fon.length],this.t);
   if(c.caida){const f=FON[fon[(op.etapa-1)%fon.length]];degr(0,H-13,W,13,f[0][1],mezcla(f[0][1],'#203050',.5));caja(W*.16-4,y,W*.68+8,4,f[1]);caja(W*.16-4,y,W*.68+8,1,'#ffffff');caja(W*.16+4,y+4,W*.68-8,5,f[2])}
   for(const f of[b,a]){if(f.y>-40)vela(Math.round(f.x-6),y,13,2,'#000000',.3);const q=c.arma?{...f.q,filo:f.q.filo||'#e8f0ff',largo:f.q.largo||11}:f.q;if(f.inv&&this.t&1)continue;const r=muneco(f.x,y+1+f.y,f.pos,f.dir,q);if(f.at==='poder'&&f.k<AT.poder.ini)disco(r.mano[0],r.mano[1],1+(f.k>>2),'#a0f0ff')}
   for(const p of this.pro){const Y=y+p.y;disco(p.x,Y,3,p.f===a?'#3080f0':'#f06020');disco(p.x,Y,1+(p.t&1),'#ffffff');caja(p.x-p.d*6-1,Y,3,1,p.f===a?'#80c0ff':'#ffb060')}
   for(const h of this.chi)if(h.t>=0){const r=h.t;for(let i=0;i<8;i++){const u=i*.785;px(h.x+Math.cos(u)*r,h.y+Math.sin(u)*r,h.c);if(r<4)px(h.x+Math.cos(u)*r*.5,h.y+Math.sin(u)*r*.5,'#ffffff')}}
   caja(0,0,W,11,'#10142c');const L=(W>>1)-12,B=(f,x,s)=>{caja(x,2,L,4,'#401820');const n=Math.round(L*f.vis/100),v=Math.round(L*f.vid/100);if(c.caida){caja(x,2,L,4,'#10142c');const q=Math.round(f.dan)+'%';texto(q,s?x+L-ancho(q):x,2,mezcla('#ffffff','#ff4030',Math.min(1,f.dan/120)));return}caja(s?x:x+L-n,2,n,4,'#f8f0f0');caja(s?x:x+L-v,2,v,4,f.vid<30?'#ff6040':'#ffd040');if(!c.punto)caja(s?x:x+L-Math.round(L*f.esp/100),7,Math.round(L*f.esp/100),1,'#40a8ff')};B(a,2,0);B(b,W-2-L,1);
   const s=String(Math.max(0,this.tie));texto(s,(W-ancho(s))>>1,2,'#ffffff');for(let i=0;i<this.g1;i++)caja((W>>1)-5-i*3,9,2,2,'#ffd040');for(let i=0;i<this.g2;i++)caja((W>>1)+4+i*3,9,2,2,'#ffd040');
   if(this.com>1&&this.ct)sombra(this.com+' golpes',3,14,'#ffe060',1);
   const z=this.fase==='listo'?(this.ft<18?b.q.n:'¡A pelear!'):this.fase==='cae'?this.msg:'';if(z)sombra(z,(W-ancho(z,1))>>1,22,'#ffffff',1)}};
  g.sale();return g}});
// decide por un luchador: [mover, vertical, botón]. h de 0 a 1 es la habilidad
function piensa(g,f,o,h){if(f.ko||f.stun||f.at&&!c.cadena)return[0,0,''];const d=Math.abs(o.x-f.x),hacia=o.x>f.x?1:-1,R=Math.random();
 if(c.caida){const W=C.W;if(f.x<W*.2||f.x>W*.8){const v=f.x<W/2?1:-1;return[v,f.y>-1||f.vy>0?-1:0,'']}}
 const pr=g.pro.find(p=>p.f!==f&&Math.abs(p.x-f.x)<18&&(p.x-f.x)*p.d<0);if(pr&&R<h*.8)return[hacia,-1,''];
 if(c.aro&&(f.x<14||f.x>C.W-14)&&R<.6)return[f.x<C.W/2?1:-1,0,d<16?'5':''];
 if(o.at&&d<20&&R<h*.75)return[-hacia,0,''];
 if(f.at)return[hacia,0,f.dio&&R<h?(['5','1','3'])[R*30%3|0]:''];
 const al=c.arma?19:13;if(d>al+4){if(f.esp>(c.arma?99:45)&&d>30&&R<h*.12&&!c.punto)return[0,0,'3'];if(R<.018*h+.004)return[hacia,-1,''];f.ia=f.ia>0?f.ia-1:R<.03*(1.3-h)?14:0;return[f.ia?-hacia*(R<.5?0:1):hacia,0,'']}
 if(f.y<0)return[hacia,0,R<.3?'1':''];if(R<.05+h*.26){const q=Math.random();return q<.12?[0,1,'1']:q<.2?[0,1,'5']:q<.55?[0,0,'5']:q<.88?[0,0,'1']:[0,0,'3']}
 return[d<8?-hacia:R<.5?hacia:0,0,'']}
};
