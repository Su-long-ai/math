'use strict';
const witness={"E":[6,61,112,118],"F":[12,24,37,42],"vals":[[-2305,-49],[-37,-7]],"D":11339,"marks":[[88,509,653],[195,593,701],[271,487,967],[294,983,419],[326,677,773],[354,457,503],[361,769,641],[371,569,439]]};

const ok=(a,s)=>{if(!a)throw Error(s);},m=(x,p)=>(x%p+p)%p,sg=(x,p)=>Math.min(m(x,p),m(-x,p));
const f=x=>x**3,T=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v),
 d=([x,y,u,v])=>x+v-y-u,Q=([x,y,u,v])=>x*x+v*v-y*y-u*u;
function isPrime(p){if(p<2)return false;for(let q=2;q*q<=p;q++)if(p%q===0)return false;return true;}
const {E,F,D}=witness, n=E.length+F.length,A=[...E,...F],labels=witness.marks.slice(0,6);
ok(T(E)===D&&T(F)===D&&D===17*23*29,'same exact true nonzero t, three actual native small factors');
for(let i=0;i<2;i++){
 const W=i?F:E, P=labels.map(r=>r[i+1]);
 ok(new Set(P).size===labels.length,'distinct actual private primes at same common integer labels');
 for(let j=0;j<labels.length;j++){
    const l=labels[j][0],p=P[j],r=Q(W)+l*d(W);
    ok(isPrime(p)&&p>l&&r!==0&&r%p===0,'true nonzero quadratic-plus-linear mark');
    for(const fn of [x=>x,f]){
        const u=A.map(x=>sg(fn(x),p));
        ok(u.every(Boolean)&&new Set(u).size===A.length,'full actual toy-root stock globally signed isolated at marked prime');
    }
    let count=0;
    for(const x of A)for(const y of A)for(const u of A)for(const v of A){
      const a=[x,y,u,v];
      if(T(a)===D&&(Q(a)+l*d(a))%p===0)count++;
    }
    ok(count>=1,'literal coefficient lies in both exact native and shifted quadratic congruence filters');
 }
}
let orbitChecks=0;
for(let n=2;n<=9;n++)for(let i=0;i<4000;i++){
 const mu=1+(i%7),g=Array.from({length:n},(_,j)=>((i+11)**2*(j+7)**2+i*j)%200);
 const mean=g.reduce((z,x)=>z+x,0)/n;
 const high=g.filter(x=>x>=2*n*mu).reduce((z,x)=>z+x*x,0);
 ok((mean-mu)**2+1e-8>=high/(4*n*n),'exact positive group-orbit threshold inequality');
 orbitChecks++;
}
if(require.main===module)process.stdout.write(JSON.stringify({E,F,D,labels,orbitChecks})+'\n');
