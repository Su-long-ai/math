// Run with node experiments/check_support_critical_ratio_square_gap_forecast.js
// Exact integers throughout. Tests actual scores and gap classes, not residue-only tuples.
const check=(v,msg)=>{if(!v) throw Error(msg)};
const abs=x=>x<0n?-x:x;
const max=(a,b)=>a>b?a:b;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
const mod=(x,p)=>(x%p+p)%p;
const fx=(x,k)=>x*x*x+k*x;
function decompose(a){
  const sign=a<0n?-1n:1n;
  a=abs(a);
  let c=sign,u=1n;
  for(let j=2n;j*j<=a;j++){
    let k=0;while(a%j===0n){a/=j;k++;}
    if(k&1)c*=j;
    for(let i=0;i<(k>>1);i++)u*=j;
  }
  return [c*a,u];
}
function E(k,T,x,A,a,h){
  const d=3n*x*x+k;
  return [T*a**6n-d*A*h*h*a**4n+3n*x*A*A*h**4n*a*a-A**3n*h**6n,
    -2n*d*A*h*a**4n+12n*x*A*A*h**3n*a*a-6n*A**3n*h**5n];
}
function testLine(row,a,b,h){
  const {k,T,x,y,z,w,A,B,u,v}=row;
  check(a!==0n&&b!==0n&&a*u-b*v===h,'invalid exact forecast');
  check(x-y===A*u*u&&z-w===B*v*v,'invalid gap');
  const F=T-fx(x,k)+fx(x-A*u*u,k);
  check(F===fx(z,k)-fx(w,k)&&F%(v*v)===0n,'sextic divisibility');
  const [e0,e1]=E(k,T,x,A,a,h);
  check((a**6n*F-e0-b*v*e1)%(v*v)===0n,'bad full Taylor remainder');
  if(e0!==0n){check(e0%v===0n,'first Taylor decoder');return 0;}
  if(e1!==0n){check((b*e1)%v===0n,'second Taylor decoder');return 1;}
  check(h!==0n,'impossible virtual zero root');
  const C=x*a*a-A*h*h;
  check(3n*C*C+k*a**4n===0n,'missing virtual derivative zero');
  check(a**6n*(fx(x,k)-T)===C**3n+k*C*a**4n,'wrong virtual T');
  return 2;
}
const second={k:0n,T:1468n,x:13n,y:12n,z:10n,w:1n,A:1n,B:1n,u:1n,v:3n};
check(testLine(second,3n,-1n,6n)===1,'not a second Taylor case');
const exceptional={k:-3n,T:124852n,x:50n,y:14n,z:17n,w:13n,A:1n,B:1n,u:6n,v:2n};
check(testLine(exceptional,2n,-1n,14n)===2,'not a virtual critical point case');
check(new Set(Object.values(second).slice(2,6)).size===4&&
      new Set(Object.values(exceptional).slice(2,6)).size===4,'unprivate Taylor seeds');

