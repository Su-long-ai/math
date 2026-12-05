// Independent finite checks for support-raw-three-slot-hot-carrier.md.
"use strict";
function assert(ok, msg) { if (!ok) throw Error(msg); }
const ps = [5,7,11,13,17], kaps = [0,1,7];
let native=0, tripleMax=0, kTripleMax=0, gapTripleMax=0, actual=0, headed=0, bases=0;
for (const p of ps) {
  const mod=x=> ((x%p)+p)%p;
  const inv=x=> { for(let y=1;y<p;y++) if(mod(x*y)===1) return y; throw Error("not a unit"); };
  const invs=[0,...Array.from({length:p-1},(_,i)=>inv(i+1))];
  for (const kap of kaps) {
    const f=Array.from({length:p},(_,x)=>mod(x*x*x+kap*x));
    const counts=Array.from({length:4},()=>new Map());
    const gapMap=new Map(), kMap=new Map();
    const add=(m,k)=>{const j=(m.get(k)||0)+1;m.set(k,j);return j;};
    for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let u=0;u<p;u++)for(let v=0;v<p;v++){
      native++;
      const R=[x,y,u,v], G=mod(f[x]-f[y]), Gl=mod(f[u]-f[v]), t=mod(G-Gl);
      for(let i=0;i<4;i++) tripleMax=Math.max(tripleMax,add(counts[i],[t,...R.filter((_,j)=>j!==i)].join(",")));
      const J=mod(x-y), K=mod(u-v);
      if(!J||!K) continue;
      gapTripleMax=Math.max(gapTripleMax,add(gapMap,[t,J,K,G].join(",")));
      if(!G||!Gl) continue;
      const Ku=mod(G*invs[mod(J*J)]), Kl=mod(Gl*invs[mod(K*K)]);
      kTripleMax=Math.max(kTripleMax,add(kMap,[t,Ku,Kl,G].join(",")));
    }
  }
}
assert(tripleMax<=3,"a native field cubic has at most three raw completions");
assert(gapTripleMax<=4,"a native directed gap/score pair gives at most two choices for each head");
assert(kTripleMax<=16,"a native unit curvature/score tag gives at most four gap pairs and four heads");
const A=Array.from({length:14},(_,i)=>i+1).filter(x=>x%4!==0);
for(const kap of kaps){
  const f=x=>x*x*x+kap*x, score=(a,b)=>f(a)-f(b), rr=new Map(), chord=new Map();
  for(const x of A)for(const y of A)chord.set(score(x,y),(chord.get(score(x,y))||0)+1);
  const tau=new Set();
  for(const x of A)for(const y of A)for(const u of A)for(const v of A){
    const t=score(x,y)-score(u,v);
    if(t===0) continue;
    tau.add(t); actual++;
    const row=[x,y,u,v];
    for(let i=0;i<4;i++) {const key=[t,i,row[i]].join(",");rr.set(key,(rr.get(key)||0)+1);}
  }
  const ownOther=[1,0,3,2], signs=[1,-1,-1,1];
  for(const [key,s] of rr){
    const [t,i,head]=key.split(",").map(Number), sign=signs[i];
    const cap=A.reduce((b,mate)=>{
      assert(ownOther[i]!==i && signs[ownOther[i]]===-sign,"opposite sign in same chord");
      // If i is upper, the opposite chord score is upper-t. If i is lower, it is lower+t.
      const own=(i%2===0)?score(head,mate):score(mate,head);
      const wanted=own+(i<2?-t:t);
      return b+(chord.get(wanted)||0);
    },0);
    assert(s===cap,"an exact pinned-root count is the sum of true complementary chord fibres");
    headed++;
  }
}
const C3=z=>z*(z-1)*(z-2)/6;
for(let m=0;m<=100;m++){
  let s=0;
  for(let a=0;a<3;a++)for(let x=0;x+a<=m;x++)for(let y=0;x+y+a<=m;y++)for(let u=0;x+y+u+a<=m;u++)s++;
  assert(s===C3(m+3)+C3(m+2)+C3(m+1),"monic v^3 remainder basis");
  bases++;
}
for(let D=1;D<=100;D++){
  const m=16*D*D;
  assert(C3(m+3)+C3(m+2)+C3(m+1)>(D*m+1)**2,"two-pencil sampling grid has strictly fewer conditions than monic basis");
  bases++;
}
console.log({native,tripleMax,gapTripleMax,kTripleMax,actual,headed,bases,status:"PASS"});
