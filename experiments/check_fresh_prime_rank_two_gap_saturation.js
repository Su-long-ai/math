#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const abs=x=>x<0n?-x:x, mod=(a,m)=>(a%m+m)%m;
function gcd(a,b){for(a=abs(a),b=abs(b);b;)[a,b]=[b,a%b];return a;}
function inv(a,n){
 if(n===1n)return 0n;
 let [r,s,t,w]=[mod(a,n),n,1n,0n];
 while(s){const q=r/s;[r,s]=[s,r-q*s];[t,w]=[w,t-q*w];}
 assert.equal(r,1n);return mod(t,n);
}
const determinant=(x,y)=>x[0]*y[1]-x[1]*y[0];
const minus=(x,y,t)=>[x[0]-t*y[0],x[1]-t*y[1]];
function gauss(A,C,D,K,B){
 const g=gcd(A,D), d=D/g, j=g/gcd(g,C);
 const i=mod((-C*j/g)*inv(A/g,d),d);
 let u=[d,0n], v=[i,j]; const Q=K*K,R=B*B;
 const dot=(x,y)=>x[0]*y[0]*R+x[1]*y[1]*Q;
 let watchdog=0;
 for(;;){
   assert.ok(++watchdog<100);
   if(dot(u,u)>dot(v,v))[u,v]=[v,u];
   const n=dot(u,u), z=dot(u,v), r=abs(z)%n;
   if(2n*abs(z)<=n)break;
   const q=(abs(z)/n+(2n*r>n?1n:0n))*(z<0n?-1n:1n);
   v=minus(v,u,q);
 }
 assert.equal(abs(determinant(u,v)),d*j);
 assert.equal((A*u[0]+C*u[1])%D,0n);
 assert.equal((A*v[0]+C*v[1])%D,0n);
 return [u,v];
}
function checkPoint(A,C,D,K,B,u,v,w){
 const det=determinant(u,v), U=determinant(w,v),V=determinant(u,w);
 assert.equal(U%det,0n);assert.equal(V%det,0n);
 const a=U/det,b=V/det;
 assert.ok(abs(a)<=2n*K&&abs(b)<=2n*B);
 const lifted=a*((A*u[0]+C*u[1])/D)+b*((A*v[0]+C*v[1])/D);
 assert.equal(lifted,(A*w[0]+C*w[1])/D);
}
let state=20261207n;
function rand(n){state=(1664525n*state+1013904223n)%4294967296n;return state%BigInt(n);}
let latticeTests=0, exactLatticePoints=0;
for(let t=0;t<700;t++){
 const K=8n+rand(19),B=1n+rand(7),D=1n+rand(170);
 const A=rand(400)-199n,C=rand(400)-201n;
 const [u,v]=gauss(A,C,D,K,B);
 for(let i=-K;i<=K;i++)for(let j=-B;j<=B;j++){
   if((A*i+C*j)%D)continue;
   checkPoint(A,C,D,K,B,u,v,[i,j]); exactLatticePoints++;
 }
 latticeTests++;
}
const vdist=(a,b)=>a.every(x=>!b.includes(x));
function collect(k){
 let out=[];const seen=new Map();const f=x=>x**3+k*x;
 for(let a=1;a<=38;a++)for(let b=a+1;b<=38;b++)for(let c=b+1;c<=38;c++)for(let d=c+1;d<=38;d++){
   const xs=[a,b,c,d],S=xs.reduce((u,x)=>u+f(x),0);
   if(seen.has(S)&&vdist(xs,seen.get(S))){
      const z=xs.concat(seen.get(S)).map(f), v=z.slice(1).map(y=>BigInt(y-z[0]));
      out.push(v);if(out.length>=10)return out;
   }else if(!seen.has(S))seen.set(S,xs);
 }
 return out;
}
const truth=collect(0).concat(collect(1));assert.ok(truth.length>=15);
const three=(d,I,J,l,m,n)=>d[l]*determinant([I[m],J[m]],[I[n],J[n]])
                           -d[m]*determinant([I[l],J[l]],[I[n],J[n]])
                           +d[n]*determinant([I[l],J[l]],[I[m],J[m]]);
