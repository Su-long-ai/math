// Finite identities for true smooth auxiliary witness averages.
// Run: node experiments/polylog_friable_witness_averages.mjs
// Numerical replay tests identities and exponent ledgers, not asymptotics.
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const mod=(x,m)=>(x%m+m)%m;
const check=(ok,why)=>{if(!ok)throw Error(why);};
const add=(m,k,d=1)=>m.set(k,(m.get(k)||0)+d);
const primes=[2,3,5,7,11,13,17];
function smooth(H){
  let A=[1];
  for(const p of primes)A=A.concat(A.filter(x=>x*p<=H).map(x=>x*p));
  return A.sort((a,b)=>a-b);
}
function diff(A,B){
  const m=new Map();
  for(const a of A)for(const b of B)add(m,a-b);
  return m;
}
function pairs(A,B){
  const m=new Map();
  for(const a of A)for(const b of B){const k=a-b;
    if(!m.has(k))m.set(k,[]);
    m.get(k).push([a,b]);
  }
  return m;
}
function rows(A,sgn,M){
  const m=new Map();
  for(const a of A)for(const b of A)add(m,[a+sgn*b,mod(a,M)].join(":"));
  return m;
}
function divs(x){const q=[];for(let d=1;d<=x;d++)if(x%d===0)q.push(d);return q;}

let collisionCases=0,transposedShifts=0,collisions=0,zeroDebits=0;
for(const T of [40,80,125,190])
for(const d of smooth(18))for(const e of smooth(18)){
  const X=smooth(T/d).map(a=>d*a),Y=smooth(T/e).map(a=>e*a);
  const R=diff(X,Y),D=diff(X,X),E=diff(Y,Y);
  let L=0,Q=0;
  for(const r of R.values())L+=r*(r-1);
  for(const [h,r] of D)if(h!==0&&E.has(h)){
    check(h%d===0&&h%e===0,"true common nonzero divisor before averaging");
    Q+=r*E.get(h);transposedShifts++;
  }
  check(L===Q,"same-color shifted-square transpose");
  check(D.get(0)*E.get(0)===X.length*Y.length,"exact point-diagonal debit");
  collisions+=L;zeroDebits+=X.length*Y.length;collisionCases++;
}

let shiftedTests=0,literalPairs=0,shiftedCRT=0,squareTests=0,compressionChecks=0,weightedRelations=0;
for(const T of [60,110,150])for(const d of [2,3,5,7])for(const e of [3,5,7,11])
for(const M of [2,3,5,7])if(gcd(d*e,M)===1){
  const X0=smooth(T/d),Y0=smooth(T/e),X=X0.map(a=>d*a),Y=Y0.map(a=>e*a);
  const P=pairs(X,Y),Q=pairs(Y,X);
  for(const g of [-1,1]){
    const L=rows(X,g,M),R=rows(Y,g,M);
    for(const [u,U,mult] of [[X0,L,d],[Y0,R,e]]){
      const exact=[...U.values()].reduce((s,x)=>s+x*x,0);
      const tr=[...diff(u,u)].reduce((s,[l,w])=>s+(l%M===0?w*w:0),0);
      check(exact===tr&&gcd(mult,M)===1,"unit native residue genuine squared transpose");
      squareTests++;
    }
    for(const k of [-17,-6,-1,1,8,19])for(let r=0;r<M;r++){
      let direct=0,flip=0;
      for(const [b,A] of P)if(mod(b,M)===r){
        const B=(g<0?P:Q).get(b+k)||[];
        for(const [w1,v1] of A)for(const [w2,v2] of B){
          const s=(g<0?w1-w2:w1+v2),t=(g<0?v1-v2:v1+w2);
          check(t===s+k,"actual augmented signed shift");
          if(!s||!t)continue;
          check(s%d===0&&t%e===0,"actual shared witness factors in both signs");
          direct++;
        }
      }
      for(const [key,n] of L){
        const [s,xi]=key.split(":").map(Number);
        if(!s||!(s+k))continue;
        flip+=n*(R.get([s+k,mod(xi-r,M)].join(":"))||0);
      }
      check(direct===flip,"shifted positive sum/nonzero difference with true residue");
      literalPairs+=direct;shiftedCRT+=flip;shiftedTests++;
    }
  }
}
const A=smooth(260),P=pairs(A,A);
for(const [b,all] of P)if(b&&all.length>=5){
  const cnt=new Map();
  for(const [x,y] of all){
    const dx=divs(x).filter(q=>q<=10),dy=divs(y).filter(q=>q<=10);
    const d=dx[Math.abs(3*b+7*x+y)%dx.length],e=dy[Math.abs(b+x+7*y)%dy.length];
    add(cnt,[d,e].join(":"));
  }
  let chosenColl=0,trueColl=0;
  for(const [key,n] of cnt){
    const [d,e]=key.split(":").map(Number);
    const full=smooth(260/d).reduce((q,x)=>q+Number((d*x-b)%e===0&&smooth(260/e).includes((d*x-b)/e)),0);
    chosenColl+=n*(n-1);trueColl+=full*(full-1);
  }
  check(chosenColl>=all.length**2/cnt.size-all.length-1e-8 && trueColl>=chosenColl,
    "even adaptive true witness labeling charges real ordered collisions");
  const entries=[...cnt.entries()], probs=entries.map(([,w])=>w/all.length);
  const p2=probs.reduce((s,z)=>s+z*z,0);
  check(p2<=1/all.length+trueColl/all.length**2+1e-12,
    "true witness assignment square debit");
  for(const shift of [0,1,2]){
    const M=entries.map((_,i)=>entries.map((__,j)=>Number((i+j+shift)%3===0)));
    const row=Math.max(...M.map(row=>row.reduce((a,b)=>a+b,0)));
    const col=Math.max(...M[0].map((_,j)=>M.reduce((n,v)=>n+v[j],0)));
    let weight=0;
    for(let i=0;i<probs.length;i++)for(let j=0;j<probs.length;j++)
      weight+=M[i][j]*probs[i]*probs[j];
    check(weight<=Math.sqrt(row*col)*p2+1e-12,"witness menu Schur test");
    weightedRelations++;
  }
  compressionChecks++;
}

const rho=1/12-.00002,beta=.75-.000002,b0=beta-2/3,eta=.00005;
let ledgerBoxes=0;
for(let c=.101;c<=1.5*rho+1e-10;c+=.00032)
for(let d=.101;d<=1.5*rho+1e-10;d+=.00037){
  const v=c+d,t=v-2*rho;
  const rhs=p=>p*(beta-1/3)/2+beta*v/2-2*t;
  check(.082+2*eta<rhs(.8)&&.082+eta<b0-.0001,"adaptive factor menu anti-compression");
  check(1/8+eta<rhs(.96),"injective witness labels in moderately rich box");
  for(const p of [1.57,1.70,1.89,1.98]){
    const E=(4-p+Math.max(0,2-p-c))/6;
    check(E-2*b0+eta<(1-c)/3,"actual adjacent-factor aggregate sector");
  }
  check(1-1.631/3-2*b0+eta<(1-c)/3,"true common witness anchor debit");
  ledgerBoxes++;
}
check(collisions>2000&&literalPairs>1000&&shiftedTests>1000&&compressionChecks>100&&ledgerBoxes>2500,
  "replay exercised all intended strict sectors");
console.log(JSON.stringify({collisionCases,transposedShifts,collisions,zeroDebits,shiftedTests,literalPairs,
  shiftedCRT,squareTests,compressionChecks,weightedRelations,ledgerBoxes}));
