"use strict";

const M=(x,p)=>(x%p+p)%p;
const B=10,p=101,kap=-1;
const F=x=>x**3+kap*x;
const E=(x,y)=>x*x+x*y+y*y+kap;
const row=s=>[s+B*B,B*s-1,B*s+1,s-B*B];
const T=A=>F(A[0])+F(A[1])-F(A[2])-F(A[3]);
const J=A=>F(A[0])+F(A[1]);
const t=T(row(150));
const sq=(x,p)=>Number(BigInt(x)**2n%BigInt(p));
const primes=n=>{let a=Math.abs(n),L=[];for(let d=2;d*d<=a;d++)if(a%d===0){L.push(d);while(a%d===0)a/=d;}if(a>1)L.push(a);return L;};
const clean=(L,p)=>new Set(L.map(x=>sq(x,p))).size===L.length
 && new Set(L.map(x=>sq(F(x),p))).size===L.length;
function live(A,B,p){
 const f=x=>M(F(x),p), e=(x,y)=>M(E(x,y),p);
 function port(x,y,a,v){
 const j=M(x-y,p),q=M(a-v,p),h=M(j-q,p),r=M(a-x,p),s=M(v-y,p),G=M(f(x)-f(y),p),D=M(f(a)-f(v),p),U=M(f(a)-f(x),p),V=M(f(v)-f(y),p);
 return [j,q,h,r,s,G,D,M(G-D,p),U,V,M(j*j*e(a,v)-G*q,p),M(r*e(v,y)-s*e(a,x),p)].every(Boolean);
 }
 const [x,u,y,v]=A,[a,w,b,z]=B;
 return port(x,y,a,b)&&port(u,v,w,z)&&port(x,a,y,b)&&port(u,w,v,z);
}
function qmark(a,b){
 let h=J(a)-J(b); if(h%p===0||!live(a,b,p))return [];
 return primes(h).filter(q=>q>53&&q<5000&&q!==p&&t%q!==0&&clean(a.concat(b),q)&&live(a,b,q));
}

const rows=[[202,1019,1021,2],[217,1169,1171,17],[233,1329,1331,33],[779,6789,6791,579]];
const p0=101,q=[1093,3691,877,1229],es=[[0,1],[2,1],[2,3],[0,3]],sig=[1n,-1n,1n,-1n],kap0=-1n;
if(new Set(rows.flat()).size!==16||!clean(rows.flat(),p0)||!rows.every(x=>T(x)===1999800))throw Error("fixed exact source or p privacy");
const Bn=x=>BigInt(x),P=x=>x*x*x+kap0*x;
const mod=(x,q)=>(x%q+q)%q;
function leg(x,q){if(!(x=mod(x,q)))return 0;
 let n=(q-1n)/2n,r=1n;for(;n;n>>=1n,x=mod(x*x,q))if(n&1n)r=mod(r*x,q);return r===1n?1:-1;}
function v2(x,p){if(x===0n)throw Error("zero tag");let v=0;while(x%p===0n){x/=p;v^=1;}return v;}
const records=[0,2].map(off=>es.map(([i,j],e)=>{
 const [x,u]=rows[i].slice(off,off+2).map(Bn),[a,b]=rows[j].slice(off,off+2).map(Bn),r=Bn(q[e]),k=kap0;
 const L=x+u-a-b,U=x*x+u*u-a*a-b*b,h=P(x)+P(u)-P(a)-P(b),K=(x-a)*(x-b)*(u-a)*(u-b),
       lam=(L*L+2n*k)**2n+3n*U*U,K12=lam-4n*k*k;
 if(!h||h%r||h%Bn(p0)===0n||Bn(1999800)%r===0n||lam!==12n*K+4n*h*L+4n*k*k
 ||J(rows[i])-J(rows[j])!==Number(h)||!clean(rows[i].concat(rows[j]),q[e])
 ||!live(rows[i],rows[j],q[e])||!live(rows[i],rows[j],p0))throw Error("actual old marked edge is not live");
 const aa=-3n,cc=-12n*k, ee=36n*K+12n*h*L;
 const I=12n*aa*ee+cc*cc,Jj=72n*aa*cc*ee-2n*cc**3n;
 const jj0=1728n*4n*I**3n,jj1=4n*I**3n-Jj**2n;
 const jjN=64n*(3n*lam-16n*k*k)**3n,jjD=lam*lam*(lam-4n*k*k);
 if(!jj1||!jjD||jj0*jjD!==jjN*jj1||jj1!==-(2n**8n)*3n**9n*lam*lam*K12)
    throw Error("exact binary invariant comparison");
 const Iold=12n*aa*(36n*K)+cc*cc,Jold=72n*aa*cc*(36n*K)-2n*cc**3n;
 if(mod(I-Iold,r)||mod(Jj-Jold,r)||(jjN*jjD)%r===0n)throw Error("old q smooth reduction");
 const shift=72n*k,s=1296n*k*k+2916n*K12;
 if(s-shift*shift!==-27n*I||-shift*s!==-27n*Jj)throw Error("rational 2-torsion factorization");
 if(leg(shift*shift-4n*s,r)!==leg(-3n*K,r)||!(shift*shift-4n*s))throw Error("q discriminant sign");
 const pCount=(()=>{let m=0;for(let w=0n;w<r;w++)if(mod(w*w+shift*w+s,r)===0n)m++;return m;})();
 if(pCount!==(leg(-3n*K,r)===1?2:0))throw Error("actual q two-torsion split");
 return {lam,q:q[e],jTag:(3n*lam-16n*k*k)*(lam-4n*k*k),discTag:-(lam-4n*k*k),pCount};
}));
const labels=[[23n,73n],[7n,67n]];
const tested=records.map((V,i)=>labels[i].map(z=>[String(z),V.reduce((u,v)=>u^v2(v.jTag,z),0),V.reduce((u,v)=>u^v2(v.discTag,z),0)]));
for(const [,x,y] of tested.flat())if(!x&&!y)throw Error("zero witness"); 
for(const v of tested)if(v[0][1]===v[1][1]&&v[0][2]===v[1][2])throw Error("dependent two true holonomies");
console.log(JSON.stringify({rows,p:p0,q,records,tested},(_,x)=>typeof x==="bigint"?String(x):x));
