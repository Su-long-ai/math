// node experiments/support_native_modulus_turns.js
"use strict";
function check(){
const P=x=>x**3,p=101,t=187759,mod=(x,m)=>(x%m+m)%m,sc=(x,m)=>Math.min(mod(x,m),mod(-x,m));
const tests=[
 [2,[[1,57,113,122],[54,57,8,60],[54,17,16,34]]],
 [3,[[1,57,113,122],[79,57,50,17],[79,22,74,48]]],
 [5,[[1,113,57,122],[96,113,32,92],[96,89,2,20]]],
 [7,[[1,57,113,122],[79,57,50,17],[79,74,22,48]]],
 [11,[[3,18,125,129],[96,18,98,63],[96,94,32,55]]]];
const assert=(b,s)=>{if(!b)throw Error(s)};
const results=tests.map(([q,e])=>{let rows=[],su=[],alpha=[],bet=[],gs=[],co=[];
for(const [x,y,c,d] of e){assert(P(x)-P(y)-P(c)+P(d)===t,"native fixed level");
rows.push(sc(P(x)-P(c),p),sc(P(x)-P(y),p));su.push(P(x)+P(y)-P(c)-P(d));alpha.push(mod(P(x)-P(c),q));bet.push(mod(P(y)-P(d),q));}
assert(new Set(e.flat().map(i=>mod(P(i),p))).size===10 && new Set(rows).size===6,"p genuine roots and cross labels");
assert(e[0][1]===e[1][1]&&e[1][0]===e[2][0],"true graph path");
for(const [a,b]of [[e[0][3],e[1][3]],[e[1][2],e[2][2]]]){assert(a!==b&&mod(a-b,q)===0,"same physical q-clone");gs.push(a-b);co.push(a*a+a*b+b*b);}
const ds=[(su[1]-su[0])/2,(su[2]-su[1])/2];assert(ds.every((d,i)=>d===gs[i]*co[i]&&mod(d,p)!==0),"exact nonzero-unit p / q-multiple turn scores");
assert(new Set(alpha).size===1&&new Set(bet).size===1&&mod(alpha[0]-bet[0],q)===mod(t,q),"component label");
return {q,native_cross_pair:[alpha[0],bet[0]],turn_gaps:gs,turn_half_increments:ds};});
return results;}
if(typeof module!=="undefined"&&require.main===module)console.log(check());