#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const p=23, md=x=>(x%p+p)%p, f=x=>md(x*x*x), q=(x,y)=>md(x*x+x*y+y*y);
const src=[3,7,8,23]; // Actual true t=11339, p|t.
const recuts=([x,y,u,v])=>[[x,y,u,v],[x,u,y,v],[y,x,v,u],[u,x,v,y]];
const E=recuts(src);
assert(E.every(([a,b,c,d])=>md(a-b)&&md(c-d)&&md(f(a)-f(b)-f(c)+f(d))===0));
const A=new Map;
for(let x=0;x<p;x++)for(let y=0;y<p;y++){
 const g=md(f(x)-f(y));if(!g)continue;
 if(!A.has(g))A.set(g,[]); A.get(g).push([x,y]);
}
const W=(a,b,c,d)=>[md(f(c)-f(a)),md((a-b)*q(c,d)-(c-d)*q(a,b)),md((c-a)*q(d,b)-(d-b)*q(c,a))];
let active=0,bad=0,max=0;
const idx=new Map(),opposite=new Map();
for(const [g,L] of A)for(const[X,Y]of L)for(const[U,V]of L){
 const Z=md((X-Y)*(U-V));if(md(g*g-Z*(12*Z*Z+Z+12+17*g)))continue;
 const r=md(X-U),s=md(Y-V),gg=md(f(X)-f(U));active++;
 if(r&&s&&gg){const key=md(r*s)+'|'+gg;opposite.set(key,(opposite.get(key)??0)+1);}
 let alive=true;
 for(const [a,b,c,d] of E){
   const j=md(a-b),k=md(c-d),G=md(f(a)-f(b));
   alive&&=md(gg-G)!==0&&md(r*s-j*k)!==0&&md(r-j)!==0&&md(s-k)!==0;
   alive&&=W(a,b,X,U).every(Boolean)&&W(c,d,Y,V).every(Boolean);
 }
 if(!alive){bad++;const v=Z+'|'+g;idx.set(v,(idx.get(v)??0)+1);max=Math.max(max,idx.get(v));}
}
assert(active>bad && max>0);
assert(opposite.size>0);
console.log('Opposite projected residue bins: '+opposite.size+'; max raw lifts: '+Math.max(...opposite.values()));
console.log('Predetermined actual target transpose at native 23: '+active+' target residue types, '+bad+' with a horizontal failure, max '+max+' on a single fixed original (Z,g) fibre.');
