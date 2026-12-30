{
const N=PARADAS.length,ALL=[...PARADAS,SECRETA];
/* ---------- geografía ---------- */
const S=1000/39,D=Math.PI/180,my=a=>Math.log(Math.tan(Math.PI/4+a*D/2))/D,P=([o,a])=>[(o+14)*S,(my(58)-my(a))*S];
const kmU=(km,a=50)=>km/(111.32*Math.cos(a*D))*S;
const $=i=>document.getElementById(i),svg=d3.select('#svg'),world=$('world'),stage=$('stage'),cur=d3.line().curve(d3.curveCatmullRom);
const VL=[[14.47,48.97],[14.42,49.2],[14.17,49.51],[14.3,49.7],[14.43,49.82],[14.4,49.89],[14.39,49.975],[14.411,50.035],[14.417,50.064],[14.4136,50.073],[14.4098,50.0813],[14.4114,50.0865],[14.4143,50.0893],[14.418,50.0927],[14.4265,50.094],[14.437,50.0945],[14.452,50.0985],[14.459,50.106],[14.45,50.1135],[14.433,50.1145],[14.415,50.112],[14.4,50.1145],[14.393,50.122],[14.393,50.135],[14.395,50.158],[14.31,50.24],[14.47,50.35]];
const EL=[[15.8,50.2],[15.77,50.04],[15.45,50.03],[15.2,50.03],[15.12,50.14],[15.04,50.185],[14.75,50.2],[14.47,50.35],[14.13,50.53],[14.04,50.66],[14.21,50.78],[13.74,51.05]];
/* etiqueta, lon, lat, zoom mínimo, zoom máximo, ¿solo tras abrir la caja? */
const LB=[['España',-3.6,39.3,.6,9],['Francia',2.4,46.7,.6,9],['Alemania',10.2,51,.6,9],['Italia',12.3,43.3,.6,9],['Reino Unido',-1.6,52.6,.8,9],['Portugal',-8.1,39.9,1.6,9],['Polonia',19.2,52,.6,9],['Austria',14.2,47.4,1.6,12],['Suiza',8.1,46.8,1.6,9],['Chequia',15.6,49.45,1.6,14],['Mar Cantábrico',-5,44.6,2,20],['Asturias',-5.9,43.25,5,40],['Cantabria',-4.05,43.13,5,40],['País Vasco',-2.6,42.98,5,40],['Burgos',-3.7,42.34,3,40],['Praga',14.42,50,8,60],['Pardubice',15.77,50.07,8,60],['Mělník',14.47,50.37,8,60],['Dejvice',14.374,50.1075,120,1e9],['Malá Strana',14.39,50.0868,120,1e9],['Staré Město',14.4275,50.0855,120,1e9],['Holešovice',14.441,50.104,120,1e9],['Vyšehrad',14.429,50.0645,120,1e9],['Žižkov',14.45,50.08,120,1e9],['Stromovka',14.418,50.1062,120,1e9],['Petřín',14.396,50.0822,120,1e9],
['Kazajistán',67,48,.2,9,1],['Mongolia',103,46.5,.2,9,1],['Rusia',90,59,.2,9,1],['China',103,35,.2,9,1],['Corea del Sur',128.1,36.3,1.5,9,1],['Japón',138,36.5,.6,9,1]];
const TINT=['#f5dcb4','#f0cf9f','#f8e6c6','#eac593'];
$('shade').innerHTML=`<path d="${MAPA.sombra}" fill="#17509c"/>`;
$('land').innerHTML=MAPA.paises.map(([i,d],n)=>`<path d="${d}" ${i===3?'class="kr"':''} fill="${i===1?'#fffaf0':TINT[n%4]}"/>`).join('');
/* Praga de cerca: parques, río, isla y puentes */
const blob=(o,a,r,c)=>{const[x,y]=P([o,a]);return `<circle cx="${x}" cy="${y}" r="${kmU(r)}" fill="${c}"/>`};
const PK=[[14.418,50.1062,.42],[14.412,50.1068,.34],[14.426,50.1058,.32],[14.3955,50.0842,.36],[14.3965,50.0792,.32],[14.3945,50.0815,.36],[14.4165,50.0962,.2],[14.4225,50.0966,.2],[14.4275,50.0968,.17],[14.4205,50.0638,.24],[14.38,50.097,.3],[14.369,50.09,.4],[14.4405,50.0835,.18],[14.4,50.0925,.2]];
const BR=[[14.4136,50.0725],[14.4128,50.0757],[14.4096,50.0813],[14.4113,50.0865],[14.4143,50.0893],[14.4172,50.0925],[14.4265,50.094],[14.437,50.0945],[14.455,50.1012]];
$('city').innerHTML=PK.map(p=>blob(p[0],p[1]-.0006,p[2],'#3f7a4a')).join('')+PK.map(p=>blob(p[0]+.0006,p[1],p[2]*.9,'#8fbf46')).join('')+
 [['el',EL],['vl',VL]].map(([i,a])=>`<path id="${i}s" class="r" d="${cur(a.map(P))}"/><path id="${i}" class="r" d="${cur(a.map(P))}"/>`).join('')+
 (()=>{const c=P([14.4098,50.0803]);return `<ellipse cx="${c[0]}" cy="${c[1]}" rx="${kmU(.06)}" ry="${kmU(.24)}" transform="rotate(4 ${c})" fill="#8fbf46"/>`})()+
 BR.map(([o,a],i)=>{const[x,y]=P([o,a]),v=i>5&&i<8,w=kmU(.4),h=kmU(.05);return `<rect x="${x-(v?h:w)/2}" y="${y-(v?w:h)/2}" width="${v?h:w}" height="${v?w:h}" fill="#fffaf0" stroke="#b98a5e" stroke-width="${kmU(.012)}"/>`}).join('');
document.querySelectorAll('.r').forEach(r=>{r.setAttribute('fill','none');r.setAttribute('stroke-linecap','round');r.setAttribute('stroke-linejoin','round');r.setAttribute('stroke',r.id.endsWith('s')?'#17509c':'#2f86e0')});
/* adornos: montañas, veleros, árboles y olas */
const G={m:'<path d="M-16,9L-5,-10 1,0 6,-7 17,9Z" fill="#8c7391"/><path d="M-5,-10L1,0 -1,9H-8L-3,0ZM6,-7L17,9H8Z" fill="#4a3f62"/><path d="M-5,-10L-9,-3 -5,-5 -2,-4ZM6,-7L3,-3 6,-4 9,-3Z" fill="#fff"/>',
 s:'<path d="M-11,5H12L8,11H-7Z" fill="#e5243b"/><path d="M1,3V-15Q12,-6 13,3Z" fill="#fff"/><path d="M-1,3V-12Q-9,-5 -10,3Z" fill="#c5d8f2"/><path d="M-16,14q4,-3 8,0t8,0t8,0t8,0" fill="none" stroke="#a9d0fa" stroke-width="1.6"/>',
 t:'<path d="M0,-12L8,4H-8Z" fill="#3f7a4a"/><path d="M0,-12L8,4H1Z" fill="#24493a"/><path d="M-1.500,4h3v5h-3Z" fill="#5a3a2a"/>',
 w:'<path d="M-14,0q3.500,-4 7,0t7,0t7,0t7,0" fill="none" stroke="#7fb9f5" stroke-width="2" stroke-linecap="round"/>'};
const DC=[['m',7.2,45.9,.4,20],['m',10.4,46.7,.4,20],['m',12.6,47.1,.9,20],['m',.6,42.65,.4,20],['m',-.9,42.8,2,30],['m',-4.9,43.1,1.2,40],['m',-4.3,40.95,2,30],['m',-3.4,37.1,1,20],['m',20.2,49.2,.4,20],['m',24.4,46.2,.4,20],['m',13.6,42.4,.9,20],['m',15.75,50.68,3,60],['m',13.3,49,3,60],['t',9.5,48.6,.9,20],['t',21.5,52.6,.6,20],['t',1.2,44.4,.9,20],['t',-7.4,42.7,1.2,30],['t',14.9,49.55,9,60],['t',15.55,49.8,9,60],['t',15,50.05,9,60],['t',14.7,49.75,9,60],['t',15.62,50.17,9,60],['s',-8.8,47,.4,9],['s',4.6,39.9,.6,12],['s',18.3,37.4,.4,9],['s',-3.25,44.15,3,60],['s',3.6,54.6,.4,9],['w',-11.4,43.6,.4,9],['w',-6.7,45.6,.6,20],['w',7,41,.6,9],['w',11.8,39.8,.6,9],['w',-1.8,45,1,20],['w',-4.6,43.8,3,60],['w',19,41.4,.4,9],['w',.6,38.6,1,9],
['m',86,28.6,.2,9,1],['m',78,34.5,.2,9,1],['m',59.5,58,.2,9,1],['m',88,49.5,.2,9,1],['m',128.5,37.9,1.5,20,1],['t',75,60,.2,9,1],['t',100,57,.2,9,1],['t',115,54,.2,9,1],['s',124.3,35.4,.3,20,1],['s',131.8,38.8,.3,20,1],['w',122.5,33,.5,20,1]];
/* ---------- ruta ---------- */
const XY=ALL.map(s=>P(s.at));
$('route').innerHTML=XY.slice(1).map((b,i)=>{const a=XY[i],dx=b[0]-a[0],dy=b[1]-a[1],s=i===N-1?.12:dx<0?.18:-.18;return `<path fill="none" stroke="#e5243b" stroke-linecap="round" d="M${a}Q${(a[0]+b[0])/2+dy*s},${(a[1]+b[1])/2-dx*s} ${b}"/>`}).join('');
const legs=[...$('route').children],LEN=legs.map(l=>l.getTotalLength()),prog=legs.map(()=>0);
const plane='<path d="M16,0Q14,-3 8,-3L-1,-14H-5L-1,-3H-9L-13,-8H-16L-13.500,0 -16,8H-13L-9,3H-1L-5,14H-1L8,3Q14,3 16,0Z" fill="#e5243b"/><path d="M16,0H-13.500L-16,8H-13L-9,3H-1L-5,14H-1L8,3Q14,3 16,0Z" fill="#8c1430"/>';
const rail='<rect x="-14" y="-8" width="28" height="15" rx="3" fill="#e5243b"/><rect x="-14" y="1" width="28" height="3" fill="#fff"/><path d="M-11,-5h5v4h-5ZM-3,-5h5v4h-5ZM5,-5h6v4h-6Z" fill="#0e1730"/><circle cx="-8" cy="8" r="2.500" fill="#0e1730"/><circle cx="8" cy="8" r="2.500" fill="#0e1730"/>';
const CAR=[rail,rail,plane,rail,rail,plane];
/* ---------- estado ----------
   n: paradas superadas (-1 = portada). fase tras la sexta: 0 caja, 1 abierta, 2 en la secreta, 3 foto vista */
/* Añade #prueba al final de la dirección para probarlo todo sin candados y con el progreso aparte. */
const PRUEBA=location.hash==='#prueba',KEY='seis-paradas-v2'+(PRUEBA?'-prueba':'');let st={n:-1,fase:0,vis:0};
/* La hora sale del servidor de la web si hay conexión; si no, del dispositivo. */
let desfase=0;const ahora=()=>Date.now()+desfase,cerrada=i=>!PRUEBA&&i<N&&ahora()<Date.parse(PARADAS[i].abre);
const reloj=()=>fetch('index.html?t='+Date.now(),{method:'HEAD',cache:'no-store'}).then(r=>{const t=Date.parse(r.headers.get('date'));if(t)desfase=t-Date.now()}).catch(()=>{});
const enHora=reloj();
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.n>=-1&&s.n<=N&&s.fase>=0&&s.vis>=0)st=s}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
let view=Math.max(0,Math.min(st.n,N-1)),won=false,fly=null,T=d3.zoomIdentity,artOn=false,tries=0,box=st.n<0||st.n===N;
/* parada superada, pero aún sin viajar a la siguiente */
const pend=()=>st.n>0&&st.n<N&&st.vis<st.n;if(pend()){view=st.n-1;won=true}
const label=i=>i>=st.n&&ALL[i].antes||ALL[i].name;
const secret=()=>st.n===N&&st.fase>=2;
const size=()=>{const r=stage.getBoundingClientRect();return[r.width,r.height]};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- dibujo del mapa ---------- */
$('pins').innerHTML=ALL.map((s,i)=>`<g class="pin" tabindex="0" role="button" style="display:none"><path/><circle class="b" stroke="#fff" stroke-width="3"/><text></text><text class="n"></text></g>`).join('')+'<g id="trav" style="display:none"><circle r="23" fill="#fff"/><circle r="23" fill="none" stroke="#0e1730" stroke-width="3"/><g></g></g>';
const trav=$('trav'),pin=[...document.querySelectorAll('.pin')];
function draw(){
 const k=T.k,[W]=size(),kk=k/Math.max(W/1000,.4),sec=secret();
 world.setAttribute('transform',T);$('shade').setAttribute('transform',`translate(${4/k},${6/k})`);
 $('vl').setAttribute('stroke-width',Math.max(kmU(.27),2/k));$('vls').setAttribute('stroke-width',Math.max(kmU(.31),2/k));$('el').setAttribute('stroke-width',Math.max(kmU(.15),2/k));$('els').setAttribute('stroke-width',Math.max(kmU(.17),2/k));
 $('city').style.display=k<3?'none':'';
 legs.forEach((l,i)=>{l.setAttribute('stroke-width',4/k);const L=LEN[i];l.setAttribute('stroke-dasharray',`${L*prog[i]} ${L*2}`);l.style.display=prog[i]?'':'none'});
 const ok=l=>kk>=l[3]&&kk<l[4]&&(!l[5]||sec),z=Math.min(1.9,Math.max(.62,.85*Math.sqrt(kk)));
 $('deco').innerHTML=DC.filter(ok).map(l=>{const p=T.apply(P([l[1],l[2]]));return `<g transform="translate(${p[0].toFixed(1)},${p[1].toFixed(1)}) scale(${z.toFixed(2)})">${G[l[0]]}</g>`}).join('');
 $('lbl').innerHTML=LB.filter(ok).map(l=>{const p=T.apply(P([l[1],l[2]]));return `<text x="${p[0].toFixed(1)}" y="${p[1].toFixed(1)}">${l[0]}</text>`}).join('');
 const m=sec?N:Math.min(st.vis,N-1),pts=XY.slice(0,m+1).map(p=>{const q=T.apply(p);return{x:q[0],y:q[1]-30,ax:q[0],ay:q[1]}});
 for(let r=0;r<40;r++)for(let i=0;i<pts.length;i++)for(let j=0;j<i;j++){const a=pts[j],b=pts[i];let dx=b.x-a.x||.5,dy=(b.y-a.y)*.4,d=Math.hypot(dx,dy)||1;if(d<44){const f=(44-d)/2/d;a.x-=dx*f;b.x+=dx*f;a.y-=dy*f;b.y+=dy*f}}
 pin.forEach((g,i)=>{const p=pts[i];if(!p||(fly&&i===fly.to)){g.style.display='none';return}
  const last=i===N,on=last?true:i===view&&!box&&!sec,done=last||i<st.n,c=last?'#ffc02e':done?'#e5243b':'#0e1730',e=g.children;g.style.display='';
  g.setAttribute('aria-label',last?ALL[i].name:`Parada ${i+1}: ${label(i)}`);
  e[0].setAttribute('d',`M${p.x-9},${p.y+12}L${p.ax},${p.ay}L${p.x+9},${p.y+12}Z`);e[0].setAttribute('fill',c);
  e[1].setAttribute('cx',p.x);e[1].setAttribute('cy',p.y);e[1].setAttribute('r',on?22:18);e[1].setAttribute('fill',c);
  e[2].textContent=last?'★':i+1;e[2].setAttribute('x',p.x);e[2].setAttribute('y',p.y+6);
  e[3].textContent=label(i);e[3].setAttribute('x',p.x);e[3].setAttribute('y',p.y-29);e[3].style.display=on&&st.n>=0?'':'none'});
 if(fly){const i=fly.to-1,L=LEN[i]*prog[i],a=legs[i].getPointAtLength(Math.max(0,L-LEN[i]*.01)),b=legs[i].getPointAtLength(Math.min(LEN[i],L+LEN[i]*.01)),q=legs[i].getPointAtLength(L),p=T.apply([q.x,q.y]);
  trav.style.display='';trav.setAttribute('transform',`translate(${p})`);trav.children[2].setAttribute('transform',CAR[i]===plane?`rotate(${Math.atan2(b.y-a.y,b.x-a.x)/D})`:'')}
 else trav.style.display='none';
}
/* ---------- cámara ---------- */
const zoom=d3.zoom().on('zoom',e=>{T=e.transform;draw()});
const limits=()=>zoom.scaleExtent(secret()?[.08,900]:[.3,900]).translateExtent(secret()?[[-900,-1500],[4500,2500]]:[[-100,-100],[1120,920]]);
svg.call(zoom).on('dblclick.zoom',null);
function fit(x0,y0,x1,y1){const[w,h]=size(),k=Math.min(w/(x1-x0),h/(y1-y0));return d3.zoomIdentity.translate(w/2,h/2).scale(k).translate(-(x0+x1)/2,-(y0+y1)/2)}
const at=i=>{const[x,y]=XY[i],r=kmU(ALL[i].km,ALL[i].at[1])/2;return fit(x-r,y-r*.62,x+r,y+r*.5)};
const all=()=>{const a=P(secret()?[-24,64]:[-10.5,55.5]),b=P(secret()?[139,26]:[22,35.5]);return fit(a[0],a[1],b[0],b[1])};
const go=(t,ms)=>{if(still||!ms)svg.interrupt().call(zoom.transform,t);else svg.transition().duration(ms).ease(d3.easeCubicInOut).call(zoom.transform,t)};
const nudge=f=>svg.transition().duration(still?0:250).call(zoom.scaleBy,f);
$('zin').onclick=()=>nudge(1.8);$('zout').onclick=()=>nudge(1/1.8);$('zall').onclick=()=>go(all(),1200);
/* ---------- lámina ilustrada sobre el mapa ---------- */
/* ---------- acompañante ---------- */
$('cara').innerHTML=AMIGO;let habla=0;
function di(t,gesto=''){clearTimeout(habla);const b=$('bocadillo');$('amigo').className='';void $('amigo').offsetWidth;$('amigo').className=gesto;b.textContent=t;b.classList.remove('off');const fijo=t===DICE.portada||t===DICE.final;habla=setTimeout(()=>{if(!fijo)b.classList.add('off');$('amigo').className=''},gesto==='mal'?4500:5500)}
$('cara').onclick=()=>di($('bocadillo').textContent,'hola');
const saluda=()=>{if(fly)return;if(st.n<0)di(DICE.portada,'hola');else if(box)di([DICE.caja,DICE.abierta,DICE.secreta,DICE.final][st.fase],st.fase===0?'':'bien');else if(won&&pend()&&cerrada(st.n))di(DICE.manana,'hola');else di(PARADAS[view].dice,'hola')};
const ultima=()=>st.fase===3?'final':SECRETA.art;
let timer=0;
function setArt(name){const a=$('art');if(a.dataset.a===name)return;a.dataset.a=name;a.innerHTML=name==='gift'?REGALO:`<img src="art/${name}.svg" alt="">`;const s=a.querySelector('svg');if(s)s.setAttribute('preserveAspectRatio','xMidYMid slice')}
function show(on){artOn=on;$('art').classList.toggle('on',on);stage.classList.toggle('arton',on);
 const s=$('swap');s.textContent=on?'Ver el mapa':box&&!secret()?'Ver el regalo':'Ver el lugar';s.hidden=!!fly||st.n<0}
