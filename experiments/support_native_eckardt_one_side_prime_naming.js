#!/usr/bin/env node
"use strict";
const A=require("node:assert/strict");
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function q(a,b=1n){A(b);if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const plus=([a,b],[c,d])=>q(a*d+b*c,b*d);
const neg=([a,b])=>[-a,b];
const minus=(a,b)=>plus(a,neg(b));
const prod=([a,b],[c,d])=>q(a*c,b*d);
const ratio=([a,b],[c,d])=>q(a*d,b*c);
const square=a=>prod(a,a), cube=a=>prod(square(a),a);
const eq=([a,b],[c,d])=>a===c&&b===d;
const mod=(a,p)=>(a%p+p)%p;
function reduce([a,b],p){for(let i=1n;i<p;i++)if(mod(i*b,p)===1n)return mod(i*a,p);throw Error("nonunit");}
const f=x=>minus(cube(x),prod(q(3n),x));
const Score=([a,b])=>plus(f(a),f(b));
const ints=x=>x.map(a=>q(BigInt(a)));
const aa=ints([11,116]),bb=ints([10,20]),cc=ints([27,117]),dd=ints([16,40]),star=ints([16,17]);
const G=Score(aa),H=Score(bb),t0=minus(G,H),t1=minus(G,Score(cc)),p=23n;
A(eq(t0,q(1552936n)));A(eq(t0,minus(Score(cc),Score(dd))));
A(eq(t1,q(-59018n)));A(eq(t1,minus(H,Score(dd))));A.equal(reduce(t1,p),0n);
A(eq(Score(star),H));
const mask=x=>{const r=reduce(x,p);return r<p-r?r:p-r;};
A.equal(new Set([...aa,...bb,...cc,...dd].map(mask)).size,8);
const Aell=x=>27n*x*x-432n;
// At p=61 away from 6κ, potential reduction types differ, so these two virtual curves
// cannot become isogenous over an algebraic closure, not merely have unequal j.
const f61=61n;
A.equal(mod(Aell(H[0]),f61),0n);A(mod(H[0],f61));
A(mod(Aell(G[0]),f61));A(mod(G[0],f61));
function ports([a,b],[c,d]){
 const s=plus(a,b),r=plus(c,d),h=minus(s,r),u=prod(s,minus(a,b)),v=prod(r,minus(c,d));
 return [ratio(plus(u,v),h),ratio(minus(u,v),h)];
}
const torus=x=>ratio(minus(x,q(2n)),plus(x,q(2n)));
const labels=(a,c)=>ports(a,c).map(x=>square(torus(x)));
const forecast=c=>labels(aa,c).map((x,i)=>ratio(x,labels(bb,star)[i]));
const native=labels(aa,cc).map((x,i)=>ratio(x,labels(bb,dd)[i]));
for(let i=0;i<2;i++)A.equal(reduce(forecast(cc)[i],p),reduce(native[i],p));
const [z,z0]=ports(bb,star);
A(eq(z,q(111n)));A(eq(z0,q(89n)));
const s=plus(...bb),u=prod(s,minus(...bb));
const virtual=[];
for(const flip1 of [false,true])for(const flip2 of [false,true]){
 const aa=flip1?ratio(q(4n),z):z,bb=flip2?ratio(q(4n),z0):z0;
 const r=minus(s,ratio(prod(q(2n),u),plus(aa,bb))),v=ratio(prod(minus(s,r),minus(aa,bb)),q(2n));
 const D=[ratio(plus(r,ratio(v,r)),q(2n)),ratio(minus(r,ratio(v,r)),q(2n))];
 if(eq(Score(D),H))virtual.push(D);
}
A.equal(virtual.length,1);
A(virtual[0].every((x,i)=>eq(x,star[i])));
A(eq(minus(dd[0],virtual[0][0]),q(0n)));
const J=minus(dd[1],virtual[0][1]);
A(eq(J,q(23n)));A.equal(reduce(J,p),0n);
console.log("verified exact crossed t0",String(t0[0]),"t1",String(t1[0]),"native p",String(p),": first virtual pivot zero, second names the true prime; one-side forecast algebra live");
