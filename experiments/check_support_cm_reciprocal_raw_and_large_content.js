#!/usr/bin/env node
"use strict";
const ok=(b,msg)=>{if(!b)throw Error(msg);};
const abs=x=>x<0n?-x:x;
const mod=(x,p)=>(x%p+p)%p;
function row(X,k) {
 const [a,b,c,d]=X,h=a+b,w=c+d;
 const Q=a*a-a*b+b*b+k,R=c*c-c*d+d*d+k,s=h*Q+w*R,N=-w*Q-h*R;
 return {X,s,N,l:h+w};
}
let fixtures=0, normChecks=0;
function exact(A,B){
 const s=A.s,x=A.N,y=B.N;
 ok(s===B.s&&s&&x!==y,"same nonzero actual scalar");
 const d=x-y,S=x+y,P=x*y;
 for(const a of [-5n,-1n,0n,1n,3n])for(const b of [-2n,1n,3n]){
  const u=s+a*x,v=s+a*y;if(!u||!v)continue;
  const D1=s*S+2n*a*P,D2=(b*b-a*a)*P-a*s*S-s*s;
  ok(b*D1===b*x*v+b*y*u&&D2===b*b*x*y-u*v&&b*s*d===b*x*v-b*y*u,"exact abscissa sums/products/difference");
  const C=a*a+b*b,K=D2+a*D1,H=C*D1-2n*a*K,W=C*s*d,L=-4n*a*H-4n*C*K;
  ok(C*P===K+s*s&&C*s*S===H-2n*a*s*s,"Gaussian input sums/products");
  ok(W*W===H*H+L*s*s-4n*b*b*s**4n,"actual quartic discriminant");
  ok((8n*b*b*s*s-L)**2n+16n*b*b*W*W===L*L+16n*b*b*H*H,"positive norm restoration");
  normChecks++;
 }
}
const bpower=(p,F)=>new Set(F.flatMap(x=>[mod(x,p),mod(-x,p)]));
for(const p0 of [137,149,167,173,179,191,197,227,239,251,257,263,269,281,293]){
 const p=BigInt(p0), a=10n*p+1n,b=-40n*p+1n,D=a+4n*b,H=-D;
 let done=false;
 for(let m=0n;m<p&&!done;m++)for(let n=0n;n<p&&!done;n++){
  if(mod(2n+3n*(m*m+n*n),p))continue;
  const M=(a-4n*b)*m-4n*b*n,N=4n*a*m+(a-4n*b)*n;
  const first=[H*(a+m),H*(a-m),H*(b+n),H*(b-n)];
  const second=[H*a-M,H*a+M,H*b-N,H*b+N];
  const V=[...first,...second];
  if(bpower(p,V).size!==16||V.some(x=>mod(x,p)===0n))continue;
  ok(first[0]>0n&&first[1]>0n&&first[2]<0n&&first[3]<0n&&second[0]>0n&&second[1]>0n&&second[2]<0n&&second[3]<0n,"physical signs on both real shores");
  ok(a*M*M+b*N*N===D*D*(a*m*m+b*n*n),"true rational isometry before clearing");
  const E=row(first,0n),F=row(second,0n);
  ok(E.s<0n&&E.s===F.s&&E.s%p===0n&&E.N%p===0n&&F.N%p===0n&&E.l%p&&F.l%p,"persistent one-trace content at both original shores");
  ok(bpower(p,V.map(x=>x**3n)).size===16,"no signed score aliases in any re-pairing");
  const Mx=V.map(abs).reduce((x,y)=>x>y?x:y,0n);
  ok(Mx>p*p&&Mx<15000n*p*p,"height of actual integer construction");
  exact(E,F);fixtures++;done=true;
 }
 ok(done,"actual root-scale witness at "+p);
}
exact(row([1n,5n,-2n,-7n],2n),row([10n,23n,-14n,-22n],2n));
ok(fixtures>=10&&normChecks>=160,"coverage");
console.log("PASS "+fixtures+" actual root-scale pure content obstructions and "+normChecks+" reciprocal raw-Numerator exact norm receipts across pure/nonpure octets");