$('swap').onclick=()=>show(!artOn);
const preload=n=>{new Image().src=`art/${n}.svg`};
function travel(to,ms,then){ // cierra la lámina, vuela y abre la siguiente
 fly={to};if(to<N){st.vis=to;save()}prog[to-1]=0;di(to===N?DICE.vuelo:DICE.viaje,'bien');trav.children[2].innerHTML=CAR[to-1];show(false);if(still)ms=1;limits();
 setTimeout(()=>{setArt(ALL[to].art);const start=to===N?all():null,run=()=>{go(at(to),ms);const t=d3.timer(e=>{const u=Math.min(1,e/ms);prog[to-1]=d3.easeCubicInOut(u);if(u>=1){t.stop();fly=null;timer=setTimeout(()=>{show(true);saluda()},still?0:500)}draw()});then&&then()};
  if(start&&!still){go(start,1600);setTimeout(run,1700)}else run()},still?0:700);
}
/* ---------- panel ---------- */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const dist=(a,b)=>d3.geoDistance(ALL[a].at,ALL[b].at)*6371,num=k=>(Math.round(k/10)*10).toLocaleString('es-ES',{useGrouping:'always'});
let install=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();install=e;if(st.n<0)side()});
const foot=()=>`<div class="foot"><span>${PRUEBA?'Modo prueba, sin candados':EJEMPLO?'Preguntas de ejemplo':''}</span>${st.n<0?(install?'<button id="inst">Instalar en el móvil</button>':''):'<button id="again">Empezar de nuevo</button>'}</div>`;
const page=(h,sub,body)=>{$('txt').innerHTML=`<h1>${esc(h)}</h1>${sub?`<p class="w1">${esc(sub)}</p>`:''}${body}${foot()}`;
 const a=$('again');if(a)a.onclick=()=>{if(!a.dataset.sure){a.dataset.sure=1;a.textContent='¿Seguro? Pulsa otra vez';return}clearTimeout(timer);st={n:-1,fase:0,vis:0};won=false;box=true;view=0;fly=null;prog.fill(0);save();limits();$('art').classList.remove('open');setArt('gift');side();show(true);go(all(),0);saluda()};
 const b=$('inst');if(b)b.onclick=()=>{install.prompt();install=null;b.remove()};$('side').scrollTop=0};
