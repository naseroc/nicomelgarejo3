/* El caracol del inicio: WebGL sin librerías. Con D=0 es el dibujo plano de la marca; con D=1 toma volumen.
   El caparazón es una espiral logarítmica que crece al doble en cada vuelta. */
import { TAU, clamp, quieto as still } from './comun.js';

const $ = (s) => document.querySelector(s);
const cv=$('#gl'),dim=$('#dim');let D=0,Dto=0,yaw=0,pitch=0,yawTo=0,glOK=false,glSeen=true,draw=()=>{};
{
const gl=cv.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:true});
if(gl){
 const v=[],ix=[]; // pos3 nor3 lift ink kind
 const ring=(P,seg,close)=>{const b=v.length/9;P.forEach(r=>r.forEach(q=>v.push(...q)));for(let i=0;i<P.length-1;i++)for(let j=0;j<seg;j++){const a=b+i*(seg+1)+j,c=a+seg+1;ix.push(a,c,a+1,a+1,c,c+1)}};
 /* caparazón: espiral logarítmica, razón 2 por vuelta */
 const g=Math.LN2/TAU,k=1/3,R=.98,C=[-.02,1.2],end=-1.95,turns=4.2,S=30,M=460,shell=[];
 for(let i=0;i<=M;i++){const f=-turns*TAU*(1-i/M),r=R*Math.exp(g*f),an=end-f,tip=clamp((M-i)/14,0,1),rho=k*r*Math.sqrt(1-(1-tip)**2)+.0005,ux=Math.cos(an),uy=Math.sin(an),row=[];
  for(let j=0;j<=S;j++){const th=j/S*TAU,c=Math.cos(th),s=Math.sin(th);row.push([C[0]+ux*(r+rho*c),C[1]+uy*(r+rho*c),rho*s,i===M?uy:ux*c,i===M?-ux:uy*c,i===M?0:s,(R-r)*.72,s>-.25&&f<-.02?rho*(1+c)/Math.min(1,r*1.6+.25):9,0])}
  shell.push(row)}
 ring(shell,S);
 /* cuerpo: tubo a lo largo de una curva */
 const tube=(K,kind,seg,zq,n)=>{const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3),P=[],G=K.length-1;
  for(let i=0;i<=n;i++){const q=i/n*G,j=Math.min(Math.floor(q),G-1),t=q-j,o=[0,1,2,3].map(z=>K[clamp(j-1+z,0,G)]);P.push([0,1,2,3].map(z=>cr(o[0][z],o[1][z],o[2][z],o[3][z],t)))}
  ring(P.map((p,i)=>{const a=P[Math.max(i-1,0)],b=P[Math.min(i+1,n)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,r=Math.max(p[3],.0005);return Array.from({length:seg+1},(_,j)=>{const h=j/seg*TAU,c=Math.cos(h),s=Math.sin(h);const E=i===0?-1:i===n?1:0,dr=b[3]-a[3],m=Math.hypot(l,dr),A=l/m,B=-dr/m;return[p[0]+nx*r*c,p[1]+ny*r*c,p[2]+zq*r*s,E?E*dx/l:nx*c*A+dx/l*B,E?E*dy/l:ny*c*A+dy/l*B,E?0:s*A,0,9,kind]})}),seg)};
 const z=-.45;
 tube([[-1.72,.04,z,.0],[-1.5,.075,z,.06],[-.9,.13,z,.12],[0,.17,z,.165],[.9,.18,z,.175],[1.42,.3,z,.215],[1.68,.68,z,.245],[1.76,1.12,z,.265],[1.79,1.46,z,.283],[1.793,1.58,z,.268],[1.795,1.67,z,.228],[1.797,1.735,z,.165],[1.798,1.772,z,.09],[1.8,1.785,z,.0]],1,24,1.1,150);
 for(const s of[-1,1]){const q=z+s*.13;tube([[s>0?1.71:1.88,1.66,q,.03],[s>0?1.69:1.92,1.95,q,.032],[s>0?1.7:2.02,2.2,q,.036],[s>0?1.7:2.03,2.24,q,.0]],2,10,1,16);
  for(const x of[1.73,1.9]){const Z=z+s*.3,r=.034;tube([[x,1.5-r,Z,0],[x,1.5-r*.6,Z,r*.8],[x,1.5,Z,r],[x,1.5+r*.6,Z,r*.8],[x,1.5+r,Z,0]],2,10,.6,10)}
  tube([[1.71,1.37,z+s*.3,0],[1.75,1.335,z+s*.315,.017],[1.82,1.32,z+s*.32,.019],[1.89,1.335,z+s*.315,.017],[1.93,1.37,z+s*.3,0]],2,8,1,18)}
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 const pr=gl.createProgram();
 try{
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,`attribute vec3 p,n;attribute vec3 a;uniform vec4 R;uniform vec4 V;uniform float D,O;varying vec3 N;varying vec2 A;varying float K;
 void main(){vec3 q=p+vec3(0.,0.,a.x*D);float w=1.+.16*sin(q.x*9.+q.y*7.);if(O>0.)q+=n*O*w*(a.z>1.5?.0:1.);
 q.x-=.12;q=vec3(R.x*q.x+R.y*q.z,q.y,-R.y*q.x+R.x*q.z);vec3 m=vec3(R.x*n.x+R.y*n.z,n.y,-R.y*n.x+R.x*n.z);
 q=vec3(q.x,R.z*q.y-R.w*q.z,R.w*q.y+R.z*q.z);m=vec3(m.x,R.z*m.y-R.w*m.z,R.w*m.y+R.z*m.z);N=m;A=a.yz;K=q.y;
 gl_Position=vec4(q.x*V.x,q.y*V.y+V.z,-q.z*.2,1.);}`));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;uniform float D,O;varying vec3 N;varying vec2 A;varying float K;
 void main(){vec3 ink=vec3(.11);if(O>0.||A.y>1.5){gl_FragColor=vec4(ink,1.);return;}
 float l=dot(normalize(N),normalize(vec3(-.45,.75,.6)));vec3 b=A.y<.5?vec3(.761,.573,1.):vec3(1.,.875,.996),d=A.y<.5?vec3(.5,.29,.86):vec3(.86,.69,.93),h=A.y<.5?vec3(.86,.75,1.):vec3(1.);
 vec3 c=mix(b,d,D*(1.-smoothstep(.02,.06,l)));c=mix(c,h,D*smoothstep(.93,.95,l));
 c=mix(ink,c,smoothstep(.052,.064,A.x));gl_FragColor=vec4(c,1.);}`));
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);
 [['p',0],['n',12],['a',24]].forEach(([s,o])=>{const l=gl.getAttribLocation(pr,s);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,3,gl.FLOAT,false,36,o)});
 const U=s=>gl.getUniformLocation(pr,s),uR=U('R'),uV=U('V'),uD=U('D'),uO=U('O');gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);
 draw=()=>{const d=Math.min(devicePixelRatio||1,2),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(!w)return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const e=D*D*(3-2*D),y=yaw-.62*e,p=pitch+.2*e,sc=2/4.02,asp=w/h;gl.uniform4f(uR,Math.cos(y),Math.sin(y),Math.cos(p),Math.sin(p));gl.uniform4f(uV,sc*.96,sc*.96*asp,-.8,0);gl.uniform1f(uD,e);
  gl.uniform1f(uO,0);gl.cullFace(FRONT);gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0);
  gl.uniform1f(uO,.05);gl.cullFace(BACK);gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0)};
 const FRONT=gl.FRONT,BACK=gl.BACK;glOK=true;
 cv.addEventListener('webglcontextlost',()=>{glOK=false;plano()});
 }catch(e){console.error(e)}
}
function plano(){const c=$('#gl');if(!c)return;c.outerHTML=`<svg id="gl" viewBox="486 134 98 55" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Caracol dibujado a tinta" style="padding-bottom:52px">${$("#trazos-caracol").innerHTML}</svg>`;$('.dim').hidden=true;$('.soil p').textContent='En cada vuelta, el caparazón crece al doble. Esa regla dibuja una espiral logarítmica.'}
if(!glOK)plano();
}
let px=0,py=0,held=false,intro=0;
if(glOK){
 dim.oninput=()=>{intro=0;Dto=dim.value/100;yawTo=0;kick()};
 cv.onpointerdown=e=>{held=e.pointerType!=='touch';px=py=e.clientX;if(held)cv.setPointerCapture(e.pointerId)};
 const turn=()=>{intro=0;if(Dto<.6){Dto=.85;dim.value=85}};
 cv.onpointermove=e=>{if(e.pointerType==='touch'&&e.isPrimary&&Math.abs(e.clientX-py)>8)held=true;if(!held)return;turn();yawTo+=(e.clientX-px)*.009;px=e.clientX;kick()};
 cv.onpointerup=cv.onpointercancel=()=>{held=false};
 cv.tabIndex=0;cv.onkeydown=e=>{const d={ArrowLeft:-.3,ArrowRight:.3}[e.key];if(!d)return;e.preventDefault();turn();yawTo+=d;kick()};
 dim.onfocus=()=>{if(intro){intro=0;Dto=dim.value/100}};
 if(still.matches){D=Dto=.75;dim.value=75}else intro=performance.now()+1100;
}
/* El reloj se detiene cuando nada se mueve. */
let raf=0,last=0;
function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
function tick(n){raf=0;const dt=Math.min(n-last,50)/1000;last=n;let go=false;
 if(!glOK)return;
 if(intro&&n>intro){Dto=.8;intro=0}
 if(intro)go=true;
 if(glSeen){const a=still.matches?1:1-Math.exp(-dt*3.2),dD=Dto-D,dy=yawTo-yaw;if(Math.abs(dD)>.001||Math.abs(dy)>.001){D+=dD*a;yaw+=dy*(still.matches?1:1-Math.exp(-dt*9));if(!held&&document.activeElement!==dim)dim.value=D*100;draw();go=true}}
 if(go)kick()}
if(glOK){new ResizeObserver(()=>draw()).observe(cv);new IntersectionObserver(es=>{glSeen=es.at(-1).isIntersecting;kick()}).observe(cv);kick()}
