// Same immutable actual C=220 fixture and native edge compiler as b976c505.
const P=[53,59,61,67,71,73,79,83,89,97,101,103], mod=(a,m)=>(a%m+m)%m;
function gcd(x,y){return y?gcd(y,x%y):x}
function inv(x,p){for(let i=1;i<p;i++)if(mod(x*i,p)===1)return i;throw Error("nonunit")}
const f=x=>x*x*x-111n*x, row=t=>{let u=BigInt(t),x=140n*u*u+118n*u+17n,y=140n*u*u+108n*u+17n,X=70n*u*u+59n*u+10n,Y=70n*u*u+19n*u-10n;return {t,x,y,X,Y,j:x-y,r:X-Y,G:f(x)-f(y),C:f(x)-f(y)-f(X)+f(Y)}};
const rows=Array.from({length:300},(_,i)=>row(i+1));
const vmod=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
const logs={};for(const p of P){let m=p*p,N=p*(p-1);for(let g=2;g<m;g++){if(g%p===0)continue;const a=new Map();let x=1;for(let i=0;i<N&&!a.has(x);i++,x=x*g%m)a.set(x,i);if(a.size===N){logs[p]={a,N};break}}}
const bankLCM=P.map(p=>logs[p].N).reduce((a,b)=>a/gcd(a,b)*b,1);
function edge(E,F,p){
 let {x,y,X,Y,j,r,G,C}=E,{x:u,y:v,X:U,Y:V,j:k,r:s}=F;
 if(C!==220n||F.C!==C||G===F.G||(G-F.G)%BigInt(p)!==0n)return;
 let g=x-u,h=y-v,c=X-U,d=Y-V,A=g-c,B=h-d,N=g*h-c*d, newC=f(x)-f(u)-f(X)+f(U), D= vmod(A*B,p);
 let I=C*(j-r)*k*s*(k-s)*(j*k-r*s);
 let bases=[x,y,X,Y,u,v,U,V].map(z=>vmod(z,p)).map(z=>Math.min(z,p-z));
 if(new Set(bases).size!==8||bases.includes(0)||!D||!vmod(I,p)||!vmod(newC*N,p))return;
 let port=mod(vmod(newC*N,p)*inv(D,p),p), ell=logs[p].a.get(vmod(I,p*p));
 if(ell%p===0)return; // nontrivial on the exclusive p-Sylow.
 return {p,F:F.t,t:G-F.G,I,port,ell,N:logs[p].N};
}
function pow(x,n,m){let z=1n;while(n>0n){if(n%2n)z=z*x%m;x=x*x%m;n/=2n}return z}
function inverse(x,m){let a=x,b=m,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a%b];[u,v]=[v,u-q*v]}return (u%m+m)%m}
const buckets=new Set(), graphs=rows.map(()=>new Map());
for(const E of rows)for(const F of rows){for(const p of P){let a=edge(E,F,p);if(!a)continue;let q=BigInt(p),v=q*q*q,g=pow((a.I%v+v)%v,q-1n,v);if(g===1n)continue;let gi=inverse(g,v),key=p+":"+(gi<g?gi:g);buckets.add(key);graphs[E.t-1].set(F.t-1,{...a,g,gi});break}}
const trueRoots=t=>[rows[t].x,rows[t].y,rows[t].X,rows[t].Y];
const trueP=(a,b)=>rows[a].j*rows[b].j-rows[a].r*rows[b].r;
function slope(a,p,source=true){let A=source?rows[a].j:rows[a].r,B=source?rows[a].r:rows[a].j;if(!vmod(B,p))return null;return vmod(A,p)*inv(vmod(B,p),p)%p}
let clusters=new Map();
let privateR=0,allRegular=0,examples=0,traces=0,finiteAliases=0,maxFibre=0,mx=0;
for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++){let vv=[...graphs[i].keys()].filter(f=>graphs[j].has(f));for(let m=0;m<vv.length;m++)for(let n=m+1;n<vv.length;n++){let x=vv[m],y=vv[n],qs=[graphs[i].get(x).p,graphs[i].get(y).p,graphs[j].get(x).p,graphs[j].get(y).p];if(new Set(qs).size!==4)continue;
let slots=[i,j,x,y].flatMap(t=>[rows[t].x,rows[t].y,rows[t].X,rows[t].Y]);if(new Set(slots).size!==16)continue;privateR++;
const what=(b,p)=>{let bot=vmod(trueP(i,x)*trueP(b,y),p);if(!bot)return null;return vmod(trueP(i,y)*trueP(b,x),p)*inv(bot,p)%p;};
if(qs.some(p=>[i,j].some(t=>slope(t,p)===null)||[x,y].some(t=>slope(t,p,false)===null)||slope(x,p,false)===slope(y,p,false)||slope(i,p)===slope(j,p)||[trueP(i,x),trueP(i,y),trueP(j,x),trueP(j,y)].some(t=>vmod(t,p)===0)))continue;
allRegular++;let key=[i,x,y].join(":");if(!clusters.has(key))clusters.set(key,{p:qs[0],q:qs[1],rr:[]});clusters.get(key).rr.push(j);
examples++;
}}


