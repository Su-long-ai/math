#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
function test(p,kap,C,rounds){
 const m=x=>(x%p+p)%p,div=(x,y)=>m(x*inv[m(y)]),f=x=>m(x*x*x+kap*x);
 const inv=Array(p).fill(0);for(let x=1;x<p;x++)for(let z=1;z<p;z++)if(m(x*z)===1){inv[x]=z;break;}
 const rt=Array.from({length:p},()=>[]),raw=Array.from({length:p},()=>[]);
 for(let i=0;i<p;i++){rt[m(i*i)].push(i);raw[f(i)].push(i);}
 function row(M,j,N,r){
   return [div(M+j,2),div(M-j,2),div(N+r,2),div(N-r,2)];
 }
 function feat(E){
   const [x,y,X,Y]=E;
   return {M:m(x+y),j:m(x-y),N:m(X+Y),r:m(X-Y)};
 }
 function score(E){const [x,y,X,Y]=E;return m(f(x)-f(y)-f(X)+f(Y));}
 function uScore(E){return m(f(E[0])-f(E[1]));}
 function valid(E){const {j,r}=feat(E);return j&&r&&m(j-r)&&uScore(E);}
 let seed=84739+p+kap+C;
 function pick(){seed=(Math.imul(1664525,seed)+1013904223)|0;return (seed>>>0)%p;}
 function random(){
   for(;;){
     const x=pick(),y=pick(),X=pick(),Ys=raw[m(C-f(x)+f(y)+f(X))];
     if(!Ys.length)continue;
     const E=[x,y,X,Ys[pick()%Ys.length]];if(valid(E))return E;
   }
 }
 function g1(E,mu,nu,rho){
   const [x,y,X,Y]=E,{M,N,j,r}=feat(E);
   const a=div(mu+1,2),b=div(mu-1,2),g=div(nu+rho,2),d=div(nu-rho,2);
   const P=m((g-a)*(d-b));if(!P)return null;
   const g0=div(a*b-g*d,P);
   assert.equal(P,div((nu-mu)**2-(rho-1)**2,4));
   assert.equal(g0,div(rho*rho-1,3*P));
   const num1=m(-a*y-b*x+g*Y+d*X);
   const den1=m((g-a)*(y-Y)+(d-b)*(x-X));
   const via=div(num1-g0*den1,P);
   const want=m((-mu-g0*(nu-mu))*M+(1+g0*(rho-1))*j+(nu+g0*(nu-mu))*N+(-rho-g0*(rho-1))*r);
   assert.equal(m(2*P*via),want);
   return {value:via,nonzero:m(g*g*g-a*a*a)!==0};
 }
 function low(E,v){
   const [x,y,X,Y]=E, {M,N,j,r}=feat(E), A=m(x-div(v,2)),B=m(y-div(v,2));
   const T=m(M-v),L=div(T*N-T*T-j*(j-r),2);
   const n1=m(X+Y),n0=m(A*B-X*Y),d1=m(A+B-X-Y),d2=m((A-X)*(B-Y));
   assert.equal(m(n1+d1),T);
   assert.equal(m(n0+d2-T*d1),L);
   return [T,L];
 }
 function H(E,T){
   const [x,y,X,Y]=E,[u,v,U,V]=T;
   const a=m(x-u),b=m(y-v),c=m(X-U),d=m(Y-V);
   const D=m((a-c)*(b-d));if(!D)return null;
   return div((f(x)-f(X)-f(u)+f(U))*m(a*b-c*d),D);
 }
 function look(rho){
   const ans=[];
   for(let k=1;k<p;k++){
     const s=m(rho*k), ms=rt[div(-k*k-4*kap,3)],ns=rt[div(-s*s-4*kap-div(4*C,s),3)];
     for(const M of ms)for(const N of ns)ans.push(row(M,k,N,s));
   }
   return ans;
 }
 const zeros=rt[div(-4*kap,3)],pureRoots=rt[div(-1,3)];
 const cache=Array(p);for(let rho=2;rho<p;rho++)cache[rho]=look(rho);
 let laurentTests=0,relativeFits=0,maxFibre=0,deepSources=0,maxCone=0,rootsVerified=0;
 for(let i=0;i<rounds;i++){
   const E=random(),e=feat(E);
   const rows=[random(),random()];
   let deep=0;
   for(let j=1;j<p;j++)for(let r=1;r<p;r++){
     if(j===r)continue;
     const N2=div(j*(3*e.M*e.M+j*j+4*kap)-4*C-r*(r*r+4*kap),3*r);
     for(const N of rt[N2]){
       const W=row(e.M,j,N,r);assert.equal(score(W),C);
       if(!valid(W)||W.every((x,i)=>x===E[i]))continue;
       if(kap===0){
          const L=low(E,0)[1],Lp=low(W,0)[1];
          if(L===Lp&&deep++<4)rows.push(W);
       } else if(zeros.every(v=>low(E,v)[1]===low(W,v)[1])&&deep++<4)rows.push(W);
     }
   }
   deepSources+=deep;
   for(const W of rows){
     const e2=feat(W),D=m(e.j*e2.r-e2.j*e.r);if(!D)continue;
     const small=kap===0?low(E,0)[0]!==low(W,0)[0]||low(E,0)[1]!==low(W,0)[1]:
       zeros.length>0&&zeros.some(v=>low(E,v)[0]!==low(W,v)[0]||low(E,v)[1]!==low(W,v)[1]);
     if(kap===0)for(const mu of pureRoots){
       let cones=0;
       for(let rho=2;rho<p;rho++){
         const same=g1(E,mu,m(mu*rho),rho,0),sameP=g1(W,mu,m(mu*rho),rho,0);
         const opp=g1(E,mu,m(-mu*rho),rho,0),oppP=g1(W,mu,m(-mu*rho),rho,0);
         laurentTests+=4;
         const dx=m(e2.j-e.j),dy=m(mu*(e2.N-e.N)),dz=m(e2.r-e.r),w=m(dz-dx);
         if(e2.M===e.M&&same.value===sameP.value){
           assert.equal(m(dz-rho*dx-dy),0);
           if(opp&&opp.value===oppP.value){
             assert.equal(m((rho*rho-1)*dx+2*(2-rho)*dy),0);
             assert.equal(m(3*dy*dy-4*w*dy+2*dx*w+w*w),0);cones++;
           }
         }
         if(!small&&!((same.nonzero&&same.value!==sameP.value)||(opp&&opp.nonzero&&opp.value!==oppP.value)))continue;
         const d1=m(e.j-e.r*rho),d2=m(e2.j-e2.r*rho);if(!d1||!d2)continue;
         const seen=new Map();
         for(const T of cache[rho]){
           const {M,j,N,r}=feat(T);if(M!==m(mu*j))continue;
           const h=H(E,T),h2=H(W,T);if(h===null||h2===null)continue;
           const z=m(h-h2);seen.set(z,(seen.get(z)||0)+1);
           assert.equal(score(T),C);assert.equal(uScore(T),0);
           rootsVerified++;
         }
         for(const size of seen.values()){assert.ok(size<=42);maxFibre=Math.max(maxFibre,size);}
         relativeFits++;
       }
       maxCone=Math.max(maxCone,cones);
     }
     if(kap!==0&&small){
       for(let rho=2;rho<p;rho++){
         const d1=m(e.j-e.r*rho),d2=m(e2.j-e2.r*rho);if(!d1||!d2)continue;
         const seen=new Map();
         for(const T of cache[rho]){
           const h=H(E,T),h2=H(W,T);if(h===null||h2===null)continue;
           const z=m(h-h2);seen.set(z,(seen.get(z)||0)+1);
           assert.equal(score(T),C);assert.equal(uScore(T),0);
           rootsVerified++;
         }
         for(const size of seen.values()){assert.ok(size<=42);maxFibre=Math.max(maxFibre,size);}
         relativeFits++;
       }
     }
   }
 }
 return {p,kap,C,laurentTests,relativeFits,maxFibre,deepSources,maxCone,rootsVerified};
}
const tests=[[19,0,5,8],[31,0,3,8],[61,0,19,8],[79,0,23,8],[17,12,3,8],[43,10,13,8],[67,16,7,8]];
console.log(JSON.stringify(tests.map(a=>test(...a))));
