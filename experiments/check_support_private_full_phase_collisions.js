
'use strict';
const assert=require('node:assert/strict');
const f=x=>x*x*x, Q=(x,y)=>x*x+x*y+y*y, gap=([x,y])=>x-y, G=([x,y])=>f(x)-f(y);
const mod=(x,p)=>(x%p+p)%p;
function inv(a,p) {a=mod(a,p);let x=a,y=p,A=1n,B=0n;while(y){const z=x/y;[x,y]=[y,x%y];[A,B]=[B,A-z*B];}assert.equal(x,1n);return mod(A,p);}
const R=(a,b,p)=>mod(a*inv(b,p),p);
function phi([x,y],[u,v],p){
 const j=x-y,r=u-v,U=f(u)-f(x),N=j*Q(u,v)-r*Q(x,y),D=(u-x)*Q(v,y)-(v-y)*Q(u,x);
 assert.notEqual(mod(U*N*D,p),0n);
 return R(U*N,D,p);
}
function phases([e,i],[c,d],p,t){
 const j=gap(e),k=gap(i),r=gap(c),s=gap(d),delta=G(e)-G(c);
 assert.equal(G(i)-G(d),delta);
 const h=mod(delta*(R(r,j-r,p)+R(k,k-s,p)),p);
 const full=mod(h+t*(R(k,k-j,p)+R(r,s-r,p)),p);
 return [h,full,R(phi(e,c,p)*phi(i,d,p),phi(e,i,p)*phi(c,d,p),p)];
}
function hard({data,q,p,t,m,L,a,j,h,full,V,mirror}){
 const rows=data.map(r=>r.map(x=>x.map(BigInt)));
 const roots=rows.flat(2);
 for(let b=2n;b*b<=p;b++) assert.notEqual(p%b,0n);
 assert.equal(t%p,0n);
 assert.equal(new Set(roots).size,16);
 for(const v of [x=>x,f])assert.equal(new Set(roots.flatMap(x=>[mod(v(x),p),mod(-v(x),p)])).size,32);
 const residueSet=new Set(roots.map(x=>mod(x,q)));
 assert([...residueSet].every(x=>x!==0n&&!residueSet.has(mod(-x,q))));
 rows.forEach(([e,i],k)=>{
   assert.equal(G(e)-G(i),t);
   assert.equal(mod(gap(e),q),j[k]);assert.equal(mod(gap(e)-gap(i),q),m);
   assert.equal(R(G(e),(gap(e)-a)**2n,q),L);
   assert.notEqual(gap(e),a);
   const ownFacts=[mod(gap(e),p),mod(gap(i),p)];
   assert.notEqual(ownFacts[0],ownFacts[1]);
   assert.notEqual(mod(ownFacts[0]+ownFacts[1],p),0n);
 });
 for(const [i,k]of [[0,1],[2,3]]){
  const [a0,b0]=[rows[i],rows[k]],raw=a0.flat().concat(b0.flat());
  assert.equal(new Set(raw.flatMap(x=>[mod(x,q),mod(-x,q)])).size,16);
  assert.notEqual(G(a0[0])*(gap(b0[0])-a)**2n,G(b0[0])*(gap(a0[0])-a)**2n);
  for(const direction of [[a0,b0],[b0,a0]]){
   phases(...direction,p,t);
   const z=phases(...direction,q,t);
   assert.equal(z[0],h);assert.equal(z[1],full);assert.equal(z[2],V);
  }
 }
 assert.equal(new Set(j).size,mirror?2:4);
}
hard({data:[[[19,630],[776,380]],[[94,854],[346,99]],[[646,716],[829,168]],[[433,906],[17,35]]],
 q:23n,p:2682011n,t:-662456717n,m:5n,L:1n,a:1n,j:[10n,22n,22n,10n],h:5n,full:18n,V:3n,mirror:true});
hard({data:[[[260,1020],[596,234]],[[578,1046],[722,440]],[[27,1077],[79,193]],[[129,1082],[649,666]]],
 q:31n,p:2671n,t:-1242527832n,m:25n,L:5n,a:1n,j:[15n,28n,4n,8n],h:1n,full:4n,V:24n,mirror:false});
console.log('private literal collision checks: authentic opposite state mirror and authentic four distinct gap states; both larger-p charts live');

{
 const rows=[[[118n,139n],[1039n,719n]],[[641n,1075n],[857n,950n]],[[732n,1042n],[372n,341n]],[[1005n,774n],[1096n,242n]]];
 const q=47n,p=509n,t=-750969947n,a=1n,m=35n,L=1n;
 const raw=rows.flat(2); assert.equal(new Set(raw).size,16);
 for(const r of [p,q])assert.equal(new Set(raw.flatMap(x=>[mod(x,r),mod(-x,r)])).size,32);
 assert.equal(new Set(raw.flatMap(x=>[mod(f(x),p),mod(-f(x),p)])).size,32);
 assert.equal(t%p,0n);
 for(const [e,i]of rows){assert.equal(G(e)-G(i),t);assert.equal(mod(gap(e)-gap(i),q),m);assert.equal(R(G(e),(gap(e)-a)**2n,q),L);}
 const edges=[[0,1],[2,3],[0,3],[2,1]];
 for(const [prime,expected,expectedH,expectedV] of [
   [q,['36,18','36,18','17,27','12,10'],43n,20n],
   [p,['372,375','28,436','12,371','307,198'],81n,406n]
 ]){
   const z=edges.map(([i,k])=>phases(rows[i],rows[k],prime,t).slice(1));
   z.forEach((pair,k)=>assert.equal(pair.join(','),expected[k]));
   assert.equal(mod(z[0][0]+z[1][0]-z[2][0]-z[3][0],prime),expectedH);
   assert.equal(R(z[0][1]*z[1][1],z[2][1]*z[3][1],prime),expectedV);
 }
}
console.log('q47 live rectangle: genuine opposite nonmirror phase collision, both q and p rectangular holonomies nevertheless nontrivial');
