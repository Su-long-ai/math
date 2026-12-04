'use strict';
const assert=(b,m)=>{if(!b)throw new Error(m||'failed');};
const abs=x=>x<0n?-x:x, mod=(x,p)=>((x%p)+p)%p;
const gcd=(x,y)=>{x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x;};
const f=x=>x*x*x, Q=(x,y)=>x*x+x*y+y*y;
function pow(x,n,p){let r=1n;for(x=mod(x,p);n;n>>=1n,x=x*x%p)if(n&1n)r=r*x%p;return r;}
function fr(a,b){assert(a&&b,'nonzero exact factor');const d=gcd(a,b);a/=d;b/=d;return b<0n?[-a,-b]:[a,b];}
const mul=(a,b)=>fr(a[0]*b[0],a[1]*b[1]), div=(a,b)=>fr(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const phi=([x,y],[z,w])=>fr((f(z)-f(x))*((x-y)*Q(z,w)-(z-w)*Q(x,y)),(z-x)*Q(w,y)-(w-y)*Q(z,x));
const V=([e,i],[c,d])=>div(mul(phi(e,c),phi(i,d)),mul(phi(e,i),phi(c,d)));
const g=([x,y])=>f(x)-f(y), gap=([x,y])=>x-y, q=47n;
function ord(x){let w=0;assert(x!==0n);while(x%q===0n){x/=q;w++;}return [w,x];}
function unit(a){const [w,n]=ord(a[0]),[z,d]=ord(a[1]);return [w-z,Number(mod(n*pow(d,q-2n,q),q))];}
const clean=raw=>new Set(raw).size===raw.length&&raw.every(x=>mod(x,q)&&mod(f(x),q))&&
 new Set(raw.flatMap(x=>[mod(x,q),mod(-x,q)])).size===2*raw.length&&
 new Set(raw.flatMap(x=>[mod(f(x),q),mod(-f(x),q)])).size===2*raw.length;
function addMat([a,b],[c,d]){
 const [j,k,r,s]=[a,b,c,d].map(gap), t=g(a)-g(b),dlt=g(a)-g(c);
 assert(t===g(c)-g(d));
 for(const u of [j-r,k-s,k-j,s-r])assert(mod(u,q)!==0n);
 return Number(mod(dlt*(j*k-r*s)*pow((j-r)*(k-s),q-2n,q)+t*(k*s-j*r)*pow((k-j)*(s-r),q-2n,q),q));
}
function exactCycle(){
 const E=[[[29n,74n],[83n,92n]],[[100n,87n],[82n,33n]],[[43n,52n],[50n,23n]],[[46n,28n],[63n,9n]]];
 assert(clean(E.flat(2)));
 const cycle=div(mul(V(E[0],E[1]),V(E[2],E[3])),mul(V(E[1],E[2]),V(E[3],E[0])));
 // Path P travels E0,E3 from upper 25 to upper 29; Q travels E1,E2.
 // The two internal port-steps are lower: both occur in denominator.
 const IP=div([1n,1n],V(E[0],E[3])),IQ=div([1n,1n],V(E[1],E[2]));
 const cross=mul(V(E[0],E[1]),V(E[3],E[2]));
 const theta=mul(mul(IP,IQ),cross);
 assert(eq(theta,cycle)&&unit(theta).join(',')==='0,43');
 return {phasePlacement:'two real upper connectors; both lower internal gaps',valuation:0,loop:43};
}
function block(rows,expected,check){
 const E=rows.map(r=>r.map(e=>e.map(BigInt)));assert(clean(E.flat(2)));
 const u=[],h=[];
 for(let i=0;i<2;i++)for(let j=2;j<4;j++) {
   const [w,lead]=unit(V(E[i],E[j]));assert(w===1);u.push(lead);h.push(addMat(E[i],E[j]));
 }
 const Qr=Number(mod(BigInt(u[0]*u[3])*pow(BigInt(u[1]*u[2]),q-2n,q),q));
 assert(u.join(',')===expected&&Qr===check&&mod(BigInt(h[0]+h[3]-h[1]-h[2]),q)===0n);
 return {u,h,Qr};
}
function main(){
 return {cycle:exactCycle(), reciprocal:block([[[10,89],[109,92]],[[18,14],[147,125]],[[24,102],[101,95]],[[69,90],[107,74]]],'40,10,42,34',1),
 affine:block([[[10,113],[17,53]],[[120,146],[29,48]],[[62,116],[38,43]],[[82,110],[101,80]]],'22,46,42,31',33),pass:true};
}
if(typeof module!=='undefined'){module.exports={main};if(require.main===module)process.stdout.write(JSON.stringify(main())+'\n');}
