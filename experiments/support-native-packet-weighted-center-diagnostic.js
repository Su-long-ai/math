'use strict';const gg=(a,b)=>b?gg(b,a%b):a<0n?-a:a,rat=(a,b)=>{if(!b)throw Error('zero');let d=gg(a,b);if(b<0n)d=-d;return[a/d,b/d]},mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),f=x=>x**3n,Q=(a,b)=>a*a+a*b+b*b;
function phi(x,y,u,v){return rat((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x))}
const cube=(e,c)=>[...e,...c],bit=i=>1<<i,third=(a,b)=>3-a-b;
const face=(u,a,b,h)=>{const z=bit(third(a,b))*h;return phi(u[z],u[z+bit(a)],u[z+bit(b)],u[z+bit(a)+bit(b)]);};
const V=(u,a,b,c)=>div(mul(face(u,a,c,0),face(u,a,c,1)),mul(face(u,a,b,0),face(u,a,b,1)));

const rev=e=>[e[1],e[0],e[3],e[2]],tr=e=>[e[0],e[2],e[1],e[3]],Vh=(e,g)=>V(cube(e,g),0,1,2),mix=(e,g)=>mul(div(Vh(e,g),Vh(rev(e),rev(g))),div(Vh(tr(e),tr(g)),Vh(rev(tr(e)),rev(tr(g))))),q=503n;
const raw=[[1,50,33,43],[2,26,3,20],[4,30,19,22],[5,74,54,62],[7,228,91,223],[8,261,202,212],[9,67,31,64],[12,191,101,181],[13,44,24,40],[14,92,35,90],[15,213,87,208],[16,725,454,660],[18,134,59,130],[21,890,168,888],[23,72,53,61],[25,57,37,52],[27,729,342,703],[29,190,76,186],[32,250,171,220],[39,739,214,733],[41,347,272,279],[42,401,307,329],[45,107,75,96],[46,218,139,198],[56,77,48,80],[65,296,11,297],[68,869,192,866],[71,417,227,394],[79,93,58,103],[81,120,73,123],[99,170,69,177],[131,645,244,635],[141,368,235,341],[144,149,38,184],[148,821,403,789],[155,690,389,649],[165,443,310,395],[189,344,166,350],[221,666,452,598],[263,302,233,321],[288,885,136,894],[323,415,126,469],[334,456,292,475]];const t=9557n;

const ok=(s,m)=>{if(!s)throw Error(m)};
const mod=x=>(x%q+q)%q,qp=x=>Number(mod(x)),Nq=Number(q), m=a=>((a%Nq)+Nq)%Nq;
const primeMask=raw.flat().map(z=>Math.min(qp(BigInt(z)),qp(-BigInt(z))));
ok(!primeMask.includes(0)&&new Set(primeMask).size===primeMask.length,'all raw slots natively isolated also up to sign');
const rows=raw.map(([a,b,c,d])=>[a,c,d,b].map(BigInt));
ok(t%q===0n&&t>0&&rows.every(([x,y,u,v])=>f(x)-f(y)-f(u)+f(v)===t),'one exact common p|t level, every actual row');
const scores=rows.map(a=>a.map(f));
const scoreMask=scores.flat().map(z=>Math.min(qp(z),qp(-z)));
ok(!scoreMask.includes(0)&&new Set(scoreMask).size===scoreMask.length,'all literal cubic scores isolated up to sign too');
function liveframe(e,g){const [x,y,z,w]=e,[a,b,c,d]=g;const face=(x,y,u,v)=>[x-y,u-v,(x-y)-(u-v),f(x)-f(y),f(u)-f(v),f(u)-f(x),(x-y)*Q(u,v)-(u-v)*Q(x,y),(u-x)*Q(v,y)-(v-y)*Q(u,x)].every(s=>s%q!==0n);return (f(x)-f(y)-f(a)+f(b))%q!==0n && face(x,y,z,w)&&face(a,b,c,d)&&face(x,y,a,b)&&face(z,w,c,d);}
const unit=r=>mod(r[0])&&mod(r[1]);
const adj=rows.map((e,i)=>rows.map((g,j)=>{
 if(i===j||![[e,g],[rev(e),rev(g)],[tr(e),tr(g)],[rev(tr(e)),rev(tr(g))]].every(([a,b])=>liveframe(a,b)))return null;
 let ws=[Vh(e,g),Vh(rev(e),rev(g)),Vh(tr(e),tr(g)),Vh(rev(tr(e)),rev(tr(g)))];
 return ws.every(unit)?mix(e,g):null;
}));

