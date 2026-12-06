"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const mod=(x,p)=>(x%p+p)%p;
function inv(x,p){let a=mod(x,p),b=p,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]};assert(a===1n,"unit");return mod(u,p)}
const power=(x,k,p)=>{let a=mod(x,p),b=1n;while(k){if(k&1n)b=b*a%p;a=a*a%p;k>>=1n};return b};
const f=(x,y)=>x**3n+y**3n;
function prime(p){if(p<2n)return false;for(let i=2n;i*i<=p;i++)if(p%i===0n)return false;return true}
function norm(x,y,p){const r=power(f(x,y),(2n*p-1n)/3n,p);assert(r!==0n&&mod(r**3n-f(x,y),p)===0n,"unique inert cubic root");const j=inv(x+y,p);return [mod(12n*r*j,p),mod(36n*(x-y)*j,p)]}
function add(P,Q,p){if(!P)return Q;if(!Q)return P;const [x,y]=P,[z,w]=Q;if(x===z&&mod(y+w,p)===0n)return null;
 const a=x===z?mod(3n*x*x*inv(2n*y,p),p):mod((w-y)*inv(z-x,p),p),X=mod(a*a-x-z,p);return [X,mod(a*(x-X)-y,p)];}
function mul(k,P,p){let Q=null;while(k){if(k&1n)Q=add(Q,P,p);P=add(P,P,p);k>>=1n};return Q}
function Z([[x,y],[a,b]],p){
 const j=x-a,k=y-b,U=x+a,V=y+b,W=j**3n+k**3n,A=3n*(U*j*j+V*k*k);
 const h=mod(-A*inv(W,p),p),X=mod((U+h*j)*inv(2n,p),p),Y=mod((V+h*k)*inv(2n,p),p);
 return add(add(norm(x,y,p),norm(a,b,p),p),norm(X,Y,p),p);
}

function class3(n){let d=1n;for(let p=2n;p*p<=n;p++){let e=0;while(n%p===0n){n/=p;e++};d*=p**BigInt(e%3)}return d*n}
function components([[x,y],[a,b]],p){
 const j=x-a,k=y-b,U=x+a,V=y+b,W=j**3n+k**3n,A=3n*(U*j*j+V*k*k);
 const h=mod(-A*inv(W,p),p),X=mod((U+h*j)*inv(2n,p),p),Y=mod((V+h*k)*inv(2n,p),p);
 return [norm(x,y,p),norm(a,b,p),norm(X,Y,p)];
}
const fixtures=[
 {E:[[28n,109n],[55n,71n]],F:[[39n,91n],[8n,27n]],q:[23n]},
 {E:[[428n,521n],[62n,114n]],F:[[144n,918n],[102n,823n]],q:[23n,47n]}
];
let live=0,scales=0,distinct=0;
for(const {E,F,q} of fixtures){
 const sE=E.map(([x,y])=>f(x,y)),sF=F.map(([x,y])=>f(x,y)),t=sE[0]-sE[1];
 assert(t===sF[0]-sF[1],"real fixed old scalar level");
 for(const B of [E,F]){
  const a=f(...B[0]),b=f(...B[1]);assert(class3(a)!==class3(b),"distinct true rational cubic classes");distinct++;
  for(const p of q){
   assert(a%p===b%p&&a%p!==0n&&p%3n===2n,"real same old unit score");
   const [P,Q,R]=components(B,p);
   assert(add(add(P,Q,p),R,p)===null,"literal old Vieta collinearity");
   assert(add(P,R,p)!==null&&add(Q,R,p)!==null,"partial exact inverse cannot lift at this genuine old prime");
   live++;
  }
  for(const d of [2n,5n,13n]){
   const C=B.map(S=>S.map(z=>d*z));
   assert(f(...C[0])-f(...C[1])===d**3n*t,"global scaling changes true t");
   for(const p of q){
    assert(String(components(B,p))===String(components(C,p)),"pure normalized trio invariant under unit scaling");
    scales++;
   }
  }
 }
}
console.log("PASS",distinct,"actual distinct score class pairs;",live,"old live no-endpoint-cancellation reductions;",scales,"scale-invariant normalized reductions");
