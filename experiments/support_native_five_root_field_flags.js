// Three actual leaves and four original primes; no external packages.
'use strict';
const check=(x,m)=>{if(!x)throw Error(m)};
const f=x=>x*x*x+x, fp=x=>3*x*x+1, mod=(a,p)=>(a%p+p)%p;
function leg(a,p){let x=mod(a,p),k=(p-1)/2,b=1;while(k){if(k%2)b=b*x%p;x=x*x%p;k=Math.floor(k/2)}return b===p-1?-1:b}
const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
function sq(a){let t=Math.abs(a),b=[];if(a<0)b.push(-1);for(let d=2;d*d<=t;d++){let k=0;while(t%d===0){t/=d;k^=1}if(k)b.push(d)}if(t>1)b.push(t);return b}
function independent(rows){for(let mask=1;mask<(1<<rows.length);mask++){let set=new Set();rows.forEach((r,i)=>{if((mask>>i)&1)for(const p of r)set.has(p)?set.delete(p):set.add(p)});if(!set.size)return false}return true}
const A=[5,37,46,57,1],y=A[4],cand=[[8,47,52,8513],[10,62,65,293],[49,59,50,239]],q=3109,e=57;
const a=f(A[0])-f(A[1]),c=f(A[2])-f(A[3]),u=a-c,S=f(y)+a,L=f(y)+u;
check(u===37308&&q>0&&prime(q)&&u%q===0&&S===-50558&&L===37310,'prefix');
const roots=[...A,...cand.flatMap(l=>l.slice(0,3))],ps=cand.map(l=>l[3]);
check(new Set(roots).size===14,'three globally private leaves');
for(let p of [q,...ps]){check(prime(p),'prime');for(let fn of [f,fp]){const residues=roots.map(z=>mod(fn(z),p));check(!residues.includes(0)&&new Set(residues).size===14,'original global p/q cleaning')}}
for(let [z,v,w,p] of cand){const b=f(z)-f(y),d=f(v)-f(w),t=a-b;check(t!==0&&t===c-d&&b-d===u&&t%p===0&&u%p!==0&&t%q!==0,'genuine marked positive rectangle');for(let x of A){const D=f(z)-f(x),Q=z*z+z*x+x*x+1;check(D===(z-x)*Q,'literal factor');const disc=-3*x*x-4;check((2*z+x)**2-4*Q===disc&&disc!==0,'Pell certificate');check(leg(D,p)*leg(S-f(x),p)===1,'all five own field signs')}}
const rows=cand.map(([z])=>[...sq(f(z)-f(e)),...sq(S-f(e))]);check(independent(rows),'three true fields independent');
const matrix=ps.map(p=>cand.map(([z])=>leg(f(z)-f(e),p)*leg(S-f(e),p)));
check(JSON.stringify(matrix)===JSON.stringify([[1,-1,-1],[1,1,-1],[1,1,1]]),'true off-diagonal flag');
console.log(JSON.stringify({roots:roots.length,u,q,T:L,native:ps,fields:rows.length,matrix}));