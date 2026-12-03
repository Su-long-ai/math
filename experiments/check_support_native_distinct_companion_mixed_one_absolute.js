"use strict";
const check=(v,m)=>{if(!v)throw Error(m);};
function one(q){
 const mod=x=>(x%q+q)%q,F=x=>[mod(x),0],zero=[0,0],one=F(1),omega=[0,1];
 const I=Array(q).fill(0);I[1]=1;for(let j=2;j<q;j++)I[j]=mod(-Math.floor(q/j)*I[q%j]);
 const plus=(x,y)=>[mod(x[0]+y[0]),mod(x[1]+y[1])],neg=x=>[mod(-x[0]),mod(-x[1])],sub=(x,y)=>plus(x,neg(y)),is0=x=>x[0]===0&&x[1]===0;
 const times=(x,y)=>[mod(x[0]*y[0]-x[1]*y[1]),mod(x[0]*y[1]+x[1]*y[0]-x[1]*y[1])];
 const conj=x=>[mod(x[0]-x[1]),mod(-x[1])],norm=x=>times(x,conj(x));
 const inv=x=>{const c=conj(x),N=norm(x);check(N[0]&&!N[1],"unit");return times(c,F(I[N[0]]));};
 const div=(x,y)=>times(x,inv(y)),eq=(x,y)=>is0(sub(x,y)),A2=times(omega,omega),j1=F(1),j2=F(2);
 let fieldUnits=0,bad=0,roots=0,covered=0,slopes=0;
 for(const u of [omega,A2]){
   const up=times(u,u);
   for(let k=1;k<q;k++){
     const lambda=div(sub(u,times(F(k),up)),sub(times(F(k),u),up));
     check(eq(norm(lambda),one),"base multiplier gives norm-one cofactor");fieldUnits++;
   }
 }
 for(let b=1;b<q;b++){
   const r=div(F(b),times(omega,sub(A2,omega)));
   if(eq(norm(r),one)){bad++;check(mod(b*b)===3,"square-3 exception");}
 }
 for(let scale=1;scale<q;scale++)for(const A of [omega,A2]){
   const j1=F(scale);if([2*scale+2, 2*scale+6, 2*scale-6, scale+6].some(x=>!mod(x)))continue;
   const AA=times(A,A),B=div(times(j1,sub(one,A)),F(3));
   for(let m=1;m<q;m++){
     const M=F(m),R=div(plus(times(times(F(2),j2),sub(M,one)),times(times(F(2),M),B)),sub(one,times(M,A)));
     const Rp=plus(times(A,R),times(F(2),B));
     if([R,Rp].some(v=>eq(v,j2)||eq(v,neg(times(F(2),j2)))))continue;
     const k=plus(times(times(F(2),j1),sub(AA,one)),times(times(F(3),j2),sub(div(times(AA,Rp),sub(Rp,j2)),div(R,sub(R,j2)))));
     if(m===1)check(!is0(k),"nonidentical finite-gap multiplier polynomial");
     if(is0(k)){
       const t=div(times(F(2),j1),times(F(3),j2))[0];
       check(m===q-1&&mod(3*t**3+15*t*t+32*t+16)===0,"ordinary mixed gap only at paid source flag");roots++;
     }
     covered++;
   }
 }
 const h=x=>plus(plus(one,x),times(x,x));
 for(const A of [omega,A2])for(let r=0;r<q;r++)for(let b=0;b<q;b++){
   const z=[r,b]; if(is0(z))continue;
   const xx=times(z,z);if(xx[1]||xx[0]===1)continue;
   const w=times(A,z),wp=times(times(A,A),z);
   const den=times(h(w),sub(one,wp)),num=times(A,times(h(wp),sub(one,w)));
   if(is0(den)||is0(num))continue;
   const M=div(num,den);
   if(!M[1]&&M[0]!==1){
    const c=xx[0];
    check(z[1] ? c===q-1 : (M[0]===q-1&&mod(c*c-14*c+1)===0),"specific direct phase source flags");
   }
   slopes++;
 }
 for(const A of [omega,A2])for(let c=1;c<q;c++){
   if(c===1)continue;
   const w=times(times(A,A),F(c)),wp=times(A,F(c)),den=times(h(w),sub(one,wp)),num=times(h(wp),sub(one,w));
   if(is0(den)||is0(num))continue;
   const M=div(num,den);
   if(!M[1]&&M[0]!==1)check(M[0]===q-1&&mod(c*c-2*c-2)===0,"specific reciprocal phase source flags");
   slopes++;
 }
 return {q,fieldUnits,bad,roots,covered,slopes};
}
function run(){return [17,23,29,41,47,59,71,83].map(one);}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));
