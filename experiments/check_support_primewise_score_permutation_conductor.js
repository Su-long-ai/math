
"use strict";
const assert=(v,z)=>{if(!v)throw new Error(z);};
const mod=(a,d)=>((a%d)+d)%d;
const sum=(xs,j=1n)=>xs.reduce((s,x)=>s+x**j,0n);
const perms=[];function perm(a){if(a.length===4){perms.push(a);return;}for(let i=0;i<4;i++)if(!a.includes(i))perm([...a,i]);}perm([]);
const matches=(L,R,d)=>perms.filter(p=>p.every((i,j)=>mod(L[j]-R[i],d)===0n));
let ct=0;
for(let k of[2n,3n,8n,17n,74n]){
 const u=11n**k,v=5n**k,A=u*u+v*v,B=2n*A,a=u*u-v*v-4n*u*v,b=2n*(u*u-v*v)+2n*u*v,M=b+1n,D=u*v;
 assert(0n<a&&a<A&&A<B&&B<b,"true different positive parameters");
 const X=[M+A,M-A,M+B,M-B],Y=[M+a,M-a,M+b,M-b];
 assert(new Set(X.concat(Y)).size===8&&X.concat(Y).every(x=>x>0n),"actual private positive roots");
 const L=X.map(x=>x**3n),R=Y.map(x=>x**3n);
 const t=sum(L.slice(0,2))-sum(R.slice(0,2));
 assert(t!==0n&&t===6n*M*(A*A-a*a)&&sum(L.slice(2))-sum(R.slice(2))===-t&&t%D===0n,"two native lags");
 for(const e of[0,2])assert((sum(L.slice(e,e+2),2n)-sum(R.slice(e,e+2),2n))%D===0n,"native score-square congruence");
 assert(sum(L)===sum(R),"raw exact cube equality");
 for(let j=2n;j<=4n;j++)assert((sum(L,j)-sum(R,j))%D===0n,"three scored moment congruences");
 assert(matches(L,R,v).length===1&&matches(L,R,u).length===1&&!matches(L,R,D).length,"genuinely different prime-power permutations");
 ct++;
}
let depth=0;
for(let p of[5n,7n,11n,101n])for(let h of[1n,2n,6n,13n]){
 let g=p**h,L=[0n,g],R=[2n*g,-g];
 assert(sum(L)===sum(R)&&((L[0]*L[1]-R[0]*R[1])%(g*g))===0n,"close monic quadratics");
 assert(L.every(x=>R.some(y=>(x-y)%g===0n))&&!L.every(x=>R.some(y=>(x-y)%(p*g)===0n)),"half depth genuinely sharp");
 depth++;
}
const V={actualGrowingOctets:ct,halfDepthChecks:depth};if(typeof text==="function")text(V);else console.log(JSON.stringify(V));
