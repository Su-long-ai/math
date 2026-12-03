// Run: node experiments/check_support_b10_nonpure_three_companion_interpolation.js
'use strict';
const ck=(x,m)=>{if(!x)throw Error(m);},abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x;}
function class2(x){
  let d=x<0n?-1n:1n,w=1n,a=abs(x);ck(a>0n,'nonzero gap squareclass');
  for(let p=2n;p*p<=a;p++)while(a%(p*p)===0n){a/=p*p;w*=p;}
  return {d:d*a,w};
}
const f=(x,k)=>x**3n+k*x,score=([x,y],k)=>f(x,k)-f(y,k);
const coeff=(a,b,x,y,k)=>[a**3n-b**3n,3n*(a*a*x-b*b*y),3n*(a*x*x-b*y*y)+k*(a-b)];
function measured(A,B,C,u,v){
  const W=C-A*u*v,Z=B+A*(u+v),T=u*u-u*v+v*v,C0=2n*Z*(u+v)+3n*W;
  const E=C0*C0-4n*T*Z*Z;
  ck(A*u*u+B*u+C===W+Z*u&&A*v*v+B*v+C===W+Z*v,'exact two measurements');
  return {W,Z,T,C0,E};
}
{
  const k=21845n,z=[62n,65n,59n],u=1n,v=-1n;
  const data=[
   [11n,4n,[14n,71n],[25n,75n],[3n,67n],1267n,7n],
   [9n,11n,[101n,63n],[110n,74n],[92n,52n],-602n,-2n]
  ];
  const roots=new Set([...z,...data.flatMap(h=>h.slice(2,5).flat())]);
  ck(roots.size===15,'need globally all distinct actual roots from two columns and three literal partners');
  const d1=f(z[1],k)-f(z[0],k),d2=f(z[2],k)-f(z[0],k);
  ck(d1===101832n&&d2===-98484n,'true scalars');
  const out=data.map(([a,b,p,p1,p2,A1,L1])=>{
    const [x,y]=p,K=b*x-a*y,L=a-b,[A,B,C]=coeff(a,b,x,y,k);
    const {d:D,w:s}=class2(-a*b),w=3n*s*K;
    const {W,Z,T,C0,E}=measured(A,B,C,u,v);
    ck(p1[0]-x===a&&p1[1]-y===b&&p2[0]-x===-a&&p2[1]-y===-b&&gcd(a,b)===1n,'two literal steps');
    ck(score(p1,k)-score(p,k)===d1&&score(p2,k)-score(p,k)===d2,'true level shared with third chord');
    ck(A===A1&&L===L1&&D===-11n&&W===100158n&&Z===1674n,'actual equal-input correction data');
    ck(B*B-3n*A*C===T*A*A-C0*A+Z*Z,'two-companion polynomial');
    ck(B*B-3n*A*C===9n*a*b*K*K-3n*k*A*L,'exact native kappa correction');
    const nonpure=(2n*T*A+3n*k*L-C0)**2n+4n*T*D*w*w;
    ck(nonpure===(3n*k*L-C0)**2n-4n*T*Z*Z,'corrected shifted norm');
    ck((2n*T*A-C0)**2n+4n*T*D*w*w!==E,'naive pure recovery cannot hold');
    return {nonpure,offset:score(p,k)-f(z[0],k),A,L};
  });
  ck(out[0].nonpure!==out[1].nonpure&&out[0].offset!==out[1].offset,'correction depends on true hidden line');
  console.log('same exposed inputs, two genuine different nonpure corrections',
     String(k),String(d1),String(d2),out.map(x=>[x.A,x.L,x.nonpure].map(String)));
}
{
  let n=0;
  for(let A=-5n;A<=5n;A++)if(A)for(let B=-6n;B<=6n;B++)for(let C=-6n;C<=6n;C++)
  for(let u=-4n;u<=4n;u++)if(u){
    const E=v=>measured(A,B,C,u,v).E,e0=E(0n),ep=E(1n),em=E(-1n),
          a2=(ep+em-2n*e0)/2n,a1=(ep-em)/2n;
    ck(a2===3n*A*(3n*A*u*u+4n*B*u+4n*C),'coefficient of true second-step loss');
    ck(a2||a1||e0,'pure exceptional polynomial is not identically zero');
    if(!a2){
      const c=B+A*u;ck(2n*a1===-3n*A*u*u*(2n*c+A*u),'linear coefficient when quadratic cancels');
      if(!a1)ck(16n*e0===9n*A*A*u**4n,'constant survives two cancellations');
    }
    for(const t of [-17n,-4n,3n,15n])ck(E(t)===a2*t*t+a1*t+e0,'the v^4,v^3 cancellation is exact');
    n++;
  }
  const a=measured(4n,-12n,12n,2n,19n);
  ck(a.E!==0n&&a.E===measured(4n,-12n,12n,2n,0n).E,'engineered constant exceptional polynomial');
  console.log('pure genuine second-step exceptional polynomial coefficients',n);
}
{
  // A raw common two-column four-row return: use the rational tangent
  // at (t,z)=(0,57) on a true cubic column for k=489, then rescale all
  // 20 distinct nonhub literal roots by the same Q.
  const Q=62137298n,k=489n*Q*Q,j=-4132785n;
  const T=[0n,Q,-Q,j],z=[57n*Q,59n*Q,55n*Q,3533618556n];
  const d=T.slice(1).map((_,i)=>f(z[i+1],k)-f(z[0],k));
  const lines=[[5n,-3n,21n*Q,33n*Q],[3n,-5n,42n*Q,6n*Q]];
  const roots=new Set(z),offsets=[];
  for(const [a,b,x,y] of lines){
    const [A,B,C]=coeff(a,b,x,y,k),outs=T.map(t=>[x+a*t,y+b*t]),base=score(outs[0],k);
    offsets.push(base-f(z[0],k));
    for(let p=0;p<outs.length;p++)for(const t of outs[p]){
      ck(t>0n&&!roots.has(t),'full cross-row nonhub privacy');roots.add(t);
    }
    const U=T.slice(1);
    const V=d.map((v,i)=>{
      ck(v!==0n&&v%U[i]===0n&&score(outs[i+1],k)-base===v,'the same actual fourth row and third chord score');
      return v/U[i];
    });
    const s=(V[1]-V[0])/(U[1]-U[0]),t=(V[2]-V[1])/(U[2]-U[1]);
    ck(s*(U[1]-U[0])===V[1]-V[0]&&t*(U[2]-U[1])===V[2]-V[1],'genuine divided-difference spacing');
    const aa=(t-s)/(U[2]-U[0]),bb=s-aa*(U[0]+U[1]),cc=V[0]-aa*U[0]*U[0]-bb*U[0];
    ck(aa===A&&bb===B&&cc===C&&gcd(a,b)===1n,'three steps recover fully actual primitive coefficients');
    ck(B/3n===a*a*x-b*b*y&&(C-k*(a-b))/3n===a*x*x-b*y*y&&a*A*b!==0n,
       'actual initial coordinates and nonzero quadratic leading coefficient');
  }
  ck(roots.size===20&&offsets[0]!==offsets[1]&&new Set(d).size===3,'same real four-row complete corpus');
  console.log('20-root common return and true three-companion coefficient recovery',roots.size,String(Q),String(k));
}
