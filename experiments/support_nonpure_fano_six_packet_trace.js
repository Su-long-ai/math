#!/usr/bin/env node
"use strict";
const A=require("node:assert/strict");
const mod=(x,p)=>(x%p+p)%p;
const inv=(a,p)=>{for(let i=1;i<p;i++)if(mod(i*a,p)===1)return i;throw Error("nonunit");};
function polynomial(a,b,x,k){
  const A0=3*a*a+k,B=3*b*b+k;
  return k**3*(a*a+3*b*b*x**4+4*a*a*x**3)-4*a*a*(A0+B*x)**3;
}
function trim(P){while(P.length&&P.at(-1)===0)P.pop();return P;}
function rem(P,Q,p){
  P=P.slice();
  while(P.length>=Q.length){
    const c=mod(P.at(-1)*inv(Q.at(-1),p),p),j=P.length-Q.length;
    for(let i=0;i<Q.length;i++)P[i+j]=mod(P[i+j]-c*Q[i],p);
    trim(P);
  }
  return P;
}
function gcd(P,Q,p){while(Q.length)[P,Q]=[Q,rem(P,Q,p)];return P;}
const P=[-35148,-32448,-9984,-1008,3];
let po=0;
for(let v=-30;v<=30;v++) { A.equal(P.reduce((s,c,i)=>s+c*v**i,0),polynomial(2,1,v,1));po++; }
for(const p of [5,7,11,13,17,19,23]) A.equal(gcd(P.map(x=>mod(x,p)),P.slice(1).map((x,i)=>mod(x*(i+1),p)),p).length,1);
let rankChecks=0;
for(const p of [5,7,11,13,17,19,29,31,37,41,43]) {
  const N=n=>[mod(n,p),0,0,0], B=(n,i)=>N(n).map((x,j)=>i===j?1:x);
  const add=(a,b)=>a.map((x,i)=>mod(x+b[i],p));
  const mul=(a,b)=>a.map((x,i)=>mod(i?a[i]*b[0]+a[0]*b[i]:a[0]*b[0],p));
  const mulN=(a,c)=>mul(a,N(c));
  const div=(a,b)=>{
    const i=inv(b[0],p),j=mod(-i*i,p);
    return mul(a,b.map((x,k)=>k?mod(x*j,p):i));
  };
  const sq=x=>mul(x,x),cu=x=>mul(sq(x),x), kk=N(1);
  const x=B(1,1),y=B(0,2),u=B(1,3),t=div(N(4),N(3)),h=add(add(x,y),u);
  const ff=x=>add(cu(x),x), L=div(N(9),add(mulN(add(add(t,mulN(ff(x),-1)),mulN(ff(y),-1)),4),mulN(add(cu(u),mulN(u,4)),-1)));
  const aa=add(sq(x),div(kk,N(3))),bb=add(sq(y),div(kk,N(3))),cc=add(div(mulN(h,2),N(3)),mulN(t,-1));
  const Q=[add(mul(L,sq(aa)),mulN(x,3)),add(mul(L,sq(bb)),mulN(y,3)),
    add(mul(L,sq(cc)),add(h,mulN(t,-3))),mulN(mul(L,mul(aa,bb)),2),
    add(mulN(mul(L,mul(aa,cc)),2),N(2)),add(mulN(mul(L,mul(bb,cc)),2),N(2))];
  const scale=mod(-27*inv(23,p),p);A.equal(L[0],scale);
  A.equal(cc[0],0);
  let rank=0;
  for(let j=0;j<4;j++){
    const i=Q.findIndex((r,k)=>k>=rank&&r[j]);if(i<0)continue;
    [Q[i],Q[rank]]=[Q[rank],Q[i]];
    const z=inv(Q[rank][j],p);
    for(let k=rank+1;k<Q.length;k++){
      const w=mod(Q[k][j]*z,p);
      Q[k]=Q[k].map((v,s)=>mod(v-w*Q[rank][s],p));
    }
    rank++;
  }
  A.equal(rank,4); // one value column plus three independent tangent columns in projective space.
  rankChecks++;
}
const id=[0,1,2,3,4,5], compose=(a,b)=>b.map(x=>a[x]);
function cycle(a,b,c){const g=id.slice();g[a]=b;g[b]=c;g[c]=a;return g;}
function order(g){let h=id,j=0;do{h=compose(g,h);j++;}while(h.some((x,i)=>x!==i));return j;}
const triples=[];
for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++)triples.push([a,b,c]);
let orientations=0;
for(const a of triples)for(const b of triples)if(String(a)!==String(b)) {
  const meet=a.filter(z=>b.includes(z)).length;
  const list=[];
  for(const x of [cycle(...a),cycle(a[0],a[2],a[1])])
    for(const y of [cycle(...b),cycle(b[0],b[2],b[1])])list.push(order(compose(x,y)));
  list.sort((u,v)=>u-v);
  A.deepEqual(list,meet===0?[3,3,3,3]:meet===1?[5,5,5,5]:[2,2,3,3]);
  orientations+=4;
}
console.log("verified",po,"exact quartic values, 7 squarefree reductions,",rankChecks,"projective-rank reductions and",orientations,"3-cycle overlap orientations");
