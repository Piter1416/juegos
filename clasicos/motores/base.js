/* Lo que comparten los motores: azar con semilla, dibujos a escala y muñecos articulados. */
const MOTORES={};
const semilla=n=>()=>{n=n+0x6D2B79F5|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const numero=s=>[...s].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7);
// dibujo por filas de letras, estirado a `h` puntos de alto y apoyado en (cx, by)
function escala(f,cx,by,h,pal,flip){const w=Math.max(1,Math.round(f[0].length*h/f.length)),x0=Math.round(cx-w/2),y0=Math.round(by-h);h=Math.max(1,Math.round(h));
  if(x0>Consola.W||x0+w<0)return;for(let j=0;j<h;j++){const l=f[Math.floor(j*f.length/h)];for(let i=0;i<w;i++){const q=Math.floor(i*l.length/w),c=pal[l[flip?l.length-1-q:q]];if(c)Consola.px(x0+i,y0+j,c)}}}
const tono=(c,k)=>{const n=parseInt(c.slice(1),16),f=s=>Math.max(0,Math.min(255,Math.round((n>>s&255)*k)));return'#'+(1<<24|f(16)<<16|f(8)<<8|f(0)).toString(16).slice(1)};
const mezcla=(a,b,t)=>{const p=parseInt(a.slice(1),16),q=parseInt(b.slice(1),16),f=s=>Math.round((p>>s&255)*(1-t)+(q>>s&255)*t);return'#'+(1<<24|f(16)<<16|f(8)<<8|f(0)).toString(16).slice(1)};
/* Muñeco articulado. Ángulos en grados: 0 abajo, 90 adelante, 180 arriba.
   pose: [torso, brazo1, antebrazo1, brazo2, antebrazo2, muslo1, pierna1, muslo2, pierna2] */
const POSE={quieto:[6,35,118,12,105,24,-4,-20,-34],paso1:[8,30,112,10,100,32,8,-28,-46],paso2:[8,38,118,16,108,-6,-30,14,-4],puno:[16,91,91,-10,80,32,0,-30,-40],gancho:[4,120,172,0,80,20,0,-22,-34],patada:[-22,20,100,-30,60,98,92,-6,-10],alta:[-34,10,80,-40,40,128,124,-10,-6],barrida:[-8,40,110,-20,60,84,86,50,-60],
  agacha:[12,50,130,30,120,74,-24,40,-62],salto:[8,60,130,20,110,78,-26,30,-50],poder:[12,92,90,84,88,34,2,-32,-42],guarda:[-4,58,168,40,160,18,-6,-24,-36],golpe:[-26,-20,30,-50,-10,26,6,-10,-24],suelo:[-88,-100,-95,-70,-80,88,86,80,92],gana:[0,160,176,-160,-176,10,2,-10,-6],camina1:[2,-22,8,24,40,26,8,-24,-34],camina2:[2,20,36,-20,6,-10,-24,14,6],arma:[2,88,90,60,92,16,2,-16,-22]};
const entrePoses=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function muneco(x,y,p,dir,r,e=1){const{linea,caja,disco}=Consola,R=Math.PI/180,pt=(o,a,l)=>[o[0]+Math.sin(a*R)*l*dir*e,o[1]+Math.cos(a*R)*l*e];
  const g=r.gordo||0,cad=[0,0],r1=pt(cad,p[5],6),p1=pt(r1,p[6],6),r2=pt(cad,p[7],6),p2=pt(r2,p[8],6),cue=pt(cad,180-p[0],9),cab=pt(cue,180-p[0]*.6,3.4),h=pt(cad,180-p[0],7.6),c1=pt(h,p[1],4.6),m1=pt(c1,p[2],4.8),c2=pt(h,p[3],4.6),m2=pt(c2,p[4],4.8);
  const dy=y-Math.max(p1[1],p2[1],r1[1],cue[1]+2),T=(a,b,c,w=2)=>{for(let i=0;i<w*e;i++)linea(x+a[0]+i-(w*e>>1),dy+a[1],x+b[0]+i-(w*e>>1),dy+b[1],c)};
  T(h,c2,tono(r.manga||r.piel,.78));T(c2,m2,tono(r.piel,.78));T(cad,r2,tono(r.pan,.72),3);T(r2,p2,tono(r.pan2||r.pan,.72));caja(x+p2[0]-(dir<0?2:1),dy+p2[1],4*e,2*e,tono(r.bota||'#20141c',.8));
  T(cad,r1,r.pan,3);T(r1,p1,r.pan2||r.pan);caja(x+p1[0]-(dir<0?2:1),dy+p1[1],4*e,2*e,r.bota||'#20141c');
  T(cad,cue,r.ropa,5+g);if(r.cinto)caja(x-2-(g>>1),dy-1,5+g,1,r.cinto);
  const X=x+cab[0],Y=dy+cab[1];if(r.capa)T(cue,[cad[0]-6*dir,cad[1]+3],r.capa,3);disco(X,Y,2*e,r.piel);caja(X-2*e,Y-3*e,5*e,2*e,r.pelo);caja(X-(dir>0?3:-2)*e,Y-2*e,2*e,3*e,r.pelo);if(r.vincha)caja(X-2*e,Y-1*e,5*e,1,r.vincha);if(r.casco){caja(X-2*e,Y-3*e,5*e,3*e,r.casco)}caja(X+dir*1*e,Y,1,1,'#20141c');
  T(h,c1,r.manga||r.piel);T(c1,m1,r.piel);const M=[x+m1[0],dy+m1[1]];caja(M[0]-1,M[1]-1,3*e,3*e,r.guante||r.piel);
  if(r.filo){const a=p[2]+(r.angulo??28),q=pt(m1,a,r.largo||11);linea(M[0],M[1],x+q[0],dy+q[1],r.filo);linea(M[0],M[1]+1,x+q[0],dy+q[1]+1,tono(r.filo,.7))}
  return{mano:M,pie:[x+p1[0],dy+p1[1]],cab:[X,Y]}}