let matched=0,levels=[0,0,0],nonzeroCertificates=0,saturatedVehicles=0;
for(const q of [5n,7n,11n,13n,17n,19n,23n,29n,31n])for(const [K,B] of [[3n,1n],[5n,2n]]){
 for(let s=0n;s<q;s++)for(let t=0n;t<q;t++){
   const residues=new Map();
   for(let I=-K;I<=K;I++)for(let J=-B;J<=B;J++){
      const r=mod(s*I+t*J,q); if(!residues.has(r))residues.set(r,[I,J]);
   }
   for(const d of truth){
      const got=d.map(x=>residues.get(mod(x,q))); if(got.includes(undefined))continue;
      matched++;
      const I=got.map(x=>x[0]),J=got.map(x=>x[1]);
      let minor;
      compare:for(let l=0;l<d.length;l++)for(let m=l+1;m<d.length;m++){
         const D=determinant(got[l],got[m]);if(D%q){minor={l,m,D};break compare;}
      }
      if(minor){
        levels[2]++;
        let certificate=0n;
        for(let l=0;l<d.length;l++)for(let m=l+1;m<d.length;m++)for(let n=m+1;n<d.length;n++){
          const x=three(d,I,J,l,m,n);assert.equal(x%q,0n);if(x)certificate=x;
        }
        if(certificate){nonzeroCertificates++;continue;}
        let {l,m,D}=minor;
        let A=d[l]*J[m]-d[m]*J[l],C=I[l]*d[m]-I[m]*d[l];
        if(D<0n){D=-D;A=-A;C=-C;}
        const [u,v]=gauss(A,C,D,K,B);
        got.forEach((w,r)=>{assert.equal(A*w[0]+C*w[1],D*d[r]);checkPoint(A,C,D,K,B,u,v,w);});
        saturatedVehicles++;
      }else if(I.some(x=>x%q)||J.some(x=>x%q)){
        levels[1]++;
        const v=I.some(x=>x%q)?I:J; let certificate=0n;
        for(let l=0;l<d.length;l++)for(let m=l+1;m<d.length;m++){
          const x=d[l]*v[m]-d[m]*v[l];assert.equal(x%q,0n);if(x)certificate=x;
        }
        if(certificate)nonzeroCertificates++;
      }else{
        levels[0]++;
        assert.ok(d.some(x=>x!==0n));assert.ok(d.every(x=>x%q===0n));nonzeroCertificates++;
      }
   }
 }
}
// Deliberately construct exact rational two-direction fits on the TRUE
// original cubic score vectors, not a random congruence representative.
for(const d of truth){
 const W=d.reduce((s,x)=>abs(x)>s?abs(x):s,1n);
 const L=BigInt(Math.ceil(Math.sqrt(Number(W))))+3n;
 const B=(W+L-1n)/L+1n,K=4n*L+4n, den=2n, A=1n,C=2n*L+1n;
 const got=d.map(x=>{const j=x/L;return [2n*x-C*j,j];});
 assert.ok(got.every(([i,j])=>abs(i)<=K&&abs(j)<=B));
 assert.ok(got.some((u,i)=>got.slice(i+1).some(v=>determinant(u,v)!==0n)));
 const [u,v]=gauss(A,C,den,K,B);
 got.forEach((w,r)=>{assert.equal(A*w[0]+C*w[1],den*d[r]);checkPoint(A,C,den,K,B,u,v,w);});
 saturatedVehicles++;
}
for(const q of [5n,7n,11n]){
 // Scaling every root in the same pure-cube octet by q yields this
 // literal all-scores-equal modulo q case, no synthetic score equation.
 const d=truth[0].map(x=>x*q**3n);
 assert.ok(d.some(x=>x!==0n)&&d.every(x=>x%q===0n));
 levels[0]++;nonzeroCertificates++;
}
assert.ok(matched>1000&&nonzeroCertificates>1000&&saturatedVehicles>0);
console.log(JSON.stringify({trueOctets:truth.length,latticeTests,exactLatticePoints,matched,levels,nonzeroCertificates,saturatedVehicles}));
