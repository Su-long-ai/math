/* Actual independent centers with one C08 absolute half-label, and reverse port checks.
 * Run: node experiments/support_c08_independent_center_fricke_bridge.js */
function test() {
  const check=(a,why)=>{if(!a)throw Error(why);};
  const p=263n, f=(x,k=0n)=>x**3n+k*x;
  const R=(u,v,k=0n)=>u*u+u*v+v*v+k;
  const mod=(a,P=p)=>(a%P+P)%P;
  const inv=(a,P=p)=>{for(let j=1n;j<P;j++)if(mod(a*j,P)===1n)return j;throw Error("nonunit");};
  const records=[[77n,89n,17n,98n],[19n,111n,69n,94n],
                 [29n,118n,61n,107n],[64n,129n,75n,121n]];
  const [r,rr,s,u]=records,A=records.flat(),t0=215397n;
  const level=([a,b,c,d])=>f(a)+f(b)-f(c)-f(d);
  check(new Set(A).size===16&&records.every(x=>level(x)===t0)&&t0===819n*p,"four literal original equal-t0 records");
  check(A.length===new Set(A.map(x=>mod(f(x)))).size&&A.length===new Set(A.map(x=>mod(3n*x*x))).size,"actual score/derivative injectivity");
  check(!A.some(x=>A.some(y=>mod(f(x)+f(y))===0n)),"actual signed score cleanliness");
  check(new Set(records.map(([a,b,c,d])=>a+b-c-d)).size===4,"four original horizontal coordinates distinct");
  const colors=records.map(([a,b,c,d])=>mod(f(a)-f(c)));
  check(new Set(colors).size===4&&records.every(([a,b,c,d],i)=>mod(f(d)-f(b))===colors[i]),"true different, native home row colors");
  const occ=colors.map(g=>A.reduce((a,x)=>a+A.filter(y=>x!==y&&mod(f(x)-f(y))===g).length,0));
  function port(x,y,a,v,k=0n){
    const j=x-y,q=a-v,G=f(x,k)-f(y,k),D=f(a,k)-f(v,k),t=G-D,h=j-q;
    const num=(f(a,k)-f(x,k))*(j*j*R(a,v,k)-G*q);
    const den=j*G*((a-x)*R(v,y,k)-(v-y)*R(a,x,k));
    check([j,q,G,D,t,h,a-x,x+v,num,den].every(z=>mod(z)!==0n),"physical live C07/C08 chart");
    const zeta=mod(t*q*inv(h)),theta=mod(num*inv(den));
    // Compute directly in C07's j-normalized coordinates as an independent check.
    const ji=inv(j),X=mod(x*ji),A0=mod(a*ji),q0=mod(q*ji),K=mod(k*ji*ji);
    const g0=mod(K+3n*X*X-3n*X+1n);
    const n0=(f(A0,K)-f(X,K))*(R(A0,A0-q0,K)-g0*q0);
    const d0=g0*((A0-X)*R(A0-q0,X-1n,K)-(A0-q0-X+1n)*R(A0,X,K));
    check(theta===mod(n0*inv(d0)),"independent normalized C07 quotient");
    const zgraph=mod(t*(a-x)*inv(h));
    const C=h*(4n*t-h**3n-4n*k*h), H2=x*x-y*y-a*a+v*v;
    const Dinf=9n*H2*H2+12n*k*h*h-12n*t*h;
    check(q*C===h*(4n*t*q-q*h**3n-4n*k*q*h),"Fricke physical formula");
    return {zeta,theta,zgraph,C,Dinf,W:[t*q,h]};
  }
  const row=V=>[port(V[0],V[2],s[0],s[2]),port(V[0],V[3],u[0],u[2])];
  const rows=[row(r),row(rr)];
  const half=rows.map(([e,f])=>[mod(f.zeta-e.zeta),mod(f.theta*inv(e.theta))]);
  check(half.every(([z,q])=>z===211n&&q===26n),"same absolute C08 half label, same physical targets");
  const ghalf=rows.map(([e,f])=>mod(f.zgraph-e.zgraph));
  check(ghalf[0]===136n&&ghalf[1]===99n,"CP21 graph voltage and CP44 code voltage have different boundary-free coherence");
  const diff=([e,f])=>[f.W[0]*e.W[1]-e.W[0]*f.W[1],e.W[1]*f.W[1]];
  const [d,dd]=rows.map(diff);
  check(d[0]*dd[1]!==d[1]*dd[0],"absolute first-prime half label need not preserve exact voltage");
  function chi(a,P) {
    const x=mod(a,P);
    if(!x)return 0;
    for(let i=1n;i<P;i++)if(mod(i*i,P)===x)return 1;
    return -1;
  }
  const prod=(r,k)=>r[0][k]*r[1][k];
  const fricke=rows.map(r=>chi(prod(r,"C"),17n));
  const leading=rows.map(r=>chi(prod(r,"Dinf"),5n));
  check(fricke[0]*fricke[1]===-1&&leading[0]*leading[1]===-1,"exact independent Fricke and leading class mismatch certificates");
  let laurent=0;
  for(let x of [7n,17n,49n])for(let a of [27n,35n,53n])for(let v of [2n,11n,19n])for(let k of [-3n,0n,11n]){
    if(x===a||a===v)continue;
    const q=a-v,D=f(a,k)-f(v,k),C=-3n*q*q*(a-x)*(a+x-q);
    for(let b of [-4n,1n,3n,23n]){
      const j=q+b,y=x-j, G=f(x,k)-f(y,k);
      const polynomial=q*b*b+3n*q*(q-x)*b+q*(3n*q*q-6n*x*q+3n*x*x+k);
      check(q*(G-D)===b*polynomial+C,"reverse exact 2 plus 1 voltage poles");
      laurent++;
    }
  }
  const P=43n;
  const finiteResidue=(x,d,a)=>mod(-3n*d*d*(a-x)*(a+x-d),P);
  let checkedMenus=0,maxMenu=0;
  for(let x of [1n,5n,7n,12n])for(let q of [3n,9n,18n])for(let a of [4n,17n,28n]){
    const c=finiteResidue(x,q,a);if(!c)continue;
    const matches=new Set();
    for(let l=1n;l<P;l++){
      const b=mod(q*inv(l*l,P),P);
      if(mod(b-x-l*(q-x),P)!==0n)continue;
      if(l!==1n)check(mod(x*l*l-q*(l*l+l+1n),P)===0n,"reverse residue slope equation");
      for(let v=0n;v<P;v++)if(finiteResidue(x,b,v)===mod(l*c,P))matches.add(String(b)+","+String(v));
    }
    check(matches.size<=6,"at most six reverse alignment options");
    maxMenu=Math.max(maxMenu,matches.size);checkedMenus++;
  }
  const N=19, counts=new Map(), byState=new Set();
  for(let r=1;r<=N;r++)for(let i=1;i<=N;i++)for(let j=1;j<=N;j++){
    const z=j-i+r,l=i+":"+j+":"+z;
    check(!byState.has(l),"abstract fixed outer state and word uniquely recover center");
    byState.add(l);counts.set(z,1+(counts.get(z)||0));
  }
  const energy=[...counts.values()].reduce((s,t)=>s+t*t,0);
  check(energy>=N**5/3,"abstract matching-cover exponent can be saturated");
  return {ports:rows.map(r=>r.map(e=>[e.zeta,e.theta].map(Number))),half:half.map(a=>a.map(Number)),
          graph:ghalf.map(Number), colors:colors.map(Number), naivePhysicalHomeRowCounts:occ,
          signedFrickeAt17:fricke, leadingAt5:leading, laurent,checkedMenus,maxMenu,
          model:{N,words:counts.size,energy}};
}
if(typeof require!=="undefined"&&typeof module!=="undefined"&&require.main===module)
 console.log(test());
