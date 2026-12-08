'use strict';
// Run: node experiments/check_mixed_split_upper_squareclass.js
(function(out){
 const check=(p,m)=>{if(!p)throw Error(m);};
 const mod=(x,p)=>((x%p)+p)%p,f=(x,k)=>x*x*x+k*x;
 const sf=x=>{let d=x<0?-1:1;x=Math.abs(x);for(let p=2;p*p<=x;++p){let n=0;while(x%p===0){x/=p;n^=1;}if(n)d*=p;}return d*x;};
 const ir=(b,G,c,p)=>Array.from({length:p},(_,x)=>mod(x*x*x-3*b*x*x+(3*b*b+c)*x-G,p)).every(x=>x!==0);
 let n=0;
 // The exact nonpure affine-in-k family, one of whose members has an
 // actually compatible integer target with an original live prime 37 and
 // second mixed-singular prime 521. Every family member here has a
 // virtual characteristic-zero lower pair; irreducibility is checked.
 const t0=[];
 for(let r=1;r<=200;++r){
   const N=261*r*r-191100,j=2*r,b=32,c=-735;
   for(let h=1;h*h<=Math.abs(N);++h)if(N%h===0)for(const d of [h,-h,N/h,-N/h]){
     const e=N/d,u=(d+e)/2,m=(e-d)/28;
     if(!Number.isInteger(u)||mod(u-r,2)||!Number.isInteger(m)||m%2)continue;
     const [a,y,A,Y]=[(m+j)/2,(m-j)/2,(u+r)/2,(u-r)/2];
     if([a,y,A,Y].some(x=>x<=16||x===b||x>10000)||new Set([a,y,A,Y]).size!==4)continue;
     const G=f(a,c)-f(y,c),L=f(A,c)-f(Y,c),C=G-L,Q=G/j;
     check(L===98*G && C!==0 && Number.isInteger(Q),'actual nonpure norm fixture');
     const p=[7,11,13,17,19,23,29,31,37,41,43].find(p=>ir(b,G,c,p));if(!p)continue;
     check(3*(-196)*8===-3*b*49 && (3*(-196)**2+c)===(3*b*b+c)*49,'exact split identity in cubic field');
     const dQ=sf(Q);check((6*C)%dQ===0,'upper squareclass supported on true level');
     const z=Math.sqrt(Q/dQ);check(Number.isInteger(z)&&(2*y+a)**2-4*dQ*z*z===-3*a*a-4*c,'same original Pell input');
     if(a===70&&y===64&&A===914&&Y===911){
       const [v,U,V]=[295,1094,1099],k=b-v,s=U-V,t=G-f(b,c)+f(v,c);
       check(f(b,c)-f(v,c)-f(U,c)+f(V,c)===C && t%521===0 && t%37===0, 'full true witness');
       check((j*k-r*s)%521===0 && (j*k-r*s)%37!==0,'separate mixed mark and old live mark');
       t0.push({C,Q,d:dQ,p,old:37,fresh:521});
     }
     ++n;
   }
 }
 check(t0.length>=1,'named physical witness found');
 // A true single-guard modular collision where arithmetic splitting is
 // excluded by the new prime-ideal obstruction. At the unramified p=13
 // root k=0 mod13, the actual lift has v_13(k)=1; j=38 is a unit.
 const a=46,y=8,A=48,Y=24,b=150,v=128,U=131,V=99,c=0;
 const j=a-y,r=A-Y,k=b-v,s=U-V,G=f(a,c)-f(y,c),L=f(A,c)-f(Y,c),
       C=G-L,t=G-f(b,c)+f(v,c),P=13;
 check(f(b,c)-f(v,c)-f(U,c)+f(V,c)===C && C===56,'true second fixture level');
 check(t%17===0&&(j*k-r*s)%17===0 && t%167===0 && (j*k-r*s)%167!==0,'genuine local mixed despite nonsplit');
 const testp=[7,11,13,19,23,29,31,37,41,43].find(p=>ir(b,G,c,p));check(!!testp,'irreducible arithmetic cubic in negative fixture');
 check(G%P===0 && G%(P*P)!==0 && (3*b*b+c)%P!==0 && (j*r*L)%P!==0,'simple valuation-one prime ideal obstruction');
 check(sf(G/j)===13 && C%13!==0,'true integer squareclass obstruction');
 out(JSON.stringify({result:'PASS',physicalSourceSplits:n,actualSourceTarget:t0[0],localButArithmeticNonsplit:{testp,obstructionPrime:P,C,t,fresh:17,old:167}}));
})(typeof text==="function"?text:console.log);
