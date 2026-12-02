// Exact 2-probe occupancy on genuine cubic branches, no floating point/statistical assertions.
'use strict';
const f=x=>x*x*x+x, fp=x=>3*x*x+1,mod=(v,p)=>(v%p+p)%p;
function leg(v,p){let a=mod(v,p),k=(p-1)/2,b=1;while(k){if(k%2)b=b*a%p;a=a*a%p;k=Math.floor(k/2)}return b===p-1?-1:b}
const check=(v,m)=>{if(!v)throw Error(m)};
const pref=[5,37,46,57,1],leaves=[[8,47,52,8513],[10,62,65,293],[49,59,50,239]],primes=[8513,293,239,3109];
const A=[...pref,...leaves.flatMap(l=>l.slice(0,3))],banks=primes.map(p=>[new Set(A.map(x=>mod(f(x),p))),new Set(A.map(x=>mod(fp(x),p)))]);
for(let x=1;x<=3384;x++){if(primes.every((p,i)=>[f(x),fp(x)].every((v,j)=>mod(v,p)!==0&&!banks[i][j].has(mod(v,p))))){A.push(x);primes.forEach((p,i)=>{banks[i][0].add(mod(f(x),p));banks[i][1].add(mod(fp(x),p))})}}
check(A.length===99,'distinct common real roots');
const a=f(5)-f(37),c=f(46)-f(57),L=f(1)+a-c,S=f(1)+a,q=3109;
const out=[];
for(const [z,v,w,p] of leaves){
 check(f(z)-f(v)+f(w)===L&&(S-f(z))%p===0&&(a-c)%q===0,'original real rectangle');
 const E=A.filter(e=>!leaves.some(([Z])=>mod(f(Z)-f(e),p)===0)&&mod(S-f(e),p)!==0),
       H=E.map(e=>leaves.map(([Z])=>leg(f(Z)-f(e),p)*leg(S-f(e),p))),N=E.length,m=3;
 check(N===96&&H.flat().every(v=>Math.abs(v)===1),'actual separate roots');
 let viaGram=0,gramSquared=0,balance=0;
 for(let j=0;j<m;j++)for(let l=0;l<m;l++){const g=H.reduce((s,row)=>s+row[j]*row[l],0);gramSquared+=g*g;viaGram+=((N+g)/2)**2}
 let direct=0;for(const x of H)for(const y of H){let cells=[0,0,0,0];for(let i=0;i<m;i++)cells[(x[i]<0?2:0)+(y[i]<0?1:0)]++;direct+=cells.reduce((s,c)=>s+c*c,0)}
 for(const row of H)balance+=row.reduce((s,x)=>s+x,0)**2;
 check(viaGram===direct&&gramSquared<=p*N*m&&balance<=p*m,'exact Gram moment, Paley norm and pattern census');
 out.push({p,N,m,collision:direct,gramSquared,balance});
}
check(out.some(o=>o.N*o.m>o.p),'some finite size enters product regime');
const p=239,g=Array.from({length:p},(_,i)=>leg(i,p));for(let d=0;d<p;d++){let a=0;for(let x=0;x<p;x++)a+=g[x]*g[(x+d)%p];check(a===(d===0?p-1:-1),'complete quadratic inner product')}
console.log(JSON.stringify({A:A.length,rootsMax:Math.max(...A),native:out}));