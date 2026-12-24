/* La línea de los seis temas: una sola curva que cambia de forma, con el caracol caminando sobre ella.
   Los textos están en Temas.astro; aquí solo se dibuja. */
import { TAU, clamp, mix, quieto as still, num } from './comun.js';

const $ = (s) => document.querySelector(s);
/* ---------- Temas ---------- */
const N=420, SVG='http://www.w3.org/2000/svg';
const svg=$('#path'), ln=$('#ln'), sn=$('#sn'), deco=$('#deco'), over=$('#over'), walk=$('#walk');
let W=1000,H=400,tema=0,u=.18,pts=[],from=null,to=[],t0=0,autoT=0,auto=!still.matches,seen=false;
const step=(x,n)=>{const k=x*n,i=Math.floor(k),f=k-i,s=clamp((f-.72)/.28,0,1);return (i+s*s*(3-2*s))/n};
const land=x=>.16+1.55*(x-.7)**2+.13*Math.cos(x*13.5+.35);
/* cada forma entrega puntos en px; y crece hacia abajo */
const F=[
 t=>[t,.1+.74*(1-(2*t-1)**2)],
 t=>[t,.47+.4*Math.exp(-2.6*t)*Math.cos(t*TAU*4.5)],
 null,
 t=>[t,land(t)],
 t=>[t,.1+.68*step(clamp((t-.04)/.94,0,.9999),5)],
 t=>[t,.44+.2*Math.sin(Math.min(t,.8)*9.2+.5)*(1-.2*t)+.28*(t-.35)],
 t=>bez(t),
];
/* LaTeX: una curva de Bézier cúbica, la misma que dibuja \\draw en TikZ */
function bez(t){const m=1-t,c=[m**3,3*m*m*t,3*m*t*t,t**3],P=BZ;return[0,1].map(k=>c.reduce((a,w,i)=>a+w*P[i][k],0))}
const BZ=[[0,.25],[.25,1.125],[.625,0],[1,.625]];
const PX=()=>Math.max(W*.05,24), X=x=>PX()+x*(W-2*PX()), Y=y=>H-26-y*(H-100);
const loops=()=>{const R=Math.min(H*.27,(W-2*PX())/10.4),a=X(0),b=X(1),g=(b-a)/4;return{R,c:[0,1,2,3].map(i=>a+g*(i+.5)),a,b}};
function shape(k){
 const out=[];
 if(k!==2){for(let i=0;i<=N;i++){const[x,y]=F[k](i/N);out.push([X(x),Y(y)])}return out}
 const{R,c,a,b}=loops(),y0=Y(.04),flat=b-a,L=flat+4*TAU*R;
 for(let i=0;i<=N;i++){let s=i/N*L,x=a,done=0;
  for(const cx of c){const d=cx-x; if(s<=d){x+=s;done=1;break} s-=d;x=cx; if(s<TAU*R){const q=s/R;out.push([cx+R*Math.sin(q),y0-R+R*Math.cos(q)]);done=2;break} s-=TAU*R}
  if(done===2)continue; if(!done)x+=s; out.push([Math.min(x,b),y0])}
 return out}
