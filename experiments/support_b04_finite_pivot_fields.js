/* Same-record finite B04 discriminants and exact squareclass rank.
 * Run: node experiments/support_b04_finite_pivot_fields.js */
function test() {
  const check=(p,m)=>{if(!p)throw Error(m);};
  const f=(x,k)=>x**3n+k*x;
  const mod=(x,p)=>(x%p+p)%p;
  const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n));
  const mult=(a,b)=>{
    const A=Array(a.length+b.length-1).fill(0n);
    a.forEach((x,i)=>b.forEach((y,j)=>A[i+j]+=x*y));
    return A;
  };
  const scale=(a,c)=>a.map(v=>v*c);
  const trim=a=>{while(a.length&&a.at(-1)===0n)a.pop();return a;};
  const hv=(a,z)=>a.reduceRight((v,x)=>v*z+x,0n);
  const data=([x_1,x_2,y],k)=>{
    const H=x_1-x_2+y,Q=x_1*x_1-x_2*x_2+y*y,S=f(x_1,k)-f(x_2,k)+f(y,k);
    return [H,Q,S];
  };
  function poly(k,U,which){
    const [H,Q,S]=data(U,k), d=[H,-1n], e=[Q,0n,-1n], t=[S,-k,0n,-1n];
    if(which<0) return add(add(scale(mult(e,e),9n),scale(mult(d,d),12n*k)),scale(mult(t,d),-12n));
    const r=which===3?[0n,1n]:[U[which]], r2=mult(r,r);
    const beta=add(scale(r2,3n),[k]), B_r=add(scale(r2,-18n),[2n*k]);
    return trim(add(add(scale(mult(t,t),-3n),scale(mult(r,mult(t,e)),12n)),
                      add(mult(B_r,mult(t,d)),mult(mult(beta,beta),mult(d,d)))));
  }
  function gcdseq(a,p){
    const inv=x=>{for(let i=1n;i<p;i++)if(mod(i*x,p)===1n)return i;throw Error("inverse");};
    let A=trim(a.map(v=>mod(v,p))), B=trim(A.slice(1).map((v,i)=>mod(v*BigInt(i+1),p)));
    const out=[A.length-1,B.length-1];
    while(B.length){
      const C=[...A], invLead=inv(B.at(-1));
      while(C.length&&C.length>=B.length){
        const i=C.length-B.length, ratio=mod(C.at(-1)*invLead,p);
        for(let j=0;j<B.length;j++) C[j+i]=mod(C[j+i]-ratio*B[j],p);
        trim(C);
      }
      A=B;B=C;
      if(B.length)out.push(B.length-1);
    }
    return out;
  }
  let quartets=0, coefficients=0, charts=0;
  for(let k of [-9n,0n,1n,15n]) for(let U of [[4n,2n,3n],[12n,10n,64n],[22n,3n,104n],[19n,8n,32n]]){
    const [H,Q,S]=data(U,k), J=9n*H*H-12n*Q-4n*k, B=k*H+3n*S;
    for(let i=0;i<4;i++){
      const D=poly(k,U,i);
      if(i<3) {
        const r=U[i], kr=2n*k-18n*r*r, b=3n*r*r+k;
        check(D.length===7&&D[6]===-3n&&D[5]===12n*r,"literal fixed pivot leading");
        check(D[3]===6n*S+12n*r*(k-Q)-kr*H,"fixed pivot cubic coefficient");
        check(D[1]-k*D[3]===-kr*S-12n*r*k*k-2n*b*b*H,"fixed pivot linear decoder");
      } else {
        check(D.length===5&&D[4]===J&&D[3]===4n*B,"variable pivot leading and cubic");
        check(D[2]===6n*k*H*H-12n*k*Q-18n*S*H&&D[0]===B*(B-4n*S),"variable pivot decoder");
      }
      coefficients++;
    }
    for(let Z of [1n,7n,90n,117n,184n,999n]){
      if(U.includes(Z))continue;
      const X=[U[0],U[1],U[2],Z], T=S-f(Z,k), h=H-Z,e=Q-Z*Z;
      const signed=a=>a[0]-a[1]+a[2]-a[3];
      for(let i=0;i<4;i++){
        const r=X[i];
        const A1=(3n*r*r+k)*h,A2=3n*r*(e-2n*r*h),A3=T-3n*r*e+(3n*r*r-k)*h;
        check(A1+A2+A3===T,"known actual ratio 1");
        check(A3===signed(X.map(x=>(x-r)**3n)),"true chart leading dilation coeff");
        if(i===3)check(3n*A3+2n*A2+A1===3n*S-2n*k*H-(3n*Q+k)*Z,"variable-pivot derivative");
        for(let rho of [-2n,0n,1n,3n]){
          const dilated=signed(X.map(x=>f(r+rho*(x-r),k)))-T;
          check(dilated===A3*rho**3n+A2*rho*rho+A1*rho-T,"actual affine dilation");
          check(dilated===(rho-1n)*(A3*rho*rho+(A3+A2)*rho+T),"actual known-root division");
          charts++;
        }
        check(hv(poly(k,U,i),Z)===(A3+A2)**2n-4n*A3*T,"literal finite field discriminant");
      }
      quartets++;
    }
  }
  const good=[4n,2n,3n], polys=[-1,0,1,2,3].map(i=>poly(0n,good,i));
  const P=polys.reduce(mult);
  check(P.length===27&&mod(P[26],13n)!==0n,"degree-26 leading unit witness");
  const euclid=gcdseq(P,13n);
  check(euclid.at(-1)===0,"entire geometric product is squarefree mod 13");
  const exc=poly(0n,[1n,10n,9n],2);
  check(hv(exc,6n)===0n&&hv(exc.slice(1).map((v,i)=>v*BigInt(i+1)),6n)===0n,"true nonsquarefree exception");
  const first=[12n,10n,64n], rear=[90n,117n,104n], C=[22n,3n], k=0n;
  const [z,v,w]=rear, [x1,x2,y]=first, [c1,c2]=C;
  const a=f(x1,k)-f(x2,k), b=f(z,k)-f(y,k), c=f(c1,k)-f(c2,k), d=f(v,k)-f(w,k);
  const t=a-b, u=a-c;
  check(new Set([...first,...rear,...C]).size===8&&a-b===c-d&&t!==0n&&u!==0n,"true physical OT record");
  check(t%83n===0n&&u%761n===0n,"two true native prime labels");
  const fields=[...[-1,0,1,2,3].map(i=>hv(poly(k,first,i),z)),
                ...[-1,0,1,2,3].map(i=>hv(poly(k,[c1,c2,w],i),v))];
  check(fields.every(x=>x!==0n),"exact field representatives nonzero");
  for(let i of [1,2,3,4,6,7,8,9]){
    const r=mod(fields[i],83n);
    check(Array.from({length:83},(_,x)=>BigInt(x*x)%83n).includes(r),"native finite fields split or ramify");
  }
  const primeList=[5,23,29,37,41,43,47,59,61,97];
  function word(p){
    const pB=BigInt(p),sq=new Set(Array.from({length:(p-1)/2},(_,i)=>BigInt((i+1)**2%p)));
    return fields.reduce((n,d,i)=>{const r=mod(d,pB);check(r!==0n,"rank certificate tests are units");return n+(sq.has(r)?0:1<<i);},0);
  }
  const words=primeList.map(word), basis=Array(10).fill(0);
  for(const W of words) {
    let x=W;
    for(let i=9;i>=0;i--) if(x>>i&1) {
      if(basis[i])x^=basis[i]; else {basis[i]=x;break;}
    }
  }
  check(basis.every(Boolean),"ten EXACT independent rational squareclasses by sign certificate");
  // Laurent coefficients of the simple leading-1 B04 branch through order minus five.
  const j=1n,L=3n, kap=6n, tt=6n, A1=2n*(j+1n)*L+(j+1n)**2n-1n;
  const c2b=tt/(3n*j), c4=-kap*c2b/3n, c5=-A1*c2b*c2b/j;
  const dz=new Map([[-2,c2b],[-4,c4],[-5,c5]]), Pser=new Map();
  function inc(p,k,v){p.set(k,(p.get(k)||0n)+v);}
  for(const [i,co] of dz){
    inc(Pser,i+2,3n*j*co);inc(Pser,i,kap*j*co);
    for(const [l,c] of dz)inc(Pser,1+i+l,3n*A1*co*c);
  }
  check(Pser.get(0)===tt&&[-1,-2,-3].every(i=>(Pser.get(i)||0n)===0n),"unit branch distinguishing coefficients");
  return {quartets,coefficients,charts,euclid,fields:fields.map(String),primeList,words,rank:10};
}
if(typeof module!=="undefined"&&typeof require!=="undefined"&&require.main===module)
  console.log(test());
