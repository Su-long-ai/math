'use strict';
const assert=require('node:assert/strict');
function run(n,kap,V,K){
const f=x=>x*x*x+kap*x,root=Array.from({length:n},(_,i)=>f(i+1)),D=Math.max(...root)-Math.min(...root),tau=2*Math.PI/K;
assert(K>3*D);const cs=Array.from({length:K},(_,x)=>Math.cos(tau*x)),sn=Array.from({length:K},(_,x)=>Math.sin(tau*x)),ix=(x)=>(x%K+K)%K;
const om=[];for(let k=0;k<K;k++){let a=0,b=0;for(const x of root){a+=cs[ix(k*x)];b+=sn[ix(k*x)];}const v=Math.hypot(a,b);if(v>=V&&v<2*V)om.push(k);}
const os=new Set(om);assert(om.length>0&&om.every(k=>os.has(ix(-k))));const mu=om.length/K;
const r=new Map;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){const d=root[i]-root[j];if(!r.has(d))r.set(d,[]);r.get(d).push([i,j]);}
const c=new Map;for(const d of r.keys()){let a=0;for(const k of om)a+=cs[ix(k*d)];c.set(d,a/om.length);}
const A=new Float64Array(K);for(const [d,pairs] of r){const z=c.get(d)*pairs.length;for(let j=0;j<K;j++)A[j]+=z*cs[ix(j*d)];}
let int3=0,v2=0,neg3=0,ev=0;for(let i=0;i<K;i++){const a=A[i];int3+=a**3/K;v2+=a*a/K;if(a<0)neg3-=a**3/K;if(os.has(i))ev+=a/om.length;assert(a>=-n-1e-7);}
const echeck=[...r].reduce((v,[d,a])=>v+a.length*c.get(d)**2,0);assert(Math.abs(ev-echeck)<1e-7);assert(int3+1e-7>=mu*Math.max(ev,0)**3-n*v2);assert(neg3<=n*v2+1e-8);
let joined=0,good=0,goodp=0,goodm=0,nn=0;const dyads=new Map();
for(const [a,P] of r)for(const [b,Q] of r){const d=-a-b;const S=r.get(d);if(!S)continue;const wt=c.get(a)*c.get(b)*c.get(d);joined+=wt*P.length*Q.length*S.length;
 for(const p of P)for(const q of Q)for(const s of S)if(new Set([...p,...q,...s]).size===6){good+=wt;nn++;if(wt>0)goodp+=wt;else goodm-=wt;
  if(wt>0){const id=[a,b,d].map(z=>(c.get(z)<0?'-':'+')+Math.floor(-Math.log2(Math.abs(c.get(z))))).join(',');dyads.set(id,(dyads.get(id)||0)+1);}
 }}
assert(Math.abs(joined-int3)<1e-6);assert(nn>0&&goodp>0&&Math.abs(good-goodp+goodm)<1e-8);
console.log(JSON.stringify({n,kap,V,K,mu:+mu.toFixed(6),third:+int3.toFixed(6),allPrivate:nn,privateSigned:+good.toFixed(6),positive:+goodp.toFixed(6),negative:+goodm.toFixed(6),positiveDyadTriples:dyads.size}));
}
run(11,0,6,8192);run(13,1,6,8192);