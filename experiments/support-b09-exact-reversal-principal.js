// Exact algebra/witness checks for the two genuine orientation labels.
const abs=x=>x<0n?-x:x;
const gcd=(x,y)=>{x=abs(x);y=abs(y);while(y){[x,y]=[y,x%y]}return x};
const r=(n,d=1n)=>{if(!d)throw Error("denominator");const g=(d<0n?-1n:1n)*gcd(n,d);return [n/g,d/g]};
const mul=([a,b],[c,d])=>r(a*c,b*d);
const div=([a,b],[c,d])=>r(a*d,b*c);
const eq=([a,b],[c,d])=>a===c&&b===d;
const mod=(n,p)=>(n%p+p)%p;
const rm=([a,b],p)=>{for(let c=0n;c<p;c++)if(!mod(c*b-a,p))return c;throw Error("nonunit")};
const check=(t,s)=>{if(!t)throw Error(s)};
let ordinary=0,critical=0,physical=0,alg=0;
for(const kap of [0n,1n,-3n,7n,-12n]){
 const f=z=>z*z*z+kap*z,Q=(x,y)=>x*x+x*y+y*y+kap,df=x=>3n*x*x+kap;
 const disc=(a,z)=>2n*z*z+(a.x+a.y)*z-a.x*a.y+kap;
 const P=(x,y)=>({x,y,fx:f(x),fy:f(y),d:f(x)-f(y)});
 const phi0=(a,b)=>{
  const X=b.x,Y=b.y,x=a.x,y=a.y;
  return [( (x-y)*Q(X,Y)-(X-Y)*Q(x,y))*(b.fx-a.fx), (X-x)*Q(Y,y)-(Y-y)*Q(X,x)];
 };
 const R0=(a,b)=>r(b.fy-a.fy,b.fx-a.fx);
 const reverse=a=>P(a.y,a.x);
 const eqPoly=(p,s,A,B,C,D,T,K)=>(p-A)*(s-p-T)*(s-C)*K[1]-K[0]*(p+T-B)*(s-p)*(s-D);
 const lim=24n;const cs=[];for(let x=1n;x<=lim;x++)for(let y=1n;y<x;y++)if(f(x)!==f(y))cs.push(P(x,y));
 const cells=new Map();for(const a of cs)for(const b of cs){
   const T=b.d-a.d;if(T<=0n)continue;
   if(!cells.has(T))cells.set(T,[]);
   cells.get(T).push([a,b]);
 }
 for(const [T,cell] of cells)for(let i=0;i<cell.length;i++)for(let j=i+1;j<cell.length;j++){
   const [a,b]=cell[i],[c,e]=cell[j];
   if(new Set([a.x,a.y,b.x,b.y,c.x,c.y,e.x,e.y]).size!==8)continue;
   const inputs=[[a,b],[c,e],[a,c],[b,e]];
   const fs=inputs.map(([a,b])=>phi0(a,b)), rs=inputs.map(([a,b])=>phi0(reverse(a),reverse(b)));
   if([...fs,...rs].some(([x,y])=>!x||!y))continue;
   const H=(v)=>div(mul(v[0],v[1]),mul(v[2],v[3]));
   const lambda=H(fs),lambda2=H(rs),ratio=div(lambda2,lambda),R=inputs.map(([a,b])=>R0(a,b));
   for(let k=0;k<4;k++) check(eq(div(rs[k],fs[k]),R[k]),"literal reversal ratio");
   check(eq(H(R),ratio),"actual composite ratio");
   const K=div(ratio,R[0]),G=a.d,I=b.d,p=c.fx,s=e.fx,A=a.fx,B=a.fy,C=b.fx,D=b.fy,k=e.x-e.y;
   physical++;
   for(const q of [5n,7n,11n,13n,17n,19n,23n]){
     if(k%q||T*G*I*(p-A)*K[0]*K[1]*lambda[1]*fs[0][1]%q===0n)continue;
     check(mod(f(c.y)-p-T,q)===0n,"vertical tail specialization");
     check(mod(eqPoly(p,s,A,B,C,D,T,K),q)===0n,"specialized score quotient");
     if(df(e.x)%q===0n){critical++;continue}
     // Specialized original at Y=X, without dividing by a possibly vanishing secant.
     const F0=r(...fs[0]);
     const S=rm(F0,q)*(s-p)*disc(b,e.x)*fs[2][1]
        -rm(lambda,q)*(s-C)*disc(c,e.x)*fs[2][0];
     check(mod(S,q)===0n,"specialized original phase");
     ordinary++;
   }
 }
 // Leading coefficient in P when K=1, checked at arbitrary surrogate s=r0*P.
 for(let A=2n;A<6n;A++)for(let B=-2n;B<1n;B++)for(let C=7n;C<10n;C++)for(let T=-4n;T<5n;T++){
   if(!T||!(I=>I!==0n)(A-B+T))continue;
   const G=A-B,I=G+T,D=C-I;
   for(let R=-3n;R<=3n;R++){
    const fn=P=>eqPoly(P,R*P,A,B,C,D,T,r(1n));
    check(fn(2n)-2n*fn(1n)+fn(0n)===2n*(-I*R*R-T*R+I),"K=1 leading quadratic");
    const s=R;if(s===D)continue;const sK=r(s-C,s-D);
    const ff=P=>eqPoly(P,s,A,B,C,D,T,sK);
    check(ff(2n)-ff(1n)===(s-C)*sK[1]*G,"fixed critical s residual");
    alg++;
   }
 }
}
check(ordinary>0 && critical>0,"genuine derivative branch fixtures required");
console.log(JSON.stringify({physical,ordinary,critical,alg}));
