// Independent exact signed raw-moment and finite-field graph checks.
const mod=(x,p)=>((x%p)+p)%p;
const assert=(ok,label)=>{if(!ok)throw Error(label);};
let raw=0,zeroL=0,planes=0,rows=0,peeled=0;let alias=null;
for(const kappa of [0,1,-7,21]){
  const f=x=>x**3+kappa*x;
  for(let x=1;x<=14;x++)for(let y=1;y<=14;y++)for(let u=1;u<=14;u++)for(let v=1;v<=14;v++){
    if(new Set([x,y,u,v]).size!==4)continue;
    const G=f(x)-f(y),C=G-f(u)+f(v);
    if(!C)continue;
    const j=x-y,k=u-v,L=j-k,W=x*x-y*y-u*u+v*v,B=y+u,X=x-v,Y=y-u,Z=j*(x+y);
    const A=(z,g)=>-(z**4)-4*kappa*z*z+4*g*z;
    assert(3*Z*Z===A(j,G),'native quartic');
    assert(6*W*Z-3*W*W===A(j,G)-A(k,G-C),'native first difference');
    if(L){
      const rhs=L*(4*C-L**3-4*kappa*L)-3*W*W;
      assert(3*((L*X)**2-(L*B-W)**2)===rhs,'exact horizontal Pell factor');
      assert(rhs!==0,'private degeneracy');
    } else {assert(4*C===6*B*W&&X*X-Y*Y===2*W&&W!==0,'zero-L');zeroL++;}
    raw++;
  }
}
let seed=125809;const next=p=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%p;};
const run=(p,kappa,a,b,c,d,i,k)=>{
  if(!mod(a*d-b*c,p))return;
  const f=x=>mod(x**3+kappa*x,p);
  const buckets=new Map();planes++;
  for(let x=1;x<p;x++)for(let y=1;y<p;y++){
    const u=mod(a*x+b*y+i,p),v=mod(c*x+d*y+k,p);
    const rr=[x,y,u,v],ss=rr.flatMap(z=>[z,mod(-z,p)]);
    if(new Set(ss).size!==8||ss.includes(0))continue;
    const G=mod(f(x)-f(y),p),R=mod(f(u)-f(v),p);
    if(G===R||!G||!R)continue;
    if(!kappa){
      const [A,B,D,E]=[u*y,v*x,u*x,v*y];
      if(!mod(A**3-B**3,p)||!mod(D**3-E**3,p)){peeled++;if(!alias&&p%3===1&&mod(A-B,p)&&!mod(A*A+A*B+B*B,p))alias={p,x,y,u,v,G,R};continue;}
    }
    const name=G*p+R;const m=(buckets.get(name)||0)+1;
    assert(m<=9,'clean affine plane fibre');buckets.set(name,m);rows++;
  }
};
for(const p of [11,13]){
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++)run(p,0,a,b,c,d,0,0);
}
for(const p of [11,13,17,19,23,29]) for(const kappa of [0,1,3]) for(let i=0;i<400;i++){
 run(p,kappa,next(p),next(p),next(p),next(p),next(p),next(p));
}
assert(alias!==null,'explicit split root-of-unity alias missing');
const report={raw,zeroL,planes,rows,peeled,alias};

let translations=0,maxFibre=0;
for(const p of [7,11,13])for(const kappa of [0,1,3]){
 const f=x=>mod(x**3+kappa*x,p),bins=new Map();
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let u=0;u<p;u++)for(let v=0;v<p;v++){
   const G=mod(f(x)-f(y),p),R=mod(f(u)-f(v),p);
   if(!G||!R||G===R)continue;
   const key=G*p+R;
   if(!bins.has(key))bins.set(key,[]);
   bins.get(key).push([x,y,u,v]);
 }
 for(const B of bins.values()){
   const hist=new Map();
   for(const x of B)for(const y of B){
     const d=x.map((r,i)=>mod(y[i]-r,p));
     if((!d[0]&&!d[1])||(!d[2]&&!d[3]))continue;
     const k=d.reduce((s,r)=>s*p+r,0), c=(hist.get(k)||0)+1;
     assert(c<=36,'both active raw translations must be bounded');
     hist.set(k,c);if(c>maxFibre)maxFibre=c;translations++;
   }
 }
}
Object.assign(report,{translations,maxFibre});

if(typeof console!=='undefined')console.log(report);
