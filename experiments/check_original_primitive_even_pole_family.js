/* Primitive critical-height even rational H'I pole family, exact finite checks. */
const ck=(o,s)=>{if(!o)throw Error(s);};
const F=[[4,-23],[-17,-23],[-23,22],[-23,-17],[-23,4],[-23,25],[22,-23],[25,-23]].map(R=>R.map(BigInt));
const f=x=>x*x*x,abs=x=>x<0n?-x:x,mod=(x,p)=>((x%p)+p)%p;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function pp(n){let z=[];n=abs(n);for(let q=2n;q*q<=n;q++)if(n%q===0n){let a=0;while(n%q===0n){n/=q;a++;}z.push([q,a]);}if(n>1n)z.push([n,1]);return z;}
function val(n,q){n=abs(n);let a=0;while(n%q===0n&&n){n/=q;a++;}return a;}
const X=(a,b)=>F.map(([c,d])=>c*a+d*b);
function port(P) {
  const [a,b,y,v,A,B,Z,V]=P,t=f(a)-f(b)-f(y)+f(v),ell=a-b,e=y-v,r=A-B,s=Z-V;
  ck(t===f(A)-f(B)-f(Z)+f(V),'literal integer balance');
  const j=a-y,k=b-v,R=A-Z,S=B-V,G=f(a)-f(b)-f(A)+f(B),C=f(a)-f(y)-f(A)+f(Z),
      N=G*(ell*e-r*s),I=C*(j-R)*k*S*(k-S)*(j*k-R*S),D1=ell-r,D2=e-s;
  return {t,ell,e,G,C,N,I,D1,D2};
}
const cube=R=>[R[0]**3n,3n*R[0]*R[0]*R[1],3n*R[0]*R[1]*R[1],R[1]**3n];
const A=(x,y,k=1n)=>x.map((t,i)=>t+k*y[i]);
const t=A(A(A(cube(F[0]),cube(F[1]),-1n),cube(F[2]),-1n),cube(F[3]));
const vals=[];
for(let j=0n;j<11n;j++)vals.push(mod(t[0]+j*t[1]+j*j*t[2]+j*j*j*t[3],11n));
ck(t[3]%11n!==0n&&vals.every(Boolean),'irreducible cubic theta mod11');
const dets=F.flatMap(([a,b],i)=>F.slice(i+1).map(([c,d])=>a*d-b*c));
ck(dets.every(Boolean),'global actual pairwise primitivity determinants');
const C=F.map(cube);
const G=A(A(A(C[0],C[1],-1n),C[4],-1n),C[5]);
const CC=A(A(A(C[0],C[2],-1n),C[4],-1n),C[6]);
const poly=[G,CC,A(C[0],C[2],-1n),A(C[4],C[6],-1n)];
for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)poly.push(A(C[i],C[j]),A(C[i],C[j],-1n));
for(const a of poly)ck(a.some((s,i)=>s*t[3]!==a[3]*t[i]),'no true signed cubic gate multiple of theta polynomial');
const limits=[port(X(-7n,7n)),port(X(13n,-1n))];
for(const o of limits)ck([o.t,o.ell,o.e,o.G,o.N,o.I,o.C].every(Boolean),'every fixed q local limit gate');
let sample=null;
for(let p=601n;p<1200n&&!sample;p++){
  if(pp(p).length!==1||pp(p)[0][0]!==p)continue;
  for(let w=1n;w<p&&!sample;w++){
    const alpha=13n-7n*w*w,beta=-1n+7n*w*w,o=port(X(alpha,beta));
    if(o.t%p!==0n||[o.I,o.C,o.N,o.D1,o.D2].some(z=>z%p===0n))continue;
    const u=101n,v=100n*u+mod((w-100n)*u,p);
    if(gcd(u,v)!==1n)continue;
    const raw=X(13n*u*u-7n*v*v,-u*u+7n*v*v),z=port(raw);
    if([z.C,z.I,z.N,z.D1,z.D2].some(x=>x%p===0n))continue;
    for(const g of [x=>x,f]){const r=raw.flatMap(x=>[mod(g(x),p),mod(-g(x),p)]);ck(!r.includes(0n)&&new Set(r).size===16,'actual signed raw and score residues');}
    ck(z.t%p===0n&&z.D1===252n*u*u&&z.D2===252n*v*v,'true p and two square poles');
    const den=abs(z.D1*z.D2)/gcd(z.D1*z.D2,z.N),large=[];
    for(const [q,a] of pp(den))if([z.ell,z.e,z.G,z.t,z.I].every(b=>b%q!==0n)){
       ck(a%2===0&&val(z.I,q)===0,'actual offlag pole invisible to quadratic');large.push([String(q),a]);
    }
    if(!large.length)continue;
    sample={p:String(p),residue:String(w),u:String(u),v:String(v),maxGcd:String(raw.flatMap((x,i)=>raw.slice(i+1).map(y=>gcd(x,y))).reduce((q,r)=>q>r?q:r)),den:String(den),large};
  }
}
ck(sample,'genuine finite native fixture');
console.log(JSON.stringify({t:t.map(String),irreducibleResidues:vals.map(String),pairwiseDeterminants:dets.length,sample}));
