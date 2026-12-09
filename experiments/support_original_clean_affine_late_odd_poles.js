/* Native depth-three, clean four-moving-slot affine-line stars, true odd poles. */
const ck=(b,s)=>{if(!b)throw Error(s);}, abs=x=>x<0n?-x:x, f=x=>x*x*x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function pf(N){let n=abs(N),z=[];for(let p=2n;p*p<=n;p++)if(n%p===0n){let h=0;while(n%p===0n){n/=p;h++}z.push([p,h]);}if(n>1n)z.push([n,1]);return z;}
const mod=(x,p)=>((x%p)+p)%p,V=[1600n,1587n,484n,243n], B=[2443881n,2508660n,72660n,1336500n], SG=[1n,-1n,-1n,1n];
function fold(g){return V.reduce((s,w,i)=>s+SG[i]*g(w,B[i]),0n);}
const C0=fold((u,b)=>b**3n);
ck(fold((u,b)=>u**3n)===0n&&fold((u,b)=>u*u*b)===0n&&fold((u,b)=>u*b*b)===0n,'exact affine line');
const W=(h,p)=>V.map((v,i)=>v*h+p*B[i]), Swap=F=>[F[0],F[2],F[1],F[3]];
function clean(X,p,g){const v=X.flatMap(x=>[mod(g(x),p),mod(-g(x),p)]);return !v.includes(0n)&&new Set(v).size===v.length;}
function get(X,Y,p) {
 const[a,b,y,v]=X,[A,B,Z,V]=Y,t=f(a)-f(b)-f(y)+f(v);
 ck(t===f(A)-f(B)-f(Z)+f(V)&&t===C0*p**3n,'exact lag same and nonzero');
 const ell=a-b,e=y-v,r=A-B,s=Z-V,d1=ell-r,d2=e-s,j=a-y,k=b-v,R=A-Z,S=B-V;
 const C=f(a)-f(y)-f(A)+f(Z),G=f(a)-f(b)-f(A)+f(B),I=C*(j-R)*k*S*(k-S)*(j*k-R*S),N=G*(ell*e-r*s);
 if([d1,d2,C,G,I,N].some(x=>x%p===0n))return null;
 let den=abs(d1*d2)/gcd(d1*d2,N);
 return {d1,d2,C,G,I,ell,e,t,N,den};
}
const p=173n;
ck(p%3n===2n&&C0%p!==0n,'clean inert native p and exact depth 3');
let hit;
for(let h=2n*p;h<3n*p&&!hit;h++) {
 const X=W(h,p),j={X,h,R:[]};
 if(!clean(X,p,w=>w))continue;
 for(let s=1n;s<=13n;s++) {
   const Y=Swap(W(s,p)),P=[...X,...j.R.flatMap(k=>k.Y),...Y];
   if(!clean(P,p,x=>x)||!clean(P,p,f))continue;
   const e=get(X,Y,p);if(!e)continue;
   const Q=pf(e.den).filter(([q,v])=>q>13n&&v===1&&e.d1%q===0n&&[e.ell,e.e,e.G,e.I,e.t,e.d2].every(z=>z%q!==0n)).map(([q])=>q);
   if(Q.length)j.R.push({s,Y,Q,e});
 }
 if(j.R.length>=4)hit=j;
}
ck(hit,'physical star');
const all=hit.R.flatMap(q=>q.Q);ck(new Set(all).size===all.length,'primes genuinely row-private');
console.log(JSON.stringify({p:String(p),depth:3,t:String(C0*p**3n),h:String(hit.h),X:hit.X.map(String),Y:hit.R.map(({Y,s,Q,e})=>[String(s),Y.map(String),Q.map(String),String(e.den)])}));
