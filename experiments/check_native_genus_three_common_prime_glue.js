'use strict';
const assert=require('node:assert/strict');
let expTrips=0,commonObstruct=0,singleShared=0;
for(let r1=0;r1<=6;r1++)for(let r2=0;r2<=6;r2++)for(let r3=0;r3<=6;r3++){
 if(r1+r2<r3||r1+r3<r2||r2+r3<r1)continue;
 const t=r1+r2-r3,MAX=Math.max(r1,r2);
 const orderOfK=5n**BigInt(r1+r2+r3),p3=5n**BigInt(2*r3);
 assert.equal(orderOfK/p3,5n**BigInt(t));expTrips++;
 if(!t&&r1&&r2){assert.ok(r3>MAX);commonObstruct++;}
 if(t===1&&r1&&r2&&r3<=MAX){assert.equal(Math.min(r1,r2),1);singleShared++;}
}
let inertia=0;
for(const p of [2,5,7,11,13,17,19,23,31,43]){
 for(const x of [1,-1]){
   const mod=a=>(a%p+p)%p;
   assert.notEqual(mod(x*x+x+1),0);
   inertia++;
 }
 const roots=Array.from({length:p},(_,i)=>i).filter(x=>(x*x+x+1)%p===0);
 if(p%3===2)assert.equal(roots.length,0);
 else{assert.equal(roots.length,2);assert.equal((roots[0]*roots[1])%p,1);}
}
let torsion3=0;
for(let a=-100n;a<=100n;a++)if(a){
 assert.equal(1728n*a*a-432n*a*a,(36n*a)**2n);
 assert.equal(-432n*a*a,-3n*(12n*a)**2n);torsion3++;
}
const abs=a=>a<0n?-a:a;
function cubeFree(a){
 let w=abs(a),d=1n,t=a<0n?-1n:1n;
 for(let p=2n;p*p<=w;p++)if(w%p===0n){
  let e=0;while(w%p===0n){w/=p;e++;}
  d*=p**BigInt(e%3);t*=p**BigInt(Math.floor(e/3));
 }
 return [d*w,t];
}
let oneScore=0,exception=0;
const base=[-7n,-4n,-2n,1n,3n,5n,8n];
for(const x of base)for(const y of base)for(const u of base)for(const v of base){
 if(new Set([x,y,u,v].map(abs)).size!==4)continue;
 const a=u**3n-v**3n,b=x**3n-y**3n,C=a-b;
 if(!C)continue;
 const [d,t]=cubeFree(a);
 assert.equal(d*t**3n,a);
 assert.equal(y**3n+d*t**3n,x**3n+C);
 if(x**3n+C===0n)exception++;
 else oneScore++;
}
assert.ok(commonObstruct>0&&singleShared>0&&oneScore>0);
console.log(JSON.stringify({expTrips,commonObstruct,singleShared,inertia,torsion3,oneScore,exception}));
