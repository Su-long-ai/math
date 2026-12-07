/* Exact gates for the bound on true one-pole shadows. Run with Node. */
"use strict";
function need(x,msg) {if(!x)throw new Error(msg);}
const f=(x,k)=>x*x*x+k*x;
const CScore=(z,k)=>z.reduce((s,x)=>s+f(x,k),0);
const swap=(z,i,j)=>z.map((v,k)=>k===i?z[j]:k===j?z[i]:v);
const perm=[2,3,0,1];
const a=[1,2,3,4,5,6,7,8,9,10,11,12,24,26,47,49,53,55];
function isOnRealRationalOnePolePlane(z,k,r) {
  // Just the Q-plane witnesses from the degree-three theorem, not all charts.
  for(let i=0;i<3;i++) {
    const v=z[i], u=z[(i+1)%3], w=z[(i+2)%3];
    const A=u+w, b=u-w;
    if(A===0)return true;
    if(r===null)continue;
    for(const c of [r,-r])
      if(3*A*b*b===4*(f(c,k)-f(v,k))) {
        need(4*CScore(z,k)===A*A*A+4*k*A+4*f(c,k),"plane signed level");
        return true;
      }
  }
  return false;
}
const choices=[[0,0],[-3,1],[-12,2],[1,null]];
let realRows=0, realBad=0;
for(const [k,r] of choices) {
  const levels=new Map(),badByHead=[0,0,0,0];
  for(const x of a)for(const b of a)for(const y of a)for(const u of a) {
    if(new Set([x,b,y,u]).size<4)continue;
    const row=[x,b,-y,-u], C=CScore(row,k);
    if(C===0)continue;
    const bad=j=>isOnRealRationalOnePolePlane(row.filter((_,i)=>i!==j),k,r);
    const B=[0,1,2,3].map(bad);
    const same=swap(row,0,1), other=perm.map(i=>-row[i]);
    need(CScore(same,k)===C&&CScore(other,k)===-C,"genuine original scores");
    for(let i=0;i<4;i++) {
      need(B[i]===isOnRealRationalOnePolePlane(same.filter((_,j)=>j!==(i===0?1:i===1?0:i)),k,r),"same-sign head involution");
      need(B[i]===isOnRealRationalOnePolePlane(other.filter((_,j)=>j!==perm[i]),k,r),"opposite-sign head involution");
      for(let j=i+1;j<4;j++)need(row[i]+row[j]!==0,"real cancellation cylinder removed by privacy");
    }
    // Integer rescaling of one identical positive unary weight in each physical slot.
    const wgt=row.reduce((v,t)=>v*(1+Math.abs(t)%3),1);
    if(!levels.has(C))levels.set(C,[0,0,0,0,0]);
    const data=levels.get(C);
    data[0]+=wgt;
    for(let i=0;i<4;i++){if(B[i]){data[i+1]+=wgt;realBad++;}}
    realRows++;
  }
  for(const [C,vec] of levels) {
    const alt=levels.get(-C);
    need(vec[0]===alt[0]&&vec[1]===vec[2]&&vec[3]===vec[4],"fixed-C true weighted symmetry");
    for(let i=0;i<4;i++)badByHead[i]+=vec[0]*vec[i+1];
  }
  need(new Set(badByHead).size===1,"outer weight m_C is restored exactly");
}
need(realBad>0,"real one-pole witnesses exist");

// Algebra in Z[ω], ω²+ω+1=0, checks the genuine nonreal cylinders.
const add=([a,b],[c,d])=>[a+c,b+d];
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d];
const sc=([a,b],n)=>[a*n,b*n];
const c3=z=>mul(z,mul(z,z));
const fe=(z,k)=>add(c3(z),sc(z,k));
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const line=[0n,-1n];
need(eq(c3(line),[-1n,0n]),"cube-root opposite direction");
let cyl=0;
for(const k of [-3n,1n,7n])for(let z=-15n;z<=15n;z++)for(let K=-20n;K<=20n;K++) {
  const t=K-z*z*z-k*z;
  // (1−ω)(2+ω)=3. y and u are nonreal unless t=0.
  const y=sc([2n,1n],t);
  const u=mul(line,y);
  need(eq(add(fe(y,k),fe(u,k)),[3n*k*t,0n]),"exact linear W on nonreal cylinder");
  need((y[1]===0n)===(t===0n),"no nonzero real point");
  cyl++;
}
console.log("PASS: "+realRows+" real distinct-root rows, "+realBad+
            " true one-pole tags, "+cyl+" nonreal cylinder checks; weighted head symmetries exact.");