const btn=t=>`<button class="go" id="go">${t}</button>`;
/* ---------- candado y cuenta atrás ---------- */
const dia=i=>new Date(PARADAS[i].abre).toLocaleDateString('es-ES',{day:'numeric',month:'long',timeZone:'Europe/Madrid'});
const CANDADO='<svg viewBox="0 0 64 76" aria-hidden="true"><path class="arco" d="M16,40V24a16,16 0 0 1 32,0V40" fill="none" stroke="#8a97b5" stroke-width="9"/><path class="arco" d="M16,40V24a16,16 0 0 1 16,-16" fill="none" stroke="#d5dcea" stroke-width="9"/><rect x="5" y="34" width="54" height="40" rx="8" fill="#ffc02e"/><path d="M36,34H51a8,8 0 0 1 8,8V66a8,8 0 0 1 -8,8H36Z" fill="#d99a1c"/><path d="M32,45a6,6 0 0 1 3.500,10.800L38,65H26l2.500,-9.200A6,6 0 0 1 32,45Z" fill="#0e1730"/></svg>';
let tic=0;
const puerta=(i,t)=>cerrada(i)?`<button class="cuenta" id="cuenta" aria-label="Parada ${i+1} cerrada hasta el ${dia(i)}">${CANDADO}<span class="cab">La parada ${i+1} se abre el <strong>${dia(i)}</strong></span><span class="t">${['días','horas','min','seg'].map(u=>`<span><b>0</b><i>${u}</i></span>`).join('')}</span></button>`:btn(t);
function paso(i,f){clearInterval(tic);const c=$('cuenta');
 if(!c){$('go').onclick=async()=>{await Promise.race([enHora,new Promise(r=>setTimeout(r,1500))]);if(cerrada(i)){side();di(DICE.espera,'mal')}else f()};return}
 const d=c.querySelectorAll('.t b'),pinta=()=>{if(!cerrada(i)){clearInterval(tic);side();di(DICE.abre,'bien');return}
  const s=Math.ceil((Date.parse(PARADAS[i].abre)-ahora())/1000);[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach((v,k)=>{d[k].textContent=k?String(v).padStart(2,'0'):v;if(!k)d[0].nextSibling.textContent=v===1?'día':'días'})};
 pinta();tic=setInterval(pinta,500);c.onclick=()=>{c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');di(DICE.espera,'mal')};
}
addEventListener('visibilitychange',()=>{if(!document.hidden)reloj()});
function side(){tries=0;clearInterval(tic);
 $('steps').innerHTML=PARADAS.map((s,i)=>`<li class="${i<st.n?'ok':cerrada(i)?'':'on'}" aria-label="Parada ${i+1}, ${dia(i)}${i<st.n?', superada':cerrada(i)?', cerrada':', abierta'}"><b>${i<st.n?'✓':dia(i).split(' ')[0]}</b><i>ene</i></li>`).join('')+(secret()?'<li class="new" aria-label="Parada secreta"><b>★</b></li>':'');
 if(st.n<0){page('Seis paradas y un regalo','',`<p>Hay un regalo escondido para ti. Para saber dónde está, recorre el mapa: en cada parada te espera una pregunta y, si aciertas, sigues el viaje.</p><p>Del 1 al 6 de enero se abre una parada cada día.</p>`+puerta(0,'Empezar el viaje'));
  paso(0,()=>{st.n=0;view=0;box=false;save();show(false);side();di(DICE.viaje,'bien');setTimeout(()=>{setArt(ALL[0].art);go(at(0),2600);timer=setTimeout(()=>{show(true);saluda()},still?0:3000)},still?0:700)});return}
 if(box){
  if(st.fase===0){let t=0;for(let i=1;i<N;i++)t+=dist(i-1,i);page('Fin del trayecto','',`<p>Has viajado unos ${num(t)} km en línea recta y has acertado las seis preguntas. Solo falta abrir la caja.</p>`+btn('Abrir la caja'));
   $('go').onclick=()=>{st.fase=1;save();setArt('gift');show(true);$('art').classList.add('open');saluda();setTimeout(side,still?0:900)}}
  else if(st.fase===1){page('Queda una parada','',`<p>No estaba en el mapa. Está a unos ${num(dist(N-1,N))} km de aquí y es donde te espera tu regalo.</p>`+btn('Volar a la parada secreta'));
   $('go').onclick=()=>{preload(SECRETA.art);preload('final');st.fase=2;save();side();travel(N,still?1:5200)}}
  else if(st.fase===2){page(SECRETA.name,SECRETA.place,`<p class="q">Has llegado a la parada secreta.</p>`+btn('Ver dónde está el regalo'));
   $('go').onclick=()=>{if(fly)return;st.fase=3;save();side();clearTimeout(timer);show(false);setTimeout(()=>{setArt('final');show(true);saluda()},still?0:800)}}
  else page(FINAL.titulo,'',`<p class="secret">${esc(FINAL.texto)}</p>`);
  return}
 const s=PARADAS[view],done=view<st.n;
 if(done){page(s.name,s.place,won?`<p class="q">${esc(s.win)}</p>`+(st.n===N?btn('Ver el final'):puerta(st.n,'Viajar a la siguiente parada')):`<p class="q">${esc(s.q)}</p><p>Tu respuesta: ${esc(s.opts?s.opts[s.ok]:s.accept[0])}</p>`+btn(st.n===N?'Volver al regalo':pend()?'Volver a la última parada':'Volver a la parada '+(st.n+1)));
  if(won&&st.n<N){paso(st.n,()=>{if(fly)return;clearTimeout(timer);won=false;view=st.n;side();travel(view,[0,2400,2800,4200,2400,1900][view])});return}
  $('go').onclick=()=>{if(fly)return;clearTimeout(timer);if(st.n===N){won=false;box=true;show(false);side();setTimeout(()=>{setArt(secret()?ultima():'gift');$('art').classList.toggle('open',st.fase===1);go(all(),1400);timer=setTimeout(()=>{show(true);saluda()},still?0:1900)},still?0:700)}
   else visit(pend()?st.n-1:st.n)};return}
 page(label(view),s.antes===s.place?'Chequia':s.place,`<p class="q">${esc(s.q)}</p>`+(s.opts?`<div class="opts">${s.opts.map((o,i)=>`<button data-i="${i}"><b>${'ABCDEF'[i]}</b>${esc(o)}</button>`).join('')}</div>`:`<form id="f"><input id="ans" aria-label="Tu respuesta" placeholder="Escribe tu respuesta" autocomplete="off"><button class="go">Comprobar</button></form>`)+`<p id="msg" hidden></p>`);
 const bad=el=>{const m=$('msg');m.hidden=false;di(DICE.fallo,'mal');m.textContent=(tries++?'Tampoco. ':'Casi. ')+'Pista: '+s.hint;m.scrollIntoView({block:'nearest'});el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')},
  good=()=>{di(DICE.acierto[st.n%DICE.acierto.length],'bien');st.n++;won=true;save();side();draw();if(st.n<N)preload(ALL[st.n].art);const g=$('go');if(g)g.focus({preventScroll:true});else setTimeout(()=>{if(won&&pend()&&cerrada(st.n))di(DICE.manana,'hola')},3200)};
 if(s.opts)document.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{if(+b.dataset.i===s.ok)good();else{bad(b);b.classList.add('no');b.disabled=true}});
 else $('f').onsubmit=e=>{e.preventDefault();const v=norm($('ans').value);if(v)s.accept.some(a=>norm(a)===v)?good():bad($('ans'))};
}
function visit(i){clearTimeout(timer);won=pend()&&i===st.n-1;box=i===N;view=Math.min(i,N-1);show(false);side();setTimeout(()=>{setArt(i===N?ultima():ALL[i].art);go(at(i),1400);timer=setTimeout(()=>{show(true);saluda()},still?0:1800)},still||!artOn?0:700)}
pin.forEach((g,i)=>{const f=()=>{if(fly)return;if(st.n<0){const g=$('go');return g?g.click():di(DICE.espera,'mal')}visit(i)};g.onclick=f;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}});
/* ---------- arranque ---------- */
for(let i=0;i<Math.min(st.vis,N-1);i++)prog[i]=1;if(secret())prog[N-1]=1;
limits();setArt(box?(secret()?ultima():'gift'):ALL[view].art);if(box&&st.fase===1)$('art').classList.add('open');side();
const ro=new ResizeObserver(()=>{if(!fly)go(box?(secret()?at(N):all()):at(view),0)});ro.observe(stage);
draw();show(true);saluda();
enHora.then(()=>{if(Math.abs(desfase)>5000&&!fly&&(st.n<0||won))side()});
/* funciona sin conexión cuando se instala desde su propia web */
try{if('serviceWorker'in navigator&&/github\.io$|^localhost$/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
}
