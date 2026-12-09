// node experiments/original-two-shore-directions-and-pole-content.js
'use strict';const mod=(x,p)=>(x%p+p)%p;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),ok=(x,s)=>{if(!x)throw Error(s);};
function run(n,p,k){const f=x=>x**3+k*x, X=Array.from({length:n},(_,i)=>i+1),R=new Map;
for(const a of X)for(const b of X)for(const y of X)for(const v of X){if(new Set([a,b,y,v]).size<4)continue;const t=f(a)-f(b)-f(y)+f(v); if(!t||t%p)continue; if(!R.has(t))R.set(t,[]);R.get(t).push([a,b,y,v]);}
let c=[0,0,0,0,0,0,0,0],physical=0;
for(const [t,rows] of R)for(const U of rows)for(const Y of rows){if(new Set([...U,...Y]).size!==8)continue;let [a,b,y,v]=U,[A,B,Z,V]=Y,l=a-b,e=y-v,r=A-B,s=Z-V;
const d1=l-r,d2=e-s,J=l*e-r*s,D=d1*d2,T=f(a)-f(b)-f(A)+f(B);if(!d1||!d2||!T||!J)continue;physical++;
const dd=gcd(d1,d2),i=d1/dd,j=d2/dd,m=Math.abs(D)/gcd(D,J);ok(m*gcd(l,r)%i===0&&m*gcd(e,s)%j===0,'two genuine gcds with same reduced denominator');
for(const [k0,[u,w,x,z,q]] of [[0,[l,e,r,s,0]],[1,[a-A,y-Z,b-B,v-V,0]],[2,[f(a)-f(b),l,f(A)-f(B),r,p]],[3,[f(y)-f(v),e,f(Z)-f(V),s,p]]]){
 if(q&&(!mod(w-z,q)||!mod(u-x,q)))continue;
 // Different labels are separately determined from their respective true shores in this test.
 const ta=k0===1?U[0]+Y[0]+U[2]+Y[2]:U[0]+U[1]+U[2]+U[3], tb=k0===1?U[1]+Y[1]+U[3]+Y[3]:Y[0]+Y[1]+Y[2]+Y[3],
 A0=(ta%5)-2||1,B0=(tb%7)-3||1,is0=g=>q?mod(g,q)===0:g===0;
 const m1=is0(u-x-A0*B0*(w-z)),m2=is0(x-u+A0*w*B0-A0*(B0*z)), a1=is0(u-x-(A0+B0)*(w-z)),a2=is0((x-B0*z)-(u-A0*w)-A0*z+w*B0);
 ok(m1===m2&&a1===a2,'two incidence pullbacks');c[2*k0]+=m1;c[2*k0+1]+=a1;
 }}
return {p,physical,hits:c};}
console.log(JSON.stringify([run(17,47,0),run(19,53,0),run(16,29,-3)]));