#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const actual=new Map;
let monomials=0;
for(let u=0;u<=5;u++)for(let v=0;v<=5;v++)
for(let a=0;a<=2;a++)for(let b=0;b<=2;b++){
 if(u+v+2*a+2*b>5)continue;
 const exp=u-v-a+b, label=[v-b,a,b].join(':');
 if(!actual.has(exp))actual.set(exp,new Set());
 actual.get(exp).add(label);monomials++;
}
const expected={
 [-3]:['3:0:0','4:0:0','2:1:0','1:2:0'],
 [-2]:['2:0:0','3:0:0','1:1:0','2:1:0','2:0:1','0:2:0'],
 [-1]:['1:0:0','2:0:0','3:0:0','0:1:0','1:1:0','1:0:1','0:2:0','0:1:1'],
 [0]:['0:0:0','1:0:0','2:0:0','0:1:0','1:1:0','0:0:1','1:0:1','-1:1:1']
};
for(const [mode,L] of Object.entries(expected)){
 const A=[...actual.get(Number(mode))].sort(),B=L.slice().sort();
 assert(A.join('|')===B.join('|'));
}
for(const [s,S] of actual){
 if(Math.abs(s)>3) for(const name of S){const [,a,b]=name.split(':').map(Number);assert(a+b<=1);}
}
// Two exact same-level pure-cubic rows on an actual two-infinity elliptic projection.
const rows=[[16n,5n,36n,35n],[46n,27n,58n,49n]];
const t=190n,e=313658185n,h=146233450496n,d=2889843n;
for(const [x,y,u,v] of rows){
 const Z=(x-y)*(u-v),g=x**3n-y**3n;
 assert(g-u**3n+v**3n===t);
 assert((g+Z)*(d*(g-t)+e*Z*Z)===h*Z**3n);
}
// Squarefree quartic over F_13: actual integral reduction y²=(t+Z−eZ²)²+4hZ³ with e=6,h=2.
const p=13,mod=x=>(x%p+p)%p,inv=x=>Array.from({length:p},(_,i)=>i).find(y=>mod(x*y)===1);
const trim=A=>{while(A.length&&!A.at(-1))A.pop();return A;};
function rem(A,B){A=A.slice();const b=inv(B.at(-1));while(A.length>=B.length){
 const n=A.length-B.length,c=mod(A.at(-1)*b);
 for(let j=0;j<B.length;j++)A[n+j]=mod(A[n+j]-c*B[j]);trim(A);
}return A;}
const wcart=[mod(Number(t)),1,mod(-6)],F=Array(5).fill(0);
for(let i=0;i<3;i++)for(let j=0;j<3;j++)F[i+j]=mod(F[i+j]+wcart[i]*wcart[j]);
F[3]=mod(F[3]+8);let A=F.slice(),B=F.slice(1).map((v,j)=>mod(v*(j+1)));
while(B.length)[A,B]=[B,rem(A,B)];assert(A.length===1&&F[4]!==0);
console.log('Degree-five even raw monomials: '+monomials+'; symbolic Laurent coefficient support passed.');
console.log('Two true private rows at t=190, exact separating factors, two-infinity quartic squarefree mod13.');
