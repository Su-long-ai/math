/* Exact B04 quartic, true one-parameter CRT collisions, and weighted Gram fixture.
 * Run: node experiments/support_b04_weighted_true_discriminant.js */
function test() {
  function ok(b, why) { if (!b) throw Error(why); }
  const pow = (x, d) => x ** BigInt(d);
  const f = (x, k = 0n) => x*x*x+k*x;
  const mod = (x,p) => (x%p+p)%p;
  const res = (x,p) => Number(mod(x, BigInt(p)));
  const modn = (x,p) => (x%p+p)%p;
  const inv = (x,p) => {
    for (let y=1;y<p;y++) if (modn(x*y,p)===1) return y;
    throw Error("nonunit");
  };
  const U = (r,h=9n) => [h*(6n*r*r*r-1n),h*(6n*r*r*r+1n),h*6n*r*r];
  const code = ([x,b,y]) => [x-b+y,x*x-b*b+y*y];
  const level = ([x,b,y],k=0n) => f(x,k)-f(b,k)+f(y,k);
  const coeff = (tr,k=0n) => {
    const [H,Q]=code(tr), S=level(tr,k)-k*H;
    return [9n*Q*Q-12n*S*H,12n*S,-18n*Q,12n*H,-3n];
  };
  const evalat = (a,x) => [...a].reverse().reduce((u,v)=>u*x+v,0n);
  const reductionOK = ([x,w,y], p) => {
    const j=x-w,b=y-w;
    return res(6n*j*b*(9n*j*j-14n*j*b+9n*b*b),p)!==0;
  };
  let fieldChecks=0, rootsChecked=0, actual=0;
  for (const u of [[12n,10n,64n],[9n,1n,64n],U(1000n),U(1200n)]) {
    const [x,b,y]=u, [H,Q]=code(u), j=x-b,d=y-b, P=j*d;
    for (const k of [-9n,0n,12n]) for (const z of [0n,24n,90n,171n,90000n]) {
      const t=level(u,k)-f(z,k), BH=H-z, BQ=Q-z*z, X=z-H;
      const D=9n*BQ*BQ+12n*k*BH*BH-12n*t*BH;
      const cross=(x-b)*(x-z)*(y-b)*(y-z);
      ok(D===evalat(coeff(u,k),z),"fixed S coefficient expansion");
      ok(D===36n*cross-3n*pow(BH,4),"genuine signed cross gap");
      ok(D===-3n*(pow(X,4)-12n*P*X*X-12n*P*(j+d)*X-12n*P*P),"positive-definite quartic");
      fieldChecks++;
    }
  }
  function trim(a) {
    while (a.length && a.at(-1)===0) a.pop();
    return a;
  }
  function rem(a,b,p) {
    a=[...a];
    while(a.length>=b.length && a.length) {
      let k=a.length-b.length, c=modn(a.at(-1)*inv(b.at(-1),p),p);
      for(let i=0;i<b.length;i++) a[i+k]=modn(a[i+k]-c*b[i],p);
      trim(a);
    }
    return a;
  }
  function gcd(a,b,p) {
    while (b.length) [a,b]=[b,rem(a,b,p)];
    return a;
  }
  const SC=-1458n, LC=-128n, c=1n-1331n, TA=6000;
  for(let r=TA;r<TA+80;r++) for(let s=10*TA;s<10*TA+30;s++) {
    const u=U(BigInt(r)), back=U(BigInt(s),4n);
    const [x,wf,y]=u,[z,v,w]=back;
    const a=f(x)-f(wf), b=f(z)-f(y), d=f(v)-f(w);
    ok(new Set([x,wf,y,z,v,w,1n,11n]).size===8,"eight actual distinct OT roots");
    ok(level(u)===SC && level(back)===LC && SC-c===LC,"literal exact S,L,c");
    ok(a-b===c-d && a-b===SC-f(z) && a-c===LC-f(y)
       && a-b!==0n && a-c!==0n,"true nonzero original t/u");
    actual++;
  }
  function rec(u,p) {
    // First 3 signed Newton moments -> first 3 coefficients, no root labels as inputs.
    const [H,Q]=code(u), S=level(u);
    const h=res(H,p), q=res(Q,p), s=res(S,p);
    const c1=modn(-h,p), c2=modn((h*h-q)*inv(2,p),p);
    const c3=modn((-s-c1*q-c2*h)*inv(3,p),p);
    const b=modn(c3*inv(c2,p),p); 
    ok(b===res(u[1],p),"signed-series residue reconstructs actual negative root");
    const sum=modn(h+b,p), product=modn(c2+b*sum-b*b,p);
    ok(sum===res(u[0]+u[2],p) && product===res(u[0]*u[2],p),"positive roots unordered");
  }
  function chi(x,p) {
    x=modn(x,p);
    if(x===0) return 0;
    let y=1, v=x;
    for(let e=(p-1)/2;e>0;e=Math.floor(e/2)){ if(e%2) y=y*v%p; v=v*v%p; }
    return y===1?1:-1;
  }
  const moduli=[29,31], m=29*31, cnt=new Map();
  let good=0;
  for(let r=TA;r<2*TA;r++) {
    const u=U(BigInt(r)), [H,Q]=code(u), a=coeff(u);
    ok(H===54n*BigInt(r)**2n-18n &&
       Q===2916n*BigInt(r)**4n-1944n*BigInt(r)**3n,"one-parameter moment curve");
    for (const p of [7,11,13,17,29,31]) if(reductionOK(u,p)) {
      const ap=a.map(x=>res(x,p)), dp=trim(ap.slice(1).map((x,i)=>(i+1)*x%p));
      ok(gcd(ap,dp,p).length===1,"good quartic squarefree over algebraic closure");
      rec(u,p);
      rootsChecked++;
    }
    if(!moduli.every(p=>reductionOK(u,p))) continue;
    const key=res(H,m)+","+res(Q,m);
    cnt.set(key,1+(cnt.get(key)||0)); good++;
  }
  const off=[...cnt.values()].reduce((s,x)=>s+x*(x-1),0);
  ok(off>0.45*TA*TA/m && off>8*TA*TA/(m*m), "sharp one-dimensional offdiagonal, not random 2D");
  // Real full CRT rows from a bank of genuine same-level fronts. All row frequencies
  // are pre-deletion normalized. The fixture uses each distinct CRT code once below
  // plus extra count up to its true actual frequency; none are invented roots.
  const [p,q]=[13,17], mm=p*q, P=Math.sqrt(mm), hist=new Map(), lp=new Map(), lq=new Map();
  for(let r=TA;r<TA+3*mm;r++){
    const u=U(BigInt(r)), [H,Q]=code(u), s=res(H,p)+","+res(Q,p), t=res(H,q)+","+res(Q,q), v=s+";"+t;
    lp.set(s,1+(lp.get(s)||0)); lq.set(t,1+(lq.get(t)||0));
    if(!reductionOK(u,p)||!reductionOK(u,q)) continue;
    const e=hist.get(v)||{u,s,t,n:0}; e.n++; hist.set(v,e);
  }
  const rows=[...hist.values()].filter(e=>e.n/(3*mm)<=1/P
       && lp.get(e.s)/(3*mm)<=1/Math.sqrt(P) && lq.get(e.t)/(3*mm)<=1/Math.sqrt(P));
  for(const e of rows){
    e.w=e.n/(3*mm); e.cv=[p,q].map(pr=>{
      const a=coeff(e.u).map(x=>res(x,pr));
      return Array.from({length:pr},(_,x)=>chi(a.reduceRight((v,c)=>(v*x+c)%pr,0),pr));
    });
    e.full=Array.from({length:mm},(_,x)=>e.cv[0][x%p]*e.cv[1][x%q]);
  }
  const dot=(a,b)=>a.reduce((s,x,k)=>s+x*b[k],0);
  let cSame=0, cBoth=0, cDiag=0;
  for(let i=0;i<rows.length;i++) for(let j=0;j<rows.length;j++){
    const a=rows[i],b=rows[j], g=dot(a.full,b.full);
    ok(g===dot(a.cv[0],b.cv[0])*dot(a.cv[1],b.cv[1]),"exact complete CRT tensor row Gram");
    if(i===j)cDiag++;
    else if(a.s===b.s || a.t===b.t)cSame++;
    else cBoth++;
  }
  ok(cDiag>0&&cSame>0&&cBoth>0,"test all geometrically distinct Gram cases");
  for(let l=0;l<10;l++){
    const v=rows.map((_,i)=>Math.sin((i+1)*(l+1)));
    const linear=Array.from({length:mm},(_,z)=>rows.reduce((s,a,i)=>s+a.full[z]*Math.sqrt(a.w)*v[i],0));
    const dv=rows.reduce((s,a,i)=>s+mm*a.w*v[i]*v[i],0);
    const all=rows.reduce((s,a,i)=>s+Math.sqrt(a.w)*Math.abs(v[i]),0)**2;
    const oneAxis=(axis)=>{
      const g=new Map();
      rows.forEach((a,i)=>g.set(a[axis],(g.get(a[axis])||0)+Math.sqrt(a.w)*Math.abs(v[i])));
      return [...g.values()].reduce((s,w)=>s+w*w,0);
    };
    const maj=dv+49*P*all+7*q*Math.sqrt(p)*oneAxis("t")+7*p*Math.sqrt(q)*oneAxis("s");
    ok(dot(linear,linear)<=maj+1e-8, "weighted covariance majorants");
  }
  return { fieldChecks, rootsChecked, actual, off, eligibleFronts:good, collidedCodeClasses:cnt.size,
           gramRows:rows.length, gramPairs:[cDiag,cSame,cBoth] };
}
if (typeof module!=="undefined" && typeof require!=="undefined" && require.main===module)
  console.log(test());
