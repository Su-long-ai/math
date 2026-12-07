'use strict';
let nine=0,fours=0,pole=0;
for(const p of [7,13,19,31,37,43]){
const mod=x=>((x%p)+p)%p,pow=(x,n)=>{let z=1;while(n){if(n%2)z=mod(z*x);x=mod(x*x);n=Math.floor(n/2)}return z},inv=x=>pow(mod(x),p-2), w=Array.from({length:p},(_,i)=>i).filter(i=>pow(i,3)===1), eq=(x,y)=>mod(x-y)===0;
for(let a=1;a<p;a++)for(let b=1;b<p;b++)for(let d=1;d<p;d++){const e=1;
let pairs=[];for(const t of w)for(const s of w){let n=mod(a+b*t),z=mod(d+e*s);if(!n||!z)continue;const r=mod(-n*inv(z)); const ref=mod(-s*r);
const match=(r,t,s,A,B,D,E)=>{if(pow(r,3)===1)return null;
const den=mod(s*r-t);if(!den||r===1)throw Error('bad normalized unit');
const norm=[mod(r*inv((r-1)**2)),mod(s*r*inv(den**2)),mod(-inv((r-1)**2)),mod(-t*inv(den**2))];
return [A,B,D,E].every((coef,i)=>eq(coef*norm[0],A*norm[i]));};
const m=match(r,t,s,a,b,d,e),m2=match(ref,t,inv(s),a,b,-e,-d);
if(m===null&&m2===null)throw Error('no orientation');pairs.push([m,m2]);
if(m===true&&!eq(t*b*d,s*a*e))throw Error('old slope ratio');
if(m2===true&&!eq(t*s*b*e,a*d))throw Error('reflected slope ratio');pole++;
}
if(pairs.length===9){if(pairs.every(([u,v])=>(u===true||u===null)&&(v===true||v===null)))throw Error('full 3x3 no pole');nine++;}
if(pairs.length===4){if(pairs.every(([u,v])=>(u===true||u===null)&&(v===true||v===null)))throw Error('full 2x2 no pole');fours++;}
}}
console.log(JSON.stringify({threeByThreeBoundaryCases:nine,twoByTwoBoundaryCases:fours,balancedPlacePairs:pole}));