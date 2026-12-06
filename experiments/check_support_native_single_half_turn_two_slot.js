"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};
const mod=(x,q)=>((x%q)+q)%q;
const f=x=>x**3n,Q=(x,y)=>x*x+x*y+y*y;
const J=([x,y])=>[y,x];
const t=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v), S=([x,y,u,v])=>f(y)+f(u);
const q=11n;
function inv(a){for(let x=1n;x<q;x++)if(mod(a*x,q)===1n)return x;throw Error("not a q-unit");}
function phi([x,y],[u,v]){
 const N=(x-y)*Q(u,v)-(u-v)*Q(x,y);
 const D=(u-x)*Q(v,y)-(v-y)*Q(u,x);
 const head=f(u)-f(x);
 if([N,D,head].some(z=>z%q===0n))return null;
 return mod(head*N*inv(D),q);
}
function unary([x,y,u,v]){
 const A=[x,y],B=[u,v],ia=phi(A,B),ib=phi(J(B),J(A)),r=phi(B,J(A)),s=phi(A,J(B));
 assert([ia,ib,r,s].every(z=>z!==null),"chosen actual row pure unary units");
 return [mod(r*inv(ia),q),mod(s*inv(ib),q),mod(2n*(f(x)-f(y))*(x-y)*inv(x-y+u-v),q)];
}
function kern(E,F){
 const P=E.slice(0,2),Q0=E.slice(2),P1=F.slice(0,2),Q1=F.slice(2);
 const a=phi(P,J(Q1)),b=phi(Q0,J(P1)),i0=phi(P,Q0),i1=phi(J(Q1),J(P1));
 const j=P[0]-P[1],k=Q0[0]-Q0[1],r=Q1[1]-Q1[0],s=P1[1]-P1[0],g=f(P[0])-f(P[1]),G=f(Q1[1])-f(Q1[0]);
 if([a,b,i0,i1].some(z=>z===null)||mod(j-r,q)===0n||mod(k-s,q)===0n)return null;
 return {V:mod(a*b*inv(i0*i1),q),H:mod((g-G)*(j*k-r*s)*inv((j-r)*(k-s)),q)};
}
const X=[232n,233n,6n,31n],Y=[1n,2n,51n,4n];
const U=11n*41n,V=13n*149n;
assert(new Set([...X,...Y]).size===8&&t(X)===-132594n&&t(Y)===t(X)&&t(X)%U===0n,"actual two-axis native exact original tuple");
assert(S(X)-S(Y)===12516894n&&(S(X)-S(Y))%V===0n,"true distinct second exact native axis");
assert(X.slice(0,2).every((x,i)=>(x-Y[i])%q===0n)&&mod((X[2]-X[3])-(Y[2]-Y[3]),q)!==0n,"first actual raw chord matches but second gap really differs");
const z=kern(X,Y),[ua,,ha]=unary(X),[,vb,hb]=unary(Y);
assert(z&&z.V===mod(ua*vb,q)&&z.H===mod(hb-ha,q)&&z.H!==0n,"literal full word and nonzero real H with two slots");
const logs=new Map();
for(let i=0,b=1n;i<10;i++,b=mod(b*2n,q))logs.set(b,i);
assert(logs.size===10,"primitive order ten example, not quadratic");
const rows=[[1n,123n,61n,108n],[12n,2n,94n,9n],[3928n,1899n,4321n,2997n]],weights=[2,3,5];
assert(rows.every(r=>t(r)===-828135n&&(S(r)-S(rows[0]))%(13n*157n)===0n),"three actual live-ready rows same native level and S co-bin");
const edges=[];
for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++){
 if(i===j)continue;const E=rows[i],F=rows[j],z=kern(E,F);if(!z)continue;
 const [u,,h]=unary(E),[,v,k]=unary(F),X=mod(z.V*inv(u*v),q),H=mod(z.H+h-k,q);
 const sig=E.slice(0,2).map((x,s)=>Number(mod(x-F[s],q)));
 if(sig.every(x=>x===0))assert(X===1n&&H===0n,"actual two-slot diagonal literal gauge");
 edges.push([sig,logs.get(X),Number(H),weights[i]*weights[j]]);
}
let avg=0,pred=0,diag=0,off=0,max=-Infinity;
const pi=2*Math.PI;
for(const [d,m,h,w] of edges){
 const v=w*Math.cos(pi*(m/10+h/11))*d.reduce((a,x)=>a*(x===0?1:-1/10),1);
 pred+=v;if(d.every(x=>x===0))diag+=v;else off+=v;
}
for(let a=1;a<11;a++)for(let b=1;b<11;b++){
 let v=0;for(const [d,m,h,w] of edges)v+=w*Math.cos(pi*(m/10+(h+a*d[0]+b*d[1])/11));
 avg+=v;max=Math.max(max,v);
}
assert(diag===12&&off!==0&&Math.abs(avg/100-pred)<1e-9&&pred>0&&max>=pred-1e-9,"actual primitive two-slot tensor averaging");
console.log("Two true slots, order-ten single word, literal nonzero old H:",
 JSON.stringify({t:String(t(X)),V:String(z.V),nativeH:String(z.H),diag,off,pred,max,sectors:100,edges:edges.length}));
