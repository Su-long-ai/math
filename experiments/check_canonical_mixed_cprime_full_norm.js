'use strict';
// Run: node experiments/check_canonical_mixed_cprime_full_norm.js
(function(out){
 const a=(b,m)=>{if(!b)throw Error(m);};
 const abs=x=>x<0n?-x:x;
 const gcd=(x,y)=>{x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x;};
 const F=(x,p)=>p[0]*x**3n+p[1]*x*x+p[2]*x+p[3];
 const det=M=>{
   M=M.map(r=>r.slice());
   let last=1n,sgn=1n;
   for(let i=0;i<M.length-1;++i){
     let k=i;while(k<M.length&&!M[k][i])++k;
     if(k===M.length)return 0n;
     if(k!==i){[M[i],M[k]]=[M[k],M[i]];sgn=-sgn;}
     const pivot=M[i][i];
     for(let j=i+1;j<M.length;++j)for(let h=i+1;h<M.length;++h){
       const q=M[j][h]*pivot-M[j][i]*M[i][h];
       a(q%last===0n,'integral Bareiss division');
       M[j][h]=q/last;
     }
     for(let j=i+1;j<M.length;++j)M[j][i]=0n;
     last=pivot;
   }
   return sgn*M[M.length-1][M.length-1];
 };
 const norm=(p,E,b)=>{
   const [x,y,X,Y]=E,j=x-y,r=X-Y;
   const a=F(x,p)-F(y,p),d=F(X,p)-F(Y,p),c=F(x,p)-F(X,p);
   const h=[a,c,c+d],lambda=[-j,-r,r],powers=[1,3,9];
   const M=Array.from({length:27},()=>Array(27).fill(0n));
   for(let i=0;i<27;++i){
     M[i][i]+=p[0]*j*b;
     for(let k=0;k<3;++k){
       const step=powers[k],e=Math.floor(i/step)%3;
       if(e<2)M[i+step][i]+=lambda[k]*p[0];
       else{
         M[i-2*step][i]+=lambda[k]*(F(b,p)-h[k]-p[3]);
         M[i-step][i]-=lambda[k]*p[2];
         M[i][i]-=lambda[k]*p[1];
       }
     }
   }
   return det(M);
 };
 const cases=[
   [[1,0,0,0],[6,10,23,22],[7,3,14,5],25,11],
   [[1,0,0,0],[1,2,16,6],[9,18,8,12],49,13],
   [[1,0,1,0],[2,8,18,7],[3,15,22,20],25,19],
   [[1,0,-7,0],[3,16,20,11],[10,22,19,18],49,19],
   [[2,6,6,2],[5,9,22,21],[6,2,13,4],25,11],
 ];
 const vals=[];
 for(const [p0,E0,T0,m0,pold0] of cases){
   const p=p0.map(BigInt),E=E0.map(BigInt),T=T0.map(BigInt),m=BigInt(m0),pold=BigInt(pold0);
   const [x,y,X,Y]=E,[b,v,U,V]=T;
   const j=x-y,r=X-Y,k=b-v,s=U-V;
   const first=F(x,p)-F(y,p),second=F(X,p)-F(Y,p),g=F(b,p)-F(v,p),h=F(U,p)-F(V,p);
   const t=first-g,C=first-second,K=j*k-r*s,Cp=F(x,p)-F(X,p)-F(b,p)+F(U,p);
   a(new Set([...E,...T]).size===8&& C===g-h && C!==0n,'genuine physical octet');
   a(t!==0n && K!==0n && Cp!==0n && gcd(m,j*r*k*s*p[0])===1n,'nonzero live true inputs');
   a(t%m===0n && K%m===0n && Cp%m===0n,'full prime-square marks');
   a(t%pold===0n && K%pold!==0n && Cp%pold!==0n && m%pold!==0n,'separate actual old prime');
   const ans=norm(p,E,b);
   a(ans!==0n && ans%m===0n,'nonzero arithmetic norm at marked head');
   let cover=0;for(let B=-4n;B<=4n;++B)cover+=Number(norm(p,E,B)!==0n);
   a(cover>0,'at least one witness of nonzero polynomial');
   vals.push({t:String(t),K:String(K),Cp:String(Cp),m:String(m),pold:String(pold),normDigits:String(abs(ans)).length,nonzeroHeads:cover});
 }
 out(JSON.stringify({result:'PASS',physicalCases:cases.length,vals}));
})(typeof text==="function"?text:console.log);
