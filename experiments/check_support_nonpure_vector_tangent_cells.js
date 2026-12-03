#!/usr/bin/env node
"use strict";
function check(t,m){if(!t)throw new Error(m);}
const mod=(a,h)=>((a%h)+h)%h;
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){[a,b]=[b,a%b];}return a;};
const sum=A=>A.reduce((a,x)=>a+x,0n);
const dot=(A,B)=>sum(A.map((x,j)=>x*B[j]));
const d3=([a,b,c])=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
const f=(x,k)=>x**3n+k*x;
let tests=0;
for(let i=0n;i<1200n;i++){
  const k=i%101n-50n, x=[30n+i%41n,60n+7n*i%13n,101n+19n*i%34n];
  const u=[i%9n-5n,7n*i%14n-4n,5n*i%13n-9n];
  const direct=4n*sum(x.map((a,j)=>f(a+u[j],k)-f(a,k)));
  const xy=3n*sum(x.map((a,j)=>u[j]*(2n*a+u[j])**2n))+sum(u.map(a=>a**3n))+4n*k*sum(u);
  check(direct===xy,"exact nonpure displacement quadric");
  const [a,b]=u;
  check(a**3n+b**3n+4n*k*(a+b)===(a+b)*(a*a-a*b+b*b+4n*k),"rank-two exception factor");
  tests++;
}
function mahler(L,t){return [9n*t**4n,3n*L**3n*t-9n*t**4n,L**4n-9n*L*t**3n];}
let cases=0;
for(const L of [1001n,1013n,1481n,2211n])for(const [p,h] of [[5n,5n],[5n,25n],[7n,7n],[7n,49n],[11n,11n]]){
  let t=L/4n;
  while(t%p===0n)t++;
  const X=[0n,1n,2n,3n].map(j=>mahler(L,t+j*h));
  check(X.every(row=>row.every(a=>a>0n)&&sum(row.map(a=>a**3n))===L**12n),"literal positive level");
  const x0=X[0], g=x0.map(a=>3n*a*a);
  check(g.some(a=>a%p!==0n),"one smooth gradient slot");
  const d=X.slice(1).map(row=>row.map((a,j)=>a-x0[j]));
  check(d.flat().every(a=>a%h===0n),"shared raw cell");
  const u=d.map(row=>row.map(a=>a/h));
  check(u.every(row=>dot(g,row)%h===0n),"actual normalized first jet");
  check(d3(d)!==0n&&d3(d)%h**4n===0n,"actual fourth volume digit");
  cases++;
}
for(const h of [4n,8n,9n,25n,27n])for(let j=0n;j<40n;j++){
  const v1=[-2n,1n,0n],v2=[-3n,0n,1n],g=[j%17n,5n*j%23n,7n*j%29n];
  const c=dot(g,v1),d=dot(g,v2),rho=gcd(gcd(h,c),d);
  let count=0n;
  for(let a=0n;a<h;a++)for(let b=0n;b<h;b++)if(mod(c*a+d*b,h)===0n)count++;
  check(count===h*rho,"exact plane lattice tangent index");
}
console.log(tests+" exact nonpure shifted quadrics, "+cases+" genuine positive raw-cell volume checks, and 200 tangent lattice indices.");

const roles={X:189n,Y:3843n,Z:4620n,O:7168n,A:7936n,B:2560n,C:128n,D:1920n};
const keys=Object.keys(roles),v=5376n**3n;
let match=[];
for(let i=0;i<keys.length;i++)for(let j=i;j<keys.length;j++)for(let k=j;k<keys.length;k++){
  const names=[keys[i],keys[j],keys[k]];
  if(sum(names.map(z=>roles[z]**3n))===v)match.push(names.join(""));
}
check(match.join(",")==="XYZ","only one-of-each true star slot multiset at center");
const anchor=[roles.A,roles.B,roles.C,roles.D], inner=[roles.X,roles.Y,roles.Z,roles.O];
check(sum(anchor.map(v=>v**3n))===sum(inner.map(v=>v**3n)),"literal diagonal root prototypes at common K");
function moments(U,k){const P=[];for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++)P.push(U[i]**k+U[j]**k);return P;}
for(const k of [1n,2n])check(moments(anchor,k).every(b=>!moments(inner,k).includes(b)),"no crossed first or second true pair moment");
const V=Array.from({length:50},(_,t)=>mahler(840000000n,210000000n+BigInt(t)));
const D=new Set();
for(let i=0;i<V.length;i++)for(let j=0;j<V.length;j++)if(i!==j){
  const u=V[j].map((x,k)=>x-V[i][k]).join(",");
  check(!D.has(u),"true Mahler vector difference unique");
  D.add(u);
}
console.log("True anchor slot identities and "+D.size+" unique nonzero physical differences verified.");
