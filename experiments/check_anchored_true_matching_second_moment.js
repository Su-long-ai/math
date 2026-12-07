/* True anchored matching dictionaries with exact signed scores. Run with Node. */
"use strict";
function want(x,label){if(!x)throw Error(label);}
const f=(x,k)=>x*x*x+k*x;
const bump=(m,k,v=1)=>m.set(k,(m.get(k)||0)+v);
const a=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,24,26,47,49,53,55];
let pairLabels=0,actualTriples=0,outerTerms=0;
for(const k of [0,-3,-12,1,7])for(const sign of [1,-1]) {
  const x=a,y=a,u=a.map(t=>-t),v=a.map(t=>t*sign),n=a.length;
  const scores=v.map(t=>f(t,k)),diff=new Map();
  for(const p of scores)for(const q of scores)bump(diff,p-q);
  const maxDiff=Math.max(0,...Array.from(diff).map(([d,c])=>d===0?0:c));
  const triples=new Map();
  for(const Y of y)for(const U of u)for(const V of v)
    bump(triples,f(Y,k)+f(U,k)+f(V,k));
  const mC=new Map();
  for(const X of x)for(const [K,m] of triples)bump(mC,K+f(X,k),m);
  want(Array.from(mC.values()).reduce((a,b)=>a+b,0)===n**4,"genuine original row count");

  const data=new Map();
  const slopes=[-2,-1,0,1,3];
  for(const slope of slopes) for(const Y of y)for(const U of u){
    const h=U-slope*Y;
    if(slope===-1&&h===0)continue; // genuinely cancelled physical roots
    const tag=slope+":"+h;
    if(!data.has(tag))data.set(tag,new Map());
    bump(data.get(tag),f(Y,k)+f(U,k));
  }
  let R2=0, bound=0,pairSum=0;
  const byK=new Map();
  for(const counts of data.values()) {
    pairLabels++;
    const r=Array.from(counts.values()).reduce((a,b)=>a+b,0);
    const max=Math.max(...counts.values());
    want(r<=n&&max<=3,"true finite matching fibres");
    pairSum+=r;
    const N=new Map();
    for(const [s,m] of counts)for(const v of scores)bump(N,s+v,m);
    const direct=Array.from(N.values()).reduce((a,b)=>a+b*b,0);
    let fromPairs=0;
    for(const [g,c] of counts)for(const [h,d] of counts)
      fromPairs+=c*d*(diff.get(g-h)||0);
    want(direct===fromPairs,"same exact K second moment");
    bound+=maxDiff*r*r+3*n*max*r;
    R2+=direct;actualTriples+=r*n;
    for(const [K,m] of N) {
      if(!byK.has(K))byK.set(K,[]);
      byK.get(K).push(m);
    }
  }
  want(pairSum<=slopes.length*n*n&&R2<=bound,"sum of true matching rosters");
  for(const ns of byK.values())ns.sort((a,b)=>b-a);
  let I=0n,T=0n;
  for(const [C,m] of mC) {
    T+=BigInt(m)**2n;outerTerms++;
    for(const X of x) {
      const J=1+Math.abs(C+X)%3;
      const choices=byK.get(C-f(X,k))||[];
      const hit=choices.slice(0,J).reduce((a,b)=>a+b,0);
      I+=BigInt(m)*BigInt(hit);
    }
  }
  want(I*I<=T*BigInt(3*n*n*R2),"adaptive menu with exact original outer weight");
}
// Independent two-moment verification for any exact nonzero plane normal.
// The actual slope may differ with the exposed x, not with the late C.
let parallel=0, ellipseTerms=0;
for(const k of [0,-3,1,7]) {
  const n=a.length, score=a.map(z=>f(z,k));
  const dirs=[[1,1,1],[1,2,-1],[47,-23,11],[1,2,0],[0,0,1],[3,-3,0]];
  const moments=[], byDir=[];
  for(const d of dirs) {
    const tally=new Map();
    for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let h=0;h<n;h++){
      // Same original sign choice for every direction.
      const K=score[i]+score[j]-score[h], u=d[0]*a[i]+d[1]*a[j]-d[2]*a[h];
      if(!tally.has(K))tally.set(K,new Map());
      bump(tally.get(K),u);
      parallel++;
    }
    let sq=0;
    for(const v of tally.values())for(const c of v.values())sq+=c*c;
    moments.push(sq);byDir.push(tally);
  }
  want(moments[1]<=moments[0]&&moments[2]<=moments[0],"Hölder bound for distinct nonzero normals");

  const cubics=new Map();
  for(const [K,counts] of byDir[0])
    cubics.set(K,Array.from(counts.values()).reduce((p,q)=>p+q,0));
  const mC=new Map();
  for(const x of score)for(const [K,N] of cubics)bump(mC,x+K,N);
  let tMass=0n, iMass=0n;
  for(const [C,m] of mC){
    tMass+=BigInt(m)**2n;
    for(let i=0;i<n;i++){
      const L=[i%dirs.length,(i+1)%dirs.length];
      const counts=[];
      for(const d of L)counts.push(...(byDir[d].get(C-score[i])||new Map()).values());
      counts.sort((a,b)=>b-a);
      const J=1+Math.abs(C+a[i])%3;
      iMass+=BigInt(m)*BigInt(counts.slice(0,J).reduce((a,b)=>a+b,0));
    }
    ellipseTerms++;
  }
  let bound=0;
  for(let i=0;i<n;i++)bound+=moments[i%dirs.length]+moments[(i+1)%dirs.length];
  want(iMass*iMass<=3n*BigInt(n)*BigInt(bound)*tMass, "exact head-dependent direction palette");
}

