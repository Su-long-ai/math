#!/usr/bin/env node
"use strict";
const A=require("node:assert/strict"), q=701, P=7, n=180, M=4*n*n, f=x=>x**3+x, df=x=>3*x*x+1;
const m=x=>(x%q+q)%q, H=Math.floor((M-(q-1))/q);
const pow=(x,t)=>{let r=1;for(x=m(x);t;t>>=1,x=m(x*x))if(t&1)r=m(r*x);return r;};
const inv=x=>pow(x,q-2), fr=x=>m(f(x)), dr=x=>m(df(x)), sgn=x=>Math.min(m(x),m(-x));
const G=2n*BigInt(M)**3n, K=Number(1000n*(1n+G)**3n%BigInt(q));
const rho=x=>m((K+x)*inv(K-x));
const live=x=>x&&m(K*K-x*x)&&m(27*x*x+16);
let zz;
loop: for(let a=2;a<q;a++)for(let b=2;b<q;b++)for(let c=2;c<q;c++){
  const e=m(b+c-a);
  if(![a,b,c,e].every(live) || new Set([a,b,c,e].map(sgn)).size<4 || !m(a+e))continue;
  const R=m(rho(a)*rho(e)*inv(rho(b)*rho(c)));
  if(R!==1 && pow(R,P)===1){zz=[a,b,c,e];break loop;}
}
A(zz);
const masks=[new Set(),new Set()], stock=[], chords=[];
const good=(a,c)=>m(a)&&m(c)&&fr(a)&&fr(c)&&sgn(a)!==sgn(c)&&sgn(fr(a))!==sgn(fr(c))&&[a,c].every(x=>!masks[0].has(sgn(x))&&!masks[1].has(sgn(fr(x))));
const add=x=>{masks[0].add(sgn(x));masks[1].add(sgn(fr(x)));stock.push(x)};
const residues=Array.from({length:q},(_,i)=>i);
const cases=[1,27,27,27];
let k=0;
for(let role=0;role<4;role++)for(let step=0;step<cases[role];step++){
  const g=zz[role], want=role===0?420:m(role**3*100+step*step*9+41*step+73);
  let found;
  find:for(const a of residues)if(dr(a))for(const c of residues)if(dr(c)&&m(fr(a)-fr(c))===g&&good(a,c)){
    const c0=(f(a)-f(c)-g)/q;
    A(Number.isInteger(c0));
    const carries=new Array(q); let count=0;
    for(let b=1+(k%2);b<=H;b+=2){
      for(let d=step%2===0?2:1;d<=H;d+=2){
        const t=m(c0+b*dr(a)-d*dr(c));
        if(carries[t])continue;
        carries[t]=[b,d]; ++count;
      }
      if(count===q)break;
    }
    if(count===q){
      const lift=t=>[a+q*carries[t][0],c+q*carries[t][1]];
      found=lift(want);
      const shadow=m(want+19), [X,Y]=lift(shadow);
      A(m((f(X)-f(Y)-g)/q)===shadow);
      break find;
    }
  }
  A(found);
  for(const x of found){A(x>0&&x<=M);add(x);}
  const [x,y]=found;
  A(m(f(x)-f(y))===g);
  A(m((f(x)-f(y)-g)/q)===want);
  chords.push({role,x,y,g,want});
  ++k;
}
for(let x=1;stock.length<n&&x<=M;x++)if(fr(x)&&m(x)&&!masks[0].has(sgn(x))&&!masks[1].has(sgn(fr(x))))add(x);
A(stock.length===n&&masks[0].size===n&&masks[1].size===n);
const [a,b,c,e]=zz;
const R=m(rho(a)*rho(e)*inv(rho(b)*rho(c)));
A(R!==1&&pow(R,P)===1&&m(a+e-b-c)===0);
console.log("verified true integer height",M,"stock",stock.length,"with",chords.length,"full carry menus under raw digit parity, tested twice on the same residue support, q",q,"P",P,"pattern",zz.join(","),"V",R);

// A separate connected raw triangle shares all three vertices among edge tests.
const q3=313, bound3=50700, H3=Math.floor((bound3-q3+1)/q3), sh=[0,1,3];
const r3=x=>(x%q3+q3)%q3, s3=x=>Math.min(r3(x),r3(-x));
const bins=Array.from({length:q3},()=>[]);for(let x=1;x<q3;x++)if(r3(df(x)))bins[r3(f(x))].push(x);
let tri;
triangle:for(let z=1;z<q3;z++){
 if(sh.some(s=>!r3(z+s))||new Set(sh.map(s=>s3(z+s))).size!==3)continue;
 for(const a of bins[r3(z)])for(const b of bins[r3(z+sh[1])])for(const c of bins[r3(z+sh[2])]){
   const a3=[a,b,c], B=a3.map((x,i)=>Array.from({length:H3},(_,j)=>r3((f(x)-z-sh[i])/q3+df(x)*(j+1))));
   const tab=new Uint32Array(q3*q3);let size=0;
   complete:for(let i=0;i<H3;i++)for(let j=0;j<H3;j++){
     let left=r3(B[1][j]-B[0][i])*q3;
     for(let k=0;k<H3;k++){
       const h=left+r3(B[2][k]-B[0][i]);
       if(!tab[h]){tab[h]=1+i*H3*H3+j*H3+k; if(++size===q3*q3)break complete;}
     }
   }
   if(size!==q3*q3)continue;
   for(const [r,s] of [[0,0],[1,90],[23,21],[312,302],[17,17]]){
     let code=tab[r*q3+s]-1;
     const js=[Math.floor(code/(H3*H3)),Math.floor(code/H3)%H3,code%H3];
     const X=a3.map((x,i)=>x+q3*(js[i]+1));
     A(X.every(x=>x>0&&x<=bound3));
     const V=X.map((x,i)=>(f(x)-z-sh[i])/q3);
     A(V.every(Number.isInteger)); A(r3(V[1]-V[0])===r&&r3(V[2]-V[0])===s&&r3(V[2]-V[1])===r3(s-r));
   }
   tri=[z,a,b,c];break triangle;
 }
}
A(tri);
console.log("connected real three-vertex raw triangle: full",q3*q3,"coherent carry menu on one residue support",tri.join(","));
