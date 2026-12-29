/* =====================================================================
   JUEGO: lo que comparten todos: portada, menú, opciones, instrucciones,
   pausa, final, récords, etapas y el robot que juega solo en la muestra.

   Juego({
     id, nombre, tono:'#rrggbb',
     niveles:['Fácil',...], nivel:1,            // opcional
     opciones:[{id,nombre,v:['a','b'],d:0}],    // opcional
     etapas:12,                                 // opcional: se abren al ganar
     ayuda:['texto', ...],                      // {5} {1} {3} {mover} cambian según PC o celular
     portada(t), fondo(g), robot(g,t), inicio(op) -> escena g
   })
   g = {fija, ocho, pinta(), paso?(), tecla?(k), toca?(x,y), soft?}   k: up down left right 5 1 3
   Fin de la partida: C.fin({titulo, puntos?, detalle?, gano?, sigue?})
   ===================================================================== */
function Juego(J){
  const C=Consola,{caja,degr,vela,texto,centro,ancho,sombra,parte}=C,T=C.TINTA;
  const op={nivel:J.nivel||0,etapa:1};(J.opciones||[]).forEach(o=>op[o.id]=o.d||0);
  Object.assign(op,C.lee(J.id+'-op',{}));let abiertas=Math.min(J.etapas||1,C.lee(J.id+'-etapas',1)||1);
  if(J.niveles&&!(op.nivel in J.niveles))op.nivel=0;(J.opciones||[]).forEach(o=>{if(!(op[o.id]in o.v))op[o.id]=0});op.etapa=Math.max(1,Math.min(abiertas,op.etapa||1));
  const graba=()=>C.guarda(J.id+'-op',op);
  const rec=C.lee(J.id+'-record',{})||{},clave=()=>J.niveles?'n'+op.nivel:'n';
  const mejor=()=>Math.max(0,...Object.values(rec));
  const con=s=>s.replace(/\{(\w+)\}/g,(_,k)=>(C.tactil?{5:'A',1:'B',3:'C',mover:'la cruz'}:{5:'Espacio',1:'X',3:'C',mover:'las flechas'})[k]||k);
  let g=null,pausa=0,opc=0,t=0,robot=C.DEMO,cuenta=0,topes=0;
  const TON={ok:[[660,50],[880,90]],mal:[[300,90],[200,160]],pum:[[180,40],[120,60],[80,90]],pip:[[880,30]],pop:[[520,30],[780,40]],moneda:[[988,60],[1319,140]],gana:[[523,90],[659,90],[784,90],[1047,240]],pierde:[[392,130],[330,130],[262,260]],toc:[[240,25]]};
  C.colores(J.tono||'#2c2a78');
  C.son=n=>{if(!C.DEMO)C.suena(Array.isArray(n)?n:TON[n]||[])};
  C.az=(a,b)=>a+Math.random()*(b-a);C.ent=n=>Math.random()*n|0;C.lim=(v,a,b)=>Math.max(a,Math.min(b,v));
  C.mezcla=l=>{for(let i=l.length-1;i>0;i--){const j=C.ent(i+1);[l[i],l[j]]=[l[j],l[i]]}return l};
  C.toque=k=>g.tecla?.(k);
  C.pulsa=(...k)=>{C.pul.clear();k.forEach(x=>x&&C.pul.add(x))};
  C.marcador=(a,b='',m='')=>{const o=C.org,w=o?96:C.W;caja(o?-C.mx:0,o?-C.my:0,C.W+1,10+(o?C.my:0),'#10142c');texto(a,3,1,'#ffffff');texto(b,w-3-ancho(b),1,'#ffffff');if(m)texto(m,(w-ancho(m))>>1,1,'#8fd8ff')};
  // juegos de tablero: mover el cursor g.cx, g.cy y dibujarlo
  C.nav=(g,k,c,f)=>{const d={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[k];if(!d)return false;g.cx=(g.cx+d[0]+c)%c;g.cy=(g.cy+d[1]+f)%f;C.son([[1100,14]]);return true};
  C.cursor=(x,y,w,h,c='#ffffff')=>{const s=C.reloj%16<8?0:1;x-=s;y-=s;w+=s*2;h+=s*2;const m=Math.min(3,w>>1,h>>1);for(const[i,j]of[[x,y],[x+w-m,y],[x,y+h-1],[x+w-m,y+h-1]])caja(i,j,m,1,c);for(const[i,j]of[[x,y],[x+w-1,y],[x,y+h-m],[x+w-1,y+h-m]])caja(i,j,1,m,c)};
  const suelo=g=>J.fondo?J.fondo(g):degr(0,0,C.W,C.H,J.tono||'#2c2a78',J.tono2||'#141238');

  const portada={t:0,entra(){this.t=0},soft:()=>['Entrar',C.PORTAL?'Salir':''],paso(){this.t++},
    tecla(_,k){C.clic();if(C.PORTAL&&k==='der')return C.salir();C.ir(menu)},toca(){this.tecla(0,'izq')},
    pinta(){const t=this.t;if(J.portada){const m=C.marcador;C.marcador=()=>m('');try{J.portada(t)}finally{C.marcador=m}}else{degr(0,0,C.W,C.H,J.tono||'#2c2a78','#141238')}
      C.centrar(true);const w=ancho(J.nombre,1);caja(48-w/2-5,5,w+10,13,'#10142c');centro(J.nombre,8,'#ffffff',1);
      const s=C.tactil?'Pulsa A':'Pulsa Enter',q=ancho(s);caja(48-q/2-4,55,q+8,11,'#10142c');centro(s,57,t%34<24?'#ffffff':'#5a6288')}};
  const menu=C.lista(J.nombre,()=>[
    ['Jugar',nueva],
    ...(J.etapas?[['Etapa: '+op.etapa+' de '+J.etapas,()=>{op.etapa=op.etapa%abiertas+1;graba()}]]:[]),
    ...(J.niveles?[['Nivel: '+J.niveles[op.nivel],()=>{op.nivel=(op.nivel+1)%J.niveles.length;graba()}]]:[]),
    ...(J.opciones||[]).map(o=>[o.nombre+': '+o.v[op[o.id]],()=>{op[o.id]=(op[o.id]+1)%o.v.length;graba()}]),
    ...(rec[clave()]!=null?[['Récord: '+rec[clave()],()=>{}]]:[]),
    ['Instrucciones',()=>C.ir(ayuda)],['Sonido: '+(C.op.son?'sí':'no'),C.cambioSon],['Gráficos: '+C.calidad,C.cambioG],['Pantalla: '+(C.op.verde?'verde':'color'),C.cambioVerde],
    ...(C.PORTAL?[['Más juegos',C.salir]]:[])],()=>C.ir(portada));
  const ayuda={p:0,entra(){this.p=0;const n=Math.max(3,Math.floor((C.H-27)/11));this.h=[];for(const s of J.ayuda.map(con)){const l=parte(s,C.W-8),u=this.h[this.h.length-1];if(u&&u.length+l.length<n)u.push('',...l);else for(let i=0;i<l.length;i+=n)this.h.push(l.slice(i,i+n))}},
    soft:()=>['Más','Atrás'],tecla(_,k){if(k==='der'){C.clic();C.ir(menu)}else if(k==='izq'||k==='down'){C.clic();if(++this.p>=this.h.length)C.ir(menu)}},toca(){this.tecla(0,'izq')},
    pinta(){C.fondo('Instrucciones');(this.h[this.p]||[]).forEach((l,i)=>texto(l,4,14+i*11,T));C.pie('Más','Atrás')}};

  function nueva(){t=0;pausa=0;C.pul.clear();g=J.inicio({...op});C.ir(sala)}
  function hoja(tit,l,i,y0=10){const h=14+l.length*13;degr(10,y0,76,h,'#ffffff','#d9def0');degr(10,y0,76,13,'#e9ecf8','#c3cae4');centro(tit,y0+3,T);l.forEach((s,k)=>{const y=y0+14+k*13;if(k===i)C.barra(10,y,76,13);centro(s,y+3,k===i?'#ffffff':T,1)})}
  const PAU=()=>['Seguir','Empezar','Gráf.: '+C.calidad,'Salir'];
  const sala={get ocho(){return !!g.ocho&&!pausa},soft:()=>pausa?['Elegir','Seguir']:[g.soft||'','Pausa'],
    pierde(){if(!g.tranquilo&&!pausa&&!C.DEMO)pausa=1,opc=0},
    paso(){if(pausa)return;t++;if(robot)J.robot?.(g,t);if(C.esc===sala)g.paso?.(t)},
    tecla(k,m){if(pausa){if(m!=='izq'||opc!==2)C.clic();if(k==='up')opc=(opc+3)%4;else if(k==='down')opc=(opc+1)%4;else if(k==='der')pausa=0;else if(m==='izq'){if(opc===3)return C.ir(menu);if(opc===2)return C.cambioG();if(opc===1)return nueva();pausa=0}return}
      if(k==='der'){pausa=1;opc=0;return C.clic()}
      g.tecla?.(k==='tiro'||k==='ok'||k==='izq'?'5':k)},
    toca(x,y){if(pausa){const r=Math.floor((y-C.my-15)/13);if(r>=0&&r<4){opc=r;this.tecla('ok','izq')}return}
      if(g.fija){x-=C.mx;y-=C.my}g.toca?.(x,y)},
    pinta(){suelo(g);if(g.fija)C.centrar(true);g.pinta(t);C.centrar(false);if(pausa){vela(0,0,C.W,C.H,'#0a1024',.5);C.centrar(true);hoja('Pausa',PAU(),opc,1);C.centrar(false)}}};

  C.fin=r=>{if(C.esc!==sala)return;window.juego.fin=r;
    let nuevo=false;const k=clave();if(!C.DEMO){
      if(r.puntos!=null&&(rec[k]==null||r.puntos>rec[k])&&r.puntos>0){nuevo=rec[k]!=null||r.puntos>0;rec[k]=r.puntos;C.guarda(J.id+'-record',rec);C.guarda(J.id+'-resumen','Récord: '+mejor())}
      if(r.gano&&J.etapas){if(op.etapa===abiertas&&abiertas<J.etapas){abiertas++;C.guarda(J.id+'-etapas',abiertas)}C.guarda(J.id+'-resumen','Etapa '+abiertas+' de '+J.etapas)}}
    cuenta++;topes=Math.max(topes,r.puntos||0);const ult=J.etapas&&r.gano&&op.etapa<J.etapas;
    if(!r.callado)C.son(r.gano?'gana':r.gano===false?'pierde':'ok');
    let q=0,i=0;const l=[ult?'Siguiente':'Otra vez','Menú'];
    C.ir({soft:()=>['Elegir','Menú'],paso(){q++;if(robot&&q>50)nueva()},
      tecla(k,m){if(q<14)return;if(k==='up'||k==='down'){i^=1;C.clic()}else if(k==='der'){C.clic();C.ir(menu)}else if(m==='izq'){C.clic();if(i)return C.ir(menu);if(ult){op.etapa++;graba()}nueva()}},
      toca(x,y){y-=C.my;if(q<14)return;if(y>38&&y<51){i=0;this.tecla('ok','izq')}else if(y>=51&&y<65){i=1;this.tecla('ok','izq')}},
      pinta(){suelo(g);if(g.fija)C.centrar(true);g.pinta(t);C.centrar(false);vela(0,0,C.W,C.H,'#0a1024',Math.min(.55,q/20));if(q<8)return;C.centrar(true);
        degr(8,4,80,60,'#ffffff','#d9def0');degr(8,4,80,13,r.gano===false?'#3a3f63':'#cf1f3e',r.gano===false?'#23274a':'#a01530');centro(r.titulo,7,'#ffffff',1);
        const s=[r.puntos!=null?'Puntos: '+r.puntos:null,nuevo?'¡Nuevo récord!':r.detalle].filter(Boolean);s.slice(0,2).forEach((x,k)=>centro(x,(s.length>1?18:23)+k*10,k&&nuevo?'#cf1f3e':T));
        l.forEach((s,k)=>{const y=38+k*13;if(k===i)C.barra(8,y,80,13);centro(s,y+3,k===i?'#ffffff':T,1)})}})};

  // para pruebas: juega n pasos con el robot y cuenta partidas terminadas
  window.prueba=n=>{robot=true;nueva();const e=[];try{for(let i=0;i<n;i++){C.tick();if(i%9===0)C.pintaTodo()}}catch(x){e.push(String(x.stack).slice(0,400))}return{fines:cuenta,tope:topes,error:e[0]||null}};
  window.juego={J,op,nueva,menu,portada,ayuda,get g(){return g}};
  if(C.DEMO){g=J.inicio({...op,nivel:J.nivel??op.nivel,etapa:1});C.arranca(sala)}else C.arranca(portada);
}
