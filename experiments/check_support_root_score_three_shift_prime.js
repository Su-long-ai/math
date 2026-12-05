
'use strict';
const assert=require('node:assert/strict');
const abs=x=>x<0n?-x:x;
const sum=xs=>xs.reduce((a,b)=>a+b,0n);
const prod=xs=>xs.reduce((a,b)=>a*b,1n);
const mod=(x,q)=>(x%q+q)%q;
function pow(x,k,q){let a=1n;while(k){if(k&1n)a=mod(a*x,q);x=mod(x*x,q);k>>=1n;}return a;}
const f=x=>x*x*x-3n*x;
const A=5n,a=2n*A,v=25n,c0=12n*A*v*v-2n,W=v*(c0-1n);
const B=(-W+7n*A)/5n,D=(7n*W+A)/5n;
const vis=[-(A+B),-(A-B),-(A+D),-(A-D),c0],S=2n*f(a)+2n;
assert.equal(sum(vis.map(f)),-S);
let distinct=0;
for(let u=26n;u<123n;u++){
 const c=12n*A*u*u-2n,b=u*(c-1n),tail=[a+b,a-b,-c],roots=vis.concat(tail);
 assert.equal(sum(tail.map(f)),S);
 assert.equal(sum(roots.map(f)),0n);
 assert.equal(new Set(roots.map(abs)).size,8);
 assert.equal(roots.filter(x=>x>0n).length,4);
 distinct++;
}
const raw=[32n,11n,40n,9n,-7n,-42n,-29n,-2n].map(x=>x*x*x);
const q=197n,P=7n;
assert.equal(new Set(raw.flatMap(x=>[mod(x,q),mod(-x,q)])).size,16);
assert.equal(sum(raw),0n);
const ratio=(k,xs)=>[prod(xs.map(x=>k+x)),prod(xs.map(x=>k-x))];
const good=[];
for(let k=1n;k<q/2n;k++){
 const [num,den]=ratio(k,raw);
 if(!mod(num*den,q))continue;
 const z=mod(num*pow(den,q-2n,q),q);
 if(pow(z,P,q)===1n)good.push([k,z]);
}
assert(good.length>=3);
const residue=good.slice(0,3),base=10n**6n;
const K=residue.map(([r],i)=>base**BigInt(40+40*i)*q+r);
const prefix=raw.slice(0,5),tail=raw.slice(5),T=sum(tail);
const E=tail[0]*tail[1]+tail[0]*tail[2]+tail[1]*tail[2],F=prod(tail);
function row(k,z){const [a,b]=ratio(k,prefix);return [(a-z*b)*k,a+z*b,(a-z*b)*k*k*k+(a+z*b)*k*k*T];}
const det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
const rr=K.map((k,i)=>row(k,residue[i][1]));
assert.equal(mod(det(...rr),q),0n);
assert(mod(rr[0][0]*rr[1][1]-rr[0][1]*rr[1][0],q));
for(const [a,b,c] of rr)assert.equal(mod(a*E+b*F+c,q),0n);
// Cyclotomic positive characteristic-zero check, exact in Z[ζ_7].
const zero=()=>Array(6).fill(0n),constant=x=>[x,0n,0n,0n,0n,0n];
const add=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>a.map((x,i)=>x-b[i]);
function mul(a,b){const c=Array(11).fill(0n);for(let i=0;i<6;i++)for(let j=0;j<6;j++)c[i+j]+=a[i]*b[j];for(let i=10;i>=6;i--)for(let j=1;j<=6;j++)c[i-j]-=c[i];return c.slice(0,6);}
const zp=[constant(1n),[0n,1n,0n,0n,0n,0n]];
for(let i=2;i<7;i++)zp.push(mul(zp.at(-1),zp[1]));
const d3=(a,b,c)=>add(sub(mul(a[0],sub(mul(b[1],c[2]),mul(b[2],c[1]))),mul(a[1],sub(mul(b[0],c[2]),mul(b[2],c[0])))),mul(a[2],sub(mul(b[0],c[1]),mul(b[1],c[0]))));
function X(k,z){const [a,b]=ratio(k,prefix),p=add(constant(a),mul(z,constant(b))),m=sub(constant(a),mul(z,constant(b)));return[mul(m,constant(k)),p,add(mul(m,constant(k**3n)),mul(p,constant(k*k*T)))];}
let checked=0;
for(const x of zp)for(const y of zp)for(const z of zp){
 assert(d3(X(K[0],x),X(K[1],y),X(K[2],z)).some(c=>c!==0n));checked++;
}
console.log(JSON.stringify({distinct,checked,q,P,residue,E,F},(_,x)=>typeof x==='bigint'?String(x):x));
