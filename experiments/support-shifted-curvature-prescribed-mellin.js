'use strict';
const ok=(z,m)=>{if(!z)throw Error(m);}, f=x=>x**3n, M=(x,q)=>(x%q+q)%q;
function inv(a,q){let b=q,x=1n,y=0n;a=M(a,q);while(b){const u=a/b;[a,b]=[b,a-u*b];[x,y]=[y,x-u*y];}ok(a===1n,'unit');return M(x,q);}
const R=(x,y,q)=>M(x*inv(y,q),q);
const d=([x,y])=>x-y,g=([x,y])=>f(x)-f(y),Q0=(x,y)=>x*x+x*y+y*y;
function parts([x,y],[u,v]){const j=x-y,r=u-v;return [f(u)-f(x),j*Q0(u,v)-r*Q0(x,y),(u-x)*Q0(v,y)-(v-y)*Q0(u,x)];}
const E=[[59n,12n],[362n,148n]],F=[[31n,355n],[129n,142n]],p=30029n,q=137n,a=5n,L=4n;
const raw=E.flat().concat(F.flat()),t=g(E[0])-g(E[1]),[j,k,r,s]=[...E,...F].map(d),m=j-k,mp=r-s,S=j+r;
for(const p0 of[p,q])for(let u=2n;u*u<=p0;u++)ok(p0%u!==0n,'actual prime');
ok(t===-43992485n&&t===g(F[0])-g(F[1])&&M(t,p)===0n&&M(t,q)!==0n,'exact true t and distinct prime roles');
ok(new Set(raw).size===8&&raw.every(x=>x>0n),'all positive roots distinct');
for(const p0 of[p,q])for(const h of(p0===p?[x=>x,f]:[x=>x]))
 ok(new Set(raw.flatMap(x=>[M(h(x),p0),M(-h(x),p0)])).size===16,'real native score or raw separation');
ok([j,k,r,s,m,mp,m-mp,j-r,k-s,j-a,r-a].every(x=>M(x,q)!==0n),'distinct original ordinary tags and live poles');
ok(R(g(E[0]),(j-a)**2n,q)===L&&R(g(F[0]),(r-a)**2n,q)===L&&g(E[0])*(r-a)**2n!==g(F[0])*(j-a)**2n,'common real K residue, different exact K');
const phases=[parts(E[0],F[0]),parts(E[1],F[1]),parts(E[0],E[1]),parts(F[0],F[1])];
for(const P of phases)for(const p0 of[p,q])ok(P.every(x=>M(x,p0)!==0n),'all literal local U,N,D factors units');
const H0=M((g(E[0])-g(F[0]))*(R(r,j-r,q)+R(k,k-s,q)),q);
const H1=M(L*(j+r-2n*a)*(r+R((j-m)*(j-r),j-r-(m-mp),q)),q);
ok(H0===H1,'true different-m horizontal formula');
const VV=phases.map(([u,n,d])=>R(u*n,d,q)),V=R(VV[0]*VV[1],VV[2]*VV[3],q);
const An=x=>4n*L*(x-a)**2n-x**3n, Bn=(x,b)=>4n*(L*(x-a)**2n-t)-(x-b)**3n;
for(const b of[m,mp])ok([An(b),Bn(0n,b),Bn(b,b)].every(x=>M(x,q)!==0n),'actual midpoint cross-pole gates');
ok([S,S-m,An(S),Bn(S,m)].every(x=>M(x,q)!==0n),'S outside source odd support implies true rank at least 3');
const mids=([x,y])=>x+y;
for(const [pair,z,b] of [[E,j,m],[F,r,mp]]){
 ok(R(An(z),3n*z,q)===M(mids(pair[0])**2n,q)&&R(Bn(z,b),3n*(z-b),q)===M(mids(pair[1])**2n,q),'true four midpoint squares');
}

