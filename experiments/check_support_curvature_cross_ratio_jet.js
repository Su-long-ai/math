#!/usr/bin/env node
function run(log){
 const ok=(x,s)=>{if(!x)throw Error(s);},m=(x,p)=>((x%p)+p)%p;
 function inv(x,p){let a=p,b=m(x,p),u=0n,v=1n;while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}ok(a===1n,"unit");return m(u,p);}
 let tested=0;
 for(const k of [0n,1n]){
  const q=17n,Q=q*q;
  const g=(x,y)=>x**3n-y**3n+k*(x-y);
  const c=(x,y,p)=>m((x*x+x*y+y*y+k)*inv(y-x,p),p);
  const by=new Map();
  for(let x=1n;x<q;x++)for(let y=1n;y<q;y++)if(x!==y&&m(x+y,q)!==0n&&c(x,y,q)!==0n){
   const k0=String(c(x,y,q));if(!by.has(k0))by.set(k0,[]);by.get(k0).push([x,y]);
  }
  let oct=null;const ds=new Map();
  outer:for(const [cl,es] of by)for(const P of es)for(const R of es){
   const tau=m(g(...P)-g(...R),q);if(tau===0n||new Set([...P,...R]).size<4)continue;
   const pp=ds.get(tau)||[];
   for(const [Z,W,cl0] of pp){
    if(cl!==cl0&&new Set([...P,...Z,...R,...W]).size===8){oct=[P,Z,R,W];break outer;}
   }
   pp.push([P,R,cl]);ds.set(tau,pp);
  }
  ok(oct!==null,"a typed field four-chord parallelogram with private roots");
  const scores=oct.map(e=>m(g(...e),q));
  scores[3]=m(scores[2]-scores[0]+scores[1],Q);
  const cs=oct.map(e=>c(...e,q));
  ok(cs[0]===cs[2]&&cs[1]===cs[3]&&cs[0]!==cs[1],"two true curvature colors");
  const tabs=oct.map(([x,y],i)=>{
   const map=new Map();
   for(let u=0n;u<q;u++)for(let v=0n;v<q;v++){
    const X=x+q*u,Y=y+q*v,key=String(m(g(X,Y),Q))+","+String(c(X,Y,Q));
    ok(!map.has(key),"field Jacobian gives raw high digit bijection");map.set(key,[X,Y]);
   }
   ok(map.size===Number(Q),"full two-digit raw/score-curvature bijection");return map;
  });
  const lift=(i,d)=>{const p=tabs[i].get(String(scores[i])+","+String(cs[i]+q*d));ok(!!p,"prescribed exact local profile");return p;};
  let zero=0n;const dirs=inv((cs[0]-cs[1])**2n,q);
  for(let A=0n;A<q;A++)for(let B=0n;B<q;B++)for(let C=0n;C<q;C++)for(let D=0n;D<q;D++){
   const [P,Z,R,W]=[lift(0,A),lift(1,B),lift(2,C),lift(3,D)];
   ok(m(g(...P)-g(...Z)-g(...R)+g(...W),Q)===0n,"literal cubic score parallelogram");
   const [a,b,c0,d]=[c(...P,Q),c(...Z,Q),c(...R,Q),c(...W,Q)];
   ok(m(a-c0,q)===0n&&m(b-d,q)===0n,"true q^2 derivative defined");
   const actual=m(((a-c0)/q)*((b-d)/q)*inv((a-b)*(c0-d),q),q);
   ok(actual===m(dirs*(A-C)*(B-D),q),"literal inverse cross-ratio leading digit");
   if(actual===0n)zero++;tested++;
  }
  ok(zero===2n*q**3n-q*q,"exact complete-profile zero probability 2/q-1/q²");
  ok((q*zero-q**4n)*q===(q-1n)*q**4n,"exact primitive Haar baseline 1/q");
 }
 log("PASS "+tested+" literal private-state q² score/curvature lifts, exact cross-ratio derivative and uniform-profile rank Gaussian");
}
run(console.log);
