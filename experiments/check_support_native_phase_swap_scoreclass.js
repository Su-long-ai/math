'use strict';
function ck(x,m){if(!x)throw new Error(m);}
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
const R=(a,b=1n)=>{ck(b!==0n,'nonzero rational denominator');let d=gcd(a,b);if(b<0n)d=-d;return[a/d,b/d];};
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1], norm=(a,p)=>(a%p+p)%p;
const pow=(a,e,p)=>{let t=1n;a=norm(a,p);while(e){if(e&1n)t=t*a%p;e>>=1n;a=a*a%p;}return t;};
const modR=(a,p)=>{ck(norm(a[1],p)!==0n,'live field denominator');return norm(a[0]*pow(a[1],p-2n,p),p);};
const cube=x=>x*x*x, secant=(a,b)=>a*a+a*b+b*b;
function theta(c,d,p=null){
 const [x,y]=c,[a,v]=d,j=x-y,q=a-v,rr=a-x,s=v-y,h=j-q;
 const G=cube(x)-cube(y),D=cube(a)-cube(v),active=G-D;
 const N=(cube(a)-cube(x))*(j*j*secant(a,v)-G*q), M=j*G*(rr*secant(v,y)-s*secant(a,x));
 const live=x=>p===null?x!==0n:norm(x,p)!==0n;
 ck([j,q,rr,s,h,active,G,D,N,M].every(live),'literal live chart');
 return R(N,M);
}
const sw=([x,u,a,b])=>[u,x,b,a];
function Q(i,j,p=null){const [x,u,a,b]=i,[Y,W,V,Z]=j;return mul(theta([x,Y],[a,V],p),theta([Z,b],[W,u],p));}
const p=47n,q=83n,h=1804005n;
const V=[[72n,135n,39n,99n],[58n,158n,78n,123n],[93n,117n,21n,84n],[33n,129n,45n,66n]];
const score=([x,u,a,b])=>cube(x)+cube(u)-cube(a)-cube(b);
const H=([x,u,a,b])=>(cube(x)-cube(a))*(cube(u)-cube(b));
ck(V.every(x=>score(x)===h),'exact shared translate');
const flat=V.flat(), N=new Map;
for(const pp of [p,q])ck(new Set(flat.map(x=>norm(x*x,pp))).size===16&&new Set(flat.map(x=>norm(cube(x),pp))).size===16,'same actual private source in both primes');
for(const x of flat)for(const y of flat)if(x!==y){const r=norm(cube(x)-cube(y),p);N.set(r,(N.get(r)||0)+1);}
const base=BigInt(Math.ceil(flat.length**2/Number(p)));
const pad=g=>{const m=BigInt(N.get(norm(g,p))||0);return m>base?m:base;};
const phaseRatio=new Map, classProd=new Map, denomTypes=new Set;
for(let i=0;i<V.length;i++)for(let j=0;j<V.length;j++)if(i!==j){
 const I=V[i],J=V[j], [A,B,C,D]=J.map((x,r)=>cube(x)-cube(I[r])), T=A+B;
 const g=cube(I[0])-cube(I[2]),b=h-g,gg=cube(J[0])-cube(J[2]),bb=h-gg;
 ck(T===C+D&&norm(T,p)===0n&&norm(T,q)!==0n&&norm(h,q)===0n&&norm(h,p)!==0n,'strict transverse roles');
 const rav=div(Q(sw(I),sw(J)),Q(I,J)), phi=R(b*gg*A*D,g*bb*B*C);
 ck(eq(rav,phi),'actual column-swap exact quotient');
 const P=H(I)*H(J)*A*B*C*D, sq=g*bb*B*C;
 ck(eq(div(rav,R(P)),R(1n,sq*sq)),'exact common target gauge and cubic switch squareclass');
 for(const r of [p,q]) ck(eq(div(Q(sw(I),sw(J),r),Q(I,J,r)),rav),'both literal port charts are live at the true primes');
 ck(modR(rav,p)===modR(R(b*gg,g*bb),p),'p-side endpoint gauge only');
 ck(modR(rav,q)===modR(R(A*D,B*C),q),'q-side native joint score factor');
 ck(A*D-B*C===T*(A-C),'real transverse cross-ratio defect');
 const m=pad(-A)*pad(-C), ms=pad(-B)*pad(-D);ck(m===ms,'symmetric full p-native row padding only');
 denomTypes.add(String(m));const key=(r,s)=>r+','+s;phaseRatio.set(key(i,j),rav);classProd.set(key(i,j),A*B*C*D);
}
let twoCentre=0;
for(let j=0;j<V.length;j++)for(let i=0;i<V.length;i++)for(let k=0;k<V.length;k++)if(i!==j&&k!==j&&i!==k){
 const U=(i,j)=>i+','+j;
 const rat=div(phaseRatio.get(U(i,j)),phaseRatio.get(U(k,j)));
 const G=H(V[i])*H(V[k])*classProd.get(U(i,j))*classProd.get(U(k,j));
 let [num,den]=div(rat,R(G));
 ck(num===1n&&den>0n,'target endpoint gauge cancels with exact square representative');
 const d=den;let lo=0n,hi=d;while(lo+1n<hi){const c=(lo+hi)/2n;if(c*c<=d)lo=c;else hi=c;}
 ck(lo*lo===d,'genuine two-anchor quotient remains in named squareclass');
 twoCentre++;
}
ck(denomTypes.size>1,'nonuniform literal padding values');
console.log(JSON.stringify({actualVertices:V.length,orderedRatios:phaseRatio.size,twoCentre,padTypes:denomTypes.size,p:String(p),q:String(q),h:String(h)}));

{
const p=29n,q=23n,h=1494954n,I=[7n,132n,10n,93n],J=[8n,133n,43n,92n];
const A=cube(J[0])-cube(I[0]),B=cube(J[1])-cube(I[1]),C=cube(J[2])-cube(I[2]),D=cube(J[3])-cube(I[3]),T=A+B;
const gi=cube(I[0])-cube(I[2]),gj=cube(J[0])-cube(J[2]),bi=cube(I[1])-cube(I[3]),bj=cube(J[1])-cube(J[3]);
ck(h===gi+bi&&h===gj+bj&&T===C+D&&T===52838n,'true shared levels');
for(const pp of [p,q]){
 const X=[...I,...J];
 ck(new Set(X.map(r=>norm(r*r,pp))).size===8&&new Set(X.map(r=>norm(cube(r),pp))).size===8,'both primitive root and score residues');
}
ck(norm(T,p)===0n&&norm(T,q)!==0n&&norm(h,q)===0n&&norm(h,p)!==0n,'strict original axis marks');
ck(gi!==gj&&A*D-B*C===T*(gj-gi),'nonzero exact switched defect');
const Rr=div(Q(sw(I),sw(J)),Q(I,J));
ck(eq(Rr,R(bi*gj*A*D,gi*bj*B*C)),'exact quotient on original actual pairs');
ck(Q(I,J,p) && Q(sw(I),sw(J),p),'old native p charts live');
ck(modR(Rr,q)===1n&&norm(gi,q)===norm(-bi,q)&&norm(gi,q)===norm(gj,q)&&norm(gi,q)===norm(-bj,q),'paid switched same-plane label');
console.log(JSON.stringify({p:String(p),q:String(q),h:String(h),t:String(T),switchDefect:String(gi-gj),paidClass:Number(modR(Rr,q))}));

}
