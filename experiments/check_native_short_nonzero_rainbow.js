// Check actual short nonzero-voltage returns; V8 or Node, no dependencies.
const f=x=>x**3, md=(v,p)=>(v%p+p)%p,G=F=>f(F[0])-f(F[1]),C=F=>G(F)-f(F[2])+f(F[3]);
const assert=(x,m)=>{if(!x)throw Error(m);};
const n=105,p=11,q=2,diff=new Map(),stats={banks:0,edges:0,wedges:0,oldQuads:0,strict:0,finiteNativeBound:0,voltageBound:0,rootPrivacyBound:0,fullSourcePrivacy:0,firstStrict:null};
for(let a=1;a<=n;a++)for(let b=1;b<=n;b++)if(a!==b){const v=f(a)-f(b);if(!diff.has(v))diff.set(v,[]);diff.get(v).push([a,b]);}
function splitRight(E) {
 const cl=[];
 for(let i=0;i<E.length;i++){
  const forbid=new Set;
  for(let j=0;j<i;j++)if(G(E[i].F)===G(E[j].F)||E[i].F.some(x=>E[j].F.includes(x)))forbid.add(cl[j]);
  let c=0;while(forbid.has(c))c++;cl.push(c);
 }
 E.forEach((r,i)=>{r.cl=cl[i];});
}
for(const S of [63,126,189,252,504,728,1459,1512,1728,6,7,8,9,13,19,26,36,56,72,90,91,117,133,152,217,259,342,392,468,511,513,637,702,756,999,1008]){
 const rows=[];
 for(const [g,T]of diff)for(const [h,z]of T)for(const [u,v]of diff.get(g-S)||[])
  if(new Set([h,z,u,v]).size===4)rows.push([h,z,u,v]);
 const slot=new Map;
 for(const F of rows)for(const x of F.slice(1)){
   const id=F[0]+':'+x;slot.set(id,(slot.get(id)||0)+1);
 }
 for(let B=0;B<q;B++)for(let trial=0;trial<24;trial++){
  let seed=((S+13)*(73+11*trial)+B)>>>0;
  const rr=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed;};
  const rank=[0];for(let i=1;i<=n;i++)rank[i]=rr();
  const roster=rows.filter(r=>md(G(r),q)===B),byH=new Map,head=new Map;
  for(const F of roster){const h=F[0],a=md(f(h),p);if(!(rank[h]&0x40000000))continue;
   if(!head.has(a)||rank[h]>rank[head.get(a)])head.set(a,h);
  }
  for(let K=0;K<p;K++){
   const ls=roster.filter(r=>md(G(r),p)===K);let best=[];
   for(const E of ls){const hs=new Set,cur=[];
    for(const F of ls){
     const [h,z]=F;
     if(G(E)===G(F)||new Set(E.concat(F)).size!==8||!(rank[h]&0x40000000)||(rank[z]&0x40000000)||head.get(md(f(h),p))!==h||hs.has(h))continue;
     hs.add(h);cur.push({E,F,h,z,K,m:md(f(z),p)});
    }
    if(cur.length>best.length)best=cur;
   }
   splitRight(best);
   for(const e of best){if(!byH.has(e.h))byH.set(e.h,new Map);byH.get(e.h).set(K,e);stats.edges++;}
  }
  stats.banks++;
  const hs=[...byH.keys()];
  for(let i=0;i<hs.length;i++)for(let j=i+1;j<hs.length;j++){
   const h=hs[i],h2=hs[j],A=byH.get(h),D=byH.get(h2);
   const ks=[...A.keys()].filter(k=>D.has(k)&&A.get(k).cl===D.get(k).cl);
   for(const k of ks){
    stats.wedges++;
    const ef=A.get(k),eg=D.get(k);
    const d=f(ef.z)-f(eg.z);assert(d!==0,'score-side exact difference must be nonzero on injective head scores');
    const early=ef.F.slice(1).concat(eg.F.slice(1));
    let rb=0,vb=0,nb=0;
    for(const l of ks)if(l!==k){
     const eu=A.get(l),ev=D.get(l),T=[ef,eg,ev,eu],cl=T.map(e=>e.m);
     const V=d+f(ev.z)-f(eu.z),rainbow=new Set(cl).size===4;
     const late=ev.F.slice(1).concat(eu.F.slice(1));
     const reused=early.some(x=>late.includes(x));
     if(!rainbow)rb++;
     if(V===0)vb++;
     if(reused)nb++;
     if(!(k<l))continue;
     stats.oldQuads++;
     assert(T.every(e=>C(e.E)===S&&C(e.F)===S&&G(e.E)!==G(e.F)&&md(G(e.E)-G(e.F),p*q)===0),'bad original edge');
     assert(ef.E===eg.E&&eu.E===ev.E&&G(ef.F)!==G(eg.F)&&G(eu.F)!==G(ev.F)&&md(V,p*q)===0,'bad same source/cell/lags/voltage');
     if(!rainbow||V===0||reused)continue;
     assert(new Set([h,h2,...early,...late]).size===14 || [h,h2].some(x=>early.includes(x)||late.includes(x)), 'bad privacy guard');
     if([h,h2].some(x=>early.includes(x)||late.includes(x)))continue;
     if(ef.E.concat(eu.E).some(x=>[h,h2,...early,...late].includes(x)))continue;
     stats.strict++;
     const whole=ef.E.concat(eu.E,[h,h2],early,late);
     if(new Set(whole).size===22)stats.fullSourcePrivacy++;
     if(!stats.firstStrict)stats.firstStrict={S,B,p,q,K:[k,l],sources:[ef.E,eu.E],F:T.map(e=>e.F),voltage:V};
    }
    assert(rb<=2,'more than two opposite-colour collisions');
    assert(vb<=(diff.get(d)||[]).length,'zero voltage overcounted exact cubic differences');
    assert(nb<=early.reduce((m,x)=>m+(slot.get(h+':'+x)||0)+(slot.get(h2+':'+x)||0),0),'privacy bound overcounted fixed-slot fibres');
    stats.finiteNativeBound=Math.max(stats.finiteNativeBound,rb);
    stats.voltageBound=Math.max(stats.voltageBound,vb);
    stats.rootPrivacyBound=Math.max(stats.rootPrivacyBound,nb);
   }
  }
 }
}

const EX=[[4,12,58,54],[24,10,42,28],[24,1,62,57],[4,9,114,113]];
const d0=f(EX[0][1])-f(EX[1][1]),d1=f(EX[3][1])-f(EX[2][1]);
assert(d0===d1&&d0!==0&&EX.every(F=>C(F)===-39312)&&md(G(EX[0])-G(EX[1]),1811)===0&&md(G(EX[2])-G(EX[3]),1811)===0,'known true exact-zero wedge must be caught');
assert(stats.strict>0&&stats.fullSourcePrivacy>0,'no strict true witnesses');
if(typeof console!=='undefined')console.log(JSON.stringify(stats));stats;
