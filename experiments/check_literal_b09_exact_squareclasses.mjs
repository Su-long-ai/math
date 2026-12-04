// Run: node experiments/check_literal_b09_exact_squareclasses.mjs
import assert from "node:assert/strict";

let cases=0,maxbad=0;
for(const p of [11,17,29,53,101]){
 const M=x=>((x%p)+p)%p;
 const inv=x=>{for(let a=1;a<p;a++)if(M(a*x)===1)return a;throw Error("zero");};
 const tr=A=>{A=A.map(M);while(A.length&&!A.at(-1))A.pop();return A;};
 const rem=(A,B)=>{A=tr(A);while(A.length>=B.length){
   const m=M(A.at(-1)*inv(B.at(-1))),j=A.length-B.length;
   for(let s=0;s<B.length;s++)A[s+j]=M(A[s+j]-m*B[s]);
   A=tr(A);
 }return A;};
 const gd=(A,B)=>{A=tr(A);B=tr(B);while(B.length){const c=rem(A,B);A=B;B=c;}return A.length-1;};
 for(const kap of [0,-3,2]){
 const Q=(a,b)=>M(a*a+a*b+b*b+kap);
 const f=a=>M(a*a*a+kap*a);
 for(let t=0;t<96;t++){
   const x=M(3+t*5), y=M(2+t*7+t*t), X=M(8+t*11),Y=M(4+t*3+t*t);
   if(x===y||X===Y||f(x)===f(y)||f(X)===f(Y)||f(x)===f(X)
      ||!M(3*x*x+kap)||!M(3*x*x+4*kap))continue;
   const q0=[x*x+kap,x,1],q1=[X*X+kap,X,1];
   assert.equal(gd(q0,q1),0);
   assert.equal(gd(q0,[-x,1]),0);
   assert.equal(gd(q0,[-X,1]),0);
   let bad=0;
   for(let w=0;w<p;w++){
    const N=(x,y)=>{
      const j=x-y,q=Q(x,y);
      return [j*(w*w+kap)+w*q,j*w-q,j];};
    const D=(x,y)=>{
      const q=Q(w,y);
      return [-x*q-(w-y)*(x*x+kap),q-(w-y)*x,-(w-y)];};
    if([N(x,y),N(X,Y),D(x,y),D(X,Y)].some(A=>gd(q0,A)>0))bad++;
   }
   assert(bad<=16);maxbad=Math.max(bad,maxbad);cases++;
 }
 }
}

const Q=(a,b)=>a*a+a*b+b*b-3n;
const F=(x,y,z,w)=>{
 const N=(x-y)*Q(z,w)-(z-w)*Q(x,y);
 const D=(z-x)*Q(w,y)-(w-y)*Q(z,x);
 return [N*(z-x)*Q(z,x),D];
};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):a;
const square=x=>{
 let a=0n,b=x+1n;
 while(b-a>1n){const c=(a+b)/2n;if(c*c>x)b=c;else a=c;}
 return a*a===x;
};
const p=53n,sq=new Set;
for(let i=1n;i<p;i++)sq.add(i*i%p);
const M=x=>((x%p)+p)%p;
const residues=[];
for(let z=12n;z<50n;z++){
 const [n,d]=F(3n,2n,z,11n),[nn,dd]=F(8n,4n,z,11n);
 const u=n*dd,v=d*nn;
 if(!u||!v||!M(u)||!M(v))continue;
 const sign=sq.has(M(u*v))?1:-1;
 residues.push({z,u,v,sign});
}
let cert;
for(const a of residues)for(const b of residues){
 if(a.z>=b.z||a.sign!==b.sign)continue;
 let U=a.u*b.v,V=a.v*b.u;
 if(U*V<0n){cert=[a.z,b.z];break;}
 U=abs(U);V=abs(V);const g=gcd(U,V);
 if(!(square(U/g)&&square(V/g))){cert=[a.z,b.z];break;}
}
assert(cert);
console.log("literal quadratic coprimality exceptions:",cases,"source/reference checks; maximum",maxbad);
console.log("same native quadratic symbol, distinct true exact classes at z =",cert.map(String).join(", "));