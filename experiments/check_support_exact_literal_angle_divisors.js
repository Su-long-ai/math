// node experiments/check_support_exact_literal_angle_divisors.js
"use strict";
const ok=(x,m)=>{if(!x)throw Error(m);};
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){const z=x%y;x=y;y=z;}return x;}
function squarefree(n){
 let d=1n,a=1n;
 for(let p=2n;p*p<=n;p++){let e=0;while(n%p===0n){n/=p;e++;}if(e%2)d*=p;for(let i=1;i<e;i+=2)a*=p;}
 if(n>1n)d*=n;
 return [d,a];
}
function integer([x,y,u,v]){
 [x,y,u,v]=[x,y,u,v].map(BigInt);
 const j=x-y,z=u-v,A=u-x,B=v-y,r=A+B;
 const aa=-A*B*(j+z),bb=j*z*r;
 if(!aa||!bb)return null;
 const g=gcd(aa,bb),L=bb>0n?aa/g:-aa/g,M=abs(bb)/g;
 const W=abs(M*(z+j)*r+2n*L*j*z),C0=M*(z*z-j*j);
 const P=W+C0,Q=W-C0;
 ok(P>0n&&Q>0n&&P*Q===(2n*L*j*z)**2n,"positive square product");
 const [d,a]=squarefree(P),[d2,b]=squarefree(Q);
 ok(d===d2&&a*a*d===P&&b*b*d===Q&&gcd(d,2n*L*M*j)===d,"same square-free part and fixed divisor support");
 const C=M*d*d,E=2n*d*L*L*j*j,K=4n*d*d*L*L*j**4n*(M*M-L*L);
 ok((C*a*a+E)*(C*b*b-E)===K,"exact terminal divisor factorization");
 ok(d*a*b===abs(2n*L*j*z),"exact unsigned target gap");
 if(abs(L)===M){
  const eps=L/M;
  const cross=r===-eps*(z+j);
  ok(cross||r*(z+j)===eps*(z-j)**2n,"both exceptional solutions");
  if(cross)ok(eps===1n?u===y:v===x,"exceptional affine line necessarily actual repeated roots");
  else ok(4n*j*j%(z+j)===0n,"genuine exceptional rational branch terminal divisor");
 }
 return {eps:abs(L)===M?Number(L/M):0};
}
function run(){
 let integerCases=0,privateExceptional=0,nativeCases=0,nativeMax=0;
 for(let x=1;x<=7;x++)for(let y=1;y<=7;y++)for(let u=1;u<=11;u++)for(let v=1;v<=11;v++){
  const r=integer([x,y,u,v]);if(!r)continue;
  integerCases++;if(r.eps&&new Set([x,y,u,v]).size===4)privateExceptional++;
 }
 ok(integer([10,8,13,14]).eps===1&&integer([10,8,4,5]).eps===-1,"both private exact theta=±1 branches");
 ok(integer([10,8,8,5]).eps===1&&integer([10,8,15,10]).eps===-1,"both actual repeated exceptional lines");
 const m=(x,p)=>((x%p)+p)%p;
 for(const p of [7,11,13,17,19,23])for(const c of [0,1,p-3]){
  const groups=new Map, F=x=>x*x*x+c*x;
  for(let x=0;x<p;x++)for(let y=0;y<p;y++){
   const D=m(F(x)-F(y),p);
   if(D){const ar=groups.get(D)||[];ar.push([x,y]);groups.set(D,ar);}
  }
  for(const l of groups.values())for(const [x,y] of l){
   const loads=new Map;
   for(const [u,v] of l){
    const j=x-y,z=u-v,A=u-x,B=v-y,r=A+B;
    if([j,z,A,B,r,j+z,z-j,F(u)-F(x)].some(h=>!m(h,p)))continue;
    const D=m(j*z*r,p);let k=1;while(m(k*D,p)!==1)k++;
    const h=m(-A*B*(j+z)*k,p);
    ok(h!==0&&m(A*B*(j+z)+h*j*z*r,p)===0,"original reduced angle equation");
    const e=(loads.get(h)||0)+1;loads.set(h,e);nativeMax=Math.max(nativeMax,e);ok(e<=9,"same literal angle and native score at most nine physical residue pairs");nativeCases++;
   }
  }
 }
 return {integerCases,privateExceptional,nativeCases,nativeMax};
}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(run(),null,2)+"\n");
