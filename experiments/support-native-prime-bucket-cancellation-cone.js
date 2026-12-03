"use strict";
const P=x=>x**3, phi=x=>3*x*x, p=47;
const m=x=>(x%p+p)%p;
const assert=(x,s)=>{if(!x)throw new Error(s)};
const inv=x=>{for(let i=1;i<p;i++)if(m(i*x)===1)return i;throw Error("no inverse")};
const native=[[3,4,17,11],[2,12,16,13]];
const xs=[...native.flat(),3+p,4+p,17+p,11+p,11+2*p];
const signed=x=>Math.min(m(P(x)),m(-P(x)));
const buckets=new Map();
for(const x of xs) {
  const k=signed(x);
  if(!buckets.has(k))buckets.set(k,[]);
  buckets.get(k).push(x);
}
const count=x=>buckets.get(signed(x)).length;
function expectedNumerator(roots,roles,exps) {
  const target=roots.map((x,i)=>[x,roles[i],exps[i]]);
  const grouped=[...new Set(roots.map(signed))];
  let denom=1,num=0;
  for(const k of grouped)denom*=2*buckets.get(k).length;
  const chase=(i,weight)=>{
    if(i===grouped.length){num+=weight;return;}
    const b=buckets.get(grouped[i]);
    for(const x of b)for(const role of [0,1]) {
      const required=target.filter(([y])=>signed(y)===grouped[i]);
      const good=required.every(([y,r])=>x===y&&role===r);
      if(good)chase(i+1,weight*b.length**required.reduce((s,q)=>s+q[2],0));
    }
  };
  chase(0,1);
  return [num,denom];
}
for(const state of native){
  const [n,d]=expectedNumerator(state,[0,1,0,1],[1,1,1,1]);
  assert(16*n===d,"four real roles cancel inflated occupancy exactly");
}
const [num,den]=expectedNumerator([3,4],[0,1],[2,2]);
assert(4*num===den*count(3)*count(4),"repeated-chord inverse-probability remainder");
function st(r){
 const [x,y,z,w]=r,t=P(x)-P(y)-P(z)+P(w), C=m(P(x)+P(w)),A=m(phi(x)+phi(w)),B=m(phi(y)+phi(z));
 assert(t%p===0&&t!==0,"actual native nonzero carry");
 assert(new Set(r.map(signed)).size===4,"actual four distinct signed-score buckets");
 return {t,C,A,B};
}
const [e,h]=native.map(st);
assert(e.t===h.t && new Set(native.flat()).size===8,"genuine eight-root exact carry pair");
const tau=m(h.C-e.C), sa=m(h.A-e.A), sb=m(h.B-e.B), u=m(sa*inv(tau)), v=m(sb*inv(tau));
assert(tau&&sa&&sb,"off both zero axes");
const pole=m(u+1), coeff=m(v-inv(m(u-pole)));
const funs=[
 {name:"quadratic",R:q=>m(q*q+v-u*u),bound:2},
 {name:"non-affine Mobius",R:q=>q===pole?null:m(coeff+inv(m(q-pole))),bound:2},
];
for(const {name,R,bound} of funs) {
 const args=Array.from({length:p},(_,i)=>i).filter(q=>R(q)!==null);
 const inside=(dt,a,b)=>dt!==0 && R(m(a*inv(dt)))!==null && m(dt*R(m(a*inv(dt))))===b;
 assert(inside(tau,sa,sb)&&inside(m(-tau),m(-sa),m(-sb)),"both true orderings on the punctured cone");
 assert(!inside(0,sa,sb),"excluded vertical plane");
 let maxTrace=0;
 for(let j=0;j<p;j++)for(let k=0;k<p;k++)for(let l=0;l<p;l++){
  if(!j&&!k&&!l)continue;
  let Z=0;
  for(const q of args)Z+=+(m(j+k*q+l*R(q))===0);
  assert(Z<=bound,"root-dimension bound at every nonprincipal character");
  maxTrace=Math.max(maxTrace,Math.abs(p*Z-args.length));
 }
 // Direct cyclotomic count at a nonprincipal character; all nonzero residues occur equally.
 const h=Array(p).fill(0);
 for(const q of args)for(let r=1;r<p;r++)h[m(r*(1+2*q+3*R(q)))]++;
 assert(h.slice(1).every(x=>x===h[1]),"full finite-field cone eigenvalue exact");
 console.log(JSON.stringify({name,p,t:e.t,tau,sa,sb,u,v,paddedExpected:[num,den],maxTrace,maxAllowed:bound*p,characterTrace:h[0]-h[1]}));
}
