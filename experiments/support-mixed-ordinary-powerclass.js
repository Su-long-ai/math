#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const abs=x=>x<0n?-x:x, f=x=>x**3n, mod=(x,p)=>(x%p+p)%p;
const g=([x,y])=>x-y, score=([x,y])=>f(x)-f(y), Q=(x,y)=>x*x+x*y+y*y;
const N=(a,b)=>g(a)*Q(...b)-g(b)*Q(...a);
const D=([x,y],[z,w])=>(z-x)*Q(w,y)-(w-y)*Q(z,x);
function rat(n,d){assert(d);let a=abs(n),b=abs(d);while(b)[a,b]=[b,a%b];if(d<0n)a=-a;return [n/a,d/a];}
const mul=([n,d],[r,s])=>rat(n*r,d*s), inv=([n,d])=>rat(d,n), sum=([n,d],[r,s])=>rat(n*s+r*d,d*s);
const phi=(a,b)=>rat((f(b[0])-f(a[0]))*N(a,b),D(a,b));
function v(x,p){assert(x!==0n);let h=0;while(x%p===0n){h++;x/=p;}return h;}
const val=([n,d],p)=>v(n,p)-v(d,p);
function isolated(focal,all,p) {
 for(const a of focal) for(const fun of [x=>x,f]){
  assert(mod(fun(a),p)>0n);for(const b of all) if(a!==b) assert(mod(fun(a)-fun(b),p)&&mod(fun(a)+fun(b),p));
 }
}
function literal(e,i,c,d,p,pF,q,all){
 const [j,k,r,s]=[e,i,c,d].map(g), t=score(e)-score(i), Delta=score(e)-score(c);
 const trueRaw=[...e,...i,...c,...d];
 assert.equal(new Set(trueRaw).size,8);assert.equal(t,score(c)-score(d));
 isolated([...e,...i],all,p);isolated([...c,...d],all,pF);isolated(trueRaw,all,q);
 assert.equal(mod(j-k,p),0n);assert.equal(mod(r-s,pF),0n);assert.equal(mod(j-r,q),0n);
 assert(mod(j-r,p)&&mod(k-s,p)&&mod(r-s,p)&&mod(t,p));
 assert(mod(j-r,pF)&&mod(k-s,pF)&&mod(j-k,pF)&&mod(t,pF));
 assert(mod(k-j,q)&&mod(s-r,q)&&mod(k-s,q)&&mod(Delta,q));
 const H=[rat(Delta*r,j-r),rat(Delta*k,k-s),rat(t*k,k-j),rat(t*r,s-r)].reduce(sum);
 const V=mul(mul(phi(e,c),phi(i,d)),inv(mul(phi(e,i),phi(c,d))));
 assert.deepEqual([p,pF,q].map(mark=>val(H,mark)),[-1,-1,-1]);
 const d0=9n,ell=29n;
 const Z=mul(rat(H[0]**d0,H[1]**d0),V);
 const markVals=[p,pF,q].map(mark=>({hv:val(H,mark),vv:val(V,mark),zv:val(Z,mark)}));
 for(const {hv,vv,zv} of markVals){assert.equal(zv,Number(d0)*hv+vv);assert(zv<0);assert(zv>-Number(ell));assert.notEqual(zv%Number(ell),0);}
 return {H,V,Z,t,ell,markVals};
}
for(const [data,p,pF,q,expected] of [
 [[[59,12],[362,148],[31,355],[129,142]],167n,311n,53n,0],
 [[[151,86],[36,60],[141,23],[2,57]],89n,173n,53n,-1],
 [[[99,111],[2,145],[123,29],[57,100]],131n,137n,53n,1],
]){
 const rows=data.map(a=>a.map(BigInt));
 const z=literal(...rows,p,pF,q,rows.flat());
 assert.equal(z.markVals[2].vv,expected);
}
const e=[59n,12n],i=[362n,148n],p=167n,targets=[
 [[631n,37n],[839n,666n],421n,547n],
 [[30n,372n],[101n,204n],239n,389n],
 [[232n,544n],[725n,786n],251n,359n],
 [[564n,236n],[701n,512n],139n,281n]
];
const commonA=[...e,...i,...targets.flatMap(([c,d])=>[...c,...d])];
assert.equal(new Set(commonA).size,20);
const ord=[p,...targets.map(row=>row[2])],trans=targets.map(row=>row[3]);
assert.equal(new Set([...ord,...trans]).size,9);
const zAll=targets.map(([c,d,pF,q])=>literal(e,i,c,d,p,pF,q,commonA));
assert(zAll.every(z=>z.t===-43992485n));
const table=zAll.map(({Z,ell},j)=>{
 const active=a=>mod(BigInt(val(Z,a)),ell)!==0n;
 assert.deepEqual(ord.filter(active),[p,targets[j][2]]);
 assert.deepEqual(trans.filter(active),[targets[j][3]]);
 return trans.map(a=>Number(mod(BigInt(val(Z,a)),ell)));
});
for(let u=0;u<4;u++)for(let v=0;v<4;v++)assert.equal(table[u][v]===0,u!==v);
console.log(JSON.stringify({t:String(zAll[0].t),globalPrivateRoots:commonA.length,exactOneSourceRank:4,valuationModulo29:table}));
