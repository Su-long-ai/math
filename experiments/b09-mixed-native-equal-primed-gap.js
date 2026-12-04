// node experiments/b09-mixed-native-equal-primed-gap.js
// Actual ordered integer rows, literal prime-field gauges, no target choice by model.
const data=[
[-1,67,402,[[11,1],[18,17]],[[35,34],[33,32]],[[[[37,38],[15,20]],62,4],[[[42,20],[43,24]],3,51],[[[42,46],[30,37]],42,1]]],
[0,73,511,[[12,10],[9,8]],[[17,15],[19,18]],[[[[39,46],[36,44]],71,65],[[[39,36],[46,44]],4,68],[[[44,46],[36,39]],52,42]]],
[-3,61,122,[[6,3],[5,4]],[[15,12],[23,22]],[[[[43,35],[48,42]],1,47],[[[42,35],[48,43]],4,35],[[[1,32],[24,36]],31,4]]],
[7,79,158,[[19,11],[43,42]],[[17,15],[22,21]],[[[[1,5],[6,8]],5,15],[[[8,5],[6,1]],16,32],[[[29,13],[38,32]],59,47]]]];
let n=0;for(let [k,p,T,i,j,tests] of data){
 let m=x=>(x%p+p)%p, inv=x=>{for(let a=1;a<p;a++)if(m(x*a)===1)return a;throw 'zero'}, f=x=>x**3+k*x,Q=(x,y)=>x*x+x*y+y*y+k,g=([a,b])=>a-b,s=([a,b])=>f(a)-f(b),Z=([x,y],[u,v])=>m((u-x)*inv(x-y-u+v)),phi=([x,y],[u,v])=>m(m((x-y)*Q(u,v)-(u-v)*Q(x,y))*m(f(u)-f(x))*inv((u-x)*Q(v,y)-(v-y)*Q(u,x)));
 if(T%p||g(i[1])!==g(j[1]))throw 'not removed conflict';
 for(let [a,h,q] of tests){let roots=i.flat().concat(j.flat(),a.flat());if(new Set(roots.map(m)).size!==12||new Set(roots.map(u=>m(f(u)))).size!==12)throw 'dictionary';
  for(let b of [i,j,a])if(s(b[0])-s(b[1])!==T||!m(s(b[0]))||!m(s(b[1])))throw 'carry';
  let H=b=>m((s(b[0])-s(a[0]))*(Z(b[0],a[0])-Z(b[1],a[1]))), P=b=>m(phi(b[0],a[0])*phi(b[1],a[1])); let value=m(m(s(j[0]))*inv(s(i[0]))*P(i)*inv(P(j)));
  if(m(H(i)-H(j))!==h||!q||value!==q)throw 'wrong original projector';n++;
 }}
console.log(JSON.stringify({sourcePairs:data.length,actualTargetTests:n}));