// Finite replay for genuine private path factors and the real CRT box.
// Run: node experiments/polylog_friable_private_path_factors.mjs
// Not a proof of any asymptotic estimate or of S01.
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const lcm=(a,b)=>a/gcd(a,b)*b;
const mod=(x,m)=>(x%m+m)%m;
const check=(ok,why)=>{if(!ok)throw Error(why);};
const primes=[2,3,5,7,11,13,17,19,23,29,31];
function smooth(H){
  let A=[1];
  for(const p of primes)A=A.concat(A.filter(x=>x*p<=H).map(x=>x*p));
  return A.sort((a,b)=>a-b);
}
function inv(a,m) {
  if(m===1)return 0;
  for(let i=0;i<m;i++)if(mod(a*i,m)===1)return i;
  throw Error("nonunit in a claimed inverse");
}
let menus=0,realBoundarySolutions=0,crtCandidates=0;
for(const T of [140,260,450,800])for(const [C,D] of [[2,3],[2,5],[3,5]]){
  const S=smooth(T), SS=new Set(S);
  const A=S.filter(n=>n<=T/C&&gcd(n,C*D)===1);
  const Z=S.filter(z=>z<=T/D&&gcd(z,C*D)===1);
  const As=new Set(A),Zs=new Set(Z);
  const goodPrimes=primes.filter(p=>gcd(p,C*D)===1).slice(0,6);
  for(let j=1;j<=12;j++){
    const X=A.filter(n=>As.has(n-D*j)),Y=Z.filter(z=>Zs.has(z-C*j));
    const Y0=Y.slice(0,7);
    for(let i=0;i<Y0.length;i++)for(let k=i+1;k<Y0.length;k++){
      const z=[Y0[i],Y0[k]];
      for(const r of [0,1,2])for(const s of [0,1]){
        const p=goodPrimes.slice(r,r+4);
        if(p.length!==4)continue;
        const d=[p[1],p[3]],e=[p[0],p[2]],sign=[1,s?-1:1];
        check(gcd(d[0]*e[0],d[1]*e[1])===1,"cross-edge true factor units");
        const boundA=d.map(t=>S.filter(a=>a*t<=T&&SS.has(a*t)));
        const boundE=e.map(t=>S.filter(a=>a*t<=T&&SS.has(a*t)));
        const setsE=boundE.map(R=>new Set(R));
        const M=e[0]*e[1];
        let exact=0,obtained=0;
        for(const x of X){
          let w=1;
          for(let l=0;l<2;l++){
            const b=C*x-D*z[l];
            let f=0;
            for(const a of boundA[l]){
              const c=(d[l]*a-sign[l]*b)/e[l];
              if(setsE[l].has(c))f++;
            }
            w*=f;
          }
          exact+=w;
        }
        for(const a0 of boundA[0])for(const a1 of boundA[1]){
          const A2=[a0,a1];
          const residues=A2.map((a,l)=>mod(inv(C,e[l])*(D*z[l]+sign[l]*d[l]*a),e[l]));
          const base=residues[0]+mod((residues[1]-residues[0])*inv(e[0],e[1]),e[1])*e[0];
          for(let x=base;x<=T/C;x+=M)if(x>0&&As.has(x)&&As.has(x-D*j)){
            crtCandidates++;
            const c=A2.map((a,l)=>(d[l]*a-sign[l]*(C*x-D*z[l]))/e[l]);
            if(setsE[0].has(c[0])&&setsE[1].has(c[1]))obtained++;
          }
        }
        check(exact===obtained,"inward CRT equals literal two-edge witness count");
        realBoundarySolutions+=exact;menus++;
      }
    }
  }
}
let independentProjection=0;
for(let j=-6;j<=6;j++)for(const C of [2,3,5])for(const D of [2,3,5])if(gcd(C,D)===1){
  for(const d of [[7,11],[11,13]])for(const e of [[17,19],[19,23]]){
    const mX=d[0]*d[1],mY=e[0]*e[1];
    const x=d[0]*mod(inv(d[0],d[1])*D*j,d[1]);
    const z=e[0]*mod(inv(e[0],e[1])*C*j,e[1]);
    check(x<mX&&z<mY&&x%d[0]===0&&(x-D*j)%d[1]===0&&
      z%e[0]===0&&(z-C*j)%e[1]===0,"actual private vertex projection for every j");
    for(const a of [[29,31],[7,17]]){
      for(const b of [C*x-D*z,3*(C*x-D*z)+1,C*(x+mX)-D*(z+mY)]){
        const w=a[0]*mod(inv(a[0],a[1])*b,a[1]);
        check(w<a[0]*a[1]&&w%a[0]===0&&(w-b)%a[1]===0,
          "an independent witness block projects to every actual b");
        independentProjection++;
      }
    }
  }
}
let pairedFreshness=0,shareAnchorCounts=0;
function part(n,P){let z=1;for(const p of P)while(n%p===0){n/=p;z*=p;}return z;}
const S0=smooth(440),set0=new Set(S0);
for(let b=1;b<50;b++){
  for(const w of S0)if(set0.has(w-b)){
    const P=primes.filter(p=>(b%p===0)||(p<8)||(b+1)%p===0);
    const d=part(w,P),e=part(w-b,P),g=gcd(w,w-b),q=lcm(d,e);
    const p1=w/d,p2=(w-b)/e;
    check(q===d*e/gcd(d,e)&&q*g*p1*p2>=w*(w-b),
      "true new/old paired product, without double counting the gcd");
    check(gcd(p1,p2)===1&&(w-b)%e===0,"fresh pair strict independence off b");
    pairedFreshness++;
  }
}
for(let h=1;h<30;h++){
  const bWeight=new Map();
  for(const w of S0)if(set0.has(w-h))
    for(const z of S0)if(z!==w&&set0.has(z-h)){
      const b=w-z;bWeight.set(b,1+(bWeight.get(b)||0));
    }
  const byB=new Map();let tot=0,diag=0,full=0;
  for(const w of S0){
    let Q=0;
    for(const [b,r] of bWeight)if(set0.has(w-b)){
      Q+=r;diag+=r*r;byB.set(b,1+(byB.get(b)||0));
    }
    tot+=Q;full+=Q*Q;
  }
  let sum=0;for(const [b,r] of bWeight)sum+=r*(byB.get(b)||0);
  check(sum===tot&&full-diag+1e-8>=tot*tot/S0.length-diag,
    "weighted distinct b on the same true background anchor");
  shareAnchorCounts++;
}

