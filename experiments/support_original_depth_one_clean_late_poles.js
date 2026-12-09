/* Clean true native valuation-one moving Mahler star; no borrowed prime. */
const ck=(b,s)=>{if(!b)throw Error(s);}, a0=x=>x<0n?-x:x, f=x=>x*x*x;
const U=z=>9n*z**4n,V=z=>3n*z-9n*z**4n,W=z=>1n-9n*z**3n;
const X=P=>[102n*P-161n,53n*P-84n,97n*P-153n,7n*P-10n];
const Y=(P,z)=>[U(z),-V(z),-W(z),P-1n];
function gcd(a,b){a=a0(a);b=a0(b);while(b)[a,b]=[b,a%b];return a;}
function pf(N){let n=a0(N),z=[];for(let p=2n;p*p<=n;p++)if(n%p===0n){let h=0;while(n%p===0n){n/=p;h++;}z.push([p,h]);}if(n>1n)z.push([n,1]);return z;}
const mod=(x,p)=>((x%p)+p)%p;
function clean(X,p,g){const v=X.flatMap(x=>[mod(g(x),p),mod(-g(x),p)]);return !v.includes(0n)&&new Set(v).size===v.length;}
function trueEdge(X,Y,P,p){
 const[a,b,y,v]=X,[A,B,Z,V]=Y,t=f(a)-f(b)-f(y)+f(v);
 ck(t===f(A)-f(B)-f(Z)+f(V)&&t===(P-1n)**3n+1n&&t%p===0n&&t%(p*p)!==0n,'literal common nonzero t at v_p=1');
 const ell=a-b,e=y-v,r=A-B,s=Z-V,d1=ell-r,d2=e-s,j=a-y,k=b-v,R=A-Z,S=B-V;
 const C=f(a)-f(y)-f(A)+f(Z),G=f(a)-f(b)-f(A)+f(B),I=C*(j-R)*k*S*(k-S)*(j*k-R*S),N=G*(ell*e-r*s);
 ck(d1===49n*P-77n-r&&r%3n===0n,'exact prime cofactor relation');
 if([d1,d2,C,G,I,N].some(x=>x%p===0n))return null;
 return {d1,d2,C,G,I,ell,e,t,N,den:a0(d1*d2)/gcd(d1*d2,N)};
}
const a=[153n,84n,-10n,-161n],b=[-97n,-53n,7n,102n],fold=g=>a.reduce((S,x,i)=>S+g(x,b[i]),0n);
ck(fold((x,y)=>x**3n)===0n&&fold((x,y)=>x*x*y)===1n&&fold((x,y)=>x*y*y)===-1n&&fold((x,y)=>y**3n)===1n,'exact binary cubic identity');
const p=173n, P=11n*p, h=X(P);
ck([p%3n, P%p, P%(p*p)].join()===['2','0',String(P)].join(),'native depth and inertness');
ck(X(1n).every(u=>u!==0n),'no source root proportional to the shared slot');
for(let i=0;i<4;i++)for(let j=0;j<i;j++)ck(X(1n)[i]*X(2n)[j]!==X(1n)[j]*X(2n)[i],'pairwise source affine determinants');
let rows=[],base=[...h,P-1n];
for(let z=1n;z<=15n;z++){
 const y=Y(P,z),r=trueEdge(h,y,P,p);if(!r)continue;
 const roots=[...base,...rows.flatMap(s=>s.y.slice(0,3)),...y.slice(0,3)];if(!clean(roots,p,x=>x)||!clean(roots,p,f))continue;
 const Q=pf(r.den).filter(([q,v])=>q>15n&&v===1&&r.d1%q===0n&&[r.ell,r.e,r.G,r.I,r.t,r.d2].every(z=>z%q!==0n)).map(([q])=>q);
 if(Q.length)rows.push({z,y,Q,r});
}
ck(rows.length>=4,'true distinct proper partners');
const all=rows.flatMap(z=>z.Q);ck(new Set(all).size===all.length,'prime names are row-private');
console.log(JSON.stringify({p:String(p),P:String(P),t:String(rows[0].r.t),X:h.map(String),Y:rows.map(({z,y,Q,r})=>[String(z),y.map(String),Q.map(String),String(r.den)])}));
