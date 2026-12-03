"use strict";
const mods=[151,487,823], results=[];
function run(q){
 const m=x=>(x%q+q)%q;
 function pow(x,s){let z=1;for(x=m(x);s;s=Math.floor(s/2),x=m(x*x))if(s%2)z=m(z*x);return z;}
 function inv(x){if(!m(x))throw Error("0 inverse");return pow(x,q-2);}
 const roots=Array.from({length:q},(_,i)=>i),period=(q+1)/8;
 if(q%48!==7||Array.from({length:Math.floor(Math.sqrt(period))-1},(_,i)=>i+2).some(x=>period%x===0))throw Error("need q+1=8 ell");
 const sqrts=new Map(), qroots=new Map, cubeRoots=new Map();
 for(const x of roots){const a=m(x*x),b=m(x*x*x),c=m(a*a);
   if(!sqrts.has(a))sqrts.set(a,x);
   if(!qroots.has(c))qroots.set(c,[]);
   qroots.get(c).push(x);
   if(!cubeRoots.has(b))cubeRoots.set(b,[]);
   cubeRoots.get(b).push(x);
 }
 const A=sqrts.get(m(-3)); if(!A)throw Error("sqrt -3");
 function G(sig){
  const B=m(432*sig);
  function add(P,Q){
    if(!P)return Q;if(!Q)return P;
    const [x,y]=P,[u,v]=Q;if(x===u&&!m(y+v))return null;
    const S=x===u?m((3*x*x+B)*inv(2*y)):m((v-y)*inv(u-x));
    const X=m(S*S-x-u);return [X,m(S*(x-X)-y)];
  }
  function mul(P,s){let Q=null;for(;s;s=Math.floor(s/2),P=add(P,P))if(s%2)Q=add(P,Q);return Q;}
  let four=null;
  for(const X of roots){const Y=sqrts.get(m(X*X*X+B*X));if(Y===undefined)continue;
   four=mul([X,Y],8);if(four)break;}
  const key=P=>P?P.join(","):"O";
  const idx=new Map;let P=null;
  for(let z=0;z<period;z++){idx.set(key(P),z);P=add(P,four);}
  if(P||idx.size!==period)throw Error("bad odd cycle");
  return {log:P=>idx.get(key(mul(P,8)))};
 }
 const grp={"1":G(1),"-1":G(-1)}, sets=new Map;
 for(const C of [1,2,3]){
  const T=roots.flatMap(a=>(cubeRoots.get(m(C-a*a*a))||[]).map(b=>[a,b]));
  const clean=L=>new Set(L.map(x=>pow(x,2))).size===L.length&&new Set(L.map(x=>pow(x,6))).size===L.length;
  const S=[];
  for(const R of T){if(R.every(Boolean)&&clean(R.concat(S.flat())))S.push(R);if(S.length===8)break;}
  if(S.length<5)throw Error("need multiple truly score-private sources");
  const Ks=(S,T)=>{const [x,u]=S,[a,b]=T;return m(m((x-a)*(x-b))*m((u-a)*(u-b)));};
  const zeros=S.map(s=>T.map((t,i)=>[i,Ks(s,t)]).filter(x=>!x[1]).map(x=>x[0]));
  if(!zeros.every(L=>L.length===10)||new Set(zeros.flat()).size!==10*S.length)throw Error("zero support not disjoint");
  const transform=([x,u],[a,b],alpha)=>{
   const K=Ks([x,u],[a,b]),sg=qroots.has(K)?1:-1,As=qroots.get(m(sg*K));
   if(!K||As.length!==2||!As.includes(alpha))throw Error("bad lifted root");
   const L=m(x+u-a-b),U=m(3*(x*x+u*u-a*a-b*b)),
         l=m(L*inv(alpha)),y=m(U*inv(alpha*alpha));
   const X=m(2*A*m(y+A*l*l)),Z=m(2*A*l*X), log=grp[sg].log([X,Z]);
   if(log===undefined||m(Z*Z-X*X*X-432*sg*X))throw Error("arithmetic point");
   return {sg,log};
  };
  const vals=S.map(s=>T.map(t=>{
   const K=Ks(s,t);if(!K||!clean(s.concat(t))||t.some(x=>!x))return null;
   const roots=qroots.get(m((qroots.has(K)?1:-1)*K)),z=roots.map(A=>transform(s,t,A));
   if(z[0].sg!==z[1].sg||(z[0].log+z[1].log)%period)throw Error("sign lifts not inverse");
   return z[0];
  }));
  function cor(ids,ks){
    let out=0,count=0;
    for(let j=0;j<T.length;j++)if(ids.every(i=>vals[i][j])){
     count++;
     let v=1;
     for(let k=0;k<ids.length;k++)v*=Math.cos(2*Math.PI*ks[k]*vals[ids[k]][j].log/period);
     out+=v;
    }
    return {out,count};
  }
  let mx=0,all=0;
  for(let i=0;i<S.length;i++)for(let k=i+1;k<S.length;k++)for(let j=1;j<=7;j++){
   const o=cor([i,k],[1,j]);mx=Math.max(mx,Math.abs(o.out));all++;
  }
  const four=cor([0,1,2,3],[1,2,3,4]);
  sets.set(C,{q,period,sources:S.length,columns:T.length,disjointZeros:new Set(zeros.flat()).size,
    grams:all,maxAbsGram:mx,sqrtScaled:max(mx/Math.sqrt(q)),four});
 }
 return [...sets.entries()];
}
function max(x){return Math.round(x*1e5)/1e5;}
for(const q of mods)results.push(run(q));
console.log(JSON.stringify(results));