let relativeCorners=0,cornerTuples=0;
for(const C of [2,3,5])for(const D of [2,3,5])if(gcd(C,D)===1){
  const X=S0.filter(x=>x<=440/C&&gcd(x,C*D)===1);
  const Y=S0.filter(z=>z<=440/D&&gcd(z,C*D)===1);
  const SX=new Set(X),SY=new Set(Y);
  for(let k=-8;k<=8;k++)if(k){
    const A=X.filter(x=>SX.has(x-D*k)),B=Y.filter(x=>SY.has(x-C*k));
    const AS=new Set(A),BS=new Set(B);
    let enhanced=0;
    for(let j=-9;j<=9;j++)if(j){
      const fx=X.filter(x=>SX.has(x-D*j)&&SX.has(x-D*k)&&SX.has(x-D*(j+k))).length;
      const fy=Y.filter(z=>SY.has(z-C*j)&&SY.has(z-C*k)&&SY.has(z-C*(j+k))).length;
      check(fx===A.filter(x=>AS.has(x-D*j)).length&&fy===B.filter(x=>BS.has(x-C*j)).length,
        "relative identical-color four corners transpose exactly");
      enhanced+=fx*fy;
      relativeCorners++;
    }
    check(enhanced<=(A.length*B.length)*Math.min(A.length,B.length),
      "genuine four-corner sum estimate");
    cornerTuples+=enhanced;
  }
}
const rho=1/12-.00003,beta=.75-.000003,eta=.001;
let ledgerBoxes=0;
for(let c=.101;c<=1.5*rho+1e-10;c+=.00032)
for(let d=.101;d<=1.5*rho+1e-10;d+=.00037){
  const v=c+d,t=v-2*rho,b=beta-2/3;
  check(b-eta+(2-v)/3<beta-t,"high-background intercept discard");
  check((1.23-1+2*eta)/3<b-eta,"forcing high fresh product");
  check((.10+2*eta)/3<.041,"normalized genuine fresh open step");
  const u=1-Math.min(c,d),gamma=1.23;
  check(Math.max(2-gamma,2+u-2*gamma)/3<u/3-.028,"two-edge fixed factor power");
  check(.315+1/3-b+eta<beta-2*t,"genuine shared-anchor peel payment");
  ledgerBoxes++;
}
check(realBoundarySolutions>100&&menus>1000&&pairedFreshness>100&&cornerTuples>20&&ledgerBoxes>2500,
  "nontrivial arithmetic replay");
console.log(JSON.stringify({menus,realBoundarySolutions,crtCandidates,independentProjection,
  pairedFreshness,shareAnchorCounts,relativeCorners,cornerTuples,ledgerBoxes}));