function literalFamily(t){
  check(t%2n===1n&&t>=1n,'fixture uses positive odd t');
  const qn=5n*(64n*(t+1n)**6n-t**6n)-71n*(4n*(t+1n)**2n-t*t)-51n;
  check((qn+15n)%t===0n&&(qn-15n)%(t+1n)===0n,'integral polynomial roots');
  const x=2n*(qn+15n)/t+60n*t*t,y=x-120n*t*t;
  const z=(qn-15n)/(t+1n)-240n*(t+1n)**2n,w=z+480n*(t+1n)**2n;
  const A=120n,B=-120n,u=t,v=2n*(t+1n),k=-51120n,T=-4406400n;
  check(x-y===A*u*u&&z-w===B*v*v&&gcd(x-y,z-w)===120n,'wrong true gaps');
  check(fx(x,k)-fx(y,k)+fx(z,k)-fx(w,k)===T,'wrong exact nonzero level');
  const m1=x+y,m2=z+w;
  check(u*m1-v*m2===120n,'not fixed split norm factor');
  check(A*(u*m1)**2n+B*(v*m2)**2n!==0n,'zero center norm');
  check(new Set([x,y,z,w]).size===4&&[x,y,z,w].every(s=>s>0n),'untrue physical family');
  return {k,T,x,y,z,w,A,B,u,v};
}
{
  const base=literalFamily(11n);
  for(const H of [1001n,4001n,16001n]){
    const input=new Set([base.x,base.y,base.z,base.w]),norms=new Set();
    let K=0;
    for(let t=H;20n*t<=21n*H;t+=2n){
      const q=literalFamily(t);
      for(const coord of ['x','y','z','w']){
        check(!input.has(q[coord]),'cross-parameter root collision');input.add(q[coord]);
      }
      norms.add(q.A*(q.u*(q.x+q.y))**2n+q.B*(q.v*(q.z+q.w))**2n);
      K++;
    }
    check(input.size===4*K+4&&norms.size===K,'insufficient private norm diversity');
    console.log('true fixed T,D=-1 (no middle asserted)',String(H),K,input.size);
  }
  let offAxis=0;
  for(const p of [7n,17n,43n]){
    const q0=literalFamily(19n);
    for(let j=0n;j<30n;j++){
      const q=literalFamily(19n+2n*p*j);
      check(mod(q.u*q0.v-q.v*q0.u,p)===0n,'manufactured congruence failed');
      const h=q.u*q0.v-q.v*q0.u;
      if(h!==0n)offAxis++;
      testLine(q,q0.v,q0.u,h);
    }
  }
  check(offAxis===87,'no real nonzero carries');
}
for(const k of [0n,6n,-21n]){
  const N=92n;
  const input=Array.from({length:Number(N)},(_,i)=>BigInt(i+1)).filter(x=>x%7n!==0n&&x%11n!==0n);
  const scores=new Map();
  for(const x of input)for(const y of input)if(x!==y){
    const d=fx(x,k)-fx(y,k);
    if(!scores.has(d))scores.set(d,[]);
    scores.get(d).push([x,y]);
  }
  let rows=0,primitive=0,classes=0,large=0;
  for(const p of [13n,47n,89n,101n]){
    for(const T of [126n,-126n,625n,p,-p,5n*p,7n*p,3504n,4927n]){
      const branches=new Map(),byClass=new Map();
      for(const [score,first] of scores){
        if(score===0n||score===T||!scores.has(T-score))continue;
        for(const [x,y] of first)for(const [z,w] of scores.get(T-score)){
          if(new Set([x,y,z,w]).size!==4)continue;
          const g1=x-y,g2=z-w,s=gcd(g1,g2);
          if(g1%p===0n||g2%p===0n)continue;
          const [c1,u]=decompose(g1/s),[c2,v]=decompose(g2/s),D=c1*c2;
          check(T%s===0n&&gcd(u,v)===1n&&gcd(c1,c2)===1n,'not primitive');
          let alpha=1n;while(mod(alpha*g2-g1,p)!==0n)alpha++;
          let r=1n;while(mod(r*v-u,p)!==0n)r++;
          check(mod(r*r*c1-alpha*c2,p)===0n,'squared ratio not correct');
          const id=[alpha,D,s,c1,c2,r].join('/');
          if(!branches.has(id))branches.set(id,{u,v,lines:new Set(),pairs:new Set()});
          const seed=branches.get(id);
          const h=u*seed.v-v*seed.u;
          check(h%p===0n,'determinant not divisible by prime');
          check(h*h*s*s*abs(D)<=N*N,'box area bound');
          seed.lines.add(h);
          seed.pairs.add([u,v].join('/'));
          if(p*p*s*s*abs(D)>N*N){
            check(h===0n&&u===seed.u&&v===seed.v,'large D not collinear/unique');
            large++;
          }
          testLine({k,T,x,y,z,w,A:s*c1,B:s*c2,u,v},seed.v,seed.u,h);
          if(s===1n)primitive++;
          rows++;
          const key=[D,alpha].join('/');
          if(!byClass.has(key))byClass.set(key,true);
        }
      }
      classes+=byClass.size;
    }
  }
  check(rows>0&&primitive>0&&large>0&&classes>0,'missing modular cases');
  console.log('prime-ratio actual rows',String(k),{rows,primitive,large,classes});
}

function testCenter(k,x,y,z,w){
  const T=fx(x,k)-fx(y,k)+fx(z,k)-fx(w,k),g1=x-y,g2=z-w;
  const m1=x+y,m2=z+w,h=g1+g2,C=g1*m1*m1+g2*m2*m2,Xi=4n*T-3n*C;
  check(T!==0n&&g1!==0n&&g2!==0n,'invalid center source');
  check(Xi===g1**3n+g2**3n+4n*k*h,'wrong center remainder');
  if(Xi!==0n){
    check(h!==0n&&Xi%h===0n,'missing exact signed sum divisor');
    check(3n*g1*g2===h*h+4n*k-Xi/h,'wrong gap product on center');
    return C===0n ? 3 : 0;
  }
  if(h!==0n){check(g1*g1-g1*g2+g2*g2===-4n*k,'nonpure fixed gap locus');return 1;}
  check(4n*T===3n*g1*(m1-m2)*(m1+m2),'split center factorization');
  return 2;
}
check(testCenter(-21n,30n,20n,41n,39n)===1,'nonpure fixed gap seed');
check(testCenter(0n,13n,12n,20n,21n)===2,'opposite gap seed');
check(testCenter(0n,21n,19n,6n,14n)===3,'zero center seed');
let recovered=0;
for(const [q,t0] of [[7n,19n],[17n,19n],[63n,19n],[175n,11n]]){
  const s=literalFamily(t0), t=literalFamily(t0+2n*q);
  const D=s.u*t.v-s.v*t.u;
  check(D!==0n&&D%q===0n&&gcd(s.u*s.v,q)===1n,'invalid independent primitive seeds');
  for(let j=0n;j<60n;j++){
    const a=literalFamily(t0+2n*q*j);
    const E=a.u*s.v-a.v*s.u,F=a.u*t.v-a.v*t.u;
    check(E%q===0n&&F%q===0n&&gcd(a.u,a.v)===1n,'not same primitive box branch');
    check(F*s.u-E*t.u===D*a.u&&F*s.v-E*t.v===D*a.v,'two determinants fail to recover');
    const W=120n*a.u*a.v;
    check(abs((a.x-a.y)*(a.z-a.w))===W*W,'wrong dual square part');
    testCenter(a.k,a.x,a.y,a.z,a.w);
    recovered++;
  }
}
for(const [q,cap] of [[8n,4],[16n,4],[27n,2],[63n,4],[175n,4]]){
  const roots=new Map();
  for(let a=1n;a<q;a++)if(gcd(a,q)===1n){
     const r=mod(a*a,q); roots.set(r,(roots.get(r)??0)+1);
  }
  check([...roots.values()].every(x=>x<=cap),'unit CRT root cap');
}
console.log('two-seed exact recovery and all center branches',recovered);
