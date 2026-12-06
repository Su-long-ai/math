"use strict";
const FIX={"E":[4,88,124,150],"F":[6,45,19,96],"t":786968,"p":[23,47],"chart":"target-transpose"};

const ck=(q,m)=>{if(!q)throw Error(m)};
const f=(x,k)=>x*x*x+k*x, D=(x,v,k)=>-3*(x+v)**2-12*(x-v)**2-16*k, tt=([x,y,u,v],k)=>f(x,k)-f(y,k)-f(u,k)+f(v,k);
const tr=([x,y,u,v])=>[x,u,y,v], rc=([x,y,u,v])=>[[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]];
const mk=(p,k)=>{
  const m=x=>((x%p)+p)%p,F=x=>m(f(x,k)),Q=(x,y)=>m(x*x+x*y+y*y+k);
  const sq=new Set(Array.from({length:p-1},(_,i)=>m((i+1)*(i+1))));
  const chi=x=>m(x)?sq.has(m(x))?1:-1:0;
  const phi=([a,b],[c,d])=>[m(F(c)-F(a)),m((a-b)*Q(c,d)-(c-d)*Q(a,b)),m((c-a)*Q(d,b)-(d-b)*Q(c,a))];
  const vert=a=>phi(a.slice(0,2),a.slice(2)).every(Boolean);
  const full=(e,T)=>vert(e)&&vert(T)&&phi(e.slice(0,2),T.slice(0,2)).every(Boolean)&&phi(e.slice(2),T.slice(2)).every(Boolean);
  const H=([x,y,u,v],[X,Y,U,V])=>{const j=x-y,k0=u-v,r=X-Y,s=U-V;return !!(m(F(X)-F(Y)-F(x)+F(y))&&m(r*s-j*k0)&&m(r-j)&&m(s-k0));};
  return {m,F,chi,phi,vert,full,H};
};
let norm=0,native=0,nonres=0,vertLive=0,foldAlias=0,crossMinus=0,cub=0,qCases=0;
for(let k of [0,7,-3])for(let x=1;x<=31;x++)for(let v=1;v<=31;v++){
   ck(15*(-D(x,v,k))===(15*v-9*x)**2+144*x*x+240*k,"literal norm squareclass form");norm++;
}
for(let k of [0,7,-3])for(let p of [17,23,29,31,43,47]){
 const {m,F,chi,vert}=mk(p,k);
 let B=Array.from({length:p},()=>[]);
 for(let x=1;x<p;x++)for(let v=1;v<p;v++){
    const a=x-v,c=x+v,S=m(F(x)+F(v)),delta=D(x,v,k);
    if(F(x)===F(v)||!S||!m(3*x*x+k)||!m(3*v*v+k)||!F(x)||!F(v))continue;
    for(let r=0;r<p;r++){ck(m((r-c)*(r*r+c*r+c*c+3*a*a+4*k))===m(r**3+(3*a*a+4*k)*r-4*S),"exact remaining cubic quadratic");cub++;}
    ck(m(c*c-4*(c*c+3*a*a+4*k))===m(delta),"same literal quadratic discriminant");
    B[S].push([x,v,chi(delta)]);
 }
 for(let s=1;s<p;s++)for(let [x,v,dd] of B[s])for(let [y,u]of B[s]){
    const E=[x,y,u,v],W=E.map(F),b=y-u,a=x-v,c=x+v,d=y+u;
    ck(m(tt(E,k))===0,"native signed cubic physical identity");native++;
    if(dd!==-1)continue;nonres++;
    const folds=[a+b,a-b,c-d].some(z=>!m(z)),cross=W[0]===W[1]||W[0]===W[2]||W[3]===W[1]||W[3]===W[2];
    if(folds){ck(cross&&m(c-d)===0&&m(a*a-b*b)===0,"only the actual cross-score alternative remains at nonresidue");foldAlias++;}
    if(!cross){
      ck(!folds&&vert(E)&&vert(tr(E)),"both literal vertical V matchings live without any cross-negative gate");vertLive++;
      if([W[0]+W[1],W[0]+W[2],W[3]+W[1],W[3]+W[2]].some(z=>!m(z)))crossMinus++;
    }
 }
 qCases++;
}
// Check the exact distinct-product moment algebra on a finite genuine prime bank.
const primes=[23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101], fact=[1n];for(let j=1;j<=9;j++)fact.push(fact[j-1]*BigInt(j));
let history=0,near=0;
for(let d of [-1,-3,-7,-13,-19,-22,-97,-531,-327,938,15,305]){
 const l=primes.map(p=>BigInt(mk(p,0).chi(d))),S=l.reduce((a,b)=>a+b,0n),N=BigInt(l.length);
 const E=Array(10).fill(0n);E[0]=1n;
 for(let a of l)for(let j=9;j>=1;j--)E[j]+=a*E[j-1];
 let order=[1n];
 for(let j=1;j<=9;j++){
   let v=0n;for(let s=1;s<=j;s++){
     const ps=l.reduce((a,b)=>a+b**BigInt(s),0n);
     v+=(s&1?1n:-1n)*(fact[j-1]/fact[j-s])*ps*order[j-s];
   }
   ck(v===fact[j]*E[j],"distinct amplification via power sums including Legendre zero");
   if(j===2)ck(v===S*S-l.reduce((a,b)=>a+b*b,0n),"first diagonal removal");
   order.push(v);history++;
 }
}
ck(new Set(FIX.E.concat(FIX.F)).size===8&&tt(FIX.E,0)===FIX.t&&tt(FIX.F,0)===FIX.t,"true 8 private integer roots");
for(let p of FIX.p){
 const {m,chi,vert,full,H}=mk(p,0),e=FIX.E,t=tr(FIX.F);
 ck(FIX.t%p===0&&chi(D(e[0],e[3],0))===-1&&chi(D(FIX.F[0],FIX.F[3],0))===-1,"same original integer rows certified at both literal native prime factors");
 ck(vert(e)&&vert(tr(e))&&vert(FIX.F)&&vert(t)&&full(e,t)&&rc(e).every(a=>H(a,t)),"same complete V and all four H in both certified fields");
}
ck(norm>2000&&vertLive>10000&&foldAlias>100&&crossMinus>100,"meaningful exact certificate coverage");
console.log(JSON.stringify({norm,native,nonres,vertLive,foldAlias,crossMinus,cub,qCases,history,actualCRT:FIX,status:"PASS"}));