const ADDIE=['Análisis','Diseño','Desarrollo','Implementación','Evaluación'], VIAJE=['Curiosidad','Primer intento','Frustración','Apoyo','Lo entendí'];
const el=(n,a,p)=>{const e=document.createElementNS(SVG,n);for(const k in a)e.setAttribute(k,a[k]);p.append(e);return e};
let best=0;
function decorate(){
 deco.replaceChildren();over.replaceChildren();
 const V='#6633cc',arg=f=>{let b=0;to.forEach((p,i)=>{if(f(p,to[b]))b=i});return b};
 if(tema===0){best=arg((p,q)=>p[1]<q[1]);const[x,y]=to[best],w=Math.min(W*.13,150);el('line',{x1:x-w,x2:x+w,y1:y,y2:y,stroke:V,'stroke-width':10,'stroke-linecap':'round'},deco)}
 if(tema===1){let d='';const up=[],dn=[];for(let i=0;i<=60;i++){const t=i/60,a=.4*Math.exp(-2.6*t);up.push([X(t),Y(.47+a)]);dn.unshift([X(t),Y(.47-a)])}d='M'+up.concat(dn).map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')+'Z';el('path',{d,fill:'#efe8fb',stroke:V,'stroke-width':4,'stroke-linejoin':'round'},deco)}
 if(tema===2){const{R,c}=loops(),y=Y(.04)-R;c.forEach((x,i)=>{if(i===1)el('circle',{cx:x,cy:y,r:R,fill:V},deco);const T=el('text',{x,y:y+R*.1,'text-anchor':'middle',style:`font-size:${Math.max(13,R*.36)}px;fill:${i===1?'#fff':'#1c1c1c'}`},over);T.textContent='ABCD'[i]+') '+['−21','−13','15','21'][i]})}
 if(tema===3){best=arg((p,q)=>p[1]>q[1]);el('circle',{cx:to[best][0],cy:to[best][1],r:17,fill:V},over)}
 if(tema===4){const x0=X(.04+.94*3/5),y=Y(.1+.68*3/5),w=(X(1)-X(0))*.94/5*.72;el('rect',{x:x0,y,width:w,height:H-y+4,fill:V},deco)}
 if(tema===6){const q=BZ.map(([x,y])=>[X(x),clamp(Y(y),12,H-12)]);for(const[a,b]of[[0,1],[3,2]])el('line',{x1:q[a][0],y1:q[a][1],x2:q[b][0],y2:q[b][1],stroke:V,'stroke-width':4},deco);for(const i of[1,2])el('circle',{cx:q[i][0],cy:q[i][1],r:12,fill:V},deco)}
 if(tema===5){best=arg((p,q)=>p[0]>X(.25)&&(p[1]>q[1]||q[0]<=X(.25))&&p[0]<X(.8));el('circle',{cx:to[best][0],cy:to[best][1],r:17,fill:V},over)}
}
function read(){
 const k=$('#rk'),v=$('#rv');let a='',b='';
 if(tema===0){a='Pendiente';b=num(2.96*(1-2*u)*(H-100)/(W-2*PX()))}
 if(tema===1){a='Energía que queda';b=Math.round(100*Math.exp(-5.2*u))+' %'}
 if(tema===2){const{c,R}=loops(),x=at(u)[0],i=c.reduce((m,cx,j)=>Math.abs(cx-x)<Math.abs(c[m]-x)?j:m,0);a='Alternativa '+'ABCD'[i];b=['Restó antes','Correcta','Perdió un signo','Dos errores'][i]}
 if(tema===3){a='Error';b=num(land(u)-land(best/N)+.02,2)}
 if(tema===4){a='Etapa';b=ADDIE[clamp(Math.floor((u-.04)/.94*5),0,4)]}
 if(tema===6){const p=bez(u);a='Punto de la curva';b=`(${num(p[0]*8)}; ${num(p[1]*4)})`}
 if(tema===5){a='Momento';b=VIAJE[clamp(Math.floor(u*5),0,4)]}
 k.textContent=a;v.textContent=b;walk.setAttribute('aria-valuetext',a+': '+b)}
const at=q=>{const i=clamp(q,0,1)*N,j=Math.min(Math.floor(i),N-1),f=i-j;return[mix(pts[j][0],pts[j+1][0],f),mix(pts[j][1],pts[j+1][1],f)]};
function place(){
 ln.setAttribute('d','M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L'));
 const q=clamp(u,.012,.988),[x,y]=at(q),A=at(q-.012),B=at(q+.012),g=Math.atan2(B[1]-A[1],B[0]-A[0])*180/Math.PI,s=clamp(W/1000,tema===2?.4:.62,1.15);
 sn.setAttribute('transform',`translate(${x.toFixed(1)} ${(y).toFixed(1)}) rotate(${g.toFixed(1)}) scale(${s})`);read()}
function setTema(k,anim=true){
 tema=k;[...$('#tabs').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
 document.querySelectorAll('#tx>div').forEach((d,i)=>{d.hidden=i!==k});
 to=shape(k);if(anim&&!still.matches&&pts.length){from=pts.map(p=>p.slice());t0=performance.now();deco.replaceChildren();over.replaceChildren()}else{from=null;pts=to;decorate();place()}
 kick()}
[...$('#tabs').children].forEach((b,i)=>{b.onclick=()=>setTema(i)});
walk.oninput=()=>{auto=false;u=walk.value/1000;place()};
walk.onfocus=()=>{auto=false};still.addEventListener('change',()=>{if(still.matches)auto=false});
let drag=false,x0=0;const toU=e=>{const x=e.clientX-svg.getBoundingClientRect().left;let b=0,d=1e9;pts.forEach((p,i)=>{const q=Math.abs(p[0]-x)+Math.abs(i/N-u)*60;if(q<d){d=q;b=i}});u=b/N;walk.value=u*1000;place()};
svg.onpointerdown=e=>{x0=e.clientX;auto=false;if(e.pointerType==='touch'){drag=false;return}drag=true;svg.setPointerCapture(e.pointerId);toU(e)};svg.onpointermove=e=>{if(e.pointerType==='touch'&&Math.abs(e.clientX-x0)>8)drag=true;if(drag)toU(e)};svg.onpointerup=svg.onpointercancel=()=>drag=false;
const roL=new ResizeObserver(()=>{W=svg.clientWidth;H=svg.clientHeight;from=null;to=pts=shape(tema);decorate();place()});

/* El reloj se detiene cuando nada se mueve. */
let raf=0,last=0;
function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
function tick(n){raf=0;const dt=Math.min(n-last,50)/1000;last=n;let go=false;
 if(from){const q=clamp((n-t0)/900,0,1),e=q<.5?4*q**3:1-(-2*q+2)**3/2;pts=to.map((p,i)=>[mix(from[i][0],p[0],e),mix(from[i][1],p[1],e)]);if(q===1){from=null;pts=to;decorate()}place();go=true}
 else if(auto&&seen){if((autoT+=dt)>4.5)auto=false;u+=dt*.028;if(u>.99)u=.01;walk.value=u*1000;place();go=true}
 if(go)kick()}
new IntersectionObserver(es=>{seen=es.at(-1).isIntersecting;kick()}).observe(svg);
W=svg.clientWidth;H=svg.clientHeight;setTema(0,false);roL.observe(svg);
