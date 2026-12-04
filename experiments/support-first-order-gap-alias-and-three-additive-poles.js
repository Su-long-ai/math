'use strict';
const ok=(b,m)=>{if(!b)throw Error(m)},mod=(a,p)=>(a%p+p)%p, F=x=>x**3;
const d=([a,b])=>a-b,g=([a,b])=>F(a)-F(b);
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
const rat=(a,b)=>{a=BigInt(a);b=BigInt(b);ok(b!==0n,'nonzero rational denominator');const f=gcd(a,b)*(b<0n?-1n:1n);return[a/f,b/f];};
const sum=(x,y)=>rat(x[0]*y[1]+x[1]*y[0],x[1]*y[1]);
const valuation=(x,p)=>{p=BigInt(p);ok(x!==0n,'valuation nonzero');let a=0;while(x%p===0n){a++;x/=p;}return a;};
const modB=(a,p)=>Number((a%BigInt(p)+BigInt(p))%BigInt(p));
const modPow=(a,n,p)=>{let r=1; for(a=mod(a,p);n;n>>=1,a=a*a%p)if(n&1)r=r*a%p;return r;};
const iso=(roots,p,A)=>{for(const x of roots)for(const f of [x=>x,F])ok(mod(f(x),p)&&A.every(y=>x===y||mod(f(x)-f(y),p)&&mod(f(x)+f(y),p)),'ambient raw/score signed isolation');};
const word=(E,I,C,D)=>{
 const [j,k,r,s]=[E,I,C,D].map(d),t=g(E)-g(I),del=g(E)-g(C);
 ok(t!==0&&del!==0&&t===g(C)-g(D)&&del===g(I)-g(D),'both true exact cube levels');
 const terms=[[del*r,j-r],[del*k,k-s],[t*k,k-j],[t*r,s-r]].map(r=>rat(...r));
 return {j,k,r,s,t,del,H:terms.reduce(sum,[0n,1n])};
};
const A1={E:[102,250],I:[274,271],C:[196,238],D:[220,111]},q=53;
const keys=[A1.E,A1.I,A1.C,A1.D],raw1=keys.flat(),a1=word(...keys);
ok(new Set(raw1).size===8,'genuine first-order two-shore endpoints');iso(raw1,q,raw1);
const diff1=a1.j*a1.k-a1.r*a1.s;
ok(mod(a1.j-a1.r,q)===0&&mod(a1.k-a1.s,q)===0&&mod(diff1,q)===0&&mod(diff1,q*q)!==0,'first-order dual matching but squared contact fails');
ok(valuation(a1.H[0],q)-valuation(a1.H[1],q)===-1,'new mask removes real previous pole-side dual alias');
ok(mod(d(A1.E)-d(A1.C),q)===0&&mod(d(A1.I)-d(A1.D),q)===0,'same own p for literal horizontal re-pair');

const A2={E:[59,12],I:[362,148],C:[31,355],D:[129,142]},p=167,p1=311,ell=5;
const pairs=[A2.E,A2.I,A2.C,A2.D],raw2=pairs.flat(),a2=word(...pairs);
ok(new Set(raw2).size===8,'three-pole raw endpoints');iso(raw2,q,raw2);iso(raw2.slice(0,4),p,raw2);iso(raw2.slice(4),p1,raw2);
const h=a2.j-a2.k,h1=a2.r-a2.s,u=a2.j-a2.r,v=a2.k-a2.s;
ok(mod(h,p)===0&&mod(h1,p1)===0&&mod(h,p1)&&mod(h1,p)&&mod(u,p)&&mod(v,p)&&mod(u,p1)&&mod(v,p1),'two own ordinary primes with cross protections');
ok(mod(u,q)===0&&mod(v,q)&&mod(h,q)&&mod(h1,q)&&mod(a2.t,ell)===0,'unbalanced true q match and shared ell');
const depths=[p,p1,q].map(p=>valuation(a2.H[0],p)-valuation(a2.H[1],p));
ok(depths.every(z=>z===-1),'three exact distinct additive denominator factors');
const left=rat(a2.H[0]*BigInt(q),a2.H[1]);
const res=mod(modB(left[0],q)*modPow(modB(left[1],q),q-2,q),q);
const short=(u/q),expect=mod(mod(a2.del,q)*mod(a2.r,q)*modPow(short,q-2,q),q);
ok(res===expect,'actual normalized short carry q residue');

let resultants=0,resultantNonzero=0;
for(const c of [-3,0,2])for(let x=4;x<=17;x++)for(let y=4;y<=17;y++)if(x!==y)
 for(let u=4;u<=17;u++)for(let v=4;v<=17;v++)if(u!==v){
  const j=x-y,k=u-v,t=F(x)-F(y)-F(u)+F(v)+c*(j-k);if(!t)continue;
  const b0=-t,b1=3*x*x+c,b2=-3*x,R=j*j+k*k,C=-2*j-3*k;
  // V(J)=J^2-R along true circle Gamma=J^2+K^2-R.
  const R2=(b0+b2*R)**2-R*(b1+R)**2;
  // V(J)=2J+C along true line Gamma=2J+3K+C.
  const RL=-(C**3)+2*b2*C*C-4*b1*C+8*b0;
  for(const z of [R2,RL]){resultants++;if(z){resultantNonzero++;ok(mod(z,Math.abs(k))===0,'actual k divides resultant in supplied exact gap curve');}}
 }
console.log(JSON.stringify({firstOrder:{q,t:a1.t,productDifference:diff1,H:a1.H.map(String)},threePoles:{primes:[p,p1,q],ell,levels:[a2.t,a2.del],H:a2.H.map(String),depths,res},resultants,resultantNonzero}));