const small=n=>BigInt(n);
function norm(a,b){
 if(a===0n||b===0n)return null;
 let h=gcd(a<0n?-a:a,b<0n?-b:b);a/=h;b/=h;if(b<0n){a=-a;b=-b}return [a,b];
}
const key=(a)=>a===null?'INVALID':a.join("/");
function wild(Q,p){
 let t=small(p),m=t*t;
 if(Q===null)return null;const [a,b]=Q;
 if(a%t===0n||b%t===0n)return null;
 let x=((a%m+m)%m)*inverse((b%m+m)%m,m)%m;
 return Number((pow(x,t-1n,m)-1n)/t);
}
const slopeKey=i=>key(norm(rows[i].j,rows[i].r));
const gamma=(i,j,x,k)=>norm(trueP(i,k)*trueP(j,x),trueP(i,x)*trueP(j,k));
function projective(i,side){return side===0?norm(rows[i].j,rows[i].r):norm(rows[i].r,rows[i].j)}
function phases(Y,Z,F1,F2,F3,p,q){
 for(const u of [Y,Z]){
  if(!vmod(trueP(u,F1)*trueP(u,F2),p)||!vmod(trueP(u,F1)*trueP(u,F3),q))return null;
 }
 const g=gamma(Y,Z,F1,F2),h=gamma(Y,Z,F1,F3),a=wild(g,p),b=wild(h,q);
 if(a===null||b===null)return null;
 return {g,h,a,b};
}
const table=new Map(P.map(p=>[p,new Map()]));
for(const p of P)for(let i=0;i<rows.length;i++){
 const z=slope(i,p);if(z===null)continue;let T=table.get(p);
 if(!T.has(z))T.set(z,[]);T.get(z).push(i);
}
const wt=i=>1+i%5/8;

