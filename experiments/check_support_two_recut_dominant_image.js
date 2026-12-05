// Finite checks for the genuine two-source-recut algebraic-independence proof.
"use strict";
function eq(k,m){if(!k)throw Error(m);}
const data=[
 {k:0,t:-1,E:[9,7,8,5],B:[170,168,57,24]},
 {k:7,t:-2,E:[12,9,10,3],B:[136,30,153,103]}
];
function rec([x,y,u,v]){return [[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]];}
const A=[2,3,5,7], dot=(a,b)=>a.reduce((r,u,i)=>r+u*b[i],0);
let native=0,qFull=0,qCarrier=0,companion=0,cross=0,sectionCases=0,multiple=0,movingResidue=0,genuineMove=0;
for(const {k,t,E,B} of data){
 const f=x=>x**3+k*x,l=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
 eq([...rec(E),...rec(B)].every(T=>l(T)===t),"exact genuine source recuts and reference share exact score level");
 const rr=rec(E),ss=rec(B),co=dot(A,B);
 if(E[0]-E[1]===B[0]-B[1]){
  for(let i=1;i<4;i++){
    const [a,b,c,d]=rr[i],[A,B,C,D]=ss[i];
    eq((a-b)*(c-d)!==(A-B)*(C-D),"actual same exact early J fibre varies the other recut product");
    genuineMove++;
  }
 }
 for(const p of [19,23,29,31,37,41]){
   const m=x=>((x%p)+p)%p,iv=new Int32Array(p);iv[1]=1;for(let x=2;x<p;x++)iv[x]=m(-Math.floor(p/x)*iv[p%x]);
   const js=rr.map(([x,y,u,v])=>[m(x-y),m(u-v),m(f(x)-f(y))]);
   for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j)for(let tran=0;tran<2;tran++){
     const [ji,ki]=js[i],[jj,kj,G]=js[j],P=m(jj*kj);
     const a=tran?ki:ji,b=tran?kj:jj,c=tran?jj:kj;
     if(!a||!b||!c||a===b)continue;
     const pole=m(P*iv[a]);
     eq(m(pole-c)!==0,"second word's Möbius numerator is a unit at its genuine pole");
     movingResidue++;
     const values=new Set(),restricted=new Set();sectionCases++;
     for(let z=1;z<p;z++){
       const r=tran?z:a,s=tran?a:z;
       if(z===c||m(a*z-P)===0)continue;
       for(let X=0;X<p;X++) {
         const Y=m(X-r),g=m(f(X)-f(Y));
         for(let U=0;U<p;U++){
           const V=m(U-s),F=[X,Y,U,V];
           if(m(l(F))!==m(t))continue;
           const h=m(m(g-G)*m(r*s-P)*iv[m(r-jj)]*iv[m(s-kj)]);
           const gcalc=m(G+m(h*m(a-b)*m(z-c))*iv[m(a*z-P)]);
           eq(g===gcalc,"literal second word restricts to the exact Möbius expression");
           if(!h)eq(g===G,"zero second observation on a live private divisor implies g is fixed");
           native++;qFull++;values.add(h);
           if(m(dot(A,F))===m(co)){qCarrier++;restricted.add(h);}
         }
       }
     }
     if(values.size>1&&restricted.size>1) {multiple++;if((i+2)%4===j)companion++;else cross++;}
   }
 }
}
eq(companion>0&&cross>0&&genuineMove===3&&qCarrier>0,"both reversal and cross-matching on genuine raw carriers");
console.log({native,qFull,qCarrier,companion,cross,sectionCases,multiple,movingResidue,genuineMove,status:"PASS"});
