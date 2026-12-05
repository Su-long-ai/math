'use strict';
const assert=(a,m)=>{if(!a)throw Error(m)};
const sf=(x)=>{assert(x,'zero class');let s=x<0n?-1n:1n;x=x<0n?-x:x;
   for(let p=2n;p*p<=x;p+=(p===2n?1n:2n)){let b=0;while(x%p===0n){x/=p;b^=1}if(b)s*=p;}return s*x;};
const A=Array.from({length:17},(_,i)=>i+3), f=(x,k)=>x*x*x+k*x;
const values=(a,v,k)=>[a-v,a+v,a*a+a*v+v*v+k,a*a-a*v+v*v+k];
const word=(V,b)=>V.reduce((x,z,i)=>(b>>i)&1?x*BigInt(z):x,1n);
const rows=(k,sgn)=>{
 let out=new Map();
 for(const a of A)for(const b of A)for(const c of A)for(const d of A) {
   if(new Set([a,b,c,d]).size!==4)continue;
   const t=f(a,k)+f(b,k)-f(c,k)-f(d,k);
   if(!out.has(sgn*t))out.set(sgn*t,[]);
   out.get(sgn*t).push([a,b,c,d]);
 }
 return out;
};
const native=(a,v,k,mask)=>word(values(a,v,k),mask);
const W=([x,y,z,v],k)=>BigInt(x-y)*BigInt(f(x,k)+f(z,k))*BigInt(y-z);
const baseline=(P,v)=>BigInt((P[0]+v)*(P[0]+v)+(P[1]+P[2]*v)*(P[3]+v)+1);
const M=(x)=>Math.max(0,...x);
let nt=0,nc=0,off=0,maxOff=0,fixture={};
for(const k of [0,5]){
 const r=rows(k,1),v=rows(k,-1), keys=[...v.keys()].filter(t=>r.has(t)), cases=[];
 for(const t of keys)for(const P of v.get(t)) {
   const X=r.get(t).filter(Q=>Q.every(x=>!P.includes(x)));
   if(X.length>=5)cases.push([t,P,X]);
   if(cases.length>=12)break;
 }
 const sample=cases.slice(0,12); sample.push([-539,[15,12,9,17],(r.get(-539)||[]).filter(Q=>Q.every(x=>![15,12,9,17].includes(x)))]);
 for(const [t,P,X] of sample){
    if(!X.length)continue;
    const kc=new Map();for(const Q of X)kc.set(Q[3],(kc.get(Q[3])||0)+1);
    const Rmax=M([...kc.values()]);
    for(let m=1;m<16;m++){
      const atoms=X.map(Q=>({v:Q[3],b:sf(W(Q,k)*baseline(P,Q[3])),q:Q,h:sf(W(Q,k))}));
      const C=Array.from({length:atoms.length},()=>Array(atoms.length).fill(0));
      let gram=0,exact=0,di=0;
      for(const a of A){
        if(P.includes(a))continue;
        const B=new Map(),V=[];
        for(const E of atoms){
          const u=native(a,E.v,k,m);
          if(!u || E.q.includes(a)){V.push(null);continue;}
          const d=sf(E.b*sf(u));
          B.set(d,(B.get(d)||0)+1);
          V.push(d);
        }
        for(const [d,c] of B){
          gram+=c*c;
          const calc=V.filter(e=>e===d).length;
          assert(c===calc,'adaptive menu/class stationarity');
          if(k===0&&t===-539&&m===1&&a===11&&!fixture['raw'])fixture.raw={a,d:String(d),sample:atoms.filter((_,i)=>V[i]===d).slice(0,2).map(E=>({Q:E.q,W:String(E.h)}))};
        }
        for(let i=0;i<V.length;i++)for(let j=0;j<V.length;j++)if(V[i]!==null&&V[i]===V[j])C[i][j]++;
      }
      for(let i=0;i<atoms.length;i++)for(let j=0;j<atoms.length;j++){
        exact+=C[i][j];
        if(atoms[i].v===atoms[j].v)di+=C[i][j];else{maxOff=Math.max(maxOff,C[i][j]);off++}
        const direct=A.filter(a=>{
          if(P.includes(a)||atoms[i].q.includes(a)||atoms[j].q.includes(a))return false;
          const u=native(a,atoms[i].v,k,m),v=native(a,atoms[j].v,k,m);if(!u||!v)return false;
          return sf(atoms[i].b*atoms[j].b*sf(u)*sf(v))===1n;
        }).length;
        assert(direct===C[i][j],'actual cancellation and squareclass comparison');nc++;
      }
      assert(exact===gram,'same-column Gram identity');
      assert(di<=A.length*Rmax*X.length,'same fifth score');
      assert(gram<=A.length*Rmax*X.length+maxOff*X.length*X.length,'combined ledger');
      nt++;
    }
 }
}
const P0=[15,12,9,17], Q0=[4,5,6,8], Q1=[4,5,8,6], a0=11;
const w0=W(Q0,0),w1=W(Q1,0),v0=native(a0,Q0[3],0,1),v1=native(a0,Q1[3],0,1);
const chosenB=sf(w0*w1*v0*v1);
assert(sf(w0*v0)===sf(w1*v1*chosenB),'forced true offdiagonal fifth-variable collision');
const forcedAnchors=A.filter(a=>![...P0,...Q0,...Q1].includes(a)&&
  sf(w0*native(a,Q0[3],0,1))===sf(w1*chosenB*native(a,Q1[3],0,1)));
assert(forcedAnchors.includes(a0)&&forcedAnchors.length<A.length,'actual anchor lottery');
fixture.nontrivialDifferentFifth={P:P0,Q0,Q1,a0,chosenB:String(chosenB),forcedAnchors};
assert(nt===375,'fixtures need all active words in both fixed cubics');
assert(Object.hasOwn(fixture,'raw'),'original t=-539 example');
console.log(JSON.stringify({trialColumns:nt,exactComparisons:nc,differentFifthPairs:off,maxFiniteAnchorFibre:maxOff,fixture}));