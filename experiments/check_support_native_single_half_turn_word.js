"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};
const mod=(x,q)=>((x%q)+q)%q;
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
const f=x=>x**3n,Q=(x,y)=>x*x+x*y+y*y;
const rot=([x,y,u,v])=>[v,u,y,x];
const t=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
const S=([x,y,u,v])=>f(y)+f(u);
const J=([x,y,u,v])=>(f(v)-f(x))*(f(u)-f(y));
const N=([x,y,u,v])=>(x-y)*Q(u,v)-(u-v)*Q(x,y);
const D=([x,y,u,v])=>(u-x)*Q(v,y)-(v-y)*Q(u,x);
const hd=([x,y,u,v])=>f(u)-f(x);
function inv(a,q){for(let x=1n;x<q;x++)if(mod(a*x,q)===1n)return x;throw Error("not a unit");}
function leg(a,q){a=mod(a,q);if(a===0n)return 0;for(let b=1n;b<q;b++)if(b*b%q===a)return 1;return -1;}
function face(X,q){if([N(X),D(X),hd(X)].some(x=>x%q===0n))return null;return mod(hd(X)*N(X)*inv(D(X),q),q);}
function kernel(E,F,q){
 const W=rot(F), j=E[0]-E[1],k=E[2]-E[3],r=W[0]-W[1],s=W[2]-W[3];
 const X=[E[0],E[1],W[0],W[1]],Y=[E[2],E[3],W[2],W[3]];
 const a=face(E,q),b=face(W,q),c=face(X,q),d=face(Y,q);
 if([a,b,c,d].some(x=>x===null)||(j-r)%q===0n||(k-s)%q===0n)return null;
 assert(J(E)%q!==0n,"actual unary gauge units");
 const V=mod(c*d*inv(a*b,q),q);
 const H=mod((f(E[0])-f(E[1])-f(W[0])+f(W[1]))*(j*k-r*s)*inv((j-r)*(k-s),q),q);
 return {V,H,sgn:leg(V*J(E),q)};
}
const E=[1n,123n,61n,108n],F0=[12n,2n,94n,9n],F1=[3928n,1899n,4321n,2997n],rows=[E,F0,F1],weights=[2,3,5];
const q=11n,U=11n*239n,V=13n*157n;
for(const X of rows){
 assert(t(X)===-828135n&&t(rot(X))===t(X)&&t(X)%U===0n,"old exact native level preserved under physical half turn");
 assert(mod(S(X)-S(E),V)===0n,"true alternate large-score co-bin");
 assert(X.every(x=>x%q!==0n),"all true derivative units");
 assert(kernel(X,X,q)?.sgn===1,"per-row genuine local half-turn verification");
}
const all=rows.flat();
assert(new Set(all).size===12,"physical old roots all distinct");
for(const g of [x=>x,f])for(let i=0;i<all.length;i++)for(let j=0;j<i;j++)
 assert(mod(g(all[i])-g(all[j]),V)!==0n&&mod(g(all[i])+g(all[j]),V)!==0n,"true old mate CRT isolation");
assert(gcd(U,V)===1n&&E.every((x,i)=>mod(x-F0[i],q)===0n)&&S(E)!==S(F0),"true disjoint products, raw fingerprint, nonzero alternative carry");
const z=kernel(E,F0,q);
assert(z&&z.H===0n&&z.sgn===1,"actual full single mixed literal on good native diagonal");
const edges=[];
for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++){
 if(i===j)continue;const E=rows[i],F=rows[j],R=kernel(E,F,q);
 if(R)edges.push({h:Number(R.H),sgn:R.sgn,w:weights[i]*weights[j],ds:E.map((x,k)=>Number(mod(x-F[k],q)))});
}
let avg=0,pred=0,diag=0,diff=0,sectors=0,max=-Infinity;
for(const {h,sgn,w,ds} of edges){
 const W=w*sgn*Math.cos(2*Math.PI*h/Number(q))*ds.reduce((a,x)=>a*(x===0?1:-1/10),1);
 pred+=W;if(ds.every(x=>x===0))diag+=W;else diff+=W;
}
for(let A=1;A<11;A++)for(let B=1;B<11;B++)for(let C=1;C<11;C++)for(let D=1;D<11;D++){
 let val=0;
 for(const {h,sgn,w,ds} of edges){
  const theta=h+A*ds[0]+B*ds[1]+C*ds[2]+D*ds[3];val+=sgn*w*Math.cos(2*Math.PI*theta/11);
 }
 avg+=val;max=Math.max(max,val);sectors++;
}
assert(diag===12&&edges.some(x=>x.ds.some(u=>u!==0)),"actual live off-bin in the same true exact group");
assert(Math.abs(avg/sectors-pred)<1e-9&&pred>0&&max>=pred-1e-9,"primitive unary tensor on genuinely measured full word");
console.log("Fixed physical half-turn single original mixed literal:",
 JSON.stringify({native:Number(q),sectors,edges:edges.length,diag,diff,pred,max,word:String(z.V)}));