// Exact origin of the approximate-plane regime for genuine late K normals.
let nearHigh=0, nearLow=0;
const R=BigInt(Math.max(...a)), coeff=[3n,2n,1n], drift=[2n,-1n,1n], big=10n**80n;
const abs=n=>n<0n?-n:n, dot=(X,Y)=>X.reduce((s,x,i)=>s+x*Y[i],0n);
for(const k of [0,-3,1]){
  const B=new Map();
  for(const y0 of a)for(const u0 of a)for(const v0 of a) {
    if(2n*BigInt(Math.max(y0,u0,v0))<R)continue;
    const z=[BigInt(y0),BigInt(u0),-BigInt(v0)];
    const K=BigInt(f(y0,k)+f(u0,k)-f(v0,k));
    if(!B.has(K))B.set(K,new Map());
    const late=coeff.map((b,i)=>big*(b*K+drift[i]));
    const h=dot(late,z);
    if(!B.get(K).has(h))B.get(K).set(h,[]);
    B.get(K).get(h).push(z);
  }
  for(const [K,bins] of B) {
    for(const vals of bins.values()) for(const x of vals)for(const y of vals) {
      if(abs(K)>8n*R*R) {
        const d=x.map((t,i)=>t-y[i]);
        want(abs(dot(coeff,d))*R<=3n,"genuine late direction gives near raw plane");
        nearHigh++;
      } else nearLow++;
    }
  }
}
want(nearHigh>0&&nearLow>0,"both true height regimes");

// Six distinct physical roots and a genuinely nonzero residual for the
// leading direction, but exactly equal late affine intercepts.
{
  const u=[7n,24n,-49n],v=[5n,6n,-47n],K=-103482n;
  const d=u.map((t,i)=>t-v[i]),B=10n**80n;
  const early=[B+1n,B,10n*B],drift=[-K,0n,0n];
  const late=early.map((x,i)=>K*x+drift[i]);
  const cubes=z=>z.reduce((s,t)=>s+t*t*t,0n);
  want(cubes(u)===K&&cubes(v)===K&&new Set([...u,...v].map(t=>String(abs(t)))).size===6,"six genuine distinct roots");
  want(dot(early,d)===2n&&dot(late,d)===0n,"genuine nonzero near-residual and exact late contact");
  want(abs(dot(early,d))*R<=10n*B,"normalization not early exact equality");
}

console.log("PASS: "+pairLabels+" true affine dictionaries, "+actualTriples+
            " matched signed triples, "+outerTerms+" true outer scores; "+parallel+" parallel triples and "+ellipseTerms+" adaptive direction-score terms; "+nearHigh+" late high and "+nearLow+" late low exact pair observations.");
