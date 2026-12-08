// Node or V8: true cubic levels, neighbour-class guards, and an exact zero-voltage return.
// The small banks are finite arithmetic checks, not asymptotic energy evidence.
const f=x=>x**3, mod=(x,p)=>((x%p)+p)%p;
const G=F=>f(F[0])-f(F[1]), C=F=>G(F)-f(F[2])+f(F[3]);
const Q=(x,y)=>x*x+x*y+y*y;
const xy=(F,rev=false)=>rev?[Q(F[0],F[2]),Q(F[1],F[3])]:[Q(F[0],F[1]),Q(F[2],F[3])];
const check=(s,m)=>{if(!s)throw Error(m);};
function live(E,F,p) {
 const [x,y,X,Y]=E,[u,v,U,V]=F;
 const j=x-y,k=X-Y,r=u-v,s=U-V,D=x-X+U-u,E2=y-Y+V-v;
 return [C(F),j*k-r*s,j-r,k-s,k,s,D,E2,f(x)-f(X)-f(u)+f(U),(x-u)*E2+(y-v)*D-D*E2]
   .every(x=>mod(x,p)!==0);
}
function verifyZero(F,E,p,q,S,fullyLiveQ) {
 const K=[mod(G(F[0]),p),mod(G(F[1]),p)],hs=[F[0][0],F[2][0]],ms=F.map(r=>r[1]);
 check(K[0]!==K[1]&&F[1][0]===hs[0]&&F[3][0]===hs[1]&&new Set(hs.concat(ms)).size===6,'physical heads/mates');
 check(new Set(ms.map(z=>mod(f(z),p))).size===4,'native mate rainbow');
 check(new Set(F.map(G)).size===4&&mod(G(F[0])-G(F[2]),p*(q||1))===0&&mod(G(F[1])-G(F[3]),p*(q||1))===0,'nonzero exact score turns');
 check(new Set(F.flat().concat(E.flat())).size===22&&F.flat().concat(E.flat()).length===24,'unexpected physical raw overlap');
 check([...F,...E].every(r=>S===C(r)),'wrong actual level');
 check(!q||new Set([...F,...E].map(r=>mod(G(r),q))).size===1,'not one old box');
 const dv=[f(ms[0])-f(ms[1]),f(ms[2])-f(ms[3])];
 check(dv[0]!==0&&dv[0]===dv[1],'voltage not actually zero');
 for(let k=0;k<2;k++)for(const R of [F[k],F[k+2]]){
  check(G(E[k])!==G(R)&&mod(G(E[k])-G(R),p*(q||1))===0,'not a true assigned lag');
  check(live(E[k],R,p)&&(!fullyLiveQ||live(E[k],R,q)),'literal H prime and I not live');
 }
 const diffs=[0,2].map(i=>[false,true].map(rev=>xy(F[i],rev).map((x,j)=>x-xy(F[i+1],rev)[j])));
 check(diffs.flat(2).every(Boolean),'cofactor jumps not distinct in both recuts');
 return {S,p,q,K,hs,ms,dv,cofactorDifferences:diffs,allSmallPrimeGates:fullyLiveQ};
}
const zeroFixture=verifyZero(
 [[4,12,58,54],[4,9,114,113],[24,10,42,28],[24,1,62,57]],
 [[17,71,129,135],[22,79,41,80]],1811,0,-39312,false
);
const oldBoxFixture=verifyZero(
 [[282,34,380,349],[282,15,237,97],[382,33,421,307],[382,2,366,149]],
 [[166,11,12,176],[256,107,196,126]],1583,31,10023013,false
);
function color(adj) {
 const live=new Set(adj.map((_,i)=>i)), rev=[];
 while(live.size){
  let bi=-1, bd=1e9;
  for(const i of live){let d=0;for(const j of adj[i])d+=+live.has(j);if(d<bd){bi=i;bd=d;}}
  live.delete(bi);rev.push(bi);
 }
 const cols=[];
 for(const i of rev.reverse()){const u=new Set(adj[i].map(j=>cols[j]));let c=0;while(u.has(c))c++;cols[i]=c;}
 return cols;
}
function verifyRelations(edges) {
 const l=new Map,r=new Map;
 for(const e of edges){
  const c=e.h+':'+e.cl;
  if(!l.has(c))l.set(c,[]); if(!r.has(e.K))r.set(e.K,[]);
  l.get(c).push(e);r.get(e.K).push(e);
 }
 for(const block of l.values())check(new Set(block.map(e=>e.K)).size===block.length&&new Set(block.map(e=>e.z)).size===block.length,'clone relation not locally injective');
 for(const block of r.values())check(new Set(block.map(e=>e.h)).size===block.length&&new Set(block.map(e=>e.z)).size===block.length,'physical-class or edge-colour bound not one');
 return [...l.keys()].length;
}
// A deliberately synthetic graph: an ordinary 8-cycle on clones repeats physical h=0.
// Relating copies by physical h, not just vertex identity, is indispensable.
const synthetic=[[0,0,0],[1,0,0],[1,0,1],[0,1,1],[0,1,2],[2,0,2],[2,0,3],[0,0,3]]
 .map(([h,cl,K],z)=>({h,cl,K,z}));
