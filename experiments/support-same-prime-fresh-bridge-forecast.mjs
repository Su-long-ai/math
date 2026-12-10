'use strict';
/* Finite regression: actual nonpure cubic, one real native prime, old ticket
   rounding done before inspecting the fresh bridges.  This is not an asymptotic
   n^5 test, and the deliberately signed cross fixture need not be positive. */
import assert from 'node:assert/strict';
const f=x=>x*x*x-3*x;
const P=197, A=Array.from({length:176},(_,i)=>i+2);
const a=11/607,h=1/(100*f(A.at(-1)));
const c=t=>t===0?1:Math.cos(2*Math.PI*t*a)*Math.sin(2*Math.PI*t*h)/(2*Math.PI*t*h);
const mod=(x,m)=>((x%m)+m)%m;
assert(A.length<P && Array.from({length:12},(_,i)=>i+2).every(d=>P%d!==0));
let seed=0x87ea65ff;
for (let i=A.length-1;i>0;i--) {
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const j=seed%(i+1); [A[i],A[j]]=[A[j],A[i]];
}
const [O,B1,B2]=[A.slice(0,140),A.slice(140,158),A.slice(158)];
assert.equal(new Set([...O,...B1,...B2]).size,A.length);
const add=(m,k,x)=>{if(!m.has(k))m.set(k,[]);m.get(k).push(x);};
const chord=(x,y)=>[x,y,f(x)-f(y)];
const units=B=>B.flatMap(x=>B.filter(y=>x!==y && mod(f(x)-f(y),P)!==0).map(y=>chord(x,y)));
const U=units(B1),W=units(B2),fresh=new Map(),freshDirect=new Map();
for (const d of U) for (const e of W) if(mod(d[2]+e[2],P)===0)
  add(fresh,d[2]+e[2],[d,e]);
// Independent enumeration directly from the colored integer roots.
for (const x of B1) for (const y of B1) for(const u of B2) for(const v of B2) {
  if(x===y||u===v)continue;
  const d=f(x)-f(y),e=f(u)-f(v);
  if(mod(d,P)!==0&&mod(e,P)!==0&&mod(d+e,P)===0)
    freshDirect.set(d+e,(freshDirect.get(d+e)||0)+1);
}
assert.equal(fresh.size,freshDirect.size);
for (const [k,l] of fresh) assert.equal(l.length,freshDirect.get(k));
assert([...freshDirect.values()].reduce((s,x)=>s+x,0)<=B1.length**2*B2.length**2);

