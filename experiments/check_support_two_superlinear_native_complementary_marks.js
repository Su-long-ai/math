#!/usr/bin/env node
function run(log) {
 const ok=(b,msg)=>{if(!b)throw Error(msg);}, mod=(z,q)=>(z%q+q)%q;
 const Q=(x,y,k=0n)=>x*x+x*y+y*y+k, f=(x,k=0n)=>x**3n+k*x;
 const T=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
 function inv(a,q){a=mod(a,q);for(let x=1n;x<q;x++)if(a*x%q===1n)return x;throw Error("q unit");}
 function ord(x,q){ok(x!==0n,"zero valuation");let j=0;while(x%q===0n){x/=q;j++;}return j;}
 function curv(x,y,q,k=0n){return mod(Q(x,y,k)*inv(y-x,q),q);}
 function get(x,y,X,Y,k=0n){
  const a=y-x,b=Y-X,A=Q(x,y,k),B=Q(X,Y,k);
  const D=a*B-b*A,N=(x-X)*Q(y,Y,k)-(y-Y)*Q(x,X,k);
  return {a,b,A,B,D,N};
 }
 function res(x,y,X,k=0n){
  const a=y-x,j=x-X,A=Q(y,x,k);
  const b=a*X-A,c=a*(X*X+k)+X*A,B=j*y+Q(x,X,k),C=j*(y*y+k)-y*Q(x,X,k);
  const D=(a*C-j*c)**2n-(a*B-j*b)*(b*C-B*c);
  const fac=3n*(y-x)*(y-X)**2n*(y+X)*(x-X)*((x-X)*y*y-(X*(2n*x+X)+k)*y+x*(2n*x*x+X*X)+(2n*x-X)*k);
  ok(D===fac,"substituted true resultant identity");
  return fac;
 }
 function leg(a,q){let b=1n;for(let j=0n;j<(q-1n)/2n;j++)b=b*mod(a,q)%q;return b===1n?1:b===q-1n?-1:0;}
 const E=[61795321n,59273063n,30267096n,1114829n],F=[96567969745n,96565641263n,4023616896n,1308605n];
 const D0=39097n,q=5693n,[x,y,u,v]=E,[X,Y,U,V]=F;
 const ED=[x,X,u,v],FD=[y,Y,U,V];
 ok(new Set([...E,...F]).size===8&&T(E)===T(F)&&T(E)%D0===0n&&T(E)!==0n,"old actual exact native level");
 ok(T(ED)===T(FD)&&T(ED)!==0n&&T(ED)!==T(E),"the new alternate exact level");
 for(const p of [D0,q]){
  ok(new Set([...E,...F].map(r=>mod(r,p))).size===8&&new Set([...E,...F].map(r=>mod(f(r),p))).size===8,"actual raw and score dictionaries are injective");
 }
 const w=get(x,y,X,Y),K=curv(x,y,q);
 ok(K!==0n&&K===curv(X,Y,q)&&w.D%q===0n&&w.D!==0n&&w.N%q!==0n,"true q divisor exactly from original unary curvature co-bin");
 ok(w.a*w.b%q!==0n&&w.a*w.b%D0!==0n,"two actual raw gaps are units at both marked primes");
 const h=ord(w.D,q),dx=f(y)-f(x),dX=f(Y)-f(X),unitD=w.D/q**BigInt(h),unitPhi=mod(dx*dX*w.N*w.N*inv(unitD*unitD,q),q);
 ok(leg(unitPhi,q)===1&&mod(dx-K*w.a*w.a,q)===0n&&mod(dX-K*w.b*w.b,q)===0n,"exact literal nonprincipal local-unit angular phase");
 ok(res(x,y,X)%q!==0n,"fixture also has early resultant unit (not needed in theorem)");
 let tests=0,max=0;
 for(const p of [11n,17n,23n,29n])for(const k of [-2n,0n,1n,3n]){
  for(let x=0n;x<p;x++)for(let y=0n;y<p;y++)if(x!==y){
   let cnt=0;
   const K=curv(x,y,p,k);
   for(let X=0n;X<p;X++){
    const r=res(x,y,X,k);
    if(r%p)continue;
    for(let Y=0n;Y<p;Y++)if(X!==Y&&curv(X,Y,p,k)===K){
     const w=get(x,y,X,Y,k);
     ok(w.D%p===0n,"literal recut D from actual two unary colors");
     if(w.N%p===0n)cnt++;
    }
   }
   ok(cnt<=12,"q-on-same-bin exact bounded N=0 residue degree");
   max=Math.max(max,cnt);tests++;
  }
 }
 log("PASS "+tests+" actual q color/N finite degree checks, max "+max);
 log("PASS one private literal dual bank: t="+T(E)+", alternate d="+T(ED)+", old D0="+D0+", complementary q="+q+", q local-unit quadratic="+leg(unitPhi,q));
}
run(console.log);
