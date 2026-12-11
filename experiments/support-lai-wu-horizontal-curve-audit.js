'use strict';
const assert=require('node:assert/strict');
const N=x=>BigInt(x), mod=(x,p)=>((x%p)+p)%p;
const sum=A=>A.reduce((a,b)=>a+b,0n),prod=A=>A.reduce((a,b)=>a*b,1n);
const W=(L,R,k)=>sum(L.map(x=>x**N(k)))-sum(R.map(x=>x**N(k)));
const moments=(L,R)=>[0n,...[1,2,3,4].map(k=>W(L,R,k))];
const E=(D)=>{
  const [_,h,p,c,q]=D, n2=h*h+p,n3=h**3n+3n*h*p+2n*c,
    n4=h**4n+6n*h*h*p+3n*p*p+8n*h*c+6n*q;
  assert(n2%2n===0n&&n3%6n===0n&&n4%24n===0n);
  return [1n,h,n2/2n,n3/6n,n4/24n];
};
function state(a,c,b,D){
  const [_,u,v,w,z]=E(D),s=a+c,m=a*c;
  const F=x=>x*x+(u-s)*x+v-s*u+m;
  const C3=w-s*v+m*u,C4=z-s*w+m*v,B=F(b);
  return {F,C3,C4,B,K:B*(C4-b*C3)-C3*C3};
}
function actualAnchored(L,R,f){
  const [a,c,d,x]=L,[b]=R,D=moments(L,R),S=state(a,c,b,D);
  assert(new Set([...L,...R]).size===8);
  assert(sum(L.map(f))===sum(R.map(f)));
  const s=d+x,p=d*x,Q=z=>prod(R.map(y=>z-y));
  for(const z of [0n,1n,...L,...R]){
    assert.equal((z*z-s*z+p)*S.F(z)+(z-s)*S.C3+S.C4,Q(z));
  }
  const N0=(b-d)*S.B+S.C3;
  assert(N0&&S.K&&Q(d));
  assert.equal(N0,prod(R.slice(1).map(y=>x-y)));
  assert.equal((x-b)*N0,S.C4-d*S.C3);
  assert.equal(S.K*(b-d),N0*Q(d));
  return {D,S,N:N0};
}
function graphFixture(){
  const a=1n,c=12n,b=9n,f=x=>x**3n;
  const A=Array.from({length:73},(_,i)=>N(i-36)).filter(x=>![a,c,b,0n].includes(x));
  const rows=[];
  const buckets=new Map();
  for(let i=0;i<A.length;++i)for(let j=i+1;j<A.length;++j)for(let k=j+1;k<A.length;++k){
    const R=[b,A[i],A[j],A[k]],s=sum(R.map(f)).toString();
    if(!buckets.has(s))buckets.set(s,[]);
    buckets.get(s).push(R);
  }
  const strict=(L,R)=>{
    const C=L.map(f).concat(R.map(z=>-f(z)));
    for(let mask=1;mask<255;++mask){
      let v=0n;for(let i=0;i<8;++i)if(mask&(1<<i))v+=C[i];
      if(v===0n)return false;
    }
    return true;
  };
  let picked=[];
  for(let i=0;i<A.length&&!picked.length;++i)for(let j=i+1;j<A.length&&!picked.length;++j){
    const L=[a,c,A[i],A[j]],s=sum(L.map(f)).toString();
    for(const R of buckets.get(s)||[]){
      if(new Set([...L,...R]).size<8||!strict(L,R))continue;
      const {D,S}=actualAnchored(L,R,f);
      if(rows.some(x=>x.D[1]===D[1]))continue;
      rows.push({L,R,D,S});
      for(const U of rows)for(const V of rows){
        if(U===V||U===rows.at(-1)||V===rows.at(-1))continue;
        const W=rows.at(-1);
        if((U.D[2]-V.D[2])*(U.D[1]-W.D[1])!==(U.D[2]-W.D[2])*(U.D[1]-V.D[1])){
          picked=[U,V,W];break;
        }
      }
      if(picked.length)break;
    }
  }
  assert.equal(picked.length,3);
  const h=picked.map(x=>x.D[1]);
  function fit(i,k){
    const r=h.map((x,j)=>j===i?1n:h[i]-x);
    return {v:picked[i].D[k],den:prod(r)};
  }
  const P=h.map((_,i)=>fit(i,2)),Q=h.map((_,i)=>fit(i,4)), den=prod(P.map(o=>o.den));
  function predict(X,V){return sum(h.map((r,i)=>V[i].v*(den/V[i].den)*prod(h.map((y,j)=>i===j?1n:X-y))));}
  assert(P.reduce((v,w)=>v+w.v*(den/w.den),0n)!==0n);
  for(const t of picked){
    const H=t.D[1];
    assert.equal(predict(H,P),den*t.D[2]);
    assert.equal(predict(H,Q)+den*prod(h.map(v=>H-v))*H**2n,den*t.D[4]);
  }
  return {trueCommonCrossPrefix:[Number(a),Number(c),Number(b)],trueNonCollinearHorizontalCells:picked.map(x=>x.D.slice(1).map(Number)),
    interpolationDenominator:Number(den),noClaimAsymptotic:true};
}
function fakeUniversalVertical(){
  // Distinct physical roots, although this small example has strict zero
  // subsums. The arithmetic receiver only needs literal physical distinctness.
  const a=6n,c=-6n,b=3n,d=-5n,xi=5n,f=x=>x**3n,L=[a,c,d,xi],R=[b,-3n,4n,-4n];
  const {D,S}=actualAnchored(L,R,f);
  assert.equal(D[1],0n);
  assert.equal(D[2],72n);
  assert.equal(S.C3,0n);
  assert.equal(S.B,9n);
  assert.equal(S.C4,144n);
  // h=3v tests an actual fully-denominator-cleared polynomial identity.
  // Predict D2=72-h²/3, E2=36+h²/3. Choose C4=(h^5+16) B,
  // and set D4 by the exact last Newton coefficient.
  for(const h of [0n,3n,6n,-3n,9n]){
    const p2=72n-(h*h)/3n, B=9n+3n*h+h*h/3n,Lh=h**5n+16n;
    // C3 = E3 -36*h = (h^3+3h P2)/6 -36 h = 0.
    const E2=(h*h+p2)/2n;
    const E4=Lh*B+36n*E2;
    const p4=(24n*E4-h**4n-6n*h*h*p2-3n*p2*p2)/6n;
    const cur=state(a,c,b,[0n,h,p2,0n,p4]);
    assert.equal(cur.B,B);assert.equal(cur.C3,0n);assert.equal(cur.C4,Lh*B);
    if(!h)assert.equal(p4,D[4]);
  }
  return {left:L.map(Number),right:R.map(Number),rawMomentDifferences:D.slice(1).map(Number)};
}
function zeroEvaluatedQuadratic(){
  const left=[7n,-6n,-1n,0n], right=[6n,-4n,-3n,1n],f=x=>x**3n;
  const [a,c]=left,[b]=right,{D,S}=actualAnchored(left,right,f);
  assert.equal(D[1],0n);assert.equal(D[2],24n);assert.equal(S.B,0n);assert.equal(S.C3,-12n);
  for(const h of [0n,24n,-48n,96n,216n]){
    const p2=-h*h-2n*h*(b-a-c)-2n*(b-a)*(b-c),
          p4=D[4]+h**5n, E=[0n,h,p2,0n,p4];
    const r=state(a,c,b,E);
    assert.equal(r.B,0n);
  }
  return {left:left.map(Number),right:right.map(Number),rawMomentDifferences:D.slice(1).map(Number)};
}
function horizontalTT(A,f){
  const by=new Map(), momentsBy=new Map();
  for(const a of A)for(const b of A)for(const c of A)for(const d of A){
    const s=f(a)+f(b)+f(c)+f(d), u=a+b+c+d;
    if(!by.has(s))by.set(s,new Map());
    const r=by.get(s);r.set(u,1+(r.get(u)||0));
    const v=a*a+b*b+c*c+d*d, m=u+':'+v;
    if(!momentsBy.has(s))momentsBy.set(s,new Map());
    const q=momentsBy.get(s);q.set(m,1+(q.get(m)||0));
  }
  const eff=new Map();let T=0,diag=0;
  for(const r of by.values()){
    const rr=[...r.values()].reduce((v,w)=>v+w,0);
    T+=rr*rr;
    for(const [u,z] of r){
      diag+=z*z;
      for(const [v,w] of r)eff.set(u-v,(eff.get(u-v)||0)+z*w);
    }
  }
  assert(T===[...eff.values()].reduce((v,w)=>v+w,0));
  assert.equal(diag,eff.get(0));
  assert([...eff.values()].every(x=>x<=diag));
  const second=[...eff.values()].reduce((a,b)=>a+b*b,0);
  assert(second<=diag*T);
  const p=16*Math.max(...A.map(Math.abs))+11;
  const byH=new Map(), trueProfiles=new Map();
  for(const [s,q] of momentsBy){
    const t=new Map();trueProfiles.set(s,t);
    const qr=[...q].map(([k,z])=>[k.split(':').map(Number),z]);
    for(const [[u,v],z] of qr)for(const [[u0,v0],z0] of qr){
      const h=u-u0,i=v-v0,w=z*z0;
      t.set(h,(t.get(h)||0)+w);
      if(!byH.has(h))byH.set(h,new Map());
      const sec=byH.get(h);sec.set(i,(sec.get(i)||0)+w);
    }
  }
  for(const [h,x] of eff)assert.equal([...byH.get(h).values()].reduce((a,b)=>a+b,0),x);
  let r2=0,r3=0,dyadicRelation=0;
  for(const [h,S] of byH){
    const a=h<0?-1:1,b=mod(h,7)-3; // a true h-adaptive injective D2 relation.
    for(const [v,m] of S){r2+=m*m;r3+=m*m*m;dyadicRelation+=m*(S.get(a*v+b)||0);}
  }
  assert(dyadicRelation<=r2&&r2<=Math.sqrt(T*r3)*(1+1e-12));
  let rowNorm=0;
  for(const t of trueProfiles.values())for(const x of t.values())rowNorm+=x*x;
  const gaps=[];
  for(const d of [0,f(A[1])-f(A[0]),f(A[2])-f(A[0])]){
    let w=0;
    for(const [s,t] of trueProfiles){
      const t0=trueProfiles.get(s+d);
      if(!t0)continue;
      for(const [h,c] of t)w+=c*(t0.get(h)||0);
    }
    assert(w<=rowNorm);gaps.push([d,w]);
  }
  let parsed=0;
  for(let i=0;i<p;++i){
    const v=[...eff].reduce((a,[h,n])=>a+n*Math.cos(2*Math.PI*mod(i*h,p)/p),0);
    parsed+=v*v/p;
  }
  assert(Math.abs(second-parsed)<1e-7*second);
  return {realScoreLayers:by.size,actualT:T,sameHorizontal:diag,distinctH:eff.size,hSecondMoment:second,
    effectiveH:T*T/second,actualSecondDefectCollision:r2,actualSecondDefectThird:r3,
    hAdaptiveSecondDefectPairs:dyadicRelation,sameScorePart:rowNorm,trueScoreDisplacements:gaps};
}
const horizontal=[horizontalTT([1,2,4,6,7,9,15],x=>x**3),
 horizontalTT([-6,-3,-2,0,1,4,7,11],x=>2*x**3-3*x*x+x+7),
 horizontalTT(Array.from({length:12},(_,i)=>12*(i+1)),x=>x**3)];
console.log(JSON.stringify({graph:graphFixture(),universalFactor:fakeUniversalVertical(),zeroB:zeroEvaluatedQuadratic(),horizontal},null,2));
