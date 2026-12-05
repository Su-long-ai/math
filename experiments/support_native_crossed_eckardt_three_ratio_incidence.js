#!/usr/bin/env node
"use strict";
const A=require("node:assert/strict");
const f=(x,k)=>x**3+k*x;
const mod=(x,p)=>(x%p+p)%p;
function setup(p,k,wRoot){
 const m=x=>mod(x,p);
 const iv=a=>{a=m(a);for(let j=1;j<p;j++)if(m(a*j)===1)return j;throw Error("nonunit");};
 const w2=m(-k*iv(3)), W=wRoot ? [m(wRoot),0]:[0,1], O=[1,0];
 const add=([a,b],[c,d])=>[m(a+c),m(b+d)], neg=([a,b])=>[m(-a),m(-b)];
 const sub=(a,b)=>add(a,neg(b)), scale=([a,b],r)=>[m(a*r),m(b*r)];
 const mul=([a,b],[c,d])=>[m(a*c+w2*b*d),m(a*d+b*c)];
 const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 const nz=([a,b])=>a||b;
 function div(a,[b,c]){return scale(mul(a,[b,m(-c)]),iv(b*b-w2*c*c));}
 const g=x=>{const a=sub([x,0],scale(W,2)),b=add([x,0],scale(W,2));return nz(a)&&nz(b)?div(a,b):null;}
 const ig=z=>div(mul(scale(W,2),add(O,z)),sub(O,z));
 const sq=z=>mul(z,z);
 const mask=x=>Math.min(m(x),m(-x));
 function row(A0,C,G){
  const [a,b]=A0,[c,d]=C,s=m(a+b),r=m(c+d),u=m(s*(a-b)),v=m(r*(c-d)),h=m(s-r);
  if(!s||!r||!h||!u||m(G-s**3)===0)return null;
  const R=[m((s+r-2*G*iv(s*r))*iv(3)),m((u+v)*iv(h)),m((u-v)*iv(h))];
  const z=R.map(g);if(z.some(x=>!x))return null;
  A(!z.every(x=>eq(x,O)||eq(x,neg(O))));
  const B=z.map(ig);A(B.every((v,j)=>eq(v,[R[j],0])));
  const rr=m(s-2*u*iv(B[1][0]+B[2][0])),vv=m((s-rr)*(B[1][0]-B[2][0])*iv(2));
  A.equal(rr,r);A.equal(vv,v);
  A.equal(m((rr+vv*iv(rr))*iv(2)),m(c));
  A.equal(m((rr-vv*iv(rr))*iv(2)),m(d));
  return z.map(sq);
 }
 const score=x=>m(x.reduce((s,y)=>s+f(y,k),0));
 const goodG=G=>G!==0&&m(27*G*G+16*k**3)!==0;
 return {m,div,row,score,goodG,mask};
}
let looked=0,weighted=0,max=0;
for(const [p,k,w] of [[17,1,0],[23,1,0],[29,1,0],[23,-3,1],[29,-3,1],[41,-3,1]]){
 const {m,div,row,score,goodG,mask}=setup(p,k,w);
 const fibres=Array.from({length:p},()=>[]);
 for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(mask(a)!==mask(b))fibres[score([a,b])].push([a,b]);
 for(let G=1;G<p;G++)if(goodG(G))for(let H=G+1;H<p;H++)if(goodG(H)&&m(G+H)&&m(27*(G*G+H*H)+16*k**3)){
  const A0=fibres[G].find(([a,b])=>m(G-(a+b)**3)!==0),
        B0=fibres[H].find(([a,b])=>m(H-(a+b)**3)!==0);
  if(!A0||!B0)continue;
  const gx=fibres[G].map(C=>row(A0,C,G)).filter(Boolean),gy=fibres[H].map(D=>row(B0,D,H)).filter(Boolean);
  const counts=new Map;
  for(let i=0;i<gx.length;i++)for(let j=0;j<gy.length;j++){
    const z=gx[i].map((x,l)=>div(x,gy[j][l])).join(",");
    const [u,v]=counts.get(z)||[0,0];counts.set(z,[u+1,v+(i%4+1)*(j%3+1)]);
    looked++;
  }
  let t=0,t2=0,peak=0;
  for(const [u,v] of counts.values()){max=Math.max(max,u);t+=v;t2+=v*v;peak=Math.max(peak,v);}
  A(t2<=peak*t);weighted++;
 }
}
console.log("verified",looked,"crossed field phase ratios in",weighted,"fixed-source weighted bins, maximum observed fibre",max);

let exact=0;
for(const [p,k,w,t1,X,Y] of [
 [17,1,0,-55760,[2,33,23,43],[3,5,10,38]],
 [23,1,0,-26588,[1,27,15,35],[2,3,13,29]],
 [29,1,0,-65540,[1,34,10,47],[2,3,22,38]],
 [41,1,0,-11972,[1,18,6,26],[2,3,11,22]],
 [47,1,0,-152280,[1,5,27,51],[2,3,15,53]],
 [53,1,0,-24698,[1,4,7,29],[2,3,14,28]]
]){
 const {m,div,row,score,goodG,mask}=setup(p,k,w);
 const [A0,C,B0,D]=[X.slice(0,2),X.slice(2),Y.slice(0,2),Y.slice(2)];
 const int=A0=>A0.reduce((s,x)=>s+f(x,k),0);
 A.equal(int(A0)-int(C),t1); A.equal(int(B0)-int(D),t1);
 A.equal(int(A0)-int(B0),int(C)-int(D)); A.equal(m(t1),0);
 A.equal(new Set([...X,...Y].map(mask)).size,8);
 const G=score(A0),H=score(B0);A.equal(G,score(C));A.equal(H,score(D));
 if(!goodG(G)||!goodG(H)||G===H||!m(G+H)||!m(27*(G*G+H*H)+16*k**3))continue;
 const gv=row(A0,C,G),hv=row(B0,D,H);
 if(!gv||!hv)continue;
 A(gv.map((z,j)=>div(z,hv[j])).every(z=>z.some(Boolean)));
 exact++;
}
A(exact>1);
console.log("verified",exact,"genuine exact same-level integer pairs on the retained old chart");
