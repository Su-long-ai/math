'use strict';
const assert=require('node:assert/strict');
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const f=x=>x*x*x+x,mod=(x,p)=>(x%p+p)%p;
function inv(x,p){for(let j=1;j<p;j++)if(mod(x*j,p)===1)return j;throw Error('nonunit');}
function pitch(q){q=Math.abs(q);let r=1;for(let p=2;p*p<=q;p++){let k=0;while(q%p===0){q/=p;k++;}r*=p**Math.ceil(k/2);}return r*q;}
const roots=Array.from({length:37},(_,i)=>36+i);let bins=new Map,chosen;
for(const y of roots)for(const z of roots)for(const w of roots){if(new Set([y,z,w]).size!==3)continue;const C=f(y)+f(z)-f(w),a=bins.get(C)||[];for(const o of a){let ds=[f(y)-f(o[0]),f(z)-f(o[1]),f(w)-f(o[2])],g=ds.reduce(gcd,0);if(new Set([y,z,w,...o]).size<6||ds.some(x=>x===0))continue;let v=ds.map(x=>x/g);if(new Set(v.map(Math.abs)).size!==3)continue;if(!chosen)chosen=[o,[y,z,w],v,C];}a.push([y,z,w]);bins.set(C,a);}assert(chosen);
const [o,t,v,C]=chosen;
let realiz=[];for(const y of roots){const h=f(y)-f(o[0]);if(h%v[0])continue;let k=h/v[0];for(const z of roots)if(f(z)===f(o[1])+v[1]*k)for(const w of roots)if(f(w)===f(o[2])+v[2]*k)realiz.push([y,z,w]);}
assert(realiz.length>=2);for(const a of realiz)assert(f(a[0])+f(a[1])-f(a[2])===C);
function det(m,p){const [a,b,c]=m;return mod(a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),p);}
function norm(y,s,p){const m=x=>mod(x,p),j=inv(v[0],p),A=m(f(o[1])+m(v[1])*j*m(f(y)-f(o[0]))),B=m(f(o[2])+m(v[2])*j*m(f(y)-f(o[0]))),q=[m(f(s)-A-B),m(-3*s*s),m(3*s)];
// Columns for multiplication by q0+q1 Z+q2 Z^2, modulo Z^3+Z-A.
const nxt=c=>[m(A*c[2]),m(c[0]-c[2]),m(c[1])];const b=nxt(q),c=nxt(b);return det([q,b,c],p);}
let witness=0;for(const p of [53,59,61,67,71,73,79]){if(v[0]%p===0||v[1]%p===0||v[2]%p===0)continue;for(const [y,z,w] of realiz)assert.equal(norm(y,(z+w)%p,p),0);
const mm=x=>mod(x,p);let vals=Array.from({length:10},(_,s)=>norm(3,s,p));for(let i=0;i<9;i++)vals=vals.slice(1).map((x,j)=>mm(x-vals[j]));assert.equal(vals[0],mm(362880));
for(let y=0;y<p;y++){const A=mm(f(o[1])+mm(v[1])*inv(v[0],p)*mm(f(y)-f(o[0]))),B=mm(f(o[2])+mm(v[2])*inv(v[0],p)*mm(f(y)-f(o[0])));for(let z=0;z<p;z++)if(mm(f(z))===A)for(let w=0;w<p;w++)if(mm(f(w))===B){assert.equal(norm(y,mm(z+w),p),0);witness++;}}
}assert(witness>0);console.log('two proper actual triples / integer direction / exact nonic norm',JSON.stringify(chosen),realiz.length,witness);
for(const p of [5,7,11,13])for(let k=1;k<=(p===5?5:3);k++){const q=p**k,h=pitch(q),D=new Map;for(let x=0;x<q;x++){const y=Number((BigInt(x)**3n+BigInt(x))%BigInt(q));if(!D.has(y))D.set(y,new Set);D.get(y).add(x%h);}for(const b of D.values())assert(b.size<=3);}
const sums=new Map;let oct;for(let i=0;i<roots.length&&!oct;i++)for(let j=0;j<i&&!oct;j++)for(let k=0;k<j&&!oct;k++)for(let l=0;l<k&&!oct;l++){const row=[roots[i],roots[j],roots[k],roots[l]],s=row.map(f).reduce((x,y)=>x+y,0),ls=sums.get(s)||[];for(const prev of ls)if(new Set([...prev,...row]).size===8){oct=[...prev,...row];break;}ls.push(row);sums.set(s,ls);}
assert(oct);const a=oct.map(f);const delta=a[1]-a[0],rr=oct.map(x=>x);assert.equal(a.slice(0,4).reduce((t,x)=>t+x,0),a.slice(4).reduce((t,x)=>t+x,0));let copies=0;for(const x of roots)for(const y of roots){if(x===y)continue;if(a.every(s=>roots.some(z=>(f(z)-f(x))*delta===(s-a[0])*(f(y)-f(x)))))copies++;}assert(copies>=1);
console.log('genuine 8-root homothety shape and square-pitch tables',rr,copies);