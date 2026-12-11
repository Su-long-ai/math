'use strict';
const assert=require('node:assert/strict');
const mod=(a,b)=>((a%b)+b)%b;
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;};
const ratio=(a,b)=>{assert(b);if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];};
const ev=(P,v)=>P.reduceRight((a,b)=>a*v+b,0n);
function det(B){
  B=B.map(a=>a.slice());let d=1n,s=1n;
  for(let i=0;i<B.length-1;++i){
    let j=i;while(j<B.length&&!B[j][i])++j;
    if(j===B.length)return 0n;
    if(j!==i){[B[i],B[j]]=[B[j],B[i]];s=-s;}
    const q=B[i][i];
    for(let j=i+1;j<B.length;++j){
      for(let k=i+1;k<B.length;++k){
        const x=B[j][k]*q-B[j][i]*B[i][k];assert.equal(x%d,0n);B[j][k]=x/d;
      }
      B[j][i]=0n;
    }
    d=q;
  }
  return s*B[B.length-1][B.length-1];
}
function resultant(P,Q){
  const drop=a=>{a=a.slice();while(a.length>1&&!a[a.length-1])a.pop();return a;};
  P=drop(P);Q=drop(Q);const m=P.length-1,n=Q.length-1;
  const B=Array.from({length:m+n},()=>Array(m+n).fill(0n));
  for(let i=0;i<n;++i)for(let j=0;j<=m;++j)B[i][i+j]=P[m-j];
  for(let i=0;i<m;++i)for(let j=0;j<=n;++j)B[i+n][i+j]=Q[n-j];
  return det(B);
}
const score=(P,m,k)=>P.reduce((q,x)=>q+x**3n+k*m*m*x,0n);
const signs=[1n,1n,-1n,-1n];
const rec=(P,d,m,b,k,native=null)=>{
  const Q=P.map((x,i)=>x+d[i]),R=P.map((x,i)=>b*x+m*d[i]);
  const PP=P.map((p,i)=>signs[i]*p),QQ=Q.map((p,i)=>signs[i]*p),RR=R.map((p,i)=>signs[i]*p);
  const C=score(PP,1n,k);
  assert(C!==0n);assert.equal(score(QQ,1n,k),C);assert.equal(score(RR,b,k),b**3n*C);
  if(native!==null){
    assert.equal(C%native,0n);
    assert.equal(new Set([...P,...Q].map(x=>mod(x**3n+k*x,native))).size,8);
  }
  const dir=QQ.map((q,i)=>q-PP[i]);
  const sums=(ids)=>[ids.reduce((s,i)=>s+dir[i]**3n,0n),
    ids.reduce((s,i)=>s+3n*PP[i]*dir[i]**2n,0n),
    ids.reduce((s,i)=>s+(3n*PP[i]**2n+k)*dir[i],0n)];
  const [A,B,L]=sums([0,1,2,3]);
  assert.equal(b*B,-(m+b)*A);assert.equal(b*L,m*A);
  if(A)assert.deepEqual(ratio(-B-A,A),[m,b]);else assert(B===0n&&L===0n);
  const [A0,B0,C0]=sums([0,1]),N=A0+B0+C0,v=dir[2],w=dir[3],X=PP[2],Y=PP[3];
  const E=[(m+b)*A0+b*B0,0n,3n*b*X,m+b], D=[m*A0-b*C0,-b*(3n*X*X+k),0n,m];
  const e=ev(E,v),j=ev(D,v);
  assert.equal(e,-3n*b*Y*w*w-(m+b)*w**3n);
  assert.equal(j,b*(3n*Y*Y+k)*w-m*w**3n);
  assert.equal((e+(m+b)*w**3n)**2n-3n*b*w**3n*j-3n*m*b*w**6n+3n*b*b*k*w**4n,0n);
  const elim=resultant(E,D);
  if(w&&elim)assert.equal(elim%w,0n);
  assert(b!==0n&&R[0]%b===0n&&R[1]%b===0n);
  assert.equal(new Set([...P,...Q]).size,(d[2]===0n?1:2)+(d[3]===0n?1:2)+4);
  return {P,Q,R,m,b,k,C,N,A,elim};
};
const S=rec([40n,60n,20n,100n],[1n,2n,3n,-1n],-1n,1n,-52783n,127n);
assert(S.A&&S.N&&S.elim&&new Set([...S.P,...S.Q,...S.R]).size===12);
const T=rec(S.R,[1n,2n,3n,-1n],2n,1n,S.k,127n);
assert(T.C===S.C&&T.A&&T.N&&T.elim);
const U=rec([30n,40n,62n,80n],[2n,4n,1n,3n],1n,2n,22277n);
assert(U.A&&U.N&&U.elim&&U.R[2]%2n!==0n&&U.R[3]%2n!==0n);
const ell=102n,t=1000n;
const W=rec([t+4n*ell,2n*t-ell,t-4n*ell,2n*t+ell],[500n,1000n,500n,1000n],17n,10n,-21n);
assert(W.A===0n&&W.N!==0n);

