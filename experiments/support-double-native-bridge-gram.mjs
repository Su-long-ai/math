'use strict';
/* Real nonpure cubic, one native prime, two unit-matched independent bridges.
   Check native orbit Parseval and phase-blind ticket rounding. */
import assert from 'node:assert/strict';
const f=x=>x*x*x-3*x;
const P=197, A=Array.from({length:188},(_,i)=>i+2);
const a=11/607,h=1/(100*f(A.at(-1)));
const c=t=>t===0?1:Math.cos(2*Math.PI*t*a)*Math.sin(2*Math.PI*t*h)/(2*Math.PI*t*h);
const mod=(x,m)=>((x%m)+m)%m;
assert(A.length<P && Array.from({length:12},(_,i)=>i+2).every(d=>P%d!==0));
let seed=0x87ea65ff;
for (let i=A.length-1;i>0;i--) {
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const j=seed%(i+1); [A[i],A[j]]=[A[j],A[i]];
}
const [O,B1,B2,B3,B4]=[A.slice(0,140),A.slice(140,152),A.slice(152,164),A.slice(164,176),A.slice(176)];
assert.equal(new Set([...O,...B1,...B2,...B3,...B4]).size,A.length);
const add=(m,k,x)=>{if(!m.has(k))m.set(k,[]);m.get(k).push(x);};
const chord=(x,y)=>[x,y,f(x)-f(y)];
const units=B=>B.flatMap(x=>B.filter(y=>x!==y && mod(f(x)-f(y),P)!==0).map(y=>chord(x,y)));
const [U1,U2,U3,U4]=[B1,B2,B3,B4].map(units);
const pairs=(A,B)=>{
  const R=new Map(),rBy=new Map();
  for(const e of B) add(rBy,mod(-e[2],P),e);
  for(const d of A)for(const e of rBy.get(mod(d[2],P))||[])
    add(R,d[2]+e[2],[d,e]);
  return R;
};
const Q13=pairs(U1,U3),Q24=pairs(U2,U4),fresh=new Map();
// Keep exact nonzero sublags, not just p-divisible total lag.
for(const [v1,L] of Q13)for(const [v2,R] of Q24) {
  if(!v1||!v2||Math.abs(v1)===Math.abs(v2))continue;
  for(const l of L)for(const r of R)add(fresh,v1+v2,[v1,v2,l,r]);
}
assert(fresh.size>100);
const count=(L)=>L.flatMap(A=>A[1]).length;
const n13=count([...Q13]),n24=count([...Q24]);
assert([...fresh.values()].reduce((s,x)=>s+x.length,0)<=n13*n24);
const theta=Math.sqrt(2)/100009;
function nrm(x){return x[0]**2+x[1]**2;}
function comp(ang){return [Math.cos(ang),Math.sin(ang)];}
function plus(x,y){return [x[0]+y[0],x[1]+y[1]];}
const pu=new Array(P).fill(null).map(()=>[0,0]);
for(const x of A)for(const y of A) {
  const d=f(x)-f(y),u=mod(d,P);
  if(u)pu[u]=plus(pu[u],comp(2*Math.PI*(d*theta%1)));
}
const X=pu.reduce((s,z)=>s+nrm(z),0);
const orbit=A0=>Array.from({length:P},(_,a)=>nrm(A0.reduce((c,x)=>plus(c,comp(2*Math.PI*((f(x)*theta+mod(f(x)*a,P)/P)%1))),[0,0])));
const f2=orbit(A),avg=f2.reduce((s,z)=>s+z,0)/P,
  orbitX=f2.reduce((s,z)=>s+(z-avg)**2,0)/P,
  orbitFourth=f2.reduce((s,z)=>s+(z-avg)**4,0)/P;
