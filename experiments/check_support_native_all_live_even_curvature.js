"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const kappa=89964n,k=4725n,E=[231n,294n,25n,268n],t0=22340934n,D0=199n;
const f=x=>x**3n+kappa*x,Q=(x,y)=>x*x+x*y+y*y+kappa;
const level=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
const row=m=>[m,2n*m-231n,m-264n,2n*m-297n];
const mod=(x,p)=>(x%p+p)%p;
const pow=(x,e,p)=>{let v=1n;for(x=mod(x,p);e;e>>=1n,x=x*x%p)if(e&1n)v=v*x%p;return v};
function prime(p){if(p<2n)return false;for(let i=2n;i*i<=p;i++)if(p%i===0n)return false;return true}
function model(m){
 const F=row(m),[X,Y]=F,[x,y]=E,rE=y-x,rF=Y-X;
 const D=rE*Q(X,Y)-rF*Q(x,y);
 const N=(x-X)*Q(y,Y)-(y-Y)*Q(x,X);
 const L=(rF-rE)*(x-Y)*(X-y);
 assert(level(F)===t0&&level(E)===t0&&t0%D0===0n);
 assert(Q(x,y)===k*rE && Q(X,Y)-k*rF===7n*(m-420n)**2n);
 assert(D===441n*(m-420n)**2n&&N+D===L&&L===-2n*(m-231n)*(m-294n)**2n);
 assert(L*(Q(X,Y)-k*rF)===-14n*(m-231n)*(m-294n)**2n*(m-420n)**2n);
 if(m>=910n)assert(new Set([...E,...F].map(String)).size===8&&F.every(a=>a>0n));
 return {F,D,N,L,rE,rF};
}
let n=0;for(let m=910n;m<=5910n;m++){model(m);n++}
const tips=[];
for(let p=1009n;p<5000n;p+=24n){
 if(!prime(p))continue;
 const {F,D,N,L,rF}=model(420n+p);
 const C=k*k-kappa,det=(E[0]+k)*(F[1]-k)-(E[1]-k)*(F[0]+k);
 if(N%p===0n||det%p===0n||C%p===0n||rF%p===0n||t0%p===0n)continue;
 assert(D%(p*p)===0n&&D%(p*p*p)!==0n);
 const lchi=x=>pow(x,(p-1n)/2n,p),digit=7n*pow(rF,p-2n,p)%p;
 assert(lchi(k*L*pow(digit,p-2n,p))===1n,"literal live quartic");
 const nf=(E[0]-F[0])**2n+(E[0]-F[0])*(E[1]-F[1])+(E[1]-F[1])**2n;
 assert(lchi(-3n*nf*(nf-4n*C))===1n,"curvature field split");
 tips.push(p);
}
const sets=[];
for(let i=0;i+1<tips.length;i+=2){
 const p=tips[i],q=tips[i+1],D=p*q,O=model(420n+D);
 const A=[...E,...sets.flatMap(o=>o.O.F),...O.F];
 if(new Set(A.map(String)).size!==A.length)continue;
 const temp=[...sets,{p,q,D,O}],rowTest=({p,q,O})=>[p,q,p*q].every(m0=>[...E,...O.F].every(x=>
   A.every(y=>x===y||((x-y)%m0&&(x+y)%m0&&(f(x)-f(y))%m0&&(f(x)+f(y))%m0))
 ));
 if(!temp.every(rowTest))continue;
 sets.push({p,q,D,O});if(sets.length===12)break;
}
assert(sets.length>=8,"independent multiple true product fixtures");
let checks=0;
for(const {p,q,D,O} of sets){
 for(const ell of [p,q]){
  assert(O.D%(ell**2n)===0n&&O.D%(ell**3n)!==0n);
  assert(O.N%ell!==0n&&pow(-6n,(ell-1n)/2n,ell)===1n);
  const u=O.D/(ell**2n),qu=mod(k*O.rE*O.rF*O.L*pow(u,ell-2n,ell),ell);
  assert(pow(qu,(ell-1n)/2n,ell)===1n);
  checks++;
 }
}
console.log("PASS",n,"exact positive rows;",tips.length,"live single-prime depths;",sets.length,"distinct whole-A-isolated product fixtures;",checks,"live even-depth quartic signs");