ok(M(k+s,q)!==0n,'real second alias removed');
const unit=(p,x)=>((x%p)+p)%p;
let slices=0,injective=0,degenerate=0,verifiedWeights=0;
for(const p0 of [11,13,17,23,29,31,37,43,59]){
 const mod=x=>unit(p0,x),inv=Array.from({length:p0},(_,x)=>{if(!x)return 0;for(let y=1;y<p0;y++)if(mod(x*y)===1)return y;});
 const square=x=>mod(x*x),hscore=(x,y)=>mod(x*x*x-y*y*y);
 const gens=Array.from({length:p0-1},(_,i)=>i+1).map(g=>{
   const logs=new Array(p0).fill(-1);let x=1;for(let i=0;i<p0-1;i++){if(logs[x]>=0)break;logs[x]=i;x=mod(x*g);}
   return logs;
 }).find(l=>l.slice(1).every(x=>x>=0));ok(gens,'primitive character chart');
 let seed=822133+p0;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%p0;};
 for(let tt=0;tt<640;tt++){
   const m=rand()||1,mp=(tt%7===0?m:rand())||1,S=tt%11===0?mod(m+mp):rand(),a0=rand()||1,A=rand()||1;
   if(mod(S-2*a0)===0)continue;
   const states=[];
   for(let j=1;j<p0;j++){
     const r=mod(S-j),k=mod(j-m),s=mod(r-mp);
     if(!r||!k||!s||j===r||k===s||j===a0||r===a0)continue;
     const d0=mod(A*(square(j-a0)-square(r-a0)));
     const H=mod(d0*(r*inv[mod(j-r)]+k*inv[mod(k-s)]));
     const predicted=mod(A*(S-2*a0)*((2*S-m-mp)*j-S*S+mp*S)*inv[mod(2*j-S-m+mp)]);
     ok(H===predicted,'old H equals exact fixed-slice Mobius');
     states.push([j,H,1+mod(j*(m+1)+mp),1+mod(j+2*A)%(p0-1)]);
   }
   if(states.length<2)continue;
   ++slices;
   const reg=mod((m-mp)*(m+mp-S))!==0;
   if(!reg){ok(new Set(states.map(x=>x[1])).size===1,'two exact constant cases');degenerate++;continue;}
   ++injective;
   ok(new Set(states.map(x=>x[1])).size===states.length,'nondegenerate H injective in j');
   if(tt%8)continue;
   // Artificial nonnegative weights and arbitrary primitive unit phases only test the exact Parseval.
   let exact=states.reduce((z,v)=>z+v[2]*v[2],0),calc=0;
   for(let xi=0;xi<p0;xi++){
     let re=0,im=0;for(const [j,h,b,v] of states){const a=2*Math.PI*(xi*h/p0+gens[v]/(p0-1));re+=b*Math.cos(a);im+=b*Math.sin(a);}
     calc+=(re*re+im*im)/p0;
   }
   ok(Math.abs(calc-exact)<1e-8*Math.max(1,exact),'fixed primitive chi additive Parseval');verifiedWeights++;
 }
}
let exactDivisorTests=0,resonant=[];
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
for(const a0 of [1n,2n,5n,-1n])for(let x=1n;x<=19n;x++)for(let y=1n;y<=17n;y++){
 const j=x-y;if(j===0n||j===a0)continue;
 const G=f(x)-f(y),den=(j-a0)**2n,A=G/gcd(G,den),B=den/gcd(G,den);
 for(let u=1n;u<=19n;u++)for(let v=1n;v<=16n;v++){
   const k=u-v;if(!k)continue;const t=G-(f(u)-f(v));if(!t)continue;
   const m=j-k,Gu=z=>t+f(u)-f(u-z);
   const C0=z=>A*(z-m-1n);
   ok((B*Gu(k)+C0(m))===A*((j-a0)**2n-1n),'actual rational graph through the integer record');
   ok([a0*a0*Gu(-m),a0*a0*C0(m)].every(h=>h%j===0n),'exact resultant input congruences');
   const res=(a0*a0*A)**3n*(a0*a0*Gu(-(m+1n)));
   ok(res%j===0n,'a^2-scaled true polynomial resultant divisible by j');exactDivisorTests++;
   if(A*(m-a0)**2n===B*t){
     const d=gcd(j-a0,m-a0),U=(j-a0)/d,V=(m-a0)/d;
     ok(t%(V*V)===0n&&G===(t/(V*V))*U*U&&(a0*a0*t/(V*V))%j===0n,'resonance exact decoder');
     if(new Set([x,y,u,v].map(String)).size===4&&resonant.length<5)resonant.push([a0,j,k,t,x,y,u,v].map(String));
   }
 }
}
ok(injective>3000&&degenerate>600&&verifiedWeights>300&&exactDivisorTests>100000,'finite exercised sectors');
if(require.main===module)process.stdout.write(JSON.stringify({q:String(q),p:String(p),t:String(t),H:String(H0),V:String(V),
 slices,injective,degenerate,verifiedWeights,exactDivisorTests,realPrivateResonances:resonant})+'\n');
