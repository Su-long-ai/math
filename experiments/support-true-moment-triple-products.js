'use strict';
const assert=require('node:assert/strict');
const N=x=>BigInt(x), mod=(x,p)=>((x%p)+p)%p;
const sum=xs=>xs.reduce((a,b)=>a+b,0n);
const prod=xs=>xs.reduce((a,b)=>a*b,1n);
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function W(L,R,j){return sum(L.map(x=>x**N(j)))-sum(R.map(x=>x**N(j)));}
function evaluate(coeff,x){return coeff.reduce((v,c)=>x*v+c,0n);}
function exactInfix(L,R,f){
  const g=L.map(f).concat(R.map(x=>-f(x)));
  for(let b=1;b<255;++b){
    let z=0n;
    for(let i=0;i<8;++i)if((b>>i)&1)z+=g[i];
    if(z===0n)return false;
  }
  return true;
}
function rows(A,f){
  const buckets=new Map();
  for(let i=0;i<A.length;++i)for(let j=i+1;j<A.length;++j)
    for(let k=j+1;k<A.length;++k)for(let l=k+1;l<A.length;++l){
      const roots=[A[i],A[j],A[k],A[l]], s=sum(roots.map(f));
      if(!buckets.has(s))buckets.set(s,[]);
      buckets.get(s).push({roots,m:(1n<<N(i))|(1n<<N(j))|(1n<<N(k))|(1n<<N(l))});
    }
  const out=[], seek=[11n,13n,17n,19n,23n,29n,31n];
  let witness=null;
  for(const B of buckets.values())for(let i=0;i<B.length;++i)for(let j=i+1;j<B.length;++j){
    if(B[i].m&B[j].m)continue;
    const L=B[i].roots,R=B[j].roots;
    if(!exactInfix(L,R,f))continue;
    if(out.length<1200)out.push([L,R]);
    const x=W(L,R,1),y=W(L,R,2);
    if(!witness&&x&&y)for(const p of seek)
      if(x%p===0n&&y%p===0n&&new Set([...L,...R].map(z=>mod(z,p))).size===8){
        witness={L,R,p};break;
      }
    if(out.length>=1200&&witness)return {out,witness};
  }
  return {out,witness};
}
function anchored(L,R,f){
  const D=[null,...[1,2,3,4].map(j=>W(L,R,j))];
  assert(sum(L.map(f))===sum(R.map(f)));
  const [a,c,d,xi]=L;
  for(const [X,Y] of [[L,R],[R,L]]){
    const [a,b,c,d]=X, S=sum(X),u=a+b-c-d,v=a+c-b-d,w=a+d-b-c;
    const z=u*u+v*v+w*w;
    assert.equal(4n*sum(X.map(x=>x*x)),S*S+z);
    assert.equal(16n*sum(X.map(x=>x*x*x)),S**3n+3n*S*z+6n*u*v*w);
  }
  assert.equal((D[1]*D[1]+D[2])%2n,0n);
  assert.equal((D[1]**3n+3n*D[1]*D[2]+2n*D[3])%6n,0n);
  const e=D[1],E=(e*e+D[2])/2n,F=(e**3n+3n*e*D[2]+2n*D[3])/6n;
  const s1=a+c+d,s2=a*c+a*d+c*d,s3=a*c*d;
  const P=[1n,e-s1,s2-s1*e+E,-s3+s2*e-s1*E+F];
  const N4=e**4n+6n*e*e*D[2]+3n*D[2]*D[2]+8n*e*D[3]+6n*D[4];
  assert.equal(N4%24n,0n);
  const U=N4/24n, p2=a+c,q2=a*c;
  const P2=[1n,e-p2,E-p2*e+q2], C3=F-p2*E+q2*e,C4=U-p2*F+q2*E;
  const H=x=>prod([a,c,d].map(y=>x-y)),Hstar=x=>evaluate(P,x);
  const rawHeight=[...L,...R].reduce((v,x)=>[v,x<0n?-x:x].reduce((a,b)=>a>b?a:b),0n);
  if(D[1]+(16n*rawHeight+1n)*D[2]===0n)assert(D[1]===0n&&D[2]===0n&&D[3]===0n);
  for(const b of R){
    const opp=R.filter(x=>x!==b), gaps=opp.map(x=>xi-x),
      value=Hstar(b), Q=x=>prod(R.map(y=>x-y)),Qstar=x=>(x-xi)*Hstar(x)+(xi-b)*value;
    assert(value!==0n&&value===prod(gaps));
    assert.equal(value,(b-d)*evaluate(P2,b)+C3);
    assert.equal((xi-b)*value,C4-d*C3);
    for(const x of [a,c,d,xi,...R,0n,1n])assert.equal(Q(x),Qstar(x));
    for(const y of opp){
      const den=y-b,T=Hstar(y)-value;
      assert(T%den===0n);
      assert.equal((y-xi)*(T/den),-value);
    }
    assert(f(xi)-sum(gaps.map(g=>f(xi-g)))===f(b)-sum([a,c,d].map(f)));
    for(const p of [11n,17n,31n]){
      if(D[1]%p===0n&&D[2]%p===0n&&D[3]%p===0n)assert.equal(mod(value,p),mod(H(b),p));
    }
  }
  return [D[1],D[2],D[4]];
}
const dot=(X,Y)=>sum(X.map((x,i)=>x*Y[i]));
const det=(U,V,W)=>U[0]*(V[1]*W[2]-V[2]*W[1])+U[1]*(V[2]*W[0]-V[0]*W[2])+U[2]*(V[0]*W[1]-V[1]*W[0]);
function projective(rows, w, p){
  const K=[];
  for(let a=0n;a<p;++a)for(let b=0n;b<p;++b)K.push([1n,a,b]);
  for(let b=0n;b<p;++b)K.push([0n,1n,b]);
  K.push([0n,0n,1n]);
  assert.equal(N(K.length),p*p+p+1n);
  const units=new Map(), counts=K.map(()=>0),live=[];
  let full3=0,rawPrimitive=0;
  for(let i=0;i<w.length;++i){
    const W=w[i], [L,R]=rows[i];
    if(new Set([...L,...R].map(x=>mod(x,p))).size!==8)continue;
    assert(W.some(x=>x%p!==0n));
    let hits=0;
    for(let k=0;k<K.length;++k)if(dot(K[k],W)%p===0n){counts[k]++;hits++;};
    assert.equal(N(hits),p+1n);
    if(W[0]%p===0n&&W[1]%p===0n){
      assert(W[2]%p!==0n);
      ++full3;
      assert(K.filter(k=>k[2]!==0n).every(k=>dot(k,W)%p!==0n));
    }
    if(W[0]%p&&W[1]%p){
      const all=[];
      for(let a=1n;a<p;++a)if((W[0]+a*W[1])%p===0n)all.push(a);
      assert.equal(all.length,1);
      units.set(all[0],1+(units.get(all[0])||0));
      rawPrimitive++;
    }
    live.push(W);
  }
  assert.equal(sum(counts.map(N)),N(live.length)*(p+1n));
  assert.equal([...units.values()].reduce((a,b)=>a+b,0),rawPrimitive);
  let triples=0;
  for(let i=0;i+2<live.length;i+=3){
    const [x,y,z]=live.slice(i,i+3);
    if(det(x,y,z)%p!==0n)
      assert(K.some(k=>dot(k,x)%p===0n&&dot(k,y)%p===0n)&&
        !K.some(k=>[x,y,z].every(w=>dot(k,w)%p===0n)));
    else assert(K.some(k=>[x,y,z].every(w=>dot(k,w)%p===0n)));
    triples++;
  }
  const short=live.slice(0,30), rays=new Map();
  for(const z of short){
    const fst=mod(z.find(x=>mod(x,p)!==0n),p);
    let inv=1n;
    while(fst*inv%p!==1n)++inv;
    const tag=z.map(x=>mod(x*inv,p)).join(',');
    rays.set(tag,1n+(rays.get(tag)||0n));
  }
  const r2=sum([...rays.values()].map(x=>x*x)),r3=sum([...rays.values()].map(x=>x**3n));
  const lines=K.map(k=>N(short.filter(z=>dot(k,z)%p===0n).length));
  let collinear=0n;
  for(const a of short)for(const b of short)for(const c of short)if(det(a,b,c)%p===0n)collinear++;
  assert.equal(sum(lines.map(z=>z*z)),N(short.length)**2n+p*r2);
  assert.equal(sum(lines.map(z=>z**3n)),collinear+p*r3);
  return {prime:Number(p),varianceTripleFixture:short.length,rawInjectiveRows:live.length,units:rawPrimitive,fullModFirstThreeButNotFourth:full3,
    projectiveDeterminants:triples,slopeNames:units.size,positivePlanes:counts.filter(x=>x>0).length};
}
const A=Array.from({length:39},(_,i)=>N(i-16)).filter(x=>x!==0n);
const configs=[{name:'pure',a3:1n, f:x=>x**3n},
 {name:'nonmonic-nonpure',a3:2n,f:x=>2n*x**3n-3n*x*x+7n*x+5n}];
