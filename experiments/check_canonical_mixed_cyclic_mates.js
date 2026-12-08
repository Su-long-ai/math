'use strict';
// Run: node experiments/check_canonical_mixed_cyclic_mates.js
(function(out){
 const chk=(p,m)=>{if(!p)throw Error(m);};
 const f=(x,A,B,D)=>A*x**3n+B*x*x+D*x;
 const disc=(g,A,B,D)=>B*B*D*D-4n*A*D**3n+4n*B**3n*g-27n*A*A*g*g-18n*A*B*D*g;
 const qdisc=(u,A,B,D)=>-3n*A*A*u*u-2n*A*B*u+B*B-4n*A*D;
 let identities=0;
 for(const A of [1n,2n,7n])for(const B of [-3n,0n,4n])for(const D of [-7n,0n,3n])for(let z=-15n;z<=15n;++z){
   const q=qdisc(z,A,B,D),df=3n*A*z*z+2n*B*z+D;
   chk(disc(f(z,A,B,D),A,B,D)===df*df*q,'whole minus quotient discriminant');
   chk((3n*A*z+B)**2n+3n*q===4n*(B*B-3n*A*D),'fixed norm identity');
   ++identities;
 }
 // f(x)=x³-7x, common true head and C, four genuinely different lower rows,
 // all true mate quotient discriminants in the same nontrivial class -5.
 const roots=[[70,4,33,20],[70,6,57,54],[70,26,22,3],[70,44,19,40]].map(r=>r.map(BigInt));
 const z=[2n,4n,20n,34n];const f0=x=>f(x,1n,0n,-7n);
 const a=70n,C=314628n,ds=-5n;
 for(let i=0;i<roots.length;++i){
   const [x,u,X,Y]=roots[i];
   chk(new Set(roots[i]).size===4&&x===a&&f0(x)-f0(u)-f0(X)+f0(Y)===C,'same true level');
   chk(qdisc(u,1n,0n,-7n)===ds*z[i]*z[i],'genuine shared class');
   chk((3n*u)**2n+3n*ds*z[i]*z[i]===84n,'genuine constant Pell norm');
 }
 // A bounded-degree genuine positive-genus carrier through these points can
 // be built as A(G)+B(G) biquadratic: rho=sqrt(A)+sqrt(B), interpolate B.
 // Check one good reduction of B (cubic, simple roots) and branch disjointness.
 const p=1009,mod=x=>((x%p)+p)%p,mul=(a,b)=>{
   let c=Array(a.length+b.length-1).fill(0);
   for(let i=0;i<a.length;++i)for(let j=0;j<b.length;++j)c[i+j]=mod(c[i+j]+a[i]*b[j]);
   return c;
 };
 const pow=(x,n)=>{let o=1;while(n){if(n&1)o=mod(o*x);x=mod(x*x);n>>=1;}return o;};
 const inv=x=>{chk(mod(x)!==0,'finite nonzero denominator');return pow(mod(x),p-2);};
 const v=x=>mod(Number(x%BigInt(p)));
 const evalp=(a,x)=>a.reduceRight((s,c)=>mod(s*x+c),0);
 const trim=a=>{while(a.length&&!a.at(-1))a.pop();return a;};
 const rem=(a,b)=>{a=a.slice();while(a.length>=b.length){let t=a.length-b.length,c=mod(a.at(-1)*inv(b.at(-1)));for(let j=0;j<b.length;++j)a[t+j]=mod(a[t+j]-b[j]*c);trim(a);}return a;};
 const pgcd=(a,b)=>{a=trim(a.slice());b=trim(b.slice());while(b.length)[a,b]=[b,rem(a,b)];return a;};
 const G=roots.map(([x,u])=>v(f0(x)-f0(u)));
 const Y=roots.map(([x,u,X,Y],i)=>mod(v(X-Y)*inv(v(x-u))-v((3n*u*u-7n)*z[i])));
 const B=Array(4).fill(0);
 for(let i=0;i<4;++i){
   let t=[1];for(let j=0;j<4;++j)if(j!==i)t=mul(t,[mod(-G[j]),1]).map(c=>mod(c*inv(G[i]-G[j])));
   for(let j=0;j<4;++j)B[j]=mod(B[j]+Y[i]*Y[i]*t[j]);
 }
 for(let i=0;i<4;++i)chk(evalp(B,G[i])===mod(Y[i]*Y[i]),'actual ordinate interpolation');
 const c=v(f0(a)),A=[mod((1372-27*c*c)*inv(-5)),mod(54*c*inv(-5)),mod(-27*inv(-5))];
 chk(B[3]!==0 && pgcd(B,[B[1],mod(2*B[2]),mod(3*B[3])]).length===1,'B grade and simple poles');
 chk(pgcd(A,[A[1],mod(2*A[2])]).length===1&&pgcd(A,B).length===1,'disjoint branch roots');
 for(let i=0;i<4;++i)chk(evalp(A,G[i])===pow(v((3n*roots[i][1]**2n-7n)*z[i]),2),'same actual branch ');
 // Pure order-3 torsor fixture: true u=3 on the unramified genus-1 cover
 // with virtual other coordinate v=4.  rho is the actual 6/7.
 const u=3n,w=4n,j=7n,r=6n,g=10n**3n-u**3n;
 chk(w**3n-u**3n===37n && 14n*r===j*u*w && g-(8n**3n-2n**3n)===469n,'pure actual row on Fermat cover');
 out(JSON.stringify({result:'PASS',identities,nonpureTrueRows:roots.length,genus3WitnessGoodPrime:p,pureTrueRows:1}));
})(typeof text==="function"?text:console.log);