const parent=new Map();
let physical=0;
for(const [k,{p,q,rr}] of clusters){
 if(p>=q||rr.length<2)continue;
 const [E,F1,F2]=k.split(":").map(Number);
 for(const B of rr)for(const [F3,L] of graphs[E]){
   if(!graphs[B].has(F3))continue;
   const colors=[p,q,graphs[B].get(F1).p,graphs[B].get(F2).p,L.p,graphs[B].get(F3).p];
   if(new Set(colors).size!==6||new Set([E,B,F1,F2,F3].flatMap(trueRoots)).size!==20)continue;
   if(new Set([F1,F2,F3].map(i=>key(projective(i,1)))).size!==3||!vmod(trueP(B,F3),q))continue;
   const idx=[E,F1,F2,F3,p,q].join(":");
   if(!parent.has(idx))parent.set(idx,[]);parent.get(idx).push(B);physical++;
 }
}
function plus(m,k,v){m.set(k,(m.get(k)||0)+v)}
const J=new Map(),I=new Map(),direct=new Map(), spectra=new Map();
let rich=0,actualJ=0,onlyI=0, hitI=0, tv=0,scaleChecks=0;
function wildkey(E,F1,F2,F3,Y,Z,p,q){
 const o=phases(Y,Z,F1,F2,F3,p,q);if(!o||!o.a||!o.b)return null;
 const {g,h,a,b}=o;
 const [A,B]=g,[D,E0]=h;
 const v=norm(A*E0-B*D,B*(E0-D));
 // With the gamma convention in the fixture, x/y is g and z/y=(g-h)/(1-h).
 // Independently compute t(beta3)/t(thetaZ) using exact projective numerators.
 const rb=(rows[F3].r*rows[F2].j-rows[F2].r*rows[F3].j)
          * rows[F1].j;
 const rd=(rows[F3].r*rows[F1].j-rows[F1].r*rows[F3].j)
          *rows[F2].j;
 const xz=(rows[Z].j*rows[F2].j-rows[F2].r*rows[Z].r)*rows[F1].j;
 const yz=(rows[Z].j*rows[F1].j-rows[F1].r*rows[Z].r)*rows[F2].j;
 if(key(v)!==key(norm(rb*yz,rd*xz)))throw Error("fixed-anchor common scale");
 scaleChecks++;
 return [F1,F2,p,q,a,b].join(":");
}
for(const [id,bs] of parent){
 if(bs.length<2)continue;rich++;
 const [E,F1,F2,F3,p,q]=id.split(":").map(Number), z=bs.reduce((x,b)=>x+wt(b),0);
 const W=wt(E)*wt(F1)*wt(F2)*wt(F3)*z,mP=new Map(),mQ=new Map();
 for(const B of bs){
   const A=table.get(p).get(slope(B,p)),D=table.get(q).get(slope(B,q)),
     a=A.reduce((s,t)=>s+wt(t),0),d=D.reduce((s,t)=>s+wt(t),0),pi=wt(B)/z;
   for(const Y of A){
     plus(mP,Y,pi*wt(Y)/a);
     for(const Z of D){
       const label=wildkey(E,F1,F2,F3,Y,Z,p,q);if(!label)continue;
       plus(J,label,W*pi*wt(Y)/a*wt(Z)/d);
     }
   }
   for(const Z of D)plus(mQ,Z,pi*wt(Z)/d);
 }
 for(const [Y,a] of mP)for(const [Z,c] of mQ){
   const label=wildkey(E,F1,F2,F3,Y,Z,p,q);if(label)plus(I,label,W*a*c);
 }
}
for(const [k,v] of J){actualJ+=v;hitI+=I.get(k)||0;}
for(const [k,v] of I)if(!J.has(k))onlyI+=v;
for(const k of new Set([...J.keys(),...I.keys()])){
 const [F1,F2,p,q,a,b]=k.split(":").map(Number),anchor=F1+":"+F2,d=(J.get(k)||0)-(I.get(k)||0);
 tv+=Math.abs(d);
 for(const c of [1,5,23,53,73,103,3127,12079]){
  const mask=c%p!==0&&c%q!==0;
  const phase=2*Math.PI*c*(a/p+b/q);
  for(const [flag,v] of [[0,d],[1,mask?d:0]])plus(direct,[anchor,c,flag].join(":"),v*Math.cos(phase));
 }
 let g=spectra.get(anchor);if(!g)spectra.set(anchor,g=new Map());
 const t=p+":"+q,g0=g.get(t)||[];g0.push({a,b,d});g.set(t,g0);
}
let primitiveChanges=0;
for(const [anchor,g] of spectra)for(const c of [1,5,23,53,73,103,3127,12079]){
  let total=0,prim=0;
  for(const [pstr,z] of g){const [p,q]=pstr.split(":").map(Number);
   let acc=z.reduce((w,{a,b,d})=>w+d*Math.cos(2*Math.PI*c*(a/p+b/q)),0);
   total+=acc;if(c%p&&c%q)prim+=acc;}
  const X=direct.get([anchor,c,0].join(":")),Y=direct.get([anchor,c,1].join(":"));
  if(Math.abs(total-X)>1e-10||Math.abs(prim-Y)>1e-10)throw Error("actual single-index primitive mask");
  if(Math.abs(total-prim)>1e-9)primitiveChanges++;
}
if(!rich||!onlyI||!hitI||!tv||!primitiveChanges)throw Error("missing actual decoy sector");
console.log(JSON.stringify({physicalRainbowFiveRows:physical,richTrueExtendedPrefixes:rich,
 oldAnchorPairs:spectra.size,jointWildBins:J.size,independentWildBins:I.size,
 actualJ,hitI,onlyI,signedL1:tv,scaleChecks,primitiveChanges,
 note:"The finite d=2 conditional laws are real, not the asymptotic high-density assertion."}));
