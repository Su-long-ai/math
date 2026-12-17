// Finite replay of actual factor menus, private ratios and bridge moments.
// Run: node experiments/polylog_friable_private_dual_moments.mjs
// Checks identities and finite inequalities, not any asserted asymptotic.
const gc=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const bG=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;};
const mod=(x,m)=>(x%m+m)%m;
const chk=(ok,why)=>{if(!ok)throw Error(why);};
const inc=(m,k,d=1)=>m.set(k,(m.get(k)||0)+d);
const pp=[2,3,5,7,11,13,17,19,23,29];
function smooth(M){let a=[1];for(const p of pp)a=a.concat(a.filter(x=>p*x<=M).map(x=>p*x));
 return a.sort((x,y)=>x-y);}
function dif(a,b){const d=new Map();for(const x of a)for(const y of b)inc(d,x-y);return d;}
function ds(x){const o=[];for(let d=1;d<=x;d++)if(x%d===0)o.push(d);return o;}
let oneEndCases=0, trueCollisions=0, endpointDiagonals=0;
for(const H of [35,80,135,260])for(const d of smooth(45)){
  const B=smooth(H),A=smooth(H/d).map(x=>d*x);
  const R=dif(A,B),RA=dif(A,A),RB=dif(B,B);
  let lhs=0,rhs=0;
  for(const n of R.values())lhs+=n*(n-1);
  for(const [h,n] of RA)if(h){chk(h%d===0,"genuine one-end factor divides actual nonzero difference");
    rhs+=n*(RB.get(h)||0);}
  chk(lhs===rhs,"one-end collision transpose with exact h=0 removal");
  oneEndCases++;trueCollisions+=lhs;endpointDiagonals+=A.length*B.length;
}

const stock=smooth(420),SET=new Set(stock);
const W=b=>stock.filter(w=>SET.has(w-b)).map(w=>[w,w-b]);
const law=(b,tag)=>{const o=new Map();const L=W(b);
 for(const [w,v] of L){const d=ds(w);const ind=mod(w+tag*(v+1),d.length);inc(o,d[ind],1/L.length);}
 const kept=[...o].sort((a,b)=>b[1]-a[1]).slice(0,7);const mass=kept.reduce((s,[,w])=>s+w,0);
 return new Map(kept.map(([x,w])=>[x,w/mass]));};
