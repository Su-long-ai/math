#!/usr/bin/env node
function run(log) {
  const ok=(v,msg)=>{if(!v)throw Error(msg);};
  let bins=0,rows=0,maxSame=0,maxOpp=0,maxOrbit=0;
  for(const p of [23,41,83,167,257,503,1013,2003,4001,5003,10007]){
    if(p%3!==2||Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>p%d===0)) continue;
    const mod=x=>((x%p)+p)%p, inv=Array(p).fill(0);
    inv[1]=1;
    for(let x=2;x<p;x++) inv[x]=mod(-Math.floor(p/x)*inv[p%x]);
    const fund=(x,y)=>x!=null&&x[0]===y?.[0]&&x[1]===y?.[1];
    const key=P=>P===null ? -1 : P[0]*p+P[1];
    const neg=P=>P===null ? null : [P[0],mod(-P[1])];
    const add=(P,Q)=>{
      if(P===null||Q===null) return P||Q;
      const [x,y]=P,[X,Y]=Q;
      if(x===X&&mod(y+Y)===0)return null;
      const d=x===X ? mod(3*x*x*inv[mod(2*y)]) : mod((Y-y)*inv[mod(X-x)]);
      const z=mod(d*d-x-X);
      return [z,mod(d*(x-z)-y)];
    };
    const sqrt=Array.from({length:p},()=>[]);
    for(let y=0;y<p;y++)sqrt[mod(y*y)].push(y);
    const E=[];
    for(let x=0;x<p;x++)for(const y of sqrt[mod(x*x*x-432)])E.push([x,y]);
    ok(E.length===p,"inert group size");
    const T2=E.find(P=>P[1]===0);
    const orbit=P=>Math.min(key(P),key(neg(P)),key(add(T2,P)),key(add(T2,neg(P))));
    const four=P=>add(add(P,P),add(P,P))===null;
    const g=([x,y])=>mod(x*x*x-y*y*y);
    const c=([x,y])=>mod((x*x+x*y+y*y)*inv[mod(y-x)]);
    const unique=new Set();
    for(const index of [2,3,5,7,11,19,37,Math.floor(p/3),Math.floor(p/2),p-4]){
      const T=E[index%p], b=mod(17+25*index)||1;
      if(fund(T,T2)||unique.has(key(T)))continue;
      unique.add(key(T));bins++;
      const by=new Map();let k=0,k4=0;
      for(const B of E){
        const P=add(T,neg(B));
        if(P===null||!P[0]||!B[0]) continue;
        const r=mod(P[0]*inv[B[0]]), vr=mod(-144*b*inv[mod(B[0]*B[0])]);
        const raw=([u,v])=>[mod(vr*(36+v)*inv[mod(6*u)]), mod(-vr*(36-v)*inv[mod(6*u)])];
        const top=raw(P), bot=raw(B);
        ok(g(top)===g(bot)&&g(bot)===mod(vr*vr*vr)&&g(bot)!==0,"literal same score");
        ok(c(bot)===b&&c(top)===mod(b*r*r),"literal raw curvature ratio");
        const o1=orbit(B),o2=orbit(P), good4=!four(B)&&!four(P)&&o1!==o2;
        if(good4)k4++;
        const A=by.get(r)||[];
        A.push({id:key(B),o1,o2,good4});
        by.set(r,A);k++;rows++;
      }
      let same=0,opp=0,shared=0,coll4=0;
      const go=(A,C)=>{for(const a of A)for(const b of C){
        if(a.id===b.id||!a.good4||!b.good4)continue;
        if(new Set([a.o1,a.o2,b.o1,b.o2]).size<4)shared++;
        coll4++;
      }};
      for(const [r,A] of by){
        const C=by.get(p-r)||[];
        same+=A.length*A.length;opp+=A.length*C.length;
        go(A,A);go(A,C);
      }
      ok(same>=k&&opp===2*Math.floor(opp/2),"same/negative pair parity");
      ok(coll4<=same+opp-k&&k4<=k,"early selector removes only actual rows");
      maxSame=Math.max(maxSame,Math.abs(same-2*p)/Math.sqrt(p));
      maxOpp=Math.max(maxOpp,Math.abs(opp-p)/Math.sqrt(p));
      maxOrbit=Math.max(maxOrbit,shared);
      ok(Math.abs(same-2*p)<100*Math.sqrt(p)&&Math.abs(opp-p)<100*Math.sqrt(p)&&shared<1000,"uniform bounded-cover sanity");
    }
  }
  ok(bins>=50&&rows>=10000,"nontrivial coverage");
  log("PASS "+bins+" exact conditional bins, "+rows+" literal reconstructed shores, max scaled same/opp errors "+maxSame.toFixed(3)+"/"+maxOpp.toFixed(3)+", max shared-orbit offdiagonal "+maxOrbit);
}
run(console.log);
