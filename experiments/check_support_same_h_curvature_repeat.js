#!/usr/bin/env node
function run(log){
 const ok=(b,s)=>{if(!b)throw Error(s);},m=(x,p)=>((x%p)+p)%p;
 function inv(x,p){let a=p,b=m(x,p),u=0n,v=1n;while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}ok(a===1n,"unit");return m(u,p);}
 const g=([x,y],k)=>x**3n-y**3n+k*(x-y);
 const N=([x,y],k)=>x*x+x*y+y*y+k;
 const den=([x,y])=>y-x;
 const det=(P,Z,k)=>N(P,k)*den(Z)-N(Z,k)*den(P);
 const resultant=(P,Z,R,W,k)=>{
   // resultant of A x²+B x+C and a x²+b x+c.
   const y=P[1],Y=R[1],A=den(Z),a=den(W),K=N(Z,k),L=N(W,k),
      B=y*A+K,b=Y*a+L,C=(y*y+k)*A-K*y,c=(Y*Y+k)*a-L*Y;
   return (A*c-a*C)**2n-(A*b-a*B)*(B*c-b*C);
 };
 let examples=0,nonzero=0,special=0,models=0;
 for(const k of [0n,1n]){
  const h=67n,M=29n,buckets=new Map(),sections=new Map();
  for(let x=1n;x<=M;x++)for(let y=1n;y<=M;y++)if(x!==y){
    const P=[x,y],v=m(N(P,k)*inv(den(P),h),h);
    if(!buckets.has(v))buckets.set(v,[]);buckets.get(v).push(P);
  }
  for(const list of buckets.values())for(const P of list)for(const Z of list){
   if(new Set([...P,...Z]).size<4||det(P,Z,k)===0n)continue;
   const s=g(P,k)-g(Z,k);if(s===0n)continue;
   const name=s+","+P[0],ls=sections.get(name)||[];
   for(const [R,W] of ls)if(R[1]!==P[1]&&new Set([...P,...Z,...R,...W]).size===7){
    const re=resultant(P,Z,R,W,k);
    ok(m(re,h)===0n&&g(P,k)-g(Z,k)===g(R,k)-g(W,k),"actual same-h repeated-root resultant");
    examples++;if(re!==0n)nonzero++;else special++;
   }
   ls.push([P,Z]);sections.set(name,ls);
  }
  // Verify the explicit quartic-to-monic cubic identity on harmless exact
  // squares by testing one algebraic W symbolically (compare coefficients).
  for(let u=2n;u<=9n;u++)for(let y=1n;y<=8n;y++)if(u!==y)for(const e of [1n,-1n]){
   const AA=3n*(u+e*y), C=3n*y*y+k, D=3n*u*u+k;
   // quartic (j²+AA j+D)²−4Cj² has completed square
   // Q0=j²+AA j+(D−2C), coeff d1=4AA C, d0=D²−(D−2C)².
   const b0=D-2n*C,d1=4n*AA*C,d0=D*D-b0*b0;
   for(let j=-9n;j<=9n;j++){
    const Q0=j*j+AA*j+b0,f=(j*j+AA*j+D)**2n-4n*C*j*j;
    ok(f===Q0*Q0+d1*j+d0,"unit polynomial quartic completion");
    // X=2(W−Q0), uE=−X, Y=(2j+AA)X−d1, modulo W²=f.
    const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],scale=(c,a)=>[c*a[0],c*a[1]];
    const mul=(a,b)=>[a[0]*b[0]+a[1]*b[1]*f,a[0]*b[1]+a[1]*b[0]];
    const uE=[2n*Q0,-2n], YE=[-2n*(2n*j+AA)*Q0-d1,2n*(2n*j+AA)];
    const rhs=add(add(mul(uE,mul(uE,uE)),scale(AA*AA-4n*b0,mul(uE,uE))),add(scale(2n*AA*d1-4n*d0,uE),[d1*d1,0n]));
    ok(mul(YE,YE)+""===rhs+"","exact rational quartic-to-elliptic identity");
    models++;
   }
  }
 }
 ok(examples>0&&nonzero>0,"real same-h repeated raw fixture exists");
 log("PASS "+examples+" true same-h repeated-root resultants ("+nonzero+" nonzero, "+special+" exact-zero), and "+models+" exact quartic-to-elliptic coefficient checks");
}
run(console.log);
