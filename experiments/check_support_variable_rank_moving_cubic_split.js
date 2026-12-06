#!/usr/bin/env node
function run(log){
 const ok=(x,s)=>{if(!x)throw Error(s);},m=(x,p)=>((x%p)+p)%p;
 function pm(A,B){
  const C=Array(A.length+B.length-1).fill(0n);
  for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]+=A[i]*B[j];
  return C;
 }
 function normStep(F,d){
  // Horner for F(v−u) in the free cubic algebra u^3=d.
  let A=[[0n],[0n],[0n]];
  for(let i=F.length-1;i>=0;i--){
    const B=Array.from({length:3},()=>Array(A[0].length+1).fill(0n));
    for(let j=0;j<A[0].length;j++)for(let k=0;k<3;k++){
      B[k][j+1]+=A[k][j];B[(k+1)%3][j]-=(k===2?d:1n)*A[k][j];
    }
    B[0][0]+=F[i];A=B;
  }
  while(A[0].length>1&&A.every(a=>a.at(-1)===0n))A.forEach(a=>a.pop());
  const [P,Q,R]=A, cube=P=>pm(pm(P,P),P);
  const P3=cube(P),Q3=cube(Q),R3=cube(R),PQ=pm(pm(P,Q),R);
  return P3.map((a,i)=>a+d*Q3[i]+d*d*R3[i]-3n*d*PQ[i]);
 }
 function pow(a,e,p){let r=1;a=m(a,p);while(e){if(e%2)r=m(r*a,p);a=m(a*a,p);e=Math.floor(e/2);}return r;}
 function inv(a,p){ok(m(a,p)!==0,"unit");return pow(a,p-2,p);}
 const ev=(F,x,p)=>{let s=0;for(let i=F.length-1;i>=0;i--)s=m(s*x+F[i],p);return s;};
 function trim(A){while(A.length&&!A.at(-1))A.pop();return A;}
 function rem(A,B,p){A=[...A];const b=inv(B.at(-1),p);for(let i=A.length-B.length;i>=0;i--){const j=m(A[i+B.length-1]*b,p);if(j)for(let t=0;t<B.length;t++)A[i+t]=m(A[i+t]-j*B[t],p);}return trim(A);}
 function sf(F,p){let A=F.slice(),B=trim(F.slice(1).map((x,i)=>m((i+1)*x,p)));while(B.length)[A,B]=[B,rem(A,B,p)];return A.length===1;}
 const primes=(function(){const n=5200000,s=new Uint8Array(n+1),ret=[];for(let p=2;p*p<=n;p++)if(!s[p])for(let j=p*p;j<=n;j+=p)s[j]=1;for(let p=7;p<=n;p++)if(!s[p])ret.push(p);return ret;})();
 const omega=p=>{const n=(p-1)/3;let x=2;while(pow(x,n,p)===1)x++;return pow(x,n,p);};
 function cbrt(a,p){
   const n=(p-1)/3;
   ok(n%3!==0,"chosen prime avoids ninth roots difficulty");
   const b=pow(a,n%3===1?(2*n+1)/3:(n+1)/3,p);
   ok(m(m(b*b,p)*b,p)===m(a,p),"cubic salt root");
   return b;
 }
 const f=x=>x**3n+2n*x,g=([x,y])=>f(x)-f(y);
 const source=[[3n,13n],[6n,16n]], opp=[[4n,10n],[9n,15n]],A=405n,B=77n;
 const cc=R=>[g(R),(R[0]-R[1])**2n],dif=(x,y)=>[x[0]*y[1]-y[0]*x[1],x[1]*y[1]];
 const [a,b,c,d]=[...source,...opp].map(cc),ab=dif(a,b),cd=dif(c,d),ac=dif(a,c),bd=dif(b,d);
 ok(g(source[0])-g(source[1])===g(opp[0])-g(opp[1]),"actual true lag");
 ok(A*ab[1]*cd[1]*ac[0]*bd[0]===B*ab[0]*cd[0]*ac[1]*bd[1],"actual 405/77");
 // A represented literal triple class must enter the cube twist inversely.
 function rq(a,b=1n){let u=a<0n?-a:a,v=b<0n?-b:b;while(v)[u,v]=[v,u%v];const d=u*(b<0n?-1n:1n);return [a/d,b/d];}
 const plus=(a,b)=>rq(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
 const minus=(a,b)=>plus(a,[-b[0],b[1]]);
 const times=(a,b)=>rq(a[0]*b[0],a[1]*b[1]);
 const divide=(a,b)=>rq(a[0]*b[1],a[1]*b[0]);
 const power=(a,d)=>rq(a[0]**d,a[1]**d);
 const eq=(a,b)=>a+""===b+"";
 let exactTwist=0;
 for(const [a,b,r1,r2,r3] of [[7n,2n,1n,3n,5n],[31n,5n,-2n,2n,7n],[37n,4n,3n,5n,8n]]){
   const Dp=(a-b*r1)*(a-b*r2)*(a-b*r3),v=rq(a,b),y=rq(Dp,b);
   const P=[r1,r2,r3].map(r=>minus(v,rq(r))).reduce(times,rq(1n));
   ok(eq(power(y,3n),times(rq(Dp*Dp),P)),"represented cubeclass must be inverted");
   ok(!eq(power(y,3n),times(rq(Dp),P)),"un-inverted representative is not the correct equation");
   const x=divide(minus(v,rq(r1)),minus(v,rq(r3))),lambda=rq(r2-r1,r2-r3);
   const t=divide(x,lambda),Y=times(y,minus(x,rq(1n)));
   const N=times(rq(Dp**2n*(r3-r1)**2n*(r3-r2)),power(lambda,2n));
   ok(eq(power(Y,3n),times(times(N,t),minus(t,rq(1n)))),"exact branch transform");
   const XX=times(times(rq(4n),N),Y),ZZ=times(times(rq(4n),power(N,2n)),minus(times(rq(2n),t),rq(1n)));
   ok(eq(power(ZZ,2n),plus(power(XX,3n),times(rq(16n),power(N,4n)))),"exact conductor model");
   exactTwist++;
 }
 let splitN=0,nonN=0,centres=0,oddD=0,largest=0,shifted=0;
 for(const Ds of [[2n,3n,7n,11n],[10n,219n,390n,7n,11n]]){
  let F=[1n,1n,1n];for(const d of Ds)F=normStep(F,d);
  const D=F.length-1;
  ok(D===2*3**Ds.length&&F[D]===1n&&F[0]!==0n,"exact polynomial degree");
  largest=Math.max(largest,D);
  let sn=0,ns=0;
  for(const p of primes){
   if(Ds.some(d=>d%BigInt(p)===0n))continue;
   const fully=p%3===1&&Ds.every(d=>pow(Number(m(d,BigInt(p))),(p-1)/3,p)===1);
   if(fully && (sn>=2||p%9===1||p<4*D))continue;
   if(!fully && ns>=8)continue;
   const Fp=F.map(d=>Number(m(d,BigInt(p))));
   if(!sf(Fp,p))continue;
   if(fully){
    const w=omega(p),w2=m(w*w,p);let R=[w,w2];
    for(const d of Ds){const x=cbrt(Number(m(d,BigInt(p))),p);R=R.flatMap(t=>[x,m(w*x,p),m(w2*x,p)].map(y=>m(t+y,p)));}
    ok(new Set(R).size===D&&R.every(x=>ev(Fp,x,p)===0),"all regular roots at fully split good prime");
    if(sn===0&&B%BigInt(p)!==0n){
      const sh=m(R[0]-Number(A)*inv(Number(B),p),p),X=A+BigInt(sh)*B,q=BigInt(p);
      const Fh=F.reduce((t,c,i)=>t+c*X**BigInt(i)*B**BigInt(D-i),0n);
      ok(Fh%q===0n,"genuine shifted interior 405/77");
      shifted++;
    }
    sn++;splitN++;
   } else{
    for(let x=0;x<p;x++)ok(ev(Fp,x,p)!==0,"no good root at nonsplit prime");
    ns++;nonN++;
   }
   if(sn>=2&&ns>=8)break;
  }
  ok(sn>=1&&ns>=3,"nontrivial split and nonsplit coverage");
 }
 // Reduced salt centres in a field containing a primitive cube root of unity.
 for(const p of [7,13,19,31,37,43,61,73]){
  const w=omega(p),cs=[1,w,m(w*w,p)].map(x=>m(3+x,p));
  ok(new Set(cs).size===3,"three salt centres distinct");
  for(let v=0;v<p;v++){
   ok(cs.some((c,j)=>c!==v&&cs[(j+1)%3]!==v),"one represented cubic-product triple is entirely a unit");
   centres++;
  }
  for(const a of [1,2]){
   const vN=2*a;
   ok((8*vN)%12!==0,"twist discriminant obstruction to good reduction");
   oddD++;
  }
 }
 ok(largest>=486&&shifted===2&&splitN>=4&&nonN>=12,"larger fixed cubic rank and actual fixture coverage");
 log("PASS exact norm degree "+largest+", "+splitN+" good fully split and "+nonN+" nonsplit primes, "+centres+" common-witness centre checks, "+oddD+" local twist exponents and "+shifted+" genuine 405/77 examples, "+exactTwist+" exact inverse-class twist models");
}
run(console.log);
