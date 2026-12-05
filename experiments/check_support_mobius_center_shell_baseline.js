"use strict";
const A=require("node:assert/strict");
const mod=(x,p)=>{const y=x%p;return y<0?y+p:y;};
function fixture(p){
 const cube=[],invCube=[],inv=[0,1];for(let i=0;i<p;i++){cube[i]=mod(i*i*i,p);invCube[cube[i]]=i;if(i>1)inv[i]=p-mod(Math.floor(p/i)*inv[p%i],p);}
 const sa=Array.from({length:p},()=>[]),tb=Array.from({length:p},()=>[]);
 let clean=0;
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let u=0;u<p;u++){
  const v=invCube[mod(cube[y]+cube[u]-cube[x],p)];
  if(x===y||x===u||x===v||y===u||y===v||u===v||!x||!y||!u||!v)continue;
  const B=mod(x-y-u+v,p),S=mod(x+y+u+v,p),a=mod(x-y+u-v,p),b=mod(x+y-u-v,p),P=mod(a*b,p),X=mod(a*a+b*b,p);
  const K=mod(3*S*S+X+3*B*B,p),den=mod(2*P+6*S*B,p);
  if(!B||!S||!a||!b||!K||!den)continue;
  clean++;
  const th=mod(K*inv[16%p],p),A0=mod((P*P-B*B*X+B**4)*inv[8],p);
  const Z=mod(K*P*inv[den],p),T=mod(P*den*inv[K],p),H=mod(B*B+Z,p),Sf=mod(K*(X+T+Z)*inv[32%p],p);
  const c=mod(8*B*B,p);
  A.equal(mod(6*S*S*(8*Z-K)-(c-3*K)*(K-2*Z),p),0);
  const U=mod(B*(c-3*K)*inv[6],p);
  A.equal(A0,mod((4*B*B*S*S+U*U*inv[mod(S*S,p)]+2*B*U-B*B*K+4*B**4)*inv[8],p));
  sa[th].push({B,A:A0,roots:[x,y,u,v]});
  tb[H].push({B,S:Sf,roots:[x,y,u,v]});
 }
 const top=z=>z.map((r,k)=>[r.length,k]).sort((x,y)=>y[0]-x[0]).slice(0,3);
 const sx=top(sa)[1][1],hy=top(tb)[1][1],s=sa[sx],t=tb[hy];
 const ck=new Int32Array(p);
 for(const E of s)for(const F of t) ck[mod(2*sx*E.B*F.B-sx*hy-E.A+F.S,p)]++;
 const N=s.length*t.length,mean=N/p;
 let worst=0;for(let r=0;r<p;r++)worst=Math.max(worst,Math.abs(ck[r]-mean));
 return {p,clean,sx,hy,source:s.length,target:t.length,mean:Math.round(mean),worst:Math.round(worst),relative:+(worst/mean).toFixed(4)};
}
for(const p of [29,47,59,71,83,101])console.log(fixture(p));
