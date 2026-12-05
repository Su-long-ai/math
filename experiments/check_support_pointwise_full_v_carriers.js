// Actual cubic-level / raw-carrier fixtures for pointwise literal H,V Gram.
"use strict";
function assert(b,s){if(!b)throw Error(s);}
const base=[
 {k:0,t:-1,E1:[9,7,8,5],E2:[26,20,57,56],E3:[33,25,49,46]},
 {k:7,t:-2,E1:[12,9,10,3],E2:[47,29,65,58],E3:[146,27,193,160]}
];
const dot=(a,b)=>a.reduce((s,z,i)=>s+z*b[i],0);
function normal(E,F) {
  const d=F.map((x,i)=>x-E[i]),sg=[1,-1,-1,1];
  for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++){
    const h=-(a*d[0]+b*d[1]+c*d[2])/d[3],A=[a,b,c,h];
    if(Number.isInteger(h)&&h&&new Set(A.map((v,i)=>v*sg[i])).size===4)return A;
  }
  for(let a=-20;a<=20;a++)for(let b=-20;b<=20;b++)for(let c=-20;c<=20;c++){
    const h=-(a*d[0]+b*d[1]+c*d[2])/d[3],A=[a,b,c,h];
    if(Number.isInteger(h)&&h&&new Set(A.map((v,i)=>v*sg[i])).size===4)return A;
  }
  throw Error("no short proof fixture normal");
}
let completed=0, live=0, cancels=0, witness=0, wFull=0, wSame=0, wOther=0, tests=0, sumScenarios=0, maxRatio=0, refPairs=0;
for(const {k,t,E1,E2,E3} of base) {
 const f=x=>x*x*x+k*x, level=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
 assert(level(E1)===t&&level(E2)===t&&level(E3)===t,"actual original same exact carry");
 assert(new Set([...E1,...E2]).size===8,"original source octuple distinct");
 const S0=normal(E1,E2), S1=[4,7,11,13], off0=dot(S0,E1), off1=dot(S1,E3);
 assert(dot(S0,E2)===off0,"both actual sources on S0");
 for(const p of [23,29,31,37,41,43,47,53,59,61,67]){
  const m=x=>((x%p)+p)%p, df=x=>m(3*x*x+k);
  const iv=new Int32Array(p);iv[1]=1;for(let x=2;x<p;x++)iv[x]=m(-Math.floor(p/x)*iv[p%x]);
  const Q=(x,y)=>m(x*x+x*y+y*y+k);
  const phase=(a,b,c,d)=>[m(f(c)-f(a)),m((a-b)*Q(c,d)-(c-d)*Q(a,b)),m((c-a)*Q(d,b)-(d-b)*Q(c,a))];
  const val=([U,N,D])=>m(U*N*iv[D]);
  const score=E=>[m(E[0]-E[1]),m(E[2]-E[3]),m(f(E[0])-f(E[1]))];
  const headChi=((p%3===1)?[2,3]:[2]);
  let logs;
  for(let z=2;z<p;z++){
    const L=new Int32Array(p).fill(-1);let pwr=1;
    for(let i=0;i<p-1;i++){if(L[pwr]>=0)break;L[pwr]=i;pwr=m(pwr*z);}
    if(L.slice(1).every(x=>x>=0)){logs=L;break;}
  }
  assert(logs,"multiplicative generator");
  const H=(E,F)=>{
     const [J,K,G]=score(E),[r,s,g]=score(F);
     if(!J||!K||!r||!s||!m(r-J)||!m(s-K))return null;
     return m(m(g-G)*m(r*s-J*K)*iv[m(r-J)]*iv[m(s-K)]);
  };
  const w1=val(phase(...E1)), w2=val(phase(...E2)); if(!w1||!w2) continue;
  const cube=Array.from({length:p},()=>[]);for(let z=0;z<p;z++)cube[m(f(z))].push(z);
  const a=m(E1[0]);
  for (const [tag,A,c] of [["full",null,0],["same",S0,off0],["other",S1,off1]]) {
    if(A&&!m(A[3])) continue;
    tests++;
    let thisLive=0;
    const sums=new Map();for(const l of headChi)for(const xi of [0,7,11])sums.set([l,xi].join(","),[0,0]);
    const offer=(X,Y,U,V)=>{
      const F=[X,Y,U,V];
      assert(m(level(F))===m(t),"actual native fixed t; no t=0 substitution");
      if(A)assert(m(dot(A,F))===m(c),"target is on declared raw carrier");
      completed++;
      const q11=phase(...E1.slice(0,2),X,Y),q12=phase(...E1.slice(2),U,V);
      const q21=phase(...E2.slice(0,2),X,Y),q22=phase(...E2.slice(2),U,V);
      if(X===a&&df(a)&&m(Y-a)&&m(U-V)&&!q11[0]&&q11[1]&&q11[2]&&val(q12)&&val(q21)&&val(q22)){
        const g=[m(-df(Y)),m(-df(U)),df(V)];
        const smooth=A ? g.some((v,j)=>g.some((w,l)=>m(v*A[l+1]-w*A[j+1]))) : g.some(Boolean);
        if(smooth) {
          assert(q11[2]===m(-(Y-E1[1])*df(a)),"undivided private head specialization");
          witness++;if(tag==="full")wFull++;else if(tag==="same")wSame++;else wOther++;
        }
      }
      const top1=m(val(q11)*val(q12)),top2=m(val(q21)*val(q22)),wF=val(phase(...F));
      const h1=H(E1,F),h2=H(E2,F);
      if(!top1||!top2||!wF||h1===null||h2===null) return;
      live++;thisLive++;
      const full1=m(top1*iv[w1]*iv[wF]),full2=m(top2*iv[w2]*iv[wF]);
      const ratio=m(full1*iv[full2]);
      assert(ratio===m(m(top1*iv[top2])*m(w2*iv[w1])),"target vertical gauge cancels exactly, source gauge stays");
      cancels++;
      for(const l of headChi)for(const xi of [0,7,11]){
        const ph=2*Math.PI*(m(xi*(h1-h2))/p+(logs[ratio]%l)/l);
        const S=sums.get([l,xi].join(","));S[0]+=Math.cos(ph);S[1]+=Math.sin(ph);
      }
    };
    for(let X=0;X<p;X++)for(let Y=0;Y<p;Y++)for(let U=0;U<p;U++){
      if(A){
        const V=m(m(c-A[0]*X-A[1]*Y-A[2]*U)*iv[m(A[3])]);
        if(m(level([X,Y,U,V]))===m(t))offer(X,Y,U,V);
      } else for (const V of cube[m(t-f(X)+f(Y)+f(U))]) offer(X,Y,U,V);
    }
    if(thisLive)for(const [re,im] of sums.values()){
      const scale= (A ? p**1.5 : p**2.5);
      assert(Number.isFinite(re+im),"literal mixed signed sum");
      maxRatio=Math.max(maxRatio,Math.hypot(re,im)/scale);sumScenarios++;
    }
  }
 }
}
for(const k of [0,7]) {
 const p=37,m=x=>((x%p)+p)%p,Q=(x,y)=>m(x*x+x*y+y*y+k),iv=[0];
 for(let x=1;x<p;x++){let y=1;while(m(x*y)!==1)y++;iv.push(y);}
 for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++){
  if(!m(a*d-b*c))continue;
  const vals=Array.from({length:p},(_,x)=>m(c*x+d)?m(m(a*x+b)*iv[m(c*x+d)]):null);
  let zero=true;
  for(let u=0;u<p&&zero;u++)for(let U=0;U<p;U++){
    if(vals[u]===null||vals[U]===null)continue;
    if(m((U-u)*Q(vals[U],vals[u])-(vals[U]-vals[u])*Q(U,u))){zero=false;break;}
  }
  assert(zero===(m(c)===0&&m(b)===0&&m(a-d)===0),"rational graph denominator identity only diagonal");
  refPairs++;
 }
}
assert(wFull>0&&wSame>0&&wOther>0&&cancels>0,"witnesses on all original target completions");
console.log({tests,completed,live,cancels,witness,wFull,wSame,wOther,sumScenarios,maxRatio,refPairs,status:"PASS"});
