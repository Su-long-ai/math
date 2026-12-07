// Same immutable actual C=220 fixture and native edge compiler as b976c505.
const P=[53,59,61,67,71,73,79,83,89,97,101,103], mod=(a,m)=>(a%m+m)%m;
function gcd(x,y){return y?gcd(y,x%y):x}
function inv(x,p){for(let i=1;i<p;i++)if(mod(x*i,p)===1)return i;throw Error("nonunit")}
const f=x=>x*x*x-111n*x, row=t=>{let u=BigInt(t),x=140n*u*u+118n*u+17n,y=140n*u*u+108n*u+17n,X=70n*u*u+59n*u+10n,Y=70n*u*u+19n*u-10n;return {t,x,y,X,Y,j:x-y,r:X-Y,G:f(x)-f(y),C:f(x)-f(y)-f(X)+f(Y)}};
const rows=Array.from({length:160},(_,i)=>row(i+1));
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
let fibre=0;for(let b=0;b<rows.length;b++){let z=qs.slice(0,2).every(p=>slope(b,p)!==null&&what(b,p)===what(j,p)),t=qs.slice(0,2).every(p=>slope(b,p)!==null&&slope(b,p)===slope(j,p));
if(z!==t)throw Error('two early prime comparison misread');traces++;if(z){fibre++;if(rows[b].j*rows[j].r!==rows[j].j*rows[b].r)finiteAliases++}}
maxFibre=Math.max(maxFibre,fibre);
const ord=(z,p)=>{let x=1;for(let k=1;k<p;k++){x=x*z%p;if(x===1)return k}throw Error('nonunit')};let mm=Math.min(...qs.map(p=>ord(what(j,p),p)));mx=Math.max(mx,mm);examples++;
}}


let prefix=0, subjects=0,extended=0,terms=0,foreignDead=0,nontrivial=[0,0,0,0],offself00=0,self00=0,moebius=0;
const bars=new Map(), cond=new Map(), allPhases=new Map(), pairSlope=new Map();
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
for(const [k,{p,q,rr}] of clusters){
 if(prefix>=150||rr.length<2)continue;prefix++;
 let [E,F1,F2]=k.split(":").map(Number);
 for(const B of rr){
  subjects++;
  let colors=[p,q,graphs[B].get(F1).p,graphs[B].get(F2).p];
  for(const [F3,L] of graphs[E]){
   if(!graphs[B].has(F3)||colors.includes(L.p)||colors.includes(graphs[B].get(F3).p)||L.p===graphs[B].get(F3).p)continue;
   const five=[E,B,F1,F2,F3];
   if(new Set(five.flatMap(trueRoots)).size!==20)continue;
   if(new Set([F1,F2,F3].map(i=>key(projective(i,1)))).size!==3)continue;
   if(!vmod(trueP(B,F3),q))continue;
   extended++;
   const Bs=table.get(p).get(slope(B,p)), Cs=table.get(q).get(slope(B,q));
   const den=Bs.reduce((s,i)=>s+wt(i),0)*Cs.reduce((s,i)=>s+wt(i),0);
   for(const Y of Bs)for(const Z of Cs){
    const w=five.reduce((s,i)=>s*wt(i),1)*wt(Y)*wt(Z)/den;
    const PZ=phases(Y,Z,F1,F2,F3,p,q);
    if(!PZ){foreignDead++;continue}
    const {g,h,a,b}=PZ;terms++;
    nontrivial[(a?1:0)+(b?2:0)]++;
    if(Y===Z && (a||b))throw Error("self wild");
    if(!a&&!b){if(Y===Z)self00+=w;else offself00+=w;}
    if(Y!==Z){
      const K=k+":"+F3+":"+key(g)+":"+key(h);
      const Q=key(projective(Y,0))+":"+key(projective(Z,0));
      if(pairSlope.has(K)&&pairSlope.get(K)!==Q)throw Error("two ratios did not recover source pair");
      pairSlope.set(K,Q);moebius++;
    }
    const D=p*q,F=((a*q+b*p)%D+D)%D;
    const freq=key(norm(small(F),small(D))||[0n,1n]);
    allPhases.set(freq,(allPhases.get(freq)||0)+w);
    const ordered=p<q?[p,q,a,b]:[q,p,b,a], tuple=ordered.join(":");
    const v=cond.get(tuple)||0;cond.set(tuple,v+w);
    for(const t of [0,1,2,3,4,7,12,57,173,808]){
      const r=(bars.get(t)||0)+w*Math.cos(2*Math.PI*t*(a/p+b/q));bars.set(t,r);
    }
   }
  }
 }
}
for(const [t,given] of bars){
 let actual=0;for(const [z,w] of allPhases){const [a,b]=z.split("/").map(Number);actual+=w*Math.cos(2*Math.PI*t*a/b)}
 if(Math.abs(actual-given)>1e-9*Math.max(1,Math.abs(actual)))throw Error("shared integer index");
}
let V=0, V2=0;
for(const [tuple,w] of cond){const [p,q,a,b]=tuple.split(":").map(Number);if(a&&b)V+=w*w;}
for(const [z,w] of allPhases){const d=Number(z.split("/")[1]);if(P.filter(p=>d%p===0).length===2)V2+=w*w;}
if(Math.abs(V-V2)>1e-9*Math.max(1,V))throw Error("wrong singleton-prime orthogonality");
if(!extended||!terms||!nontrivial[3]||!self00||!foreignDead)throw Error("empty actual extension");
console.log(JSON.stringify({originalPrefixes:prefix,subjects,actualRainbowFiveRows:extended,weightedTerms:terms,
 foreignDead,byActiveType:nontrivial,self00,offself00,moebius,nonprincipalVariance:V,
 note:"Depth two in a finite fixture: false wild aliases are possible; no quantitative asymptotic asserted."}));
