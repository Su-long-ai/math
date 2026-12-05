"use strict";
const assert=(b,m)=>{if(!b)throw Error(m)};
const I=[0,1,2,3], sup=(x,i)=>x[i]!==0;
const prod=L=>L.reduce((a,b)=>a*b,1), sum=L=>L.reduce((a,b)=>a+b,0);
const E=[1,-1,1,-1];
let modes=[];
for(let type=2;type<=4;type++)for(let j=0;j<16;j++){
  const A=I.filter(i=>j&(1<<i)); if(A.length!==type)continue;
  for(let a=0;a<2**(type-1);a++){
    let s=I.map(i=>A.includes(i)?(A[0]===i?1:(a&(1<<(A.indexOf(i)-1))?-1:1)):0);
    if(type===4&&s.every((u,i)=>u===s[0]*E[0]*E[i]))continue;
    modes.push(s);
  }
}
assert(modes.length===35,"12 pair+16 triple+7 full forms");
let charts=0, active=0, mixed=0, norms=0;
for(let x of I){
  let T=I.filter(i=>i!==x), seen=new Set();
  for(let a of modes){
    if(!sup(a,x))continue;
    const c=T.map(i=>a[i]*a[x]),rel=T.map((i,j)=>c[j]*E[i]), n=c.filter(u=>u).length;
    assert(!seen.has(c.join()),"distinct projective forms have distinct normalized test shift coefficients");
    seen.add(c.join());
    const rigid=n===3&&rel.every(z=>z===rel[0]);
    if(!rigid)active++;
    if(n===3&&!rigid){
      const z=rel.findIndex(e=>rel.filter(r=>r===e).length===1);
      assert(z>=0,"unique dissent");
      for(let X of [[3,4,7],[11,19,29],[8,30,51]]){
        const values=X.map((k,j)=>E[T[j]]*k*k*k), S=sum(values),
          L=sum(values.map((v,j)=>rel[j]*v)), eps=rel[(z+1)%3];
        assert((S-eps*L)/2===values[z],"exact level + mixed full shift reads true dissent");
        mixed++;
      }
    }
    charts++;
  }
}
for(let a of modes)if(a.every(x=>x!==0)){
  assert(I.some(x=>new Set(I.filter(i=>i!==x).map(i=>a[i]*E[i])).size===2),"every noncanonical full port has nonconstant one-source chart");
  norms++;
}
const A=Array.from({length:12},(_,i)=>i+3);
let U=new Map(),R=new Map(),Q=new Map();
const f=x=>x*x*x+7*x;
for(const x of A)for(const y of A)for(const z of A){
  let S=E[1]*f(x)+E[2]*f(y)+E[3]*f(z);
  R.set(S,(R.get(S)||0)+1);
  for(const w of A){let t=S+f(w); Q.set(t,(Q.get(t)||0)+1);}
}
const add=(m,k,v)=>m.set(k,(m.get(k)||0)+v), E6=sum([...R.values()].map(r=>r*r));
let dyads=0, thin=0, maxT=0;
for(let B=1; B<=Math.max(...Q.values()); B*=2){
  const levels=[...Q].filter(([t,b])=>B<=b&&b<2*B);
  if(!levels.length)continue; dyads++;
  let T=sum(levels.map(([_,b])=>b*b)); maxT+=T;
  U=new Map();for(let [t,b] of levels)for(let x of A)add(U,t-f(x),b);
  assert(sum([...U].map(([S,u])=>(R.get(S)||0)*u))===T,"exact 3+5 mass on true untrimmed dyad");
  assert(B*sum(U.values())<=A.length*T,"first-moment U count");
  for(const D of [1,4,16,64]){
    const N=sum([...U].filter(([_,u])=>u<=B*D).map(([S,u])=>(R.get(S)||0)*u));
    assert(N*N<=E6*D*A.length*T,"all dyads low-source Cauchy budget");
    thin++;
  }
}
assert(maxT===sum([...Q.values()].map(b=>b*b)),"cover exact all amplitudes");
console.log(JSON.stringify({modes:modes.length,charts,active,mixed,norms,rootCount:A.length,dyads,thin,E6,maxT}));