const L0=19n,k0=42n*L0*L0-7n;
// N=0 in a mixed sign selected pair.  Build it as roles 1 and 3,
// renumber their projection to slots 1,2 only after sign depression.
const Pz=[4n*L0,13n,L0,12n],Qz=[4n*L0+1n,13n,L0+2n,12n],
      Rz=[4n*L0-1n,13n,L0-2n,12n];
const sig=G=>G.map((x,i)=>signs[i]*x);
assert(score(sig(Pz),1n,k0)!==0n);
assert.equal(score(sig(Pz),1n,k0),score(sig(Qz),1n,k0));
assert.equal(score(sig(Pz),1n,k0),score(sig(Rz),1n,k0));
assert.equal(score([sig(Pz)[0],sig(Pz)[2]],1n,k0),score([sig(Qz)[0],sig(Qz)[2]],1n,k0));

// A genuinely nonmonic, shifted fixed cubic without changing the output ratio.
const raw=x=>2n*x+1n,g=x=>5n*((x-1n)**3n+4n*S.k*(x-1n));
const sg=R=>R.reduce((z,x,i)=>z+signs[i]*g(x),0n);
assert.equal(sg(S.P.map(raw)),sg(S.Q.map(raw)));
assert.equal(sg(S.P.map(raw)),sg(S.R.map(raw)));
assert.equal(sg(S.P.map(raw)),40n*S.C);

function projections(A,B){
  const seen=new Map();
  for(const x of A)for(const y of A)if(x!==y)for(const z of B)if(z!==x&&z!==y){
    const r=ratio(BigInt(z-x),BigInt(y-x)).join('/');
    seen.set(r,(seen.get(r)??0)+1);
  }
  return seen;
}
function geom(X,Y,Z,W){
  let n=0;
  for(const a of X)for(const b of X)if(a!==b)
    for(const c of Y)for(const d of Y)if(c!==d)
      for(const z of Z)if(z!==a&&z!==b)
        for(const w of W)if(w!==c&&w!==d&&(z-a)*(d-c)===(w-c)*(b-a))n++;
  return n;
}
const fixtures=[
  [[39,40,41,58,60,62],[17,20,23,99,100,101],[39,40,41],[17,20,23]],
  [Array.from({length:11},(_,i)=>i),Array.from({length:10},(_,i)=>3*i),[2,4,12],[3,6,15]],
  [[2,9,11,27,56,75,92,108],[0,1,6,7,12,27,52,71],[5,20,52,57],[2,3,8,23]]
];
let planes=0;
for(const [X,Y,Z,W] of fixtures){
  const A=projections(X,Z),B=projections(Y,W),
        n=[...A].reduce((s,[r,w])=>s+w*(B.get(r)??0),0);
  const g=geom(X,Y,Z,W);assert.equal(n,g);assert(n>0);planes+=n;
}
console.log('actual four-root Vieta two-read incidence',{
  actualC:String(S.C),nativePrime:'127',ratios:[S,T,U,W].map(o=>[String(o.m),String(o.b)]),
  realPartialDenominators:U.R.map(x=>String(ratio(x,U.b)[1])),
  verifiedNonzeroResultants:[S,T,U].map(o=>String(o.elim)),
  containedC:String(W.C),zeroSubtotalC:String(score(sig(Pz),1n,k0)),
  planarOrderedIncidences:planes
});


// Native c and native tenable row-score lag k on the SAME real cubic:
// tune the genuine midpoint and its fixed coefficient once, never p after
// looking at the new root.  This is a finite extra fixture, not a supplier.
{
  const p=127,pp=BigInt(p),D=[1n,2n,3n,-1n];
  const m=(v)=>((v%p)+p)%p;
  let hold;
  pick:for(let a=0;a<p;++a)for(let b=0;b<p;++b)for(let x=0;x<p;++x){
    const y=m(a+4*b-9*x), k=m(17-3*(a*a+2*b*b-3*x*x+y*y));
    const lf=w=>m(w**3+k*w);
    if(m(lf(a)+lf(b)-lf(x)-lf(y))!==0||
       m(lf(x+3)+lf(y-1)-lf(x)-lf(y))!==0)continue;
    if(new Set([a,b,x,y,a+1,b+2,x+3,y-1,a-1,b-2,x-3,y+1].map(lf)).size!==12)continue;
    const A=5000n+mod(BigInt(a)-5000n,pp), B=4000n+mod(BigInt(b)-4000n,pp),
      X=900n+mod(BigInt(x)-900n,pp), Y=A+4n*B-9n*X,
      coeff=17n-3n*(A*A+2n*B*B-3n*X*X+Y*Y);
    const P=[A,B,X,Y], Q=P.map((w,i)=>w+D[i]), h=w=>w**3n+coeff*w;
    const lag=h(Q[2])+h(Q[3])-h(P[2])-h(P[3]);
    if(!lag)continue;
    assert(P.every(w=>w>0n)&&Q.every(w=>w>0n));
    const sg=P.map((w,i)=>signs[i]*h(w)).concat(Q.map((w,i)=>-signs[i]*h(w)));
    for(let mask=1;mask<255;++mask){
      let z=0n;for(let i=0;i<8;++i)if(mask&(1<<i))z+=sg[i];
      if(!z){break;}
      if(mask===254)hold={P,coeff,lag};
    }
    if(hold)break pick;
  }
  assert(hold);
  const out=rec(hold.P,D,-1n,1n,hold.coeff,pp);
  assert(out.C!==0n&&hold.lag!==0n&&out.C%pp===0n&&hold.lag%pp===0n);
  assert.equal(new Set([...out.P,...out.Q,...out.R]).size,12);
  console.log('actual same-prime fixed c and row lag with noncontained integral Vieta companion',{
    p,c:String(out.C),lag:String(hold.lag),coeff:String(hold.coeff),old:out.P.map(String),
    newActual:out.R.map(String),proper:true
  });
}