const P=x=>m(x**3);const Qfield=(x,y)=>m(x*x+x*y+y*y);
function port(x,y,a,b){
 const j=m(x-y),r=m(a-b),rg=m(a-x),sg=m(b-y),G=m(P(x)-P(y)),D=m(P(a)-P(b));
 if([j,r,rg,sg,G,D,m(j-r),m(G-D)].some(x=>!x))return null;
 const u=m((P(a)-P(x))*m(j*j*Qfield(a,b)-G*r)),v=m(m(j*G)*m(rg*Qfield(b,y)-sg*Qfield(a,x)));
 if(!u||!v)return null;
 return {z:fdiv(r*m(G-D),j-r),th:fdiv(u,v),a,b};
}
function choose(center,outer,portTag){
 for(const a of outer.slice(0,2))for(const b of outer.slice(2)){
   const F=port(center[0],center[2+portTag],a,b);if(F)return F;
 }
}


function mpow(a,e){let y=1;for(;e;e>>=1,a=m(a*a))if(e&1)y=m(y*a);return y;}
const fdiv=(a,b)=>{ok(m(b),'finite division unit');return m(m(a)*mpow(m(b),Nq-2));};
const modRat=z=>fdiv(qp(z[0]),qp(z[1])), ro=(e,F)=>rat(scores[F][0]-scores[e][0],scores[F][3]-scores[e][3]);
function Z(E,F,E0,F0){
 const z=div(mul(adj[E][F],adj[E0][F0]),mul(adj[E][F0],adj[E0][F]));
 const o=div(mul(ro(E,F),ro(E0,F0)),mul(ro(E,F0),ro(E0,F))),t=mul(o,o);
 ok(z[0]===t[0]&&z[1]===t[1]&&unit(z),'complete true recut word exact gauge relation');
 return modRat(z);
}
const ambient=raw.flat(), native=rows.map(([x,y,u,v])=>[x,v,y,u].map(Number));
const g=r=>m(P(r[0])-P(r[2])),N=new Int32Array(Nq);
for(const x of ambient)for(const y of ambient)if(x!==y)N[m(P(x)-P(y))]++;
const bucket=new Map;
for(let j=0;j<native.length;j++){
 const H=2**Math.floor(Math.log2(N[g(native[j])]));
 let l=bucket.get(H)??[];if(!l.some(i=>g(native[i])===g(native[j])))l.push(j);bucket.set(H,l);
}
function wordsAll(C,d,R){
 let good=true,count=0;const a=new Set();
 function step(first,depth,v){
   if(!depth){const k=v.join(',');if(a.has(k))good=false;a.add(k);count++;return;}
   for(let i=first;i<C.length;i++)step(i,depth-1,v.map((z,j)=>m(z*C[i][j])));
 }
 step(0,d,Array.from({length:R},()=>1));return {good,count};
}
let best;
search:for(const [H,poolB] of [...bucket].sort((x,y)=>y[1].length-x[1].length)){
 if(poolB.length<10)continue;
 for(let E0=0;E0<rows.length;E0++)for(let F0=0;F0<rows.length;F0++){
  if(!adj[E0][F0])continue;
  const rc=rows.map((_,i)=>i).filter(i=>![E0,F0].includes(i)&&adj[i][F0]);
  for(let a=0;a<rc.length;a++)for(let b=0;b<a;b++)for(let c=0;c<b;c++){
   const ref=[rc[a],rc[b],rc[c]], B=poolB.filter(z=>adj[E0][z]&&ref.every(i=>adj[i][z])).slice(0,12);
   if(B.length<10)continue;
   const Code=B.map(F=>ref.map(E=>Z(E,F,E0,F0))),counts=[1,2,3,4].map(d=>wordsAll(Code,d,ref.length));
   if(!counts.every(z=>z.good))continue;
   best={H,B,ref,E0,F0,Code,counts};break search;
  }
 }
}
ok(best,'three actual native packet refs with book order4 capability');
const factors=[2,251],gen=Array.from({length:Nq-1},(_,i)=>i+1).find(a=>factors.every(d=>mpow(a,(Nq-1)/d)!==1)),log=new Int32Array(Nq);
for(let i=0,a=1;i<Nq-1;i++,a=m(a*gen))log[a]=i;
const B=best.B.map(i=>native[i]), Walk=new Map,K=B.length;
for(let r=0;r<K;r++)for(let s=0;s<K;s++)for(let u=0;u<K;u++){
  if(new Set([r,s,u]).size!==3)continue;
  const l=choose(B[r],B[s],0),h=choose(B[r],B[u],1);
  if(!l||!h)continue;
  const key=l.a+':'+h.a, L=Walk.get(key)??[];
  const rw=N[g(B[r])],sw=N[g(B[s])],uw=N[g(B[u])];
  L.push({r,s,u,Z:m(h.z-l.z),Q:fdiv(h.th,l.th),w:1/(rw*rw*sw*uw)});
  Walk.set(key,L);
}
let D0=0,Theta=0,words=0;
for(const a of Walk.values()){
 ok(new Set(a.map(v=>v.r)).size===a.length,'actual one center per unrefined physical boundary');
 ok(a.every(v=>v.s===a[0].s&&v.u===a[0].u),'native boundary really identifies old outer records');
 const u=a.reduce((z,v)=>z+v.w,0);Theta+=u*u;
 for(const v of a){D0+=v.w*v.w;words+=a.length-1;}
}
const centerParams=Array.from({length:36},(_,z)=>[3+8*z,5+12*z,9+22*z].map(v=>v%(Nq-1)));
const amp=(xi,h,weights)=>{
 let F=0,D=0;
 for(const a of Walk.values()){
  let re=0,im=0;
  for(const v of a){
   const [c,d]=weights[v.r],arg=2*Math.PI*(m(xi*v.Z)/Nq+((h*log[v.Q])%(Nq-1))/(Nq-1)),a=Math.cos(arg)*v.w,b=Math.sin(arg)*v.w;
   re+=a*c-b*d;im+=a*d+b*c;D+=(c*c+d*d)*v.w*v.w;
  }
  F+=re*re+im*im;
 }
 return {F,D,P:F-D};
};
const one=Array.from({length:K},()=>[1,0]),bank=Array.from({length:29},(_,i)=>i+1);
const oldExp=7;ok(oldExp%2&&oldExp%251,'predeclared primitive old character');
let pick;
for(const h of centerParams){
 const weights=best.Code.map(V=>{const a=2*Math.PI*(V.reduce((z,x,i)=>z+h[i]*log[x],0)%(Nq-1))/(Nq-1);return[Math.cos(a),Math.sin(a)];});
 const P=bank.map(xi=>amp(xi,oldExp,weights).P);
 const success=P.filter(z=>z>=0.2*Theta/(K*K)).length;
 if(!pick||pick.success<success)pick={success,h,weights,P};
}
ok(words>0&&pick.success>=5,'one fixed genuine packet center-mode works for several prescribed old nonprincipal frequencies');
const plus=pick.weights.map(([a,b])=>[0.75+0.25*a,0.25*b]),minus=pick.weights.map(([a,b])=>[0.75-0.25*a,-0.25*b]);
const nearly=(a,b)=>Math.abs(a-b)<=1e-11*(Math.abs(a)+Math.abs(b)+Theta);
ok(amp(0,0,plus).F>=Theta/4&&amp(0,0,minus).F>=Theta/4,'both static comparable-Re weights keep original neutral scale');
for(let j=0;j<bank.length;j++){
 const xi=bank[j],p1=amp(xi,oldExp,plus),p2=amp(xi,oldExp,minus),o=amp(xi,oldExp,one);
 ok(nearly(p1.P+p2.P-2*0.75**2*o.P,2*0.25**2*pick.P[j]),'literal polarized off-diagonal, cancels actual repeated center term exactly');
}
if(require.main===module)process.stdout.write(JSON.stringify({p:Nq,t:Number(t),K,stock:rows.length,H:best.H,realWordCount:words,packet:best.ref,base:[best.E0,best.F0],book:best.B,decodedUnorderedCounts:best.counts.map(x=>x.count),auxPacketExponents:pick.h,oldExp,oldBank:bank.length,success:pick.success,normalizedExcess:pick.P.map(x=>x/(Theta/K**2))})+'\n');
