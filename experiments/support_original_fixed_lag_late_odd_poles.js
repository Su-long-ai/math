/* Fixed true X,p,t Mahler star, exact odd off-lag poles and raw gates. */
const ck=(b,s)=>{if(!b)throw Error(s);};
const a0=x=>x<0n?-x:x;const f=x=>x*x*x;
function gcd(a,b){a=a0(a);b=a0(b);while(b)[a,b]=[b,a%b];return a;}
function pdiv(n){n=a0(n);let z=[];for(let q=2n;q*q<=n;q++)if(n%q===0n){let a=0;while(n%q===0n){n/=q;a++;}z.push([q,a]);}if(n>1n)z.push([n,1]);return z;}
function mod(a,p){return ((a%p)+p)%p;}
const U=s=>9n*s**4n,V=s=>3n*s-9n*s**4n,W=s=>1n-9n*s**3n;
function identity(s){ck(f(U(s))+f(V(s))+f(W(s))===1n,'literal Mahler identity');}
function clean(Z,p){const v=Z.flatMap(x=>[mod(x,p),mod(-x,p)]);return !v.includes(0n)&&new Set(v).size===v.length;}
function edge(X,Y,p){
 const[a,b,y,v]=X,[A,B,Z,V0]=Y,t=f(a)-f(b)-f(y)+f(v);
 ck(t===f(A)-f(B)-f(Z)+f(V0)&&t%p===0n,'true nonzero native lag');
 const ell=a-b,e=y-v,r=A-B,s=Z-V0,d1=ell-r,d2=e-s,
   j=a-y,k=b-v,R=A-Z,S=B-V0,C=f(a)-f(y)-f(A)+f(Z),G=f(a)-f(b)-f(A)+f(B),
   I=C*(j-R)*k*S*(k-S)*(j*k-R*S),N=G*(ell*e-r*s);
 if([d1,d2,C,G,I,N].some(x=>x%p===0n)||!clean([...X,...Y],p))return null;
 return {X,Y,p,t,ell,e,d1,d2,C,G,I,N,den:a0(d1*d2)/gcd(d1*d2,N)};
}
const p=193n;let w=0n;
for(let z=p+2n;z<2n*p;z++)if(f(z)%p===p-1n&&mod(z,p)!==p-1n){w=z;break;}
ck(w>p,'native nontrivial cube root of -1');
let out=null;
for(let A=2n;A<15n&&!out;A++){
 identity(A);const X=[w*U(A),-w*W(A),-w*V(A),1n];
 const list=[];
 for(let s=1n;s<=10n;s++){
   identity(s);const Y=[U(s),-V(s),-W(s),w],g=edge(X,Y,p);
   if(!g)continue;
   const Q=pdiv(g.den).filter(([q,k])=>q>10n&&k===1&&[g.ell,g.e,g.G,g.I,g.t,g.d2].every(z=>z%q!==0n)&&g.d1%q===0n).map(([q])=>q);
   if(Q.length&&clean([...X,w,...list.flatMap(z=>z.Y.slice(0,3)),...Y.slice(0,3)],p))list.push({s,Y,Q,g});
 }
 if(list.length>=3)out={A,X,list};
}
ck(out,'true physical star fixture');
const all=out.list.flatMap(a=>a.Q);ck(new Set(all).size===all.length,'genuine prime names distinct over the star');
const rows=out.list.map(z=>({s:String(z.s),raw:z.Y.map(String),Q:z.Q.map(String),trueDen:String(z.g.den)}));
ck(out.list.every(z=>z.g.t===f(w)+1n),'one literal true lag for all vertices');
console.log(JSON.stringify({p:String(p),w:String(w),t:String(f(w)+1n),A:String(out.A),earlyUpper:out.X.map(String),rows,constantSignedScoreAlias:true}));
