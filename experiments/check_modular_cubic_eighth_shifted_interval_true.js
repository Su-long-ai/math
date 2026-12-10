'use strict';
const assert=require('node:assert/strict');
const abs=x=>x<0n?-x:x, gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
const mod=(x,m)=>(x%m+m)%m, dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const vec=x=>[x,x*x,x*x*x], plus=(a,b)=>a.map((x,i)=>x+b[i]),diff=(a,b)=>a.map((x,i)=>x-b[i]);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const nz=v=>v.some(x=>x!==0n),mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],
     conj=([a,b])=>[a,-b], cNorm=([a,b])=>a*a+b*b;
const fstr=x=>typeof x==='bigint'?x.toString():x;
const Z=[0n,0n,0n], C=[0n,0n],one=[1n,0n];
const key=v=>v.join(',');
function addTo(m,v,w,p) {
  const k=key(v);
  if(m.has(k)){const old=m.get(k);old.w=plus(old.w,w);old.p+=p;}
  else m.set(k,{v,w,p});
}
function powers(A,k) {
  let m=new Map([[key(Z),{v:Z,w:one,p:1n}]]);
  for(let j=0;j<k;j++){
    const M=new Map();
    for(const {v,w,p} of m.values())for(const {x,z,a} of A)addTo(M,plus(v,vec(x)),mul(w,z),p*a);
    m=M;
  }
  return m;
}
function oneTest(name,raw,q,origin,a,expectedRank,expectVertical) {
  q=BigInt(q);origin=BigInt(origin);a=a.map(BigInt);raw=raw.map(BigInt);
  assert(gcd(a[2],q)===1n);
  const A=raw.map((x,i)=>{
    const v=BigInt(i%3+1),w=mod(BigInt(i),4n);
    return {x,z:w===0n?[v,0n]:w===1n?[0n,v]:w===2n?[-v,0n]:[0n,-v],a:v};
  });
  const J=raw[raw.length-1]-raw[0]+1n;
  assert(J<=q);
  const rawCoefficients=[a[0]-2n*a[1]*origin+3n*a[2]*origin*origin,a[1]-3n*a[2]*origin,a[2]];
  const rawConst= -a[0]*origin+a[1]*origin*origin-a[2]*origin**3n;
  const P=x=>mod(dot(a,vec(x)),q);
  for(const {x} of A) {
    const r=mod(x+origin,q);
    assert.equal(P(x),mod(dot(rawCoefficients,vec(r))+rawConst,q));
  }
  const m4=powers(A,4),m6=powers(A,6),
        e12=[...m6.values()].reduce((s,x)=>s+x.p*x.p,0n),
        mMod=new Map();
  for(const {v,w,p} of m4.values())addTo(mMod,[mod(dot(a,v),q)],w,p);
  const modWeighted=[...mMod.values()].reduce((s,x)=>s+cNorm(x.w),0n);
  const modPositive=[...mMod.values()].reduce((s,x)=>s+x.p*x.p,0n);
  const diffs=new Map();
  for(const x of m4.values())for(const y of m4.values())addTo(diffs,diff(x.v,y.v),mul(x.w,conj(y.w)),x.p*y.p);
  let byPhysicalDefect=[0n,0n],byPositive=0n,rank=0,v1,v2,plane,congruentVectors=0n,L3=0n,l3field=0n;
  for(const {v,w,p} of diffs.values()) {
    L3+=p**3n;
    if(dot(a,v)%q!==0n)continue;
    congruentVectors++;l3field+=p**3n;
    byPhysicalDefect=plus(byPhysicalDefect,w);byPositive+=p;
    if(!nz(v))continue;
    if(rank===0){v1=v;rank=1;}
    else if(rank===1&&nz(cross(v,v1))){v2=v;plane=cross(v1,v2);rank=2;}
    else if(rank===2&&dot(plane,v)!==0n){rank=3;}
  }
  assert.deepEqual(byPhysicalDefect,[modWeighted,0n]);
  assert.equal(byPositive,modPositive);
  assert(modWeighted<=byPositive&&L3<=e12*e12&&byPositive**3n<=l3field*congruentVectors**2n);
  if(expectedRank!==undefined)assert.equal(rank,expectedRank);
  if(expectVertical==='one')assert(v1[0]===0n&&v1[1]===0n&&v1[2]%q===0n);
  if(expectVertical==='two'){
    assert(plane[2]===0n);
    const g=gcd(plane[0],plane[1]), b1=plane[0]/g,b2=plane[1]/g;
    for(const {v} of diffs.values())if(dot(a,v)%q===0n) {
      const h=b2!==0n?v[0]/b2:-v[1]/b1;
      assert.deepEqual(v.slice(0,2),[b2*h,-b1*h]);
      assert.equal(mod((a[0]*b2-a[1]*b1)*h+a[2]*v[2],q),0n);
    }
  }
  if(q<=101n) {
    // Independent actual Fourier sample on the cyclic group.
    let G=0;
    for(let k=0n;k<q;k++) {
      let re=0,im=0;
      for(const {x,z} of A) {
        const angle=2*Math.PI*Number(mod(k*P(x),q))/Number(q),
          [c,s]=[Math.cos(angle),Math.sin(angle)];
        re+=Number(z[0])*c-Number(z[1])*s; im+=Number(z[0])*s+Number(z[1])*c;
      }
      G+=(re*re+im*im)**4/Number(q);
    }
    assert(Math.abs(G-Number(modWeighted))<=1e-9*Math.max(1,Number(modWeighted)));
  }
  console.log(JSON.stringify({name,q,origin,J,n:A.length,rank,
    plane,actualCongruentVectors:congruentVectors,modWeighted,modPositive,e12},(_,x)=>fstr(x)));
}
oneTest('prime wrap with holes and rank three',[1,2,4,6,8,10],17,15,[5n,3n,1n],3);
oneTest('prime power wrap arbitrary complex weights',[1,3,4,5,8,10],64,59,[-13n,11n,9n],3);
oneTest('rank two nonvertical integer cubic recovered',[-3,-2,-1,0,1,2,3,4],1000000006n,1000000002n,[0n,0n,1n],2);
oneTest('rank one nonvertical actual scalar lift',[-3,-2,-1,0,1,2,3],100000000006n,998877n,[100000n,0n,1n],1);
const R=997n, Ap=[-3n,-2n,-1n,0n,1n,2n,3n,4n,5n,6n].map(x=>x*R),Q=36n*R**3n;
oneTest('true rank two vertical plane after removing empty octets',Ap,Q,Q-2n,[R,1n,1n],2,'two');
oneTest('true rank one vertical after two modular projection levels',Ap,Q,Q-2n,[1n,1n,1n],1,'one');
console.log(JSON.stringify({shiftedCubicModularEighth:'PASS',finiteOnly:true}));
