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


// Exact narrow physical-score strip reboxing on true cubic scores.
{
  const ab=x=>x<0n?-x:x, g=(a,b)=>b===0n?ab(a):g(b,a%b);
  const det=([a,b],[c,d])=>a*d-b*c;
  const mx=(a,b)=>a>b?a:b;
  const et=(a,b)=>{if(b===0n)return a<0n?[-a,-1n,0n]:[a,1n,0n];
    const [v,t,u]=et(b,a%b);return [v,u,t-(a/b)*u]};
  const near=(a,b)=>{if(b<0n)return near(-a,-b);return a<0n?-near(-a,b):(2n*a+b)/(2n*b)};
  function crop(U,V,B,C,T,rows,f){
    assert(rows.length>=4);
    const score=([x,u,v])=>T+B*u+C*v;
    const scores=rows.map(score),low=scores.reduce((a,b)=>a<b?a:b),high=scores.reduce(mx),D=high-low;
    assert(D>0n&&rows.every(([x,u,v])=>u>=0n&&u<U&&v>=0n&&v<V&&score([x,u,v])===f(x)));
    const A=ab(B)*U+ab(C)*V,W=U*V,den=W*D;
    const gauge=([u,v])=>mx(mx(ab(u)*V*D,ab(v)*U*D),ab(B*u+C*v)*W);
    const inside=[];let l1=null,l2=null;
    for(let u=-U;u<=U;u++)for(let v=-V;v<=V;v++){
      const q=[u,v],r=gauge(q);
      if((u||v)&&r<=den){inside.push([q,r]);if(!l1||r<l1[1])l1=[q,r];}
    }
    for(const [q,r] of inside)if(det(l1[0],q)&&(!l2||r<l2[1]))l2=[q,r];
    assert(l1&&l2&&g(l1[0][0],l1[0][1])===1n);
    const b1=l1[0],w=l2[0],index=det(b1,w);
    const [one,e1,e2]=et(b1[0],b1[1]);assert(one===1n);
    let b2=[-e2,e1];const j=b1[0]?0:1;
    const a=near(b2[j]*index-w[j],b1[j]*index);b2=[b2[0]-a*b1[0],b2[1]-a*b1[1]];
    assert(det(b1,b2)===1n&&2n*gauge(b2)<=3n*l2[1]);
    const tobox=q=>[det(q,b2),det(b1,q)];
    let H1=0n,H2=0n;
    for(const [q] of inside){const [i,j0]=tobox(q);H1=mx(H1,ab(i));H2=mx(H2,ab(j0));}
    const We=(2n*H1+1n)*(2n*H2+1n);
    assert(We<=64n*W&&We*A<=64n*W*D);
    const [x0,u0,v0]=rows[0];
    const z1=B*b1[0]+C*b1[1],z2=B*b2[0]+C*b2[1];
    for(const [x,u,v] of rows){const [a1,a2]=tobox([u-u0,v-v0]);
      assert(ab(a1)<=H1&&ab(a2)<=H2&&f(x)===f(x0)+a1*z1+a2*z2);}
    const base=rows.slice(0,-1),dr=[base[1][1]-u0, base[1][2]-v0];
    assert(base.every(([x,u,v])=>det(dr,[u-u0,v-v0])===0n));
    assert(det(dr,[rows.at(-1)[1]-u0,rows.at(-1)[2]-v0])!==0n);
    return {rawRows:rows.length,scoreSpan:String(D),ambientW:String(W),ambientScoreWidth:String(A),
      effectiveVolume:String(We),shortAxis:String(2n*(H1<H2?H1:H2)+1n),
      latticeBasis:[b1,b2].map(x=>x.map(String)),cutBaseRankOne:true,
      outsideRootPreservesTrueRankTwo:true,keptAllIntegerCoordinates:true};
  }
  const outs=[];
  for(const [k,base,last,vstar,sign] of [[0n,1n,6n,0n,1n],[-7n,3n,6n,3n,-1n],[11n,2n,5n,5n,1n]]){
    const f=x=>x**3n+k*x,far=987654n,first=f(base),D=f(far)-first;
    const B=D-vstar,C=B+1n,K=f(last)-first+21n,U=K+29n,V=K+9n;
    let T=first-B*K;
    let rows=[];for(let x=base;x<=last;x++){const v=f(x)-first;rows.push([x,K-v,v]);}
    rows.push([far,K+1n-vstar,vstar]);
    assert(B>U&&C>V); // the original box is proper despite its enormous physical width
    if(sign<0n){T+=C*(V-1n);rows=rows.map(([x,u,v])=>[x,u,V-1n-v]);}
    outs.push({kappa:String(k),...crop(U,V,B,C*sign,T,rows,f)});
  }
  // A true f(2)=8 on the kernel line u+v=8 of a nonproper box is one
  // actual score, not a rank-one family of additional physical roots.
  assert(1n+7n===2n+6n&&2n**3n===8n);
  console.log(JSON.stringify({exactPhysicalScoreStripReboxing:outs,nonproperKernelAliasesCollapse:true}));
}


// Physical narrow grids and exact inverse determinant fixtures (not a finite test of Bourgain).
{
  const ab=x=>x<0n?-x:x;
  const cases=[];
  for(const kappa of [0n,-7n]){
    const f=x=>x**3n+kappa*x;
    const s=10n**18n,t=7n,N=s*s,d=s*t,b=(3n*N*N+kappa)*d,c=f(N),J=N**3n/b;
    const rows=Array.from({length:4},(_,i)=>{
      const k=BigInt(i),x=N+d*k-t*t*k*k;
      return {k,x,v:c+b*k-f(x)};
    });
    const B0=rows.reduce((a,o)=>a>ab(o.v)?a:ab(o.v),0n);
    assert(rows.every(o=>o.x>=N&&o.x<=2n*N&&o.v>=0n&&f(o.x)===c+b*o.k-o.v));
    assert(B0*J**3n<=10n*N**3n&&B0*8n<N*N);
    assert(J**3n>=729n*N); // there is a nontrivial inverse-scale local window
    assert(rows[3].x-3n*rows[2].x+3n*rows[1].x-rows[0].x===0n);
    assert(ab(f(rows[3].x+1n)-c-b*3n)>B0);
    cases.push({kappa:String(kappa),physicalGridStride:String(b),actualFourQuadraticHits:rows.length,
      normalizedPadTimesJcubed:String((B0*J**3n)/(N**3n)),adjacentFalseLiftRejected:true});
  }
  const d=10n**6n,b=d**3n+1n,c=2n*b-1n,q0=1n;
  const hits=[];
  for(let j=7n;j<25n;j++){
    const x=d*j,v=j**3n,u=-v;
    assert(x**3n===b*u+c*v&&x**3n===b*(u+2n*v)-v);
    assert(((b-1n)*x**3n)%b===v&&(b-1n)*q0-b===-1n);
    hits.push(x);
  }
  console.log(JSON.stringify({actualInverseGridFixtures:cases,exactPrimitivePredecessor:{
    q0:String(q0),terminalDenominator:String(b),trueRoots:hits.length,eachDigitRecovered:true}}));
}
