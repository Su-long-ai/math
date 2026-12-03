#!/usr/bin/env node
"use strict";
function yes(v,s){if(!v)throw new Error(s);}
function prime(p){for(let a=2;a*a<=p;a++)if(p%a===0)return false;return p>=2;}
const mod=(x,p)=>((x%p)+p)%p;
function inv(x,p){x=mod(x,p);yes(x!==0,"unit");let y=1,e=p-2;while(e){if(e%2)y=y*x%p;x=x*x%p;e=Math.floor(e/2);}return y;}
function test(k,T,p){
  const m=x=>mod(x,p), I=x=>inv(x,p), f=u=>m(u**3+k*u-T);
  if(m(T)===0||m(4*k**3+27*T*T)===0||m(4*k**3+3*T*T)===0)return;
  const A=Array.from({length:p},(_,j)=>j).filter(j=>f(j)===0);
  const D=Array.from({length:p},(_,j)=>j).filter(j=>m(27*j**3-54*k*j*j-(4*k**3+27*T*T))===0);
  if(A.length!==3||D.length!==3)return;
  const perm=[[0,1,2],[1,2,0],[2,0,1],[0,2,1],[1,0,2],[2,1,0]];
  const trans=[],vis=[];
  for(let h=0;h<3;h++){
    const xi=D[h],B=A.map(a=>m(2*I(3)+xi*I(3*a*a+k)));
    yes(B.every(z=>z!==0)&&m(B[0]+B[1]+B[2])===2&&m(B[0]*A[0]+B[1]*A[1]+B[2]*A[2])===0&&m(B[0]*B[1]*B[2])===I(3),"literal line coefficients");
    for(let j=0;j<6;j++) {
      const i=perm[j], at0=i.map(k=>m(-B[k]*A[k])), dir=i.map(k=>B[k]);
      for(const s of [0,1,2,3,4]) {
        const [a,b,c]=dir.map((x,k)=>m(s*x+at0[k]));
        yes(m(a+b+c)===m(2*s)&&m(3*a*b*c)===f(s),"literal surface identity");
      }
      trans.push({h,j,pts:[[...dir,0],[...at0,1]]});
    }
  }
  for(let j=0;j<3;j++)for(let i=0;i<3;i++) {
    const vv=[0,0,0,0],bb=[0,0,0,1];
    vv[(i+1)%3]=1;vv[(i+2)%3]=p-1;bb[(i+2)%3]=m(2*A[j]);
    vis.push({j,i,pts:[vv,bb]});
  }
  function meet(a,b){
    const H=[...a.pts,...b.pts].map(v=>v.slice());
    for(let j=0;j<4;j++){
      const ii=H.findIndex((v,i)=>i>=j&&v[j]!==0);
      if(ii<0)return true;
      [H[ii],H[j]]=[H[j],H[ii]];
      const u=I(H[j][j]);
      for(let i=j+1;i<4;i++) {
        const a=m(H[i][j]*u);
        for(let k=j;k<4;k++) H[i][k]=m(H[i][k]-a*H[j][k]);
      }
    }
    return false;
  }
  const g=[...vis,...trans];
  for(let i=0;i<g.length;i++){
    let cnt=0;
    for(let j=0;j<g.length;j++)if(i!==j) {
      const M=meet(g[i],g[j]);if(M)cnt++;
      if(i<9&&j<9)
        yes(M===(g[i].j===g[j].j||g[i].i===g[j].i),"visible 3×3 grid");
      if(i>=9&&j>=9) {
        const a=g[i],b=g[j], same=(a.j<3)===(b.j<3);
        yes(M===(a.h===b.h?!same:same&&a.j!==b.j),"transversal incidence table");
      }
    }
    yes(cnt===10,"line valency ten");
  }
  let n=0;
  function scan(S,i) {
    if(S.length===6){
      n++;
      const H=[...new Set(S.map(z=>z.h))];
      yes(H.length===2&&S.filter(z=>z.h===H[0]).length===3,"exact two blocks");
      yes(S.filter(z=>z.j<3).length===3,"opposite full parity triples");
      return;
    }
    for(let j=i;j<trans.length;j++)if(S.every(z=>!meet(z,trans[j])))scan([...S,trans[j]],j+1);
  }
  scan([],0);
  yes(n===6,"exact six skew transversal sextuples");
  return {k,T,p,alpha:A,xi:D,skew:n};
}
const r=[];
for(const [k,T] of [[0,2],[-3,38],[7,23],[-17,11]]) {
  for(let p=7;p<10000;p++)if(prime(p)){
    const x=test(k,T,p);if(x){r.push(x);break;}
  }
}
yes(r.length===4,"good split specializations of pure and nonpure families");
for(const x of r)console.log(JSON.stringify(x));
