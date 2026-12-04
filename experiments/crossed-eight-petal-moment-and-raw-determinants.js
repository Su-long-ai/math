// Original, nonzero, signed-injective eight-root leaves. No mock field coordinates.
'use strict';
const Z=[24,33,51,19,10], R=[[15,54,6,-151389,89],[39,52,34,-95445,101],[58,23,36,40348,131],[64,66,73,107380,59],[106,156,169,1036252,311],[225,447,465,11235861,269],[249,327,369,15283485,599],[276,214,313,20869812,421]], F=160623, cube=z=>z**3, [a,b,x,c,d]=Z;
const mod=(a,p)=>(a%p+p)%p, ch=(v,m)=>{if(!v)throw Error(m);};
let points=[];for(const [y,u,v,t,p] of R){ch(cube(y)+cube(u)-cube(v)===F&&cube(a)-cube(b)-cube(x)+cube(y)===t&&cube(c)-cube(d)-cube(u)+cube(v)===t&&t%p===0,'old level/prime');
const raw=[...Z,y,u,v];for(let V of [raw,raw.map(cube)])ch(V.every(z=>mod(z,p))&&new Set(V.map(z=>Math.min(mod(z,p),p-mod(z,p)))).size===8,'old individual privacy');
points.push([(x-y)*(u-v),(x-u)*(y-v)].map(BigInt))}
const det=M=>M.length===1?M[0][0]:M[0].reduce((acc,q,i)=>acc+(i%2?-1n:1n)*q*det(M.slice(1).map(row=>row.filter((_,j)=>j!==i))),0n);
const subs=(data,k)=>k===0?[[]]:data.flatMap((v,i)=>subs(data.slice(i+1),k-1).map(r=>[v,...r]));
let line=[],conic=[],pair=[];
for(const T of subs(points,3))line.push(det(T.map(([q,r])=>[q,r,1n])));
for(const T of subs(points,6))conic.push(det(T.map(([q,r])=>[q*q,q*r,r*r,q,r,1n])));
for(const T of subs(R,4))pair.push([1,2].map(j=>det(T.map(row=>{const Y=BigInt(row[0]),U=BigInt(row[j]);return [Y*U,Y,U,1n]}))));
ch(new Set([...Z,...R.flatMap(r=>r.slice(0,3))]).size===29,'disjoint raw petals');
ch(conic.some(z=>z!==0n)&&line.some(z=>z!==0n)&&pair.some(t=>t.every(z=>z!==0n)),'counts');
console.log(JSON.stringify({leaves:R.length,originalLevels:R.map(r=>r[3]),oldMarks:R.map(r=>r[4]),lineNonsingular:line.filter(z=>z!==0n).length,conicNonsingular:conic.filter(z=>z!==0n).length,twoRawProjectiveDetsNonzero:pair.filter(v=>v.every(z=>z!==0n)).length,firstConicDet:String(conic[0])}));