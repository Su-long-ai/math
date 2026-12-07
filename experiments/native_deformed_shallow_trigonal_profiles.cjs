#!/usr/bin/env node
const assert=require("node:assert/strict");
const part=(n,lo=1)=>{
 if(!n)return [[]];
 const out=[];for(let j=lo;j<=n;j++)for(const q of part(n-j,j))out.push([j,...q]);
 return out;
};
const rd=a=>a.reduce((s,t)=>s+t-1,0);
let tests=0,allow=[];
for(let D=1;D<=18;D++){
 const parts=part(D),leastOdd=new Map;
 for(const q of parts){const c=q.filter(j=>j%2).length;leastOdd.set(c,Math.min(leastOdd.get(c)??1e9,rd(q)));}
 let Dallow=false;
 for(const inf of parts){
  const t=inf.filter(j=>j%3).length,c=4-2*t;if(c<0)continue;
  for(const [r1,w1] of leastOdd)for(const [r2,w2] of leastOdd){
   tests++;if(!leastOdd.has(c-r1)||!leastOdd.has(c-r2))continue;
   if(w1+w2+leastOdd.get(c-r1)+leastOdd.get(c-r2)+rd(inf)>2*D-2)continue;
   assert.ok(D+2*t<=3);Dallow=true;
   if(D===3){assert.equal(inf.join(","),"3");assert.equal(t,0);assert.equal(c,4);}
  }
 }
 if(Dallow)allow.push(D);
}
assert.equal(allow.join(","),"1,3");
// Check the finite critical/preimage and pole signatures on one true fixed deformed cubic.
// F=x^3−3x has critical values ±2. Old nonexceptional a=8 gives ±2+8 = 6,10.
const p=53,m=x=>((x%p)+p)%p,F=x=>m(x*x*x-3*x),R=x=>m(F(x)+4);
const critical=[];
for(let x=0;x<p;x++)if(m(3*x*x-3)===0)critical.push(R(x));
assert.equal(critical.sort((a,b)=>a-b).join(","),"2,6");
const pattern=v=>{
 let n=0,b=0;for(let x=0;x<p;x++)if(R(x)===m(v)){n++;if(!m(3*x*x-3))b++;}
 // At these four values the derivative tests detect the multiple roots exactly.
 return [n,b];
};
assert.equal(pattern(2).join(","),"2,1");assert.equal(pattern(6).join(","),"2,1");
assert.equal(pattern(-2)[1],0);assert.equal(pattern(10)[1],0);
// Local product inertia: (index of the first cover, index of the second).
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b);
function local(A,B){let poles=0, min=0;for(const a of A)for(const b of B){
 // For each gcd orbit: simple raw pole pulled back by lcm/a or lcm/b.
 const l=lcm(a,b);poles+=gcd(a,b);
 if(l/a!==l/b)min+=gcd(a,b);
 }return[poles,min]; }
assert.equal(local([3],[1,2])[0],2); // distinct poles with a competing transposition
assert.equal(local([3],[1,1,1]).join(","),"3,3"); // shared base pole of types 1+3
assert.equal(local([3],[3])[0],3); // shared type 1+1 relative leading cube roots
assert.equal(local([1,1,1],[1,1,1])[0],9); // shared type 3+3
console.log("PASS",tests,"ramification partition screens; surviving pullback degrees",allow.join(","),"; fixed deformed cubic and four local pole patterns");
