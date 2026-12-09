// node experiments/original-signed-hereditary-divisor-ledger.js
'use strict';
const ok=(x,s)=>{if(!x)throw Error(s);}, m=(a,b)=>(a%b+b)%b;
function trial(A,k){let f=x=>x**3+k*x, vals=A.map(f), mx=Math.max(...vals.map(Math.abs))*2, signs=[];
 for(const eps of [-1,1]){let total=0,zeros=0,raw=0,pruned=0,expected=0;for(let a of vals)for(let b of vals){let s=a+eps*b;if(!s)continue;for(let d=2;d<=Math.abs(s);d++)expected+=s%d===0?1:0;}
 for(let d=2;d<=mx;d++){let C=new Map;for(let z of vals){let r=m(z,d);if(!C.has(r))C.set(r,[]);C.get(r).push(z);}for(const [r,X] of C){const Y=C.get(m(-eps*r,d))||[];if(!Y.length)continue;
 let z=0;for(let a of X)for(let b of Y)if(a+eps*b===0)z++;const w=X.length*Y.length-z;total+=w;zeros+=z;raw+=X.length*Y.length;pruned+=!w?1:0;
 ok(z<=3*Math.min(X.length,Y.length),'degree zero fibre');ok(!w||X.length*Y.length<=25*w,'quantitative nonzero cell');
 }}
 ok(total===expected&&raw===total+zeros,'divisor attachment not repeated zeros');signs.push({eps,total,removedZero:zeros,zeroCells:pruned});}
 return signs;}
console.log(JSON.stringify([trial([-7,-4,-3,-2,-1,0,1,2,3,4,7],-1),trial([-6,-5,-3,-1,0,1,3,5,6],-7)]));