assert(Math.abs(X-orbitX)<1e-6*X);
assert(X**2>=orbitFourth/P);
const cmpNorm=(A0,ats)=>{
  const p0=new Array(P).fill(null).map(()=>[0,0]);
  for(const d of ats) p0[mod(d[2],P)]=plus(p0[mod(d[2],P)],comp(2*Math.PI*(d[2]*theta%1)));
  const q=A0.length/A.length, u=orbit(A0).map((s,i)=>s-q*q*f2[i]), m=u.reduce((s,z)=>s+z,0)/P;
  const orbitD=u.reduce((s,z)=>s+(z-m)**2,0)/P,
    fromU=p0.reduce((s,z,i)=>s+nrm([z[0]-q*q*pu[i][0],z[1]-q*q*pu[i][1]]),0);
  assert(Math.abs(orbitD-fromU)<1e-6*fromU);
  return fromU;
};
const projectionError=[cmpNorm(B1,U1),cmpNorm(B2,U2),cmpNorm(B3,U3),cmpNorm(B4,U4)];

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
  for(const [v,origBridges] of fresh) {
    const s=t+v;
    if(!v||s===-t||c(s)*c(t)>=0||!quartets.has(s)||quartets.get(s).length<12)continue;
    const bridges=origBridges.filter(([z1,z2])=>{
      assert.equal(t+z1+z2,s);
      for(const i of [-1,0,1])for(const j of [-1,0,1])
        for(const k of [-1,0,1])for(const l of [-1,0,1]){
          if(!i&&!j&&!k&&!l)continue;
          if(i===k&&k===l&&j===-i)continue;
          if(i*t+j*s+k*z1+l*z2===0)return false;
      }
      return true;
    });
    if(!bridges.length)continue;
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
let actual=0;
const residues=new Set(),zPairs=new Set();
for(const {a,b} of kept) {
  assert(a.weight*b.weight<0);
  for(const [z1,z2,[d1,d3],[d2,d4]] of bridges) {
    assert.equal(d1[2]+d3[2],z1); assert.equal(d2[2]+d4[2],z2);
    assert.equal(z1+z2,s-t); assert.equal(mod(z1,P),0); assert.equal(mod(z2,P),0);
    const u=mod(d1[2],P),v=mod(d2[2],P);
    assert(u&&v); assert.equal(mod(d3[2],P),P-u); assert.equal(mod(d4[2],P),P-v);
    const all=[...a.roots,...b.roots,...[d1,d2,d3,d4].flatMap(q=>q.slice(0,2))];
    assert.equal(new Set(all).size,24);
    actual+=a.weight*b.weight;
    residues.add(u+','+v); zPairs.add(z1+','+z2);
  }
}
assert(Math.abs(actual+mass*bridges.length)<1e-8);
assert(Math.abs(actual+full*bridges.length/2)<=max*bridges.length+1e-8);
// Compute the exact coefficient independent of old terms by integer convolution of the two paired subbridges.
const exactV=[...Q13].reduce((sum,[z,D])=>sum+D.length*(Q24.get(v-z)||[]).length,0);
assert(exactV>=bridges.length);
console.log(JSON.stringify({n:A.length,cubic:'x^3-3x',prime:P,t,s,v,n13,n24,freshOutputs:fresh.size,projection:{angle:theta,XFromBins:X,XFromOrbit:orbitX,orbitFourth,errorOrbitByColor:projectionError},oldStock:[R.length,S.length],inspected,legalFraction:good/full,retained:kept.length,bridgeTickets:bridges.length,exactVBeforeFreshGates:exactV,zPairs:[...zPairs],bins:[...residues],halfTicketError:mass-full/2,maxOldTicket:max,actualSignedBridge:actual,totalTwentyFourRootRecords:kept.length*bridges.length,scope:'finite roots and orbit identity; not asymptotic signed positivity or n^5'}));


// Whole-horizontal congruence lemma on an alphabet with genuine raw aliases.
const p2=17, raw=[2,3,6,8,9,11,13,18,19,20,23,25,26,28,30,37,42,59];
const rr=new Map();
for(const x of raw)rr.set(mod(x,p2),(rr.get(mod(x,p2))||0)+1);
const D=[...rr.values()].reduce((n,a)=>n+a*a,0);
assert(D>raw.length);
const hh=new Map();
for(const x of raw)for(const y of raw)for(const u of raw)for(const v of raw) {
  if(new Set([x,y,u,v]).size!==4||mod(f(x)-f(y)+f(u)-f(v),p2)!==0)continue;
  const z1=3*x,z2=-3*y,z3=3*u,z4=-3*v,H=z1+z2+z3+z4,S=H-z1;
  const rhs=mod(S**3+z1**3-27*H,p2);
  assert.equal(mod(3*(S-z2)*(S-z3)*(S-z4),p2),rhs);
  add(hh,x+','+H,[z2,z3,z4,rhs]);
}
let generics=0,degenerates=0,maxGen=0,maxDeg=0;
for(const [key,L] of hh) {
  const [x,H]=key.split(',').map(Number),S=H-3*x,[,,,rhs]=L[0];
  if(rhs) {
    generics++; maxGen=Math.max(maxGen,L.length);
    assert(L.length<=2*D);
    const R=new Map(),C=new Map();
    for(const [z2,z3] of L) {assert(mod(z2-S,p2)&&mod(z3-S,p2));add(R,mod(z2,p2),mod(z3,p2));add(C,mod(z3,p2),mod(z2,p2));}
    for(const L of [...R.values(),...C.values()]) assert(new Set(L).size<=2);
  } else {
    degenerates++; maxDeg=Math.max(maxDeg,L.length);
    assert(L.length<=3*D);
    for(let i=0;i<3;i++) {
      const B=L.filter(r=>mod(r[i]-S,p2)===0);
      assert(B.length<=D);
      for(const z of B) assert.equal(mod(z[(i+1)%3]+z[(i+2)%3],p2),0);
    }
  }
}
assert(generics&&degenerates);
console.log(JSON.stringify({horizontalForecast:{nonpure:'x^3-3x',prime:p2,n:raw.length,actualRawResidueSquareSum:D,genericCells:generics,degenerateCells:degenerates,maxGenericLifts:maxGen,maxDegenerateLifts:maxDeg}}));
