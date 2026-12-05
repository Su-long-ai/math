// Exact diagnostic for the Fermat six-direction sign, not a test of the Geiser Weil proof.
'use strict';
const eq=(x,y,msg)=>{if(x!==y)throw Error(msg+': '+x+' != '+y);};
const ok=(x,msg)=>{if(!x)throw Error(msg);};
const Eps=[1n,-1n,-1n,1n];
function bareiss(X) {
 const A=X.map(a=>a.slice()); let sg=1n,d=1n;
 for(let i=0;i<A.length-1;i++){
  let k=i;while(k<A.length&&A[k][i]===0n)k++;if(k===A.length)return 0n;
  if(k!==i){[A[i],A[k]]=[A[k],A[i]];sg=-sg;}
  const l=A[i][i];
  for(let j=i+1;j<A.length;j++)for(let k=i+1;k<A.length;k++) {
   const m=A[j][k]*l-A[j][i]*A[i][k];if(m%d)throw Error("Bareiss exact division");A[j][k]=m/d;
  } for(let j=i+1;j<A.length;j++)A[j][i]=0n;
  d=l;
 }return sg*A.at(-1).at(-1);
}
function sylv(f,g) {
 const m=f.length-1,n=g.length-1,Z=Array.from({length:m+n},()=>Array(m+n).fill(0n));
 for(let i=0;i<n;i++)for(let j=0;j<=m;j++)Z[i][i+j]=f[m-j];
 for(let i=0;i<m;i++)for(let j=0;j<=n;j++)Z[i+n][i+j]=g[n-j];
 return bareiss(Z);
}
function at(c,x){const [_,b,d,e,f]=c,a=b+d*x;
 const q=[f*(b+d*x*x)+a*a,2n*a*e,f*e+e*e];
 const C=[f*f*(b+d*x*x*x)-a*a*a,-3n*a*a*e,-3n*a*e*e,f*f*e-e*e*e];
 return sylv(q,C);
}
function forex(c) {
 let a=Array.from({length:7},(_,i)=>at(c,BigInt(i)));
 let p=Array(7).fill(0n), b=[1n], fac=1n;
 for(let i=0;i<=6;i++){
  for(let j=0;j<b.length;j++){if(720n%fac)throw Error("dim");p[j]+=720n/fac*b[j]*a[0];}
  let cc=Array(b.length+1).fill(0n);for(let j=0;j<b.length;j++){cc[j]-=BigInt(i)*b[j];cc[j+1]+=b[j];}
  b=cc;fac*=BigInt(i+1);
  a=a.slice(1).map((x,j)=>x-a[j]);
 }
 p=p.map(a=>{if(a%720n)throw Error("interp");return a/720n;});
 while(p.length && !p.at(-1))p.pop();
 return p;
}
function G(a,b){if(a<0)a=-a;if(b<0)b=-b;for(;b;)[a,b]=[b,a%b];return a;}
function prim(p){const g=p.reduce(G);return p.map(x=>x/g);}
function disc(p){const n=p.length-1;const r=sylv(p,p.slice(1).map((x,i)=>BigInt(i+1)*x));if(r%p.at(-1))throw Error("divide");return ((n*(n-1)/2)%2?-1n:1n)*r/p.at(-1);}
function pp(c){let out=1n;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)out*=c[i]+c[j];return out;}
const isqrt=x=>{if(x<2n)return x;let z=1n<<BigInt(Math.ceil(x.toString(2).length/2)),w=(z+x/z)>>1n;while(w<z){z=w;w=(z+x/z)>>1n;}return z;};

