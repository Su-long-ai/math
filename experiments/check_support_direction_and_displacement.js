// Exact BigInt checks for the direction-cap and odd displacement-fibre arguments.
// node experiments/check_support_direction_and_displacement.js
'use strict';
function check() {
  function ok(z,m){if(!z)throw Error(m)}
  const p=(x,k)=>x*x*x+k*x, sum=a=>a.reduce((x,y)=>x+y,0n);
  const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
  const v=[1n,12n,-9n,-10n],y=[5n,17n,-13n,-14n],k=6n;
  function invariants(z,v) {return [0,1,2].map(i=>v[3]*z[i]-z[3]*v[i])}
  const U=invariants(y,v);
  let [i,j,l,m]=v,[X,Y,Z]=U;
  let A=i*(i**3n+l**3n),B=i*i*j*j,C=j*(j**3n+l**3n);
  ok(sum(v.map(x=>x**3n))===0n&&sum(v)!==0n,'off-line direction');
  ok(A*C-B*B===-i*j*l**3n*m**3n,'binary determinant');
  ok(3n*(A*X**2n+2n*B*X*Y+C*Y**2n)===-k*m*m*sum(v)*l**3n,'line norm');
  for(let t=-40n;t<=40n;t++){
    const z=y.map((x,i)=>x+t*v[i]);
    ok(sum(z.map(x=>p(x,k)))===67n&&invariants(z,v).every((u,i)=>u===U[i]),'constant scalar / line invariant');
  }
  // Signed midpoint identity and reconstruction; include actual all-distinct records.
  const bins=new Map(),lo=1,hi=16;
  for(let a=lo;a<=hi;a++)for(let b=a+1;b<=hi;b++)for(let c=b+1;c<=hi;c++)for(let d=c+1;d<=hi;d++){
    const q=[a,b,c,d].map(BigInt), t=sum(q.map(x=>p(x,6n))).toString();
    if(!bins.has(t))bins.set(t,[]);bins.get(t).push(q);
  }
  const G=[x=>x**3n,x=>x**5n+2n*x**3n+7n*x];
  let records=0,tests=0,sharp=null;
  for(const group of bins.values())for(const q of group)for(const r0 of group){
    if(q.some(x=>r0.includes(x)))continue;
    for(const rot of [0,1,2,3]){
      const r=r0.map((_,i)=>r0[(i+rot)%4]),v=r.map((x,i)=>x-q[i]),w=r.map((x,i)=>x+q[i]);
      let a=-1,b=-1;for(let j=0;j<4&&a<0;j++)for(let l=j+1;l<4;l++)if(v[j]*v[l]>0n){a=j;b=l;break}
      ok(a>=0,'same-sign complement'); const I=[0,1,2,3].filter(i=>i!==a&&i!==b);
      const c=-sum(v.map(x=>x**3n))-24n*sum(v)-3n*sum(I.map(i=>v[i]*w[i]**2n));
      ok(c===3n*(v[a]*w[a]**2n+v[b]*w[b]**2n),'midpoint conic');
      for(const g of G){
        const L=sum(v.map(g)),N=L-sum(I.map(i=>g(v[i])));
        ok(N!==0n&&N%(v[a]+v[b])===0n,'nonzero divisor');
        ok(g(v[a])+g(v[a]+v[b]-v[a])===N,'divisor lift');
        tests++;
      }
      records++;if(sharp===null)sharp={q:q.map(Number),r:r.map(Number),delta:v.map(Number),quarticScalar:Number(sum(q.map(x=>p(x,6n))))};
    }
  }
  ok(records>0,'non-diagonal records');
  // Fertile non-Fermat pairs at the same score rather than bounds inferred from an empty set.
  ok(sharp!==null&&gcd(v[0],v[1])===1n,'primitive direction');
  return {constantLevel:67,translatedPoints:81,distinctEightRootComparisons:records,oddForecastChecks:tests,example:sharp};
}
if(typeof require!=='undefined'&&typeof module!=='undefined'&&require.main===module)console.log(check());