const rc=new Map(),quartets=new Map();
for(const x of O)for(const y of O)if(x!==y){
  const d=chord(x,y);
  if(c(d[2])>=.42&&c(d[2])<=.84)add(rc,mod(d[2],P),d);
}
for(const group of rc.values())for(const d of group)for(const e of group){
  const t=d[2]-e[2],s=Math.abs(c(t));
  if(!t||s<.17||s>.34||new Set([d[0],d[1],e[0],e[1]]).size!==4)continue;
  add(quartets,t,[d,e]);
}
function octets(t) {
  const L=quartets.get(t)||[], out=[];
  for(let i=0;i<L.length&&out.length<180;i++)for(let j=0;j<L.length&&out.length<180;j++) {
    const [d,e]=L[i],[u,w]=L[j], roots=[...d.slice(0,2),...e.slice(0,2),...u.slice(0,2),...w.slice(0,2)];
    if(new Set(roots).size!==8)continue;
    const C=d[2]-u[2];
    if(mod(C,P)===0)continue;
    assert.equal(C,e[2]-w[2]);
    const z=roots.map((x,k)=>f(x)*[1,-1,-1,1,-1,1,1,-1][k]);
    // Sorted subset sums can detect proper zero subsets exactly.
    const ss=[0]; for(const v of z)ss.push(...ss.map(s=>s+v));
    assert.equal(ss.at(-1),0);
    if(ss.slice(1,-1).includes(0))continue;
    out.push({roots,weight:c(d[2])*c(e[2])*c(u[2])*c(w[2])*c(t)});
  }
  return out;
}
const lagNames=[...quartets.keys()].filter(t=>quartets.get(t).length>=12).sort((x,y)=>quartets.get(y).length-quartets.get(x).length);
let witness, inspected=0;
for(const t of lagNames) {
  for(const [v,bridges] of fresh) {
    const s=t+v;
    if(!v||s===-t||c(s)*c(t)>=0||!quartets.has(s)||quartets.get(s).length<12)continue;
    const R=octets(t),S=octets(s);
    if(R.length<20||S.length<20)continue;
    let full=0,good=0,max=0,legal=[],kept=[];
    for(const a of R)for(const b of S) {
      const w=Math.abs(a.weight*b.weight); full+=w;max=Math.max(max,w);
      if(new Set([...a.roots,...b.roots]).size===16) {good+=w;legal.push({a,b,w});}
    }
    inspected++;
    if(good<full/2)continue;
    // No enumeration of individual fresh scores or points is used by this greedy round.
    let mass=0;
    for(const q of legal) {if(mass>=full/2)break; kept.push(q);mass+=q.w;}
    if(!kept.length)continue;
    assert(mass>=full/2-1e-12 && mass-full/2<=max+1e-12);
    witness={t,s,v,R,S,bridges,full,good,mass,kept,max};break;
  }
  if(witness)break;
}
assert(witness,'no finite mixed-sign witness with a legal phase-blind half; widen the deterministic fixture');
const {t,s,v,R,S,bridges,full,good,mass,kept,max}=witness;
assert(t&&s&&v&&s!==-t&&mod(t,P)===0&&mod(s,P)===0);
const absBase=R.reduce((n,a)=>n+Math.abs(a.weight),0)*S.reduce((n,a)=>n+Math.abs(a.weight),0);
assert(Math.abs(absBase-full)<1e-9);
let actual=0,forecastHit=0,maxForecast=0;
for(const {a,b} of kept) {
  assert(a.weight*b.weight<0);
  let local=new Map();
  for(const [d,e] of bridges) {
    assert.equal(d[2]+e[2],s-t);
    assert(mod(d[2],P)!==0&&mod(e[2],P)!==0);
    assert.equal(new Set([...a.roots,...b.roots,d[0],d[1],e[0],e[1]]).size,20);
    actual+=a.weight*b.weight;
    local.set(d[2],(local.get(d[2])||0)+1);
    if(d[2]===bridges[0][0][2])forecastHit++;
  }
  maxForecast=Math.max(maxForecast,...local.values());
}
assert(Math.abs(actual+mass*bridges.length)<1e-8);
assert(Math.abs(actual+full*bridges.length/2)<=max*bridges.length+1e-8);
const bRep=(L,d)=>L.filter(q=>q[2]===d).length;
for(const [d] of bridges) {
  const trueHit=bridges.filter(([a])=>a[2]===d[2]).length;
  assert.equal(trueHit,bRep(U,d[2])*bRep(W,v-d[2]));
}
assert.equal(forecastHit,kept.length*bridges.filter(([a])=>a[2]===bridges[0][0][2]).length);
console.log(JSON.stringify({n:A.length,cubic:'x^3-3x',prime:P,t,s,v,omega:{symmetricCenters:[-a,a],halfWidth:h},signs:[Math.sign(c(t)),Math.sign(c(s))],absBand:[Math.abs(c(t)),Math.abs(c(s))],oldStock:[R.length,S.length],eligibleOldLags:lagNames.length,inspected,legalFraction:good/full,retained:kept.length,wholeFourFreshLagBank:[fresh.size,[...freshDirect.values()].reduce((s,x)=>s+x,0)],bridgeTickets:bridges.length,oldFull:full,oldHalfApprox:mass,oldRoundingOvershoot:mass-full/2,maxOldTicket:max,actualSignedBridge:actual,oneForecastMultiplicity:maxForecast,forecastHit,totalTwentyRootRecords:kept.length*bridges.length,scope:'finite real fixture, not high band or n^5'}));