check(verifyRelations(synthetic)===4&&new Set(synthetic.map(e=>e.h)).size===3,'clone counterexample guard');
const ds=new Map(), n=105, p=11, q=2;
for(let x=1;x<=n;x++)for(let z=1;z<=n;z++)if(x!==z){const g=f(x)-f(z);if(!ds.has(g))ds.set(g,[]);ds.get(g).push([x,z]);}
const stats={banks:0,trueEdges:0,physicalHeads:0,clones:0,conflicts:0,unrestricted:0,guarded:0,blocked:0,nonzero:0,sourceConflictArcs:0,fullyPrivate:0,nonzeroScoreTurns:0,zeroFixture,oldBoxFixture};
for(const S of [63,126,189,252,504,728,1459,1512,1728,6,7,8,9,13,19,26,36,56,72,90,91,117,133,152,217,259,342,392,468,511,513,637,702,756,999,1008]){
 const all=[];
 for(const [g,ls]of ds)for(const [h,z]of ls)for(const [u,v]of ds.get(g-S)||[])
   if(new Set([h,z,u,v]).size===4)all.push([h,z,u,v]);
 for(let B=0;B<q;B++)for(let trial=0;trial<24;trial++){
  let state=((S+13)*(73+11*trial)+B)>>>0;const rr=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state;};
  const priorities=new Map;for(let i=1;i<=n;i++)priorities.set(i,rr());
  const roster=all.filter(F=>mod(G(F),q)===B), chosen=new Map, graph=new Map;
  for(const F of roster){
   const h=F[0];if(!(priorities.get(h)&0x40000000))continue;const sc=mod(f(h),p);
   if(!chosen.has(sc)||priorities.get(h)>priorities.get(chosen.get(sc)))chosen.set(sc,h);
  }
  for(let K=0;K<p;K++){
   const ls=roster.filter(F=>mod(G(F),p)===K);let best=[];
   for(const E of ls){const hs=new Set, hit=[];
    for(const F of ls){const h=F[0],z=F[1];
     if(G(E)===G(F)||new Set([...E,...F]).size!==8||!(priorities.get(h)&0x40000000)||((priorities.get(z)&0x40000000))||chosen.get(mod(f(h),p))!==h||hs.has(h))continue;
     hs.add(h);hit.push({E,F,h,K,z:mod(f(z),p)});
    }
    if(hit.length>best.length)best=hit;
   }
   for(const e of best){if(!graph.has(e.h))graph.set(e.h,new Map);graph.get(e.h).set(K,e);}
  }
  stats.banks++;stats.physicalHeads+=graph.size;
  const flat=[];
  for(const H of graph.values()){
   const E=[...H.values()],m=E.length;
   const pred=E.map((e,i)=>{
    // Prescribed direction: one other row determines a vertical line in the
    // first recut and a horizontal line in the genuine negative-slot swap.
    // Some stripes use no directed forecast, to retain witnessed cycles too.
    if(m<2||((e.h+trial)%3===0))return null;
    const t=E[(i+1+(e.E[1]%(m-1)))%m].F;
    return [xy(t)[0],xy(t,true)[1]];
   });
   const predicts=(i,j)=>pred[i]&&xy(E[j].F)[0]===pred[i][0]&&xy(E[j].F,true)[1]===pred[i][1];
   const sourceOverlap=(i,j)=>i!==j&&E[i].E.some(x=>E[j].E.includes(x));
   stats.sourceConflictArcs+=E.reduce((s,_,i)=>s+E.filter((_,j)=>sourceOverlap(i,j)).length,0);
   const conflicts=(i,j)=>i!==j&&(predicts(i,j)||predicts(j,i)||sourceOverlap(i,j)||
      Math.abs(E[i].F[1]-E[j].F[1])<=1||Math.abs(E[i].F[2]-E[j].F[2])<=1);
   const adj=E.map((_,i)=>E.map((_,j)=>j).filter(j=>conflicts(i,j))),col=color(adj);
   for(let i=0;i<m;i++)for(const j of adj[i])check(col[i]!==col[j],'forbidden pair kept in same clone');
   stats.conflicts+=adj.reduce((s,l)=>s+l.length,0)/2;
   E.forEach((x,i)=>{x.cl=col[i];flat.push(x);});
  }
  stats.clones+=verifyRelations(flat);stats.trueEdges+=flat.length;
  const hs=[...graph.keys()];
  for(let i=0;i<hs.length;i++)for(let j=i+1;j<hs.length;j++){
   const L=graph.get(hs[i]),R=graph.get(hs[j]),ks=[...L.keys()].filter(k=>R.has(k));
   for(let a=0;a<ks.length;a++)for(let b=a+1;b<ks.length;b++){
    const k=ks[a],l=ks[b],W=[L.get(k),R.get(k),R.get(l),L.get(l)];
    if(new Set(W.map(e=>e.z)).size!==4)continue;
    stats.unrestricted++;
    if(W[0].cl!==W[3].cl||W[1].cl!==W[2].cl){stats.blocked++;continue;}
    check(W[0].E===W[1].E&&W[2].E===W[3].E,'same true source was not preserved');
    check(W.every(({E,F})=>C(E)===S&&C(F)===S&&G(E)!==G(F)&&mod(G(E)-G(F),p*q)===0),'wrong true signed level or assigned lag');
    const V=W.reduce((s,e,i)=>s+(-1)**i*f(e.F[1]),0);
    check(mod(V,p*q)===0,'voltage mod pQ');
    stats.guarded++;stats.nonzero+=+(V!==0);
    const exact=W.map(e=>G(e.F)),source=L.get(k).E.concat(L.get(l).E),privateRaw=W.flatMap(e=>e.F.slice(1));
    if(new Set(exact).size===4){
     check((exact[0]-exact[1])*(exact[2]-exact[3])!==0&&mod(exact[0]-exact[1],p*q)===0&&mod(exact[2]-exact[3],p*q)===0,'not nonzero literal K turn');
     stats.nonzeroScoreTurns++;
     if(new Set([hs[i],hs[j],...source,...privateRaw]).size===22)stats.fullyPrivate++;
    }
   }
  }
 }
}
check(stats.guarded>0&&stats.blocked>0&&stats.clones>stats.physicalHeads&&stats.fullyPrivate>0&&stats.nonzeroScoreTurns>=stats.fullyPrivate,'insufficient true clone or full privacy regression');
if(typeof console!=='undefined')console.log(JSON.stringify(stats));stats;
