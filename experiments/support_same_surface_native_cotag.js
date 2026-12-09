const A=(c,m)=>{if(!c)throw Error(m);}, f=x=>x*x*x;
function read([a,y,A0,Z],[b,v,B,V]){
 const C=f(a)-f(y)-f(A0)+f(Z), Cf=f(b)-f(v)-f(B)+f(V),t=f(a)-f(y)-f(b)+f(v);
 const j=a-y,r=A0-Z,k=b-v,s=B-V,D=j*k-r*s,D1=a-b-A0+B,D2=y-v-Z+V;
 const G=f(a)-f(b)-f(A0)+f(B),N=(a-b)*(y-v)-(A0-B)*(Z-V);
 return {C,Cf,t,j,r,k,s,D,D1,D2,G,N,I:C*(j-r)*k*s*(k-s)*D};
}
const alt=([a,y,A0,Z])=>[a,y,-Z,-A0];
function clean(x,p){return [x.C,x.j,x.r,x.k,x.s,x.D1,x.D2,x.G,x.N,x.I].every(t=>t%p!==0n);}
function chi(x,p){x=(x%p+p)%p;if(x===0n)return 0;for(let y=1n;y<p;y++)if(y*y%p===x)return 1;return -1;}
const E=[1n,25n,28n,32n],F=[2n,12n,18n,14n];
const X=read(E,F),Y=read(alt(E),alt(F)),q=11n,p=79n;
A(new Set([...E,...F]).size===8,"physical roots repeat");
A(X.C===X.Cf&&Y.C===Y.Cf&&X.C===Y.C&&X.t===Y.t&&X.t!==0n&&X.t%(p*q)===0n,"same actual lag and both true divisors");
A(!clean(X,q)&&clean(Y,q)&&clean(Y,p),"same alternate chart raw-live at both true primes");
A(new Set([...E,...F].flatMap(z=>[z%p,-z%p].map(r=>(r+p)%p))).size===16,"signed raw p isolation");
const U=[1n,8n,19n,18n],V=[2n,9n,17n,16n],R=read(U,V),l=-7n;
A(new Set([...U,...V]).size===8&&R.C===R.Cf&&R.t===210n&&R.t%5n===0n&&clean(R,5n),"true radial lag fixture");
A(R.j===l*R.r&&R.k===l*R.s&&R.I===R.C*l*(l-1n)**2n*(l*l-1n)*R.r**2n*R.s**4n,"exact radial I factorization");
A(chi(R.I,5n)===chi(R.C*l*(l*l-1n),5n),"radial I component sign");
console.log(JSON.stringify({C:Number(Y.C),t:Number(Y.t),p:Number(p),q:Number(q),bothLive:true,radialI:Number(R.I),radialChi:chi(R.I,5n)}));