const cube=x=>x*x*x, score=R=>R.reduce((a,x,i)=>a+Eps[i]*cube(x),0n);
const mod=(x,p)=>(x%p+p)%p;
const Q=(x,y)=>x*x+x*y+y*y;
const V=u=>9n*u**4n, Y=u=>V(u)-3n*u, Z=u=>9n*u**3n-1n;
function chi(z,p){
 z=mod(z,p);if(!z)return 0;
 let w=1n;for(let k=0n;k<(p-1n)/2n;k++)w=mod(w*z,p);
 if(w===1n)return 1;if(w===p-1n)return -1;throw Error('not prime');
}
function rootClass(c) {
 const p=prim(forex(c));eq(p.length,7,'projection sextic degree');
 const D=disc(p),N=pp(c);ok(D&&N,'live exact sign invariants');
 const g=G(D,N), square=-(D/g)*(N/g);ok(square>0n,'sign agreement');
 const s=isqrt(square);eq(s*s,square,'same squareclass');
 return {p,D,N};
}
const b=rootClass([1n,2n,3n,5n,-11n]);
eq(b.p.map(String).join(','),'-336,1512,-3237,4096,-3456,1728,-432','integer normalizer');
eq(b.N,87091200n,'pair product');
eq(b.D,-(5018112000n**2n)*b.N,'constant minus one modulo squares');
rootClass([1n,-8n,-27n,64n,-30n]);
rootClass([3n,4n,9n,5n,-21n]);

const w=22n,x=12n*V(w),E=[9n*V(w),Y(w),Z(w),10n*V(w)],t=score(E),p=79n;
eq(t,x**3n+1n,'same fixed t');eq(t%p,0n,'native prime');ok(t%(p*p),'native valuation one');
const F=j=>[x,Y(j),Z(j),V(j)];
const lattice=[...E,...F(9n),...F(14n).slice(1)];
const signed=lattice.flatMap(x=>[x,-x]);
eq(new Set(signed.map(x=>mod(x,p))).size,22,'common signed raw palette');
eq(new Set(signed.map(x=>mod(x**3n,p))).size,22,'common signed score palette');
function phi([a,b],[c,d]) {
 const n=((a-b)*Q(c,d)-(c-d)*Q(a,b))*(c**3n-a**3n);
 const v=(c-a)*Q(d,b)-(d-b)*Q(c,a);
 ok(mod(n*v,p),'all angular factors live');return chi(n*v,p);
}
function native(j) {
 const F0=F(j);eq(score(F0),t,'actual target on same level');
 const A=E.reduce((a,x,i)=>a+Eps[i]*x*x*F0[i],0n);
 const B=E.reduce((a,x,i)=>a+Eps[i]*x*F0[i]*F0[i],0n);
 const P=E.map((x,i)=>(B-t)*x-(A-t)*F0[i]), z=B-A;
 ok(mod(A*B*z,p),'actual live native secant');
 const c=P.map((x,i)=>Eps[i]*x**3n).concat([-t*z**3n]);
 eq(c.reduce((a,x)=>a+x,0n),0n,'exact projective third point');
 ok(c.slice(0,4).every(x=>mod(x,p)),'raw support');
 ok(mod(pp(c),p),'no pair wall modulo p');
 const D=rootClass(c).D;
 const gcd=G(D,pp(c));let a=D/gcd,bb=pp(c)/gcd;
 let vp=0;while(a%p===0n){a/=p;vp++;}
 while(bb%p===0n){bb/=p;vp--;}
 eq(vp%2,0,'even valuation in the discriminant ratio');
 eq(chi(a*bb,p),chi(-1n,p),'local unit part of discr quotient');
 const raw=P.reduce((a,x)=>mod(a*x,p),1n);
 eq(chi(-pp(c),p),chi(raw,p),'native sign is character of four secant roots');
 const e1=E.slice(0,2),e2=E.slice(2),f1=F0.slice(0,2),f2=F0.slice(2);
 return {u:String(j),P:P.map(x=>String(mod(x,p))),raw:String(raw),discSign:chi(raw,p),
  literalVsign:phi(e1,f1)*phi(e2,f2)*phi(e1,e2)*phi(f1,f2)};
}
const a=native(9n), d=native(14n);
eq(a.discSign,1,'positive S6-sign observation');
eq(d.discSign,-1,'negative S6-sign observation');
eq(a.literalVsign,d.literalVsign,'S6-sign is distinct from literal V sign');
console.log(JSON.stringify({p:String(p),t:String(t),native:[a,d]}));

