'use strict';
const assert=require('node:assert/strict');
const poly=(x,a,b,g)=>a*x**3n+b*x*x+g*x;
let checks=0, cZero=0, repeated=0, generic=0;
function verify(a,b,k,k0,alpha,beta,gamma) {
 const D=a-b,w=k-k0,s=a+b,r=k+k0;
 if(D===0n||w===0n||a===0n||b===0n||k===0n||k0===0n)return;
 const t=poly(a*k,alpha,beta,gamma)-poly(b*k,alpha,beta,gamma)
        -poly(a*k0,alpha,beta,gamma)+poly(b*k0,alpha,beta,gamma);
 if(t===0n)return;
 assert.equal(t%(D*w),0n);
 const T=t/(D*w)-gamma;
 assert.equal(16n*T,alpha*(3n*s*s+D*D)*(3n*r*r+w*w)+16n*beta*s*r);
 const a4=-108n*alpha*alpha*D*D;
 const b2=256n*beta*beta-72n*alpha*alpha*D*D*w*w+576n*alpha*T;
 const c0=-12n*alpha*alpha*D*D*w**4n+192n*alpha*T*w*w;
 const y=6n*alpha*(3n*r*r+w*w)*s+16n*beta*r;
 assert.equal(y*y,a4*r**4n+b2*r*r+c0);
 const X=a4*r*r,Y=a4*r*y;
 assert.equal(Y*Y,X*(X*X+b2*X+a4*c0));
 if(c0===0n){++cZero;if(r!==0n){assert.equal(y%r,0n);assert.equal((y/r)**2n-a4*r*r,b2)}}
 else if(b2*b2===4n*a4*c0){++repeated;assert.equal(y,0n);}
 else ++generic;
 ++checks;
}
verify(2n,1n,2n,1n,16n,-87n,0n); // C0=0, r≠0.
verify(2n,1n,2n,1n,2n,-21n,0n);  // B2²=4 A4 C0≠0.
for (let a=-5n;a<=5n;a++) for(let b=1n;b<=5n;b++)
for(let k=-4n;k<=4n;k++) for(let k0=-4n;k0<=4n;k0++)
for(let c=-3n;c<=3n;c++) {
 const g=(x,y)=>y===0n?(x>=0n?x:-x):g(y,x%y);
 if(g(a,b)===1n)verify(a,b,k,k0,1n,3n*c,3n*c*c-2n);
}
assert(cZero>0&&repeated>0&&generic>0);
console.log('checked',checks,'true pairs; branches',cZero,repeated,generic);
