'use strict';
// Run: node experiments/check_mixed_full_wreath_packets.js
(function(out){
 const okay=(x,m)=>{if(!x)throw Error(m);};
 const abs=x=>x<0n?-x:x, vp=(x,p)=>{let e=0;while(x%p===0n){++e;x/=p;}return e;};
 const prime=p=>{for(let z=2n;z*z<=p;++z)if(p%z===0n)return false;return p>1n;};
 const det=M=>M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
 const fixtures=[
   {kap:0n,E:[[46,96,120,136],[46,8,48,24]],F:[150,146,86,72],upper:[43,67],lower:[31,13],irr:[7,31]},
   {kap:-7n,E:[[11,5,23,25],[11,19,27,31]],F:[9,3,4,16],upper:[17,63576551],lower:[97,19],irr:[5,5]},
 ];
 const result=[];
 for(const {kap,E,F,upper,lower,irr} of fixtures){
   const f=x=>x**3n+kap*x,[b,v,U,V]=F.map(BigInt),Gf=f(b)-f(v),C=Gf-f(U)+f(V),
         discriminant=T=>-4n*kap**3n-27n*T*T;
   const source=E.map((S,i)=>{
      const [a,y,A,Y]=S.map(BigInt),j=a-y,r=A-Y,G=f(a)-f(y),L=f(A)-f(Y),Q=G/j,T=f(b)-G;
      okay(C===G-L&&C!==0n&&new Set([...S,...F]).size===8,'original compatible star');
      for(let z=0n;z<BigInt(irr[i]);++z)
        okay((z**3n-3n*b*z*z+(3n*b*b+kap)*z-G)%BigInt(irr[i])!==0n,'upper irreducible');
      const N=(B)=>{
         const c=3n*B*B+kap,bs=3n*B;
         const R=[4n*L*r**3n-j**3n*G,j**3n*c-4n*kap*j*r*r,-(j**3n)*bs];
         const step=([u,v,w])=>[w*G,u-w*c,v+w*bs];
         return det([R,step(R),step(step(R))].map((x,i,A)=>A.map(y=>y[i])));
      };
      const D=discriminant(T),RN=N(b);
      let lead=0n; // sixth forward difference of degree ≤6, divided by 6!
      for(let k=0;k<=6;++k)lead+=BigInt([1,-6,15,-20,15,-6,1][k])*N(BigInt(k));
      okay(lead===720n*108n*L*r**3n*j**6n,'uniform top coefficient of the actual integer norm');
      return {a,y,j,r,G,L,Q,T,D,RN,lag:G-Gf};
   });
   const Ures=[],Lres=[];
   for(let i=0;i<2;++i){
      const s=source[i],other=source[1-i],up=BigInt(upper[i]),lo=BigInt(lower[i]);
      okay(prime(up)&&prime(lo)&&[up,lo].every(p=>p>3n),'honest actual rational prime names');
      okay(s.lag%up!==0n&&s.lag%lo!==0n,'both packets entirely off the present true lag');
      if(kap===0n){
          okay(vp(s.T,up)%3!==0&&other.T%up!==0n&&v%up!==0n,'private cube ramification in upper cover');
      }else{
          okay(vp(s.D,up)%2===1&&other.D%up!==0n&&discriminant(f(v))%up!==0n,'private transposition inertia');
      }
      okay(vp(s.Q,lo)%2===1&&s.j%lo!==0n&&s.r%lo!==0n&&s.D%lo!==0n&&s.RN%lo!==0n,'exact singleton odd W branch');
      okay((other.j*other.r*other.G*other.D*other.RN)%lo!==0n,'all other upper/lower fields unramified at lower packet');
      Ures.push({p:Number(up),valuation:kap===0n?vp(s.T,up):vp(s.D,up)});
      Lres.push({p:Number(lo),valuation:-vp(s.G,lo)});
   }
   result.push({kappa:String(kap),C:String(C),upper:Ures,lower:Lres});
 }
 out(JSON.stringify({result:'PASS',fixtures:result}));
})(typeof text==="function"?text:console.log);
