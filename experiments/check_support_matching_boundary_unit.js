#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const p=13,D=41,f=x=>x*x*x,mod=x=>(x%p+p)%p,pairs=[[1,2],[3,4]];
assert(new Set(pairs.flat().map(x=>f(x)%D)).size===4);
for(const [x,y]of pairs){
 const H=x+y,S=f(x)+f(y);
 assert(S%H===0&&S%D===9);
 assert((S-H)*(5*(S+H)-4704)===-1032*H**3);
}
const A=3,B=12;let affine=0;
for(let h=0;h<p;h++)for(let s=0;s<p;s++){
 if(mod((s-h)*(s+A+h)-B*h*h*h))continue;
 affine++;
 assert(mod(2*s+A)!==0 || mod(-A-2*h-3*B*h*h)!==0);
}
// At infinity H=0, S≠0, and the W derivative of the homogeneous model is S², so O is smooth.
assert(affine+1===12);
console.log('True modulus 41 matching, two distinct positive pairs, both actual divisibilities; nonsingular cubic mod13, 12 points.');