// Dense-window directional audit: true tangency at either original endpoint,
// a null lattice direction in the nondegenerate ternary section, and genuine
// denominators with only two integral coordinates of the third point.
{
  const d0=[1n,2n,4n,2n], P0=[53n,97n,16n,41n], k0=17241n;
  const t0=rec(P0,d0,0n,1n,k0), t1=rec(t0.Q,d0.map(x=>-x),1n,1n,k0);
  assert(t0.A&&t1.A&&t0.C===t1.C);
  assert.deepEqual(t0.R,t0.P);assert.deepEqual(t1.R,t1.Q);
  const d=[2n,5n,2n,3n],P=[40n,36n,67n,88n],k=33746n;
  const I=rec(P,d,-1n,1n,k);
  const dn=d.map((z,i)=>signs[i]*z*z),diag=d.map((z,i)=>signs[i]*z);
  const vec=[[1n,0n,1n,0n],[0n,9n,0n,25n],[9n,0n,0n,4n]];
  const dot=(a,b)=>a.reduce((s,w,i)=>s+w*b[i],0n);
  const norm=w=>dot(diag,w.map(x=>x*x));
  assert.equal(vec.every(w=>dot(w,dn)===0n),true);
  assert.equal(norm(vec[0]),0n);
  assert(norm(vec[1])!==0n&&I.A!==0n);
  const cof=Array.from({length:4},(_,i)=>(i%2?-1n:1n)*det(vec.map(v=>v.filter((_,j)=>i!==j))));
  assert(cof.every((x,i)=>x*dn[0]===cof[0]*dn[i])&&cof[0]!==0n);
  let fullLines=0, literal=0, slivers=0;
  for(let j=-25n;j<=25n;++j)for(let l=-25n;l<=25n;++l){
    const X=P.map((z,i)=>z+j*vec[1][i]+l*vec[2][i]);
    const w=vec[0], C=norm(X)-norm(P), B=2n*dot(diag,w.map((u,i)=>u*X[i]));
    if(B===0n)assert.equal(l,3n);
    if(B===0n&&C===0n)fullLines++;
    for(let h=-25n;h<=25n;++h){
      const Y=X.map((x,i)=>x+h*w[i]), yes=norm(Y)===norm(P);
      assert.equal(yes,B*h+C===0n);
      if(yes){literal++;if(B)slivers++;}
    }
  }
  assert(fullLines<=2&&literal>0&&slivers>0);
  let rationalCases=0;
  for(const p of [5n,11n,17n,23n]){
    const d=[p,2n*p,1n,2n*p-1n], A=d.reduce((z,x,i)=>z+signs[i]*x**3n,0n);
    assert.equal(A%p,0n);
    const C=A/p, H=-(p+1n)*C/3n;
    assert.equal(-(p+1n)*C%3n,0n);
    const a=300n,b=600n,y=80n+mod(-((p+1n)/2n)-80n,p),
          x=p*p*a+4n*p*p*b-y*d[3]*d[3]-H;
    const P=[a,b,x,y];assert(x>0n);
    const K=C-3n*d.reduce((z,w,i)=>z+signs[i]*w*P[i]*P[i],0n);
    assert.equal(K%p,0n);
    const X=rec(P,d,1n,p,K/p);
    assert(X.A!==0n&&X.R[2]%p!==0n&&X.R[3]%p!==0n);
    assert.equal(mod(d[2]**3n+d[3]**3n,p),0n);
    rationalCases++;
  }
  const C=rec([218n,182n,438n,462n],[3n,-3n,-2n,2n],1n,3n,-21n);
  assert(C.A===0n&&C.C!==0n&&C.R[2]%3n!==0n&&C.R[3]%3n!==0n);
  console.log('dense literal Vieta quadratic section, multiplicity and primitive denominator',{
    trueTangentRatios:[0,1],nullLongitudeIndex:String(cof[0]/dn[0]), fullLines,
    directLatticeSolutions:literal,rationalCases,containedNoncentralScore:String(C.C),
  });
}
