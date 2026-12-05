"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const C=(a,b=0)=>[a,b], A=(x,y)=>[x[0]+y[0],x[1]+y[1]], M=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]],
  S=(x,a)=>[a*x[0],a*x[1]], D=(x,y)=>Math.hypot(x[0]-y[0],x[1]-y[1]);
const mod=(x,q)=>((x%q)+q)%q, dot=(x,y)=>x.reduce((s,u,i)=>s+u*y[i],0);
const sum=ls=>ls.reduce(A,C(0)), prod=ls=>ls.reduce(M,C(1));
let parallel=0,nonparallel=0,exceptions=0,partitions=0;
for(const q of [5,7,11]){
  const P=Array.from({length:q},(_,i)=>i), W=[1,1,1,1], [a,b]=[1,2], e=x=>[Math.cos(2*Math.PI*mod(x,q)/q),Math.sin(2*Math.PI*mod(x,q)/q)];
  let L;
  for(let g=2;g<q;g++){
    let x=1,V=new Map();for(let k=0;k<q-1;k++){V.set(x,k);x=x*g%q;}
    if(V.size===q-1){L=V;break;}
  }
  assert(L,"primitive residue character");
  const χ=(x,k)=>{x=mod(x,q);if(x===0)return C(0);let p=2*Math.PI*L.get(x)*k/(q-1);return [Math.cos(p),Math.sin(p)]};
  const rows=(u,t)=>P.flatMap(a=>P.flatMap(b=>P.map(c=>[a,b,c,mod((t-a*u[0]-b*u[1]-c*u[2])*u[3],q)])));
  const K=(x,ex)=>prod(x.map((z,i)=>χ(z,ex[i])));
  const G=(ξ,k)=>sum(P.map(x=>M(χ(x,k),e(ξ*x))));
  const F=(x,ex)=>prod(x.map((u,i)=>G(u,ex[i])));
  const examples=[[1,1,1,1],[1,q-2,2,q-3],[1,2,3,1],[1,q-2,1,q-2]];
  for(const ex of examples)for(const X of [[0,0,1,1],[1,2,3,4],[0,1,2,2],[2,2,2,2],[0,2,0,2]]){
    for(const τ of [0,1]){
      const lhs=sum(rows(W,τ).map(x=>M(K(x,ex),e(dot(X,x)))));
      const rhs=S(sum(P.map(s=>M(e(-τ*s),F(X.map(x=>x+s),ex)))),1/q);
      assert(D(lhs,rhs)<1e-7,"parallel score-hyperplane multiplier exact");
      parallel++;
    }
    const support=new Map();X.forEach((t,i)=>support.set(t,mod((support.get(t)||0)+ex[i],q-1)));
    if([...support.values()].every(x=>x===0)){
      const n=[...new Set(X)].length;assert(n<=2&&X.every(x=>X.filter(y=>x===y).length>=2),"parallel exceptional pair partitions");partitions++;
    }
  }
  if(q<=7)for(const V of [[1,1,-1,-1],[1,1,1,-1],[-1,-1,-1,1]]){
    const X0=[1,2,3,4], XH=[1,0,0,0], XV=[V[0],0,0,0], Q1=rows(W,1), Q2=rows(V,1);
    for(const ex of examples)for(const [a,b] of [[1,2],[3,0],[0,3]]){
      const η=X0.map((x,j)=>x+b*V[j]), ζ=X0.map((x,j)=>x+a*W[j]), xi=X0.map((x,j)=>mod(x+a*W[j]+b*V[j],q));
      const lhs=S(sum(Q1.flatMap(x=>Q2.map(y=>M(K(x.map((z,i)=>z-y[i]),ex),e(dot(η,x.map((z,i)=>z-XH[i]))-dot(ζ,y.map((z,i)=>z-XV[i]))))))),q**-3);
      const rhs=S(M(F(xi,ex),e(dot(xi,XV.map((z,i)=>z-XH[i])))),1/q);
      assert(D(lhs,rhs)<1e-7,"nonparallel one-point normal coset intersection block");
      nonparallel++;
    }
    const f1=V.filter(v=>v===1).length, f2=4-f1;
    for(const ex of examples)for(const xi of [[1,1,2,2],[1,2,3,4],[0,0,0,0]]){
      const g=[new Map(),new Map()];
      V.forEach((v,i)=>{let h=g[v===1?0:1];h.set(xi[i],mod((h.get(xi[i])||0)+ex[i],q-1));});
      if(g.every(h=>[...h.values()].every(x=>x===0))){
        assert(f1===2&&f2===2&&g.every(h=>h.size===1),"nonparallel exceptional zero quotient block");exceptions++;
      }
    }
  }
}
assert(exceptions>0&&partitions>0,"exercise both geometric spectral exceptions");
console.log(JSON.stringify({parallel,nonparallel,exceptions,partitions}));

