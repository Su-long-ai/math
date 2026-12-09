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

function pow(x,e,p){x=mod(x,p);let r=1n;for(;e;e/=2n,x=x*x%p)if(e%2n)r=r*x%p;return r;}
function chi(z,p){if(z%p===0n)return 0;return pow(z,(p-1n)/2n,p)===1n?1:-1;}
const patterns=[...Array(2)].flatMap((_,b)=>[-1,1].flatMap(u=>[-1,1].map(v=>[b,u,v].join('/'))));
let fixture;
for(const p of [1013n,1103n,1223n,1481n,1607n,1619n,1907n,2027n,2447n]) {
 if(p%3n!==2n)continue;
 for(let L=1n;L<15n;L++){
 const P=p*L,h=X(P),w=P-1n;let R=[];
 for(let z=1n;z<=75n;z++){
  const y=Y(P,z),r=trueEdge(h,y,P,p);if(!r)continue;
  const Q=pf(r.d1).filter(([q,a])=>q>75n&&a===1&&r.d1%q===0n&&[r.ell,r.e,r.G,r.I,r.t,r.d2].every(x=>x%q!==0n)).map(([q])=>q);
  if(!Q.length)continue;
  const add=mod(r.N*pow(r.d1*r.d2,p-2n,p),p),H=chi(r.N*r.d1*r.d2,p),I=chi(r.I,p);
  const key=[add*2n<p?0:1,H,I].join('/');
  if(!(patterns.includes(key)))throw Error('nonlive sign');
  R.push({z,y,r,Q,add,H,I,key});
 }
 const pick=new Map();
 for(const key of patterns){
  let v=R.find(v=>v.key===key&&clean([...h,w,...[...pick.values()].flatMap(v=>v.y.slice(0,3)),...v.y.slice(0,3)],p,x=>x));if(!v)break;pick.set(key,v);
 }
 if(pick.size===patterns.length){fixture={p,L,P,h,pick};break;}
 }
 if(fixture)break;
}
ck(fixture,'one actual proper native star realizes all 8 prescribed mixed cells');
const pp=[...fixture.pick.values()].flatMap(v=>v.Q);ck(new Set(pp).size===pp.length,'physical private q packets');
console.log(JSON.stringify({p:String(fixture.p),P:String(fixture.P),t:String([...fixture.pick.values()][0].r.t),cells:[...fixture.pick].map(([k,v])=>[k,String(v.z),String(v.add),v.Q.map(String)])}));

// Independent characteristic-zero divisor checks for the completed phase.
{

let z=-77n,z3=z**3n,z4=z**4n;
let X=[-161n,-84n,-153n,-10n].map(x=>9n*x);
let Y=[z4, -9n*z+z4,-9n+3n*z3,-9n];
const[a,b,y,v]=X,[A,B,Z,V]=Y, f=x=>x**3n;
const ell=a-b,e=y-v,r=A-B,s=Z-V,j=a-y,k=b-v,R=A-Z,S=B-V;
const D1=ell-r,D2=e-s,G=f(a)-f(b)-f(A)+f(B),C=f(a)-f(y)-f(A)+f(Z);
ck(D1===0n && [D2,G,C,j-R,k,S,k-S,j*k-R*S,ell*e-r*s].every(x=>x!==0n),'exact rational native H private pole');
const p=101;
const mod=x=>((x%p)+p)%p, cut=x=>{let v=x.map(mod);while(v.length&&v.at(-1)===0)v.pop();return v};
function add(a,b){const r=[]; for(let i=0;i<Math.max(a.length,b.length);i++)r.push((a[i]||0)+(b[i]||0));return cut(r)}
const sca=(a,s)=>cut(a.map(x=>x*s));
const mul=(a,b)=>{let r=Array(a.length+b.length).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return cut(r)};
const cube=a=>mul(mul(a,a),a); function rem(a,b){let x=cut(a);let lc=b.at(-1);let i=1;while(i*lc%p!==1)i++;while(x.length>=b.length){let shift=x.length-b.length, s=mod(-x.at(-1)*i);x=add(x,Array(shift).fill(0).concat(sca(b,s)));}return x;}
function gcd(a,b){a=cut(a);b=cut(b);while(b.length)[a,b]=[b,rem(a,b)];return a;}
const S0=[1,-3,0,0,9],R0=[1,0,0,-9,9],D10=[-77,-3],D20=[-143,0,0,-9],RR=[0,3],SS=[0,0,0,9],G0=add([(-161)**3-(-84)**3],add(sca(cube([0,0,0,0,9]),-1),cube([0,-3,0,0,9]))),C0=add([(-161)**3-(-153)**3],add(sca(cube([0,0,0,0,9]),-1),cube([-1,0,0,9])));
const fac=[D10,D20,G0,C0,add([-8],sca(R0,-1)),add([(-77)*(-143)],sca(mul(RR,SS),-1)),S0.slice(1).map((a,i)=>a*(i+1))];
ck(fac.every(f=>gcd(S0,f).length===1),'mod 101 certifies private squarefree I factor over Q');

}
