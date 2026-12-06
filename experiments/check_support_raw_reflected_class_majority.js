"use strict";
const yes=(x,t)=>{if(!x)throw Error(t)};
const f=(x,k)=>x*x*x+k*x;
const md=(a,m)=>(a%m+m)%m;
const S=(a,b,c,d,k)=>f(a,k)+f(b,k)+f(c,k)+f(d,k);
const C=(a,b,k)=>a*a-a*b+b*b+k;
function rec(a,b,c,d,k){
 const r=a+b+c+d,s=S(a,b,c,d,k);
 const Us=[C(a,b,k)+C(c,d,k),C(a,c,k)+C(b,d,k),C(a,d,k)+C(b,c,k)];
 const ns=Us.map(u=>s-r*u),ds=[ns[0]-ns[1],ns[0]-ns[2],ns[1]-ns[2]],Bs=Us.map(u=>r*u);
 return {r,s,Us,ns,ds,Bs}
}
function res([A,B,C],[g3,g2,g1,g0]){
 const ell=A*A*g1-A*B*g2+(B*B-A*C)*g3,mu=A*A*g0-A*C*g2+B*C*g3;
 return A*mu*mu-B*mu*ell+C*ell*ell;
}
function pre(s,a,k){
 return [s+24n*a**3n,9n*s-8n*a**3n,s-18n*a**3n-6n*k*a,
  res([4n,2n*a,a*a+k],[-18n,0n,-6n*k,s]),
  res([1n,-a,2n*a*a+2n*k],[-1n,0n,-k,s-3n*f(a,k)]),
  res([2n,-a,a*a+2n*k],[-3n,0n,-3n*k,s-f(a,k)])];
}
function vp(x,p){yes(x!==0n,"literal nonzero valuation");let z=0;while(x%p===0n){x/=p;z++}return z}
const maj=(x,y,z)=>x===y||x===z?x:y===z?y:0;
const ps=[5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,53n,61n,67n,97n];
let rows=0,eqs=0,nonzero=0,neg=0,cases=[0,0,0],ellChecks=0,triple=0;
for(let a=2n;a<=18n;a++)for(let d=a+1n;d<=19n;d++)for(let b=-21n;b<=-10n;b++)for(let c=b+1n;c<=-8n;c++){
 if(new Set([a,d,-b,-c]).size!==4)continue;
 const k=[0n,-5n,17n][Number(md(a+b+c+d,3n))];
 for(const aa of [a,-a]){
  const vs=[aa,b,c,d],{r,s,Us,ds,Bs}=rec(...vs,k);
  if(!r||ds.some(x=>!x)||Bs.some(x=>!x))continue;
  const gates=pre(s,aa,k);
  for(const p of ps){
   const zero=gates.some(g=>g%p===0n);
   const local=vs.map(x=>md(x,p));
   const tri=local.some(x=>local.filter(y=>x===y).length>=3);
   const us=Us.filter(u=>u%p===0n).length;
   triple+=Number(tri);
   if(r%p===0n&&tri){yes(gates[0]%p===0n||gates[1]%p===0n,"early r/triple support");cases[0]++}
   if(r%p===0n&&us>=2){yes(gates[2]%p===0n||gates[3]%p===0n,"early r/double cofactor support");cases[1]++}
   if(r%p!==0n&&tri&&us>0){yes(gates[4]%p===0n||gates[5]%p===0n,"early genuine false-majority support");cases[2]++}
   if(zero)continue;
   for(const d of [2,3,5]){
    const b=maj(...ds.map(z=>vp(z,p)%d)),c=maj(...Bs.map(z=>vp(z,p)%d));
    const out=b===c?b:0;
    yes(out===vp(r,p)%d,"joint valuation majorities decode genuine raw r class bit/residue");
    if(d===2&&out)nonzero++;
    ellChecks++;
   }
   eqs++;
  }
  const u=r-aa,V=(f(u,k)-s+f(aa,k))/3n;
  yes(V===(b+c)*(b+d)*(c+d)&&V!==0n,"actual signed-private raw triple divisor terminal");
  rows++;if(aa<0n)neg++;
 }
}
yes(cases.every(x=>x>0)&&eqs>100&&neg>100&&nonzero>0,"all three early alias exceptions and both true reflected inputs");
console.log("physical integer/reflected rows",rows,"ordinary prime cells after gates",eqs,"true odd raw r bits",nonzero,
 "valuation mod 2/3/5 tests",ellChecks,"three checked alias gate cases",cases.join(","),"all raw triple-alias projections",triple);
