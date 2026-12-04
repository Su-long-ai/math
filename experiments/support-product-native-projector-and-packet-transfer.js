'use strict';const gg=(a,b)=>b?gg(b,a%b):a<0n?-a:a,rat=(a,b)=>{if(!b)throw Error('zero');let d=gg(a,b);if(b<0n)d=-d;return[a/d,b/d]},mul=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),div=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),f=x=>x**3n,Q=(a,b)=>a*a+a*b+b*b;
function phi(x,y,u,v){return rat((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),(u-x)*Q(v,y)-(v-y)*Q(u,x))}
const cube=(e,c)=>[...e,...c],bit=i=>1<<i,third=(a,b)=>3-a-b;
const face=(u,a,b,h)=>{const z=bit(third(a,b))*h;return phi(u[z],u[z+bit(a)],u[z+bit(b)],u[z+bit(a)+bit(b)]);};
const V=(u,a,b,c)=>div(mul(face(u,a,c,0),face(u,a,c,1)),mul(face(u,a,b,0),face(u,a,b,1)));

const rev=e=>[e[1],e[0],e[3],e[2]],tr=e=>[e[0],e[2],e[1],e[3]],Vh=(e,g)=>V(cube(e,g),0,1,2),mix=(e,g)=>mul(div(Vh(e,g),Vh(rev(e),rev(g))),div(Vh(tr(e),tr(g)),Vh(rev(tr(e)),rev(tr(g))))),q=503n;
const targets=[[61,34,82,72],[144,38,184,149],[5,6,10,22],[29,76,186,190]],ref=[[1,33,43,50],[2,26,40,45],[4,351,397,473]], doubleRows=[[1,33,43,50],[39,214,733,739]];
const ok=(s,m)=>{if(!s)throw Error(m)};
const mod=x=>(x%q+q)%q,qp=x=>Number(mod(x)),Nq=Number(q), m=a=>((a%Nq)+Nq)%Nq;
function liveframe(e,g){const [x,y,z,w]=e,[a,b,c,d]=g;const face=(x,y,u,v)=>[x-y,u-v,(x-y)-(u-v),f(x)-f(y),f(u)-f(v),f(u)-f(x),(x-y)*Q(u,v)-(u-v)*Q(x,y),(u-x)*Q(v,y)-(v-y)*Q(u,x)].every(s=>s%q!==0n);return (f(x)-f(y)-f(a)+f(b))%q!==0n && face(x,y,z,w)&&face(a,b,c,d)&&face(x,y,a,b)&&face(z,w,c,d);}
const unit=r=>mod(r[0])&&mod(r[1]);

const t=9557n,q2=19n,D=q*q2;
const sameOld=raw=>{
 const out=raw.map(r=>r.map(BigInt)),root=out.flat(),a=root.map(z=>Math.min(qp(z),qp(-z))),b=root.map(z=>Math.min(qp(f(z)),qp(-f(z))));
 ok(new Set(root).size===root.length&&a.every(Boolean)&&new Set(a).size===root.length&&b.every(Boolean)&&new Set(b).size===root.length,'true root privacy and old raw+score signed isolation');
 ok(t===D&&out.every(([x,y,u,v])=>f(x)-f(y)-f(u)+f(v)===t),'true common exact dual-native level');
 return out;
};
function pPower(a,e){let y=1;for(;e;e>>=1,a=m(a*a))if(e&1)y=m(y*a);return y;}
const modRat=z=>m(qp(z[0])*pPower(qp(z[1]),Nq-2));
const liveEdge=(e,g)=>{
  const vv=[[e,g],[rev(e),rev(g)],[tr(e),tr(g)],[rev(tr(e)),rev(tr(g))]];
  ok(vv.every(([a,b])=>liveframe(a,b)&&unit(Vh(a,b))),'every actual original old p edge phase live');
  return mix(e,g);
};
const [E0,E1,F0,...T]=sameOld([...ref,...targets]);
const sum=T.map(r=>f(r[0])+f(r[3]));
ok(sum[0]+sum[1]===sum[2]+sum[3]&&new Set(sum).size===4,'same true score sum, offdiagonal');
const ro=(e,F)=>rat(f(F[0])-f(e[0]),f(F[3])-f(e[3]));
const code=T.map(F=>{
 const w=div(mul(liveEdge(E1,F),liveEdge(E0,F0)),mul(liveEdge(E1,F0),liveEdge(E0,F)));
 const r=div(mul(ro(E1,F),ro(E0,F0)),mul(ro(E1,F0),ro(E0,F))),u=mul(r,r);
 ok(w[0]===u[0]&&w[1]===u[1]&&unit(w),'exact old complete code on the true four-recut rectangle');
 return modRat(w);
});
const pr=[m(code[0]*code[1]),m(code[2]*code[3])],ratio=m(pr[0]*pPower(pr[1],Nq-2)),ord=251;
ok(pr[0]!==pr[1]&&ratio!==1&&pPower(ratio,ord)===1,'nontrivial full-order ratio in the prime-order square subgroup');
const [E,F]=sameOld(doubleRows);
liveEdge(E,F);
ok(F[0]!==E[0]&&(F[0]-E[0])%q2===0n&&(f(F[0])-f(E[0]))%q2===0n,'actual crossed U factor vanishes at q but not at original p');
const roots=[...ref,...targets].flat().map(BigInt),tot=new Map, rt=new Map;
for(const a of roots)for(const b of roots){const v=f(a)+f(b);tot.set(v,(tot.get(v)||0)+1);}
for(const [s,a] of tot)for(const [z,b] of tot){const d=s-z;rt.set(d,(rt.get(d)||0)+a*b);}
let Sc=0,Mo=0,No=0;
for(const [d,r] of rt){Sc+=r*r;if(d%D===0n){Mo+=r*r;if(d)No+=r*r;}}
ok(Sc>0&&No>0&&Mo*Number(D)>=Sc,'exact D projector lower with real roots, including all literal labels');
if(require.main===module)process.stdout.write(JSON.stringify({p:Nq,auxQ:Number(q2),level:Number(t),sum:sum.map(Number),code,product:pr,ratio,order:ord,realQRawAlias:[Number(E[0]),Number(F[0])],exactE8:Sc,markedE8:Mo,markedNonzero:No})+'\n');