const output=[];
for(const {name,a3,f} of configs){
  const dat=rows(A,f);assert(dat.out.length>200);
  const w=dat.out.map(([L,R])=>anchored(L,R,f));
  assert(w.some(u=>u[0]&&u[1]));
  const regression=[11n,17n,31n].filter(p=>a3%p!==0n).map(p=>projective(dat.out,w,p));
  if(dat.witness){
    const {L,R,p}=dat.witness, V=anchored(L,R,f);
    const G=projective([[L,R]],[V],p);
    assert(G.fullModFirstThreeButNotFourth===1);
    output.push({name,actualProperCollisions:dat.out.length,projective:regression,
      physicalDoubleZeroExample:{L:L.map(Number),R:R.map(Number),q:Number(p),
        rawMoments:[1,2,3,4].map(j=>Number(W(L,R,j)))}});
  }else output.push({name,actualProperCollisions:dat.out.length,projective:regression});
}
assert(output.some(a=>a.physicalDoubleZeroExample));
console.log(JSON.stringify(output,null,2));

function verticalAffineCommonFactor(){
  const a=1n,c=12n,b=9n,beta=10n,f=x=>x**3n;
  const A=Array.from({length:77},(_,i)=>BigInt(i-34)).filter(x=>![0n,a,c,b,beta].includes(x));
  const bin=new Map(), key=L=>sum(L)+':'+sum(L.map(f));
  for(let i=0;i<A.length;++i)for(let j=i+1;j<A.length;++j)for(let l=j+1;l<A.length;++l){
    const R=[A[i],A[j],A[l]],s=key(R);
    if(!bin.has(s))bin.set(s,[]);
    bin.get(s).push(R);
  }
  let row;
  for(let i=0;i<A.length&&!row;++i)for(let j=i+1;j<A.length&&!row;++j)
    for(const R of bin.get(key([A[i],A[j],beta]))||[]){
      const L=[a,c,A[i],A[j]],U=[b,...R];
      if(new Set([...L,...U]).size!==8||!exactInfix(L,U,f))continue;
      row={L,R:U};
      break;
    }
  assert(row,'no actual vertical bad-gcd residual with proper roots');
  const {L,R}=row,d=L[2],xi=L[3],s=d+xi,p=d*xi;
  const D0=[null,...[1,2,3,4].map(j=>W([a,c],[b,beta],j))];
  const D1=[null,...[1,2,3,4].map(j=>W(L,R,j))];
  assert.equal(D0[1],D1[1]);
  assert.equal(D0[3],D1[3]);
  assert.equal(D0[3],0n);
  assert(D0[2]!==D1[2]);
  const k=(D1[2]-D0[2])/2n;
  assert(k!==0n&&2n*k===D1[2]-D0[2]);
  const g=D1[1]-a-c;
  const data=D=>{
    const e=D[1],E=(e*e+D[2])/2n,F=(e**3n+3n*e*D[2]+2n*D[3])/6n;
    const U=(e**4n+6n*e*e*D[2]+3n*D[2]*D[2]+8n*e*D[3]+6n*D[4])/24n;
    return {F2:[1n,e-a-c,E-(a+c)*e+a*c], C3:F-(a+c)*E+a*c*e,C4:U-(a+c)*F+a*c*E};
  };
  const G0=data(D0), G1=data(D1);
  const {F2,C3,C4}=G1;
  assert.deepEqual(G0.F2,[1n,-b-beta,b*beta]);
  assert(G0.C3===0n&&G0.C4===0n);
  assert.deepEqual(F2,[1n,-b-beta,b*beta+k]);
  assert.equal(C3,k*g);
  assert.equal(k*p,k*(b+g)*(s-b)-C4);
  for(const z of R.slice(1)){
    const q=(z*z-s*z+p)*evaluate(F2,z)+(z-s)*C3+C4;
    assert.equal(q,0n);
    const nonzero=2n*k*(z-beta)*(g*(b+g))-(z-beta)*(2n*C4-k*k)
      -k*(z-beta)**2n*(b+g-z);
    assert(nonzero!==0n||z===beta||2n*k*(g*(b+g))-(2n*C4-k*k)===k*(z-beta)*(b+g-z));
  }
  return {physicalLeft:L.map(Number),physicalRight:R.map(Number),invisibleCounterpart:Number(beta),
    firstMomentDifference:Number(D0[1]),actualNonzeroK:Number(k),
    baseMoments:D0.slice(1).map(Number),realMoments:D1.slice(1).map(Number)};
}
console.log(JSON.stringify({verticalAffineCommonFactor:verticalAffineCommonFactor()},null,2));
