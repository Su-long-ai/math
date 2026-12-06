#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),md=(a,p)=>((a%p)+p)%p;
const prime=(n)=>n>1&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(n))-1)},(_,i)=>i+2).every(z=>n%z);
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;}
function rf(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n)[a,b]=[-a,-b];let g=gcd(a,b);assert.ok(b);return [a/g,b/g];}
const radd=([a,b],[c,d])=>rf(a*d+b*c,b*d),rsub=([a,b],[c,d])=>rf(a*d-b*c,b*d),rdiv=([a,b],[c,d])=>rf(a*d,b*c),rmul=([a,b],[c,d])=>rf(a*c,b*d);
const same=(A,B)=>A[0]===B[0]&&A[1]===B[1];
const fa=(p)=>{const I=Array(p).fill(0);I[1]=1;for(let i=2;i<p;i++)I[i]=md(-Math.floor(p/i)*I[p%i],p);
 return {inv:(x)=>{assert.ok(md(x,p));return I[md(x,p)];},mod:(x)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p))};};
function ffModel(p,d){
 const {inv}=fa(p),add=(P,Q)=>{if(!P)return Q;if(!Q)return P;const [x,y]=P,[z,w]=Q;
  if(x===z&&md(y+w,p)===0)return null;
  const m=x===z?md((3*x*x-1)*inv(2*d*y),p):md((w-y)*inv(z-x),p);
  const t=md(d*m*m-x-z,p);return [t,md(m*(x-t)-y,p)];};
 return {add,points:[null,...Array.from({length:p},(_,x)=>Array.from({length:p},(_,y)=>[x,y])).flat().filter(([x,y])=>md(d*y*y-x*x*x+x,p)===0)]};
}
function qAdd(P,Q,d){
 if(!P)return Q;if(!Q)return P;const [x,y]=P,[z,w]=Q;
 if(same(x,z)&&radd(y,w)[0]===0n)return null;
 const m=same(x,z)?rdiv(rsub(rmul(rf(3),rmul(x,x)),rf(1)),rmul(rf(2),rmul(d,y))):rdiv(rsub(w,y),rsub(z,x));
 const t=rsub(rsub(rmul(d,rmul(m,m)),x),z);return [t,rsub(rmul(m,rsub(x,t)),y)];
}
function mul(P,j,add){let R=null;while(j){if(j&1)R=add(R,P);P=add(P,P);j>>=1;}return R;}
function qMul(X,j){const d=rsub(rmul(X,rmul(X,X)),X);return mul([X,rf(1)],j,(A,B)=>qAdd(A,B,d))?.[0]??null;}
const rows=new Map,receipts=new Map;
for(let x=1;x<=11;x++)for(let y=1;y<=11;y++)for(let u=1;u<=11;u++)for(let v=1;v<=11;v++){
 if(new Set([x,y,u,v]).size!==4)continue;
 const h=x-u,k=v-y,H=x*x+x*u+u*u,K=v*v+v*y+y*y;
 const s=h*H-k*K,N=k*H-h*K;
 if(s&&N!==0&&N!==s&&N!==-s){if(!rows.has(s))rows.set(s,[]);rows.get(s).push(N);receipts.set(s+'/'+N,[x,y,u,v]);}
}
const raw=[...rows].sort((a,b)=>b[1].length-a[1].length).slice(0,14);
const ell=7,stats={panels:0,states:0,noSecond:0,fejer:0,marks:0,code:0,nonLifted:0,depth:0,depthByLevel:{}};
let fixture=null;
for(let p=11;p<151;p+=4){
 if(!prime(p)||(p+1)%ell===0||p===ell)continue;
 const {inv,mod}=fa(p),sqr=new Set(Array.from({length:p},(_,i)=>md(i*i,p))),ns=Array.from({length:p},(_,i)=>i).find(x=>!sqr.has(x));
 const models=[1,ns].map(x=>ffModel(p,x));
 models.forEach(x=>assert.equal(x.points.length,p+1));
 const input = new Map;
 for(const model of models)for(const P of model.points) {
   const X=P?P[0]:null;
   if(!input.has(X))input.set(X,{P,model});
 }
 const ffX=(x,m)=>{const z=input.get(x);return mul(z.P,m,z.model.add)?.[0]??null;};
 assert.equal(input.size,p+1);
 for(const B0 of [2,4,8])for(const [x,G] of input)for(const [y,H] of input){
   if(x===y||!G.P||!H.P||G.model!==H.model)continue;
   const {add}=G.model,A=mul(G.P,B0,add),C=mul(H.P,B0,add);
   if(!A||!C||A[0]!==C[0]||A[1]===0)continue;
   const J=A[1]===C[1]?[H.P[0],md(-H.P[1],p)]:H.P;
   let T=add(G.P,J),j=0;while(T){assert.ok(j<4);T=add(T,T);j++;}
   assert.ok(j>0);assert.equal((p+1)%(2**(j+1)),0);
   for(let i=0;i<=Math.log2(B0);i++)assert.equal(ffX(x,2**i)===ffX(y,2**i),i>=j);
   stats.depth++;stats.depthByLevel[j]=(stats.depthByLevel[j]||0)+1;
 }
 for(const B of [2,4,6,8,12,20,24]){
   let a=0;for(let v=p+1;v%2===0;v/=2)a++;let k=0,b=B;while(b%2===0){k++;b/=2;}
   const inputCap=2**(1+Math.min(k,a-1))*Number(gcd(BigInt(b),BigInt(p+1)));
   for(const model of models){
    const ker=model.points.filter(P=>mul(P,B,model.add)===null).length;
    assert.ok(ker>=inputCap);
   }
   const image=new Set([...input.keys()].map(x=>ffX(x,B)));
   assert.ok(image.size<=(p+1)/inputCap+4);stats.panels++;stats.states+=image.size;
   for(const x of image)if(x!==null&&x!==0&&md(x*x-1,p)!==0){assert.ok(!image.has(md(-inv(x),p)));stats.noSecond++;}
   assert.equal(new Set([...image].map(x=>ffX(x,ell))).size,image.size);
   for(const [s,ns] of raw){
    if(md(s,p)===0)continue;
    const mu=new Map;
    for(const N of ns){const x=ffX(md(N*inv(s),p),B);if(x!==null&&x!==0&&md(x*x-1,p)!==0&&md(x*x+1,p)!==0)mu.set(x,(mu.get(x)||0)+1);}
    let total=0,window=0;const c=[0,0,0,0];
    for(const x of image){
      const w=mu.get(x)||0;total+=w;let a=x,sum=0;
      for(let j=0;j<4;j++){const v=mu.get(a)||0;c[j]+=w*v;sum+=v;a=ffX(a,ell);}
      window+=sum**2;
    }
    assert.equal(window,4*c[0]+6*c[1]+4*c[2]+2*c[3]);assert.ok(window*image.size>=16*total*total);
    stats.fejer++;stats.marks+=c[1]+c[2]+c[3];
   }
   for(const [s,list] of raw.slice(0,5)){
    if(md(s,p)===0)continue;
    const ns=[...new Set(list)];for(const N of ns)for(const NN of ns){
     const X=md(N*inv(s),p),Y=md(NN*inv(s),p),Z=ffX(X,B*ell),V=ffX(Y,B);
     if(Z===null||V===null||Z!==V||Z===0||md(Z*Z-1,p)===0||md(Z*Z+1,p)===0)continue;
     if(ffX(X,ell)===Y)continue;
     stats.nonLifted++;
     if(!fixture&&new Set([...receipts.get(s+'/'+N),...receipts.get(s+'/'+NN)]).size===8){
      const z=qMul(rf(N,s),B*ell),v=qMul(rf(NN,s),B);
      if(z&&v&&!same(z,v)){
       const [a,b]=z,[c,d]=v,S=b*d*BigInt(s),U=a*d*BigInt(s),W=-b*c*BigInt(s),D=U+W,J=U*W-S*S,I=2n*D*J;
       assert.ok(I);assert.equal(mod(D),0);assert.ok(mod(J));
       assert.equal(D*D-4n*J,(U-W)**2n+4n*S*S);
       assert.equal(I,-2n*BigInt(s)**3n*b*d*(a*d-b*c)*(a*c+b*d));
       const zz=rf(U,S),vv=rf(-W,S);
       assert.ok(same(zz,z)&&same(vv,v));assert.equal(S/(zz[1]*vv[1]),BigInt(s));stats.code++;
       fixture={p,B,m:ell,s,N,NN,X,Y,moved:ffX(X,ell),Z,source:receipts.get(s+'/'+N),target:receipts.get(s+'/'+NN),I_digits:String(I<0n?-I:I).length,I_mod:mod(I)};
      }
     }
    }
   }
 }
}
assert.ok(fixture);for(const j of [1,2,3])assert.ok(stats.depthByLevel[j]>0);
console.log(JSON.stringify({stats,fixture}));
