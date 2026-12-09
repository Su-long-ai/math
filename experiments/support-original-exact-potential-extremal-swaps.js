'use strict';
const assert=require('node:assert/strict');
const ambient=Array.from({length:8},(_,i)=>i+1);
const P=x=>x**3+2*x;
function sums(A,k){let f=new Map([[0,1]]);for(let t=0;t<k;t++){let g=new Map();for(const [h,m] of f)for(const x of A){const j=h+P(x);g.set(j,(g.get(j)||0)+m);}f=g;}return f;}
function energy(A){return [...sums(A,4)].reduce((s,[,r])=>s+r*r,0);}
function potential(A,x){const a=sums(A,3),b=sums(A,4);return [...a].reduce((s,[h,c])=>s+c*(b.get(h+P(x))||0),0);}
const all=Array.from({length:255},(_,i)=>ambient.filter((_,j)=>(i+1)&(1<<j)));
let A=all.find(x=>x.length===4), T=energy(A);
let R=all[0],U=energy(R);
for(const B of all){const E=energy(B);if(B.length===4&&E>T){T=E;A=B;}if(BigInt(E)*BigInt(R.length)**5n>BigInt(U)*BigInt(B.length)**5n){R=B;U=E;}}
assert.equal(A.reduce((s,x)=>s+potential(A,x),0),T);
for(const x of A)for(const z of ambient.filter(y=>!A.includes(y))){
 const V=A.filter(y=>y!==x).concat(z), D=energy(V)-T, linear=8*(potential(A,z)-potential(A,x));
 const bin=[1,4,6,4,1], mixed=[];
 for(let j=0;j<=4;j++){
   let c=sums(A,4-j);
   for(let i=0;i<j;i++){let next=new Map();for(const [h,m] of c){
     next.set(h+P(z),(next.get(h+P(z))||0)+m);
     next.set(h+P(x),(next.get(h+P(x))||0)-m);
   }c=next;}
   mixed.push(c);
 }
 let rem=0;
 for(let i=0;i<=4;i++) for(let j=0;j<=4;j++)if(i+j>=2)
   for(const [h,m] of mixed[i])rem+=bin[i]*bin[j]*m*(mixed[j].get(h)||0);
 assert(D<=0);assert.equal(D-linear,rem);
}
assert.equal(R.reduce((s,x)=>s+potential(R,x),0),U);
const n=BigInt(R.length),u=BigInt(U);
for(const x of R)assert(8n*BigInt(potential(R,x))*n**5n>=u*(n**5n-(n-1n)**5n));
for(const z of ambient.filter(y=>!R.includes(y)))assert(8n*BigInt(potential(R,z))*n**5n<=u*((n+1n)**5n-n**5n));
console.log('PASS: exact cubic 7-root potential, true size-n swaps, and ratio-extremal deletion/addition.');
