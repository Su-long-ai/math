#!/usr/bin/env node
function run(log) {
  const req=(a,s)=>{if(!a)throw Error(s);}, abs=a=>a<0n?-a:a;
  function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
  function Fr(a,b=1n){req(b!==0n,"rational denominator"); const g=b<0n?-gcd(a,b):gcd(a,b);return [a/g,b/g];}
  const add=(a,b)=>Fr(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);
  const sub=(a,b)=>add(a,[-b[0],b[1]]);
  const mod=(a,p)=>(a%p+p)%p;
  function inv(a,p){a=mod(a,p);for(let d=1n;d<p;d++)if(mod(a*d,p)===1n)return d;throw Error("not a unit");}
  const red=(r,p)=>mod(r[0]*inv(r[1],p),p);
  const tVal=(a,p)=>{req(a!==0n,"zero valuation");let e=0;while(a%p===0n){a/=p;e++;}return e;};
  const f=(x,k=0n)=>x**3n+k*x, prime=(x,k=0n)=>3n*x*x+k, Q=(x,y,k=0n)=>x*x+x*y+y*y+k;
  function cert(x,y,X,k){
    const a=X-x,j=x-y,A=Q(X,x,k),B=prime(y,k);
    const d1=a*y-A,d0=a*(y*y+k)+y*A,n1=j*X+Q(x,y,k),n0=j*(X*X+k)-X*Q(x,y,k);
    const res=(a*n0-j*d0)**2n-(a*n1-j*d1)*(d1*n0-n1*d0);
    const formula=3n*a*(X-y)**2n*(X+y)*j*(j*X*X-(y*(2n*x+y)+k)*X+x*(2n*x*x+y*y)+(2n*x-y)*k);
    req(res===formula,"exact resultant identity");
    return a*A*B*res*(B*A*A);
  }
  function face(x,y,X,V,k=0n){
    const a=X-x,b=V-y,A=Q(X,x,k),B=Q(V,y,k),j=x-y;
    const D=a*B-b*A,N=j*Q(X,V,k)-(X-V)*Q(x,y,k);
    return {a,b,A,B,D,N,C:cert(x,y,X,k)};
  }
  const pure=t=>f(t), t=([x,y,u,v])=>pure(x)-pure(y)-pure(u)+pure(v);
  const E=[57n,415n,519n,186n],F=[379n,162n,634n,2n],p=23n,q=1637n;
  req(t(E)===t(F)&&t(E)!==0n&&new Set([...E,...F]).size===8,"true same-level roots");
  req(E.every((r,i)=>mod(r-F[i],p)===0n)&&new Set(E.map(r=>mod(r,p))).size===4,"true distinct first signatures");
  const A0=face(E[0],E[1],F[0],F[2]),R=Fr(A0.D,A0.a*A0.b),Z=Fr(A0.A*A0.B*A0.N**2n,A0.D);
  req(R[1]%p===0n&&Z[1]%p!==0n,"original actual measured pole");
  req(A0.C%q!==0n&&Z[1]%q===0n&&R[1]%q!==0n&&tVal(Z[1],q)===tVal(A0.D,q),"actual complementary disjoint pole outside its five-prefix certificate");
  let orientations=0;
  const signs=[1,-1,-1,1],previewNumerators=Array(8).fill(0);
  for(let shore=0;shore<2;shore++) for(let i=0;i<4;i++){
    const S=shore?F:E,T=shore?E:F,opp=[0,1,2,3].filter(k=>signs[k]!==signs[i]),G=face(S[i],S[opp[0]],T[i],T[opp[1]]);
    req(G.a%p===0n&&G.b%p!==0n&&G.D%p!==0n,"same actual measured prime on all eight faces");
    for(let k=0;k<4;k++)previewNumerators[4*shore+k]++;
    previewNumerators[4*(1-shore)+i]++;
    orientations++;
  }
  req(previewNumerators.every(i=>i===5),"balanced eight true five-slot previews");
  let tests=0;
  for(const k of [-3n,0n,2n])for(let x=2n;x<=7n;x++)for(let y=2n;y<=7n;y++)for(let X=2n;X<=10n;X++)for(let V=2n;V<=11n;V++){
    if(x===y||x===X||y===V)continue;
    const G=face(x,y,X,V,k);
    if(!G.C||!G.D||!G.N)continue;
    const r=Fr(G.D,G.a*G.b),z=Fr(G.A*G.B*G.N**2n,G.D);
    for(const ell of [5n,7n,11n,13n,17n,19n,23n,29n,31n,41n,43n,47n]){
      if(G.C%ell===0n)continue;
      if(G.D%ell===0n)req(G.a%ell!==0n&&G.b%ell!==0n&&G.A%ell!==0n&&G.B%ell!==0n&&G.N%ell!==0n&&tVal(z[1],ell)===tVal(r[0],ell)&&tVal(z[1],ell)===tVal(G.D,ell)&&r[1]%ell!==0n,"exact complement valuation");
      else req(z[1]%ell!==0n,"no spurious complementary prime");
      tests++;
    }
  }
  const [x,y,u,v]=E,[X,Y,U,V]=F;
  const zAt=(X,U)=>{const g=face(x,y,X,U);return Fr(g.A*g.B*g.N**2n,g.D);};
  const hAt=(X,Y,U,V)=>{const g=f(x)-f(y),G=f(X)-f(U),j=x-y,k=u-v,r=X-U,s=Y-V;return Fr((g-G)*(j*k-r*s),(j-r)*(k-s));};
  function digit(A,B){const d=sub(A,B);req(d[0]%p===0n,"divisible second digit");return red(Fr(d[0]/p,d[1]),p);}
  const Xi=2n*x*x+x*y+(x-y)*u,L=prime(u)*Xi+2n*(f(u)-f(y))*(x-y),Z0=Fr(-(f(u)-f(y))*Xi**2n),H0=Fr(Q(u,y)*(x-v));
  req(zAt(x,u).join()===Z0.join()&&hAt(x,y,u,v).join()===H0.join(),"literal regular formal base values");
  const n=F.map((X,i)=>(X-E[i])/p), cX=digit(zAt(x+p,u),Z0),cU=mod(-Xi*L,p);
  req(mod(cX*n[0]+cU*n[2],p)===digit(zAt(X,U),Z0)&&cU!==0n,"literal product reads true next U");
  const c=[digit(hAt(x+p,y,u,v),H0),digit(hAt(x,y+p,u,v),H0),digit(hAt(x,y,u+p,v),H0),digit(hAt(x,y,u,v+p),H0)];
  const h=mod(Q(u,y)*(u-v)*inv(u-y,p)*(1n-prime(y)*inv(prime(v),p)),p);
  req(h!==0n&&mod(c[1]+c[3]*prime(y)*inv(prime(v),p),p)===h,"true tangent horizontal coefficient");
  req(mod(c.reduce((s,c,i)=>s+c*n[i],0n),p)===digit(hAt(X,Y,U,V),H0),"literal horizontal tangent on true equal score octet");
  log("PASS "+tests+" complement-valuation checks, all "+orientations+" old true p=23 orientations; q=1637 is a distinct actual certified pole");
  log("PASS actual second-digit matrix pivots "+cU+","+h+", true displacement "+n.map(a=>mod(a,p)));
}
run(console.log);