const l2=m=>[...m.values()].reduce((s,z)=>s+z*z,0);
let realOutputCases=0,residueMomentCases=0,privateRatios=0,ratioTerms=0;
const bank=[31,37,41,43,47,53,59,61,67];
for(const [b1,b2,b3] of [[1,5,8],[2,7,12],[3,8,11],[4,9,13],[5,14,19]]){
  const dist=new Map();let mass=0;
  const m1=law(b1,0);
  let b2Sq=0,b3Sq=0;
  for(const [x,p1] of m1){
    const m2=law(b2,mod(x,5));b2Sq=Math.max(b2Sq,l2(m2));
    for(const [z,p2] of m2){
      const m3=law(b3,mod(x+2*z,7));b3Sq=Math.max(b3Sq,l2(m3));
      for(const [u,p3] of m3){
        const vec=[x*x+1, (x+1)*z+z*z, (x+z+1)*u*u+(x-2*z)*u];
        const p=p1*p2*p3;mass+=p;inc(dist,vec.join(":"),p);
      }
    }
  }
  const real=l2(dist);
  chk(Math.abs(mass-1)<1e-9&&real<=8*l2(m1)*b2Sq*b3Sq+1e-9,
    "triangular actual conditional law collision bound");
  realOutputCases++;
  const hist=[...dist].map(([s,p])=>[s.split(":").map(Number),p]);
  const pairBad=new Map();
  let avg=0;
  for(const p of bank){
    const residueLaw=new Map();
    for(const[x,m]of hist)inc(residueLaw,x.map(n=>mod(n,p)).join(":"),m);
    avg+=l2(residueLaw)/bank.length;
    for(let i=0;i<hist.length;i++)for(let j=0;j<i;j++){
      if(hist[i][0].every((q,l)=>mod(q-hist[j][0][l],p)===0))
        inc(pairBad,[i,j].join(":"));
    }
    residueMomentCases++;
  }
  let corrections=0;
  for(const [key,count]of pairBad){
    const [i,j]=key.split(":").map(Number);
    const h=hist[i][0].find((q,l)=>q!==hist[j][0][l]);
    const loc=hist[i][0].indexOf(h);
    chk(h!==undefined&&count<=ds(Math.abs(h-hist[j][0][loc])).length,
      "bank collision divides a true nonzero coordinate");
    corrections+=2*count*hist[i][1]*hist[j][1]/bank.length;
  }
  chk(Math.abs(avg-real-corrections)<1e-8,"full modular dual moment is actual residue collision");
}
let seed=81;
const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
for(let s=0;s<4200;s++){
  const colors=[2,5,7],ts=colors.map(b=>{const a=W(b);return a[rand(a.length)];});
  const E=ts.map(([w,v],i)=>pp.filter(p=>v%p===0&&w%p!==0&&colors.every(b=>b%p!==0)
      &&ts.every(([u,z],j)=>i===j||(u%p!==0&&z%p!==0))).reduce((x,y)=>x*y,1));
  if(!E.every(d=>d>1))continue;
  let N=0n,D=1n,L=1n;
  for(let i=0;i<ts.length;i++){
    const [w,v]=ts[i].map(BigInt),k=BigInt(1+s%3),c=BigInt(1+rand(13));
    N=N*v**k+c*w**k*D;D*=v**k;
    const g=bG(N,D);N/=g;D/=g;
    const z=BigInt(E[i])**k;
    L*=z/bG(z,c);ratioTerms++;
  }
  chk(D%L===0n,"private rational denominator after cancellation");
  privateRatios++;
}

const eye=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1:0));
const mult=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,v,i)=>s+v*B[i][j],0)));
let bridgeTests=0,bridgeConflictTerms=0;
for(const [C,D] of [[2,3],[2,5],[3,5]])for(let j=1;j<14;j++){
  const X=stock.filter(x=>gc(x,C*D)===1&&SET.has(x-D*j)).slice(0,5);
  const Y=stock.filter(z=>gc(z,C*D)===1&&SET.has(z-C*j)).slice(0,5);
  if(X.length<3||Y.length<3)continue;
  const root=[...X,...Y],num=root.map(BigInt),den=root.map((n,i)=>BigInt(n-(i<X.length?D:C)*j));
  const N=root.length;
  const G=root.map((_,i)=>root.map((_,k)=>Number((i<X.length)!==(k<X.length)&&(i+7*k)%5!==0&&(k+7*i)%5!==0)));
  const F=root.map((_,i)=>root.map((_,k)=>Number(num[i]*den[k]===num[k]*den[i])));
  const power=[eye(N)];for(let k=1;k<=14;k++)power.push(mult(power.at(-1),G));
  const W14=power[14].reduce((s,row,i)=>s+row[i],0);
  if(!W14)continue;
  const S=Math.max(...F.map(r=>r.reduce((s,n)=>s+n,0)));
  const delta=Math.max(...G.map(r=>r.reduce((s,n)=>s+n,0)));
  chk(S<=2,"real Mobius injection on each actual shore");
  for(let j=2;j<=12;j++){
    let bad=0;
    for(let i=0;i<N;i++)for(let k=0;k<N;k++)if(F[i][k])
      bad+=power[j][i][k]*power[14-j][i][k];
    chk(bad<=S*delta**(7/6)*N**(1/6)*W14**(5/6)+1e-5,"actual endpoint-tied ratio conflict");
    bridgeConflictTerms+=bad;bridgeTests++;
  }
}
chk(oneEndCases>=20&&realOutputCases===5&&privateRatios>25&&bridgeTests>40,
 "nontrivial private dual moment replay coverage");
console.log(JSON.stringify({oneEndCases,trueCollisions,endpointDiagonals,realOutputCases,residueMomentCases,
  privateRatios,ratioTerms,bridgeTests,bridgeConflictTerms}));
