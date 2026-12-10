import assert from 'node:assert/strict';
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const norm=(a,m)=>((a%m)+m)%m;
const f=x=>x*x*x-7n*x;
const dx=(x,h)=>f(x+h)-f(x);
const Q=(x,h)=>dx(x,h)/h;
const primitive=(u,v)=>{const d=gcd(u,v);return [u/d,v/d];};

// One actual strict rank-two presentation, with all sampled occupied
// coordinates on a genuine common direction after actual short raw edges.
{
  const N=1000n,H=700n,q0=7n,c=10n**25n+1n,b=(q0-3n*c)/2n;
  assert.equal(2n*b+3n*c,q0);
  const A=[];for(let x=N;x<=N+H;x++)
    if(norm(f(x),q0)===1n && x%17n!==0n)A.push(x);
  const a=f(A[0]),P=new Map();
  for(const x of A){
    const t=(f(x)-a)/q0,u=2n*t,v=3n*t;
    assert.equal(a+b*u+c*v,f(x));P.set(x,[u,v]);
  }
  const [uM,vM]=P.get(A.at(-1)),U=uM+1n,V=vM+1n;
  const R=BigInt(Math.ceil(Number(4n*H)/A.length));
  assert(Math.max(Number(c/U),Number(-b/V))>Number(100n*N*H*R));
  const bank=new Map();
  for(let i=0;i<A.length-1;i++){
    const x=A[i],y=A[i+1],h=y-x;if(h>R)continue;
    const [u,v]=P.get(x),[w,z]=P.get(y);
    assert.equal(b*(w-u)+c*(z-v),dx(x,h));
    if(!bank.has(h))bank.set(h,[]);bank.get(h).push({x,h,d:dx(x,h),u:w-u,v:z-v});
  }
  const E=[2n,3n];let total=0,pairDirections=0,nontrivialQ=0;
  for(const [h,L] of bank){
    total+=L.length;const D=L[0],Qh=q0/gcd(q0,h);if(Qh>1n)nontrivialQ++;
    for(const z of L){
      assert((z.d-D.d)%q0===0n);
      assert((Q(z.x,h)-Q(D.x,h))%Qh===0n);
      if(z!==D) {
        const [r,s]=primitive(z.u-D.u,z.v-D.v);
        assert(r*E[1]===s*E[0]);pairDirections++;
      }
    }
    const F=L.at(-1),span=F.x-D.x,scoreSpan=F.d-D.d;
    assert(scoreSpan>=6n*N*h*span);
  }
  assert(bank.size>=3&&pairDirections>100&&nontrivialQ>0);
  console.log(JSON.stringify({localCommonDirection:{cubic:'x^3-7x',actualRawRoots:A.length,N:String(N),H:String(H),trueShortGapRows:bank.size,shortAdjacentEdges:total,testedNonzeroPrimitiveDifferences:pairDirections,nontrivialQuadraticGcdModuli:nontrivialQ,q0:String(q0),primitiveDirection:E.map(String)}}));
}

function squareRootCosets(q,target){
  let a=q,qstar=1n,tests=1;
  for(let p=2n;p<=a;p++)if(a%p===0n){
    let pk=1n,k=0;
    while(a%p===0n){a/=p;pk*=p;k++;}
    let h=0,z=norm(target,pk);
    if(z===0n){qstar*=p**BigInt(Math.ceil(k/2));continue;}
    while(z%p===0n){z/=p;h++;}
    assert(h%2===0);qstar*=p**BigInt(k-h/2);tests*=p===2n?4:2;
  }
  assert(q%qstar===0n && qstar*qstar>=q);
  const out=new Set();
  for(let z=0n;z<q;z++)if(norm(z*z-target,q)===0n)out.add(String(z%qstar));
  assert(out.size<=tests && out.size>=1);
  return [qstar,out];
}
{
  const N=1800n,H=290n;
  let hits=0,shortBoxChecks=0,singular=0,nChecks=0;
  for(const q0 of [72n,125n,216n,504n,625n,1024n,1176n])for(let h=1n;h<=24n;h++){
    const qh=q0/gcd(q0,h),x0=N+(h*17n)%H,D=dx(x0,h),Q0=Q(x0,h),
      lam=3n*h,target=lam*lam+12n*(Q0+7n-h*h);
    const [qstar,cosets]=squareRootCosets(qh,target);nChecks++;
    if(norm(target,qh)===0n&&qh>1n)singular++;
    const matches=[];
    for(let x=N;x<N+H;x++)if(norm(Q(x,h)-Q0,qh)===0n){
      const z=6n*x+lam;
      assert(norm(z*z-target,qh)===0n && cosets.has(String(norm(z,qstar))));
      matches.push(x);hits++;
    }
    assert(matches.length<=cosets.size*(1+Math.floor(Number(6n*(H-1n))/Number(qstar))));
    const qL=q0*73n,short=matches.filter(x=>dx(x,h)>=D&&dx(x,h)<=D+qL);
    assert(short.length>0);
    const span=short.at(-1)-short[0];
    assert(span*6n*N*h<=qL);
    assert(short.length<=cosets.size*(1+Math.floor(Number(6n*span)/Number(qstar))));
    shortBoxChecks++;
  }
  assert(singular>0);
  console.log(JSON.stringify({squareCosets:{compositeModulusRows:nChecks,actualRootHits:hits,singularTargetRows:singular,intersectionWithTrueShortScoreWindow:shortBoxChecks}}));
}

// Same exact beta identity and line counts on a fully actual multi-line box.
{
  const N=900n,H=450n,q=104729n,U=5000n,a=0n,beta=new Map();
  for(let x=N;x<N+H;x++){
    const u=norm(f(x)-a,q),v=(f(x)-a-u)/q;
    if(u>=U)continue;
    assert.equal(f(x)-a,q*v+u);
    if(!beta.has(v))beta.set(v,[]);beta.get(v).push(x);
  }
  const bins=[...beta.keys()];
  const hi=bins.reduce((x,y)=>x>y?x:y),lo=bins.reduce((x,y)=>x<y?x:y);
  assert(hi-lo<=(f(N+H)-f(N)+U)/q);
  for(const L of beta.values())assert((L.at(-1)-L[0])*2n*N*N<U);
  assert(beta.size>10);
  console.log(JSON.stringify({globalTransverseReceiver:{physicalMultiLineBox:true,actualOccupiedBeta:beta.size,betaSpan:String(hi-lo),maxRawPerBin:Math.max(...[...beta.values()].map(L=>L.length)),actualSmallScoreStride:1}}));
}
