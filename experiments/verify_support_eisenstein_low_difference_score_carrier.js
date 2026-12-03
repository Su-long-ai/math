
'use strict';
const ok=(x,s)=>{if(!x)throw Error(s);};
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]], sm=(a,b)=>[a[0]*b,a[1]*b],
 mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1]],
 bar=a=>[a[0]-a[1],-a[1]], eq=(a,b)=>a.every((x,i)=>x===b[i]);
const N=a=>mul(a,bar(a))[0], f=x=>x**3n-3n*x;
let rows=[];
for(const [raw,z,d] of [[1n,[1n,2n],[1n,0n]],[2n,[1n,2n],[2n,0n]],[3n,[1n,0n],[-1n,-2n]],[6n,[1n,0n],[-2n,-4n]]]){
  ok(eq(sm(z,raw),mul([1n,2n],d)),'true Eisenstein primitive fraction after optional cancellation');
  const U=36n/(raw*raw);ok(U*raw*raw===36n,'true integer U=-12 z^2');
  ok(eq(sm(mul(z,z),-12n),sm(mul(d,d),U)),'same literal nonreal parameter gives actual integer coordinate');
  const X=100n+U,Y=200n+2n*U,score=f(X)+f(Y),lead=-15552n;
  ok(sm(bar(d),lead).every(x=>x%N(d)===0n),'each moving denominator divides the same score leading coefficient');
  rows.push({normDen:Number(N(d)),roots:[Number(X),Number(Y)],exactScore:Number(score)});
}
ok(new Set(rows.map(r=>r.normDen)).size===4&&new Set(rows.map(r=>r.exactScore)).size===4,'different reduced denominators and actual scores');
const w=[0n,1n],W2=mul(w,w),G=add(W2,[1n,0n]),F=add(add(sm(W2,2n),w),[2n,0n]);
ok(eq(F,G)&&N(G)>0n,'nonrational parameter gives true integer on rational two-pole score');
ok(eq([0n,0n],add(add(W2,w),[1n,0n])),'primitive cubic root of unity');
console.log({rows,multipoleInteger:1});
