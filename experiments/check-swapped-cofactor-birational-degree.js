'use strict';
// node experiments/check-swapped-cofactor-birational-degree.js
const assert=(x,s)=>{if(!x)throw Error(s);};
let branches=0,directions=0,firstPoleCases=0,smooth20=[];
const input=[1,2,3,4,13,9,6,12], F=x=>x**3, Q=(x,y)=>x*x+x*y+y*y;
const score=(a,b,c,d)=>F(a)-F(b)+F(c)-F(d);
const h=1,S=-44,x=Q(1,2),y=Q(3,4);
assert(new Set(input).size===8&&score(...input.slice(0,4))===S&&score(...input.slice(4))===S,'true octet');
const K=(x)=>x*x*x-3*x*x-132*x-1936;
assert(K(x)+x*x*y+x*y*y-236*y===0,'smooth-first-curve true point');
for(const p of [7,13,19,31,37,43,61,67,73,79,97]){
 const r=x=>((x%p)+p)%p, inv=x=>{for(let v=1;v<p;v++)if(r(x*v)===1)return v;throw Error('zero inverse')};
 const roots=Array.from({length:p},(_,i)=>i).filter(i=>r(i*i+i+1)===0);
 assert(roots.length===2,'split chars');
 for(let U=0;U<p;U++)for(let V=0;V<p;V++){
   if(r(U**3-V**3)!==1)continue;
   const rho=r(U*U+U*V+V*V);
   assert(r((U-V)*rho)===1,'true cubic leading');
   if(roots.includes(rho)){assert((!U)!==(!V),'bright/dark binary');firstPoleCases++;}
   const Xp=r(V*V),Yp=r(U*U+U+1);
   if(Yp&&roots.includes(r(Xp*inv(Yp)))){assert(!U&&roots.includes(rho),'only first Omega can hit swapped Omega');directions++;}
   if(!Yp)assert(!V&&roots.includes(rho),'dark entire swapped direction');
   const left=r(V*V*(V*V-V+1)-U*U*(U*U+U+1));
   const right=r(-(U+V)*r(rho*rho+rho+1)**2*inv(r(3*rho**3)));
   assert(left===right,'opposite leading ratios');
   branches++;
 }
 // Nonpure quartic statement is separate. Here the first family has top X(X^2+XY+Y^2).
 // For the true genus-one fixture, P_Y=0 gives Y=(236-X^2)/(2X).
 const tr=a=>{a=a.map(r);while(a.length&&!a.at(-1))a.pop();return a;};
 const add=(a,b)=>tr(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0)+(b[i]??0)));
 const mul=(a,b)=>{let c=new Array(a.length+b.length).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]=r(c[i+j]+x*y)));return tr(c);};
 const scale=(a,k)=>tr(a.map(x=>x*k)),sub=(a,b)=>add(a,scale(b,-1)), L=[236,0,-1];
 const Q0=sub(mul([0,4],[-1936,-132,-3,1]),mul(L,L));
 const Q1=add(mul([0,0,4],add([-132,-6,3],L)),mul(L,L));
 const polyrem=(a,b)=>{a=tr(a);b=tr(b);while(a.length>=b.length){const k=a.length-b.length,c=r(a.at(-1)*inv(b.at(-1)));a=sub(a,[...new Array(k).fill(0),...scale(b,c)]);}return a;};
 let a=Q0,b=Q1;while(b.length)[a,b]=[b,polyrem(a,b)];
 if(a.length===1&&236%p)smooth20.push(p);
}
assert(branches>300&&directions>0&&firstPoleCases>10&&smooth20.length>=3,'test coverage');
const stats={branches,directions,firstPoleCases,smooth20};
if(typeof console!=='undefined')console.log(JSON.stringify(stats));
stats;