/* Siguiente paso [dx,dy,largo] del camino más corto en una cuadrícula, o null si no hay. Lo usan enemigos y robots. */
const LADOS=[[1,0],[-1,0],[0,1],[0,-1]];
function camino(libre,w,h,x0,y0,x1,y1){if(x0===x1&&y0===y1)return[0,0,0];const D=new Int32Array(w*h).fill(-1),q=[y1*w+x1],s=y0*w+x0;D[q[0]]=0;for(let i=0;i<q.length&&D[s]<0;i++){const k=q[i],x=k%w,y=k/w|0;for(const[u,v]of LADOS){const X=x+u,Y=y+v,n=Y*w+X;if(X<0||Y<0||X>=w||Y>=h||D[n]>=0||n!==s&&!libre(X,Y))continue;D[n]=D[k]+1;q.push(n)}}
  if(D[s]<0)return null;for(const[u,v]of LADOS){const X=x0+u,Y=y0+v;if(X>=0&&Y>=0&&X<w&&Y<h&&D[Y*w+X]===D[s]-1)return[u,v,D[s]]}return null}
const TECLA=(x,y)=>[x>0?'right':x<0?'left':'',y>0?'down':y<0?'up':''];
/* Chispas y avisos que comparten los motores nuevos */
const estalla=(g,x,y,k='#ffc040',n=9)=>{(g.chi||=[]).push({x,y,t:0,k,n})};
function chispas(g){const{px}=Consola;for(const q of g.chi||[]){q.t++;for(let i=0;i<8;i++){const a=i*.785+q.x;px(q.x+Math.cos(a)*q.t*.8,q.y+Math.sin(a)*q.t*.8,q.k)}}if(g.chi)g.chi=g.chi.filter(q=>q.t<q.n)}
const aviso=(s,y=24,c='#ffffff')=>{const C=Consola,l=C.parte(s,C.W-6,1);l.forEach((x,i)=>C.sombra(x,(C.W-C.ancho(x,1))>>1,y+i*10,c,1))};
/* La partida que se ve detrás de la portada; se rehace si cambia el tamaño de la pantalla */
const previa=f=>{let p,k;return()=>{const C=Consola,n=C.W*999+C.H;if(k!==n){k=n;p=f()}return p}};
/* Arranque de los motores con varios modos: j = {ay, robot, inicio, et?} */
const monta=(m,j,o={})=>{const p=previa(()=>j.inicio({nivel:0,etapa:1}));Juego({id:m.id,nombre:m.nombre,tono:m.tono,niveles:['Fácil','Normal','Difícil'],nivel:0,...(j.et?{etapas:j.et}:{}),ayuda:j.ay,robot:j.robot,inicio:j.inicio,portada(t){const P=p();P.t=t;P.pinta(t)},...o})};
/* Menú flotante de los juegos de estrategia: M={l:[[texto,derecha,fn]],i} */
const MENU={
 pinta(M,x,y,w,vi){const C=Consola,{caja,degr,marco,texto,ancho}=C,n=Math.min(M.l.length,vi),d=C.lim(M.i-(n>>1),0,M.l.length-n);Object.assign(M,{x0:x,y0:y+1,w,n,d});degr(x,y,w,n*8+2,'#182040','#101428');marco(x,y,w,n*8+2,'#5070b0');for(let i=0;i<n;i++){const o=M.l[i+d],s=i+d===M.i;if(s)caja(x+1,y+1+i*8,w-2,8,'#3058b0');texto(o[0],x+3,y+2+i*8,s?'#ffffff':'#b0c0e0');if(o[1]!=null)texto(String(o[1]),x+w-3-ancho(String(o[1])),y+2+i*8,'#ffe080')}},
 mueve(M,k){if(k==='up')M.i=(M.i+M.l.length-1)%M.l.length;else if(k==='down')M.i=(M.i+1)%M.l.length;else return false;Consola.son([[1100,14]]);return true},
 toca(M,x,y){const i=Math.floor((y-M.y0)/8);if(x>=M.x0&&x<M.x0+M.w&&i>=0&&i<M.n){M.i=i+M.d;return true}return false},
 pie(s,k='#ffffff'){const C=Consola,y=C.H-9;C.caja(0,y,C.W,9,'#101428');if(C.ancho(s)>C.W-5){while(C.ancho(s+'...')>C.W-5)s=s.slice(0,-1);s+='...'}C.texto(s,3,y+1,k)}
};
