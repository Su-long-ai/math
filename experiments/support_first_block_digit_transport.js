"use strict";
function test() {
  const ok=(x,s)=>{if(!x)throw new Error(s);};
  const mod=(x,m)=>((x%m)+m)%m;
  const P=x=>x**3;
  const p=107,q=101,t=107,s=66,m=q*q;
  const blocks=[
    [51,46,33,9],
    [485,208,561,415],
    [148,76,141,8],
    [197,12,267,225],
    [564,361,1125,1089],
  ];
  const A=blocks.flat(), R=[];
  const add=(D,k,v)=>D.set(k,(D.get(k)||0)+v);
  const Np=new Map(),Nq=new Map();
  ok(new Set(A).size===20,"actual privacy");
  for(const ell of [p,q]) {
    for(const f of [x=>x,x=>3*x*x,P]){
      const residues=A.map(x=>mod(f(x),ell));
      ok(residues.every(x=>x)&&new Set(residues).size===A.length,"actual derivative/score cleaning");
    }
    for(const f of [x=>x,P]){
      const signed=A.map(x=>Math.min(mod(f(x),ell),mod(-f(x),ell)));
      ok(new Set(signed).size===A.length,"signed clean");
    }
  }
  for(const x of A)for(const y of A)if(x!==y){
    const a=P(x)-P(y);
    add(Np,mod(a,p),1);add(Nq,mod(a,q),1);
  }
  const H=(N,d,b)=>Math.max(N.get(mod(b,d))||0,Math.ceil(A.length*A.length/d));
  const unit=120n, z=mod(s-t,q);
  for(const [x,y,u,v] of blocks){
    const a=P(x)-P(y), b=P(u)-P(v), f=mod(a,m);
    ok(a-b===t&&mod(a,q)===s&&mod(b,q)===z,"same actual native level and both old q rows");
    ok((f-s)%q===0,"true lifted digit");
    R.push({a,b,f,g:mod(a,p),w:unit/BigInt(H(Np,p,a))});
  }
  const prime=m=>m>1&&Array.from({length:Math.floor(Math.sqrt(m))-1},(_,j)=>j+2).every(l=>m%l);
  ok(p!==q&&prime(p)&&prime(q)&&t%p===0&&t%q!==0,"old prime axes");
  ok(new Set(R.map(r=>r.g)).size===R.length,"individual native row reads differ");
  ok(R.map(r=>r.w).join(",")==="15,20,30,30,24","original pad weights, scaled by 120");
  ok(R.map(r=>r.f).join(",")==="4712,4712,7742,3096,2288","actual fine row words");
  const Hq1=H(Nq,q,s),Hq2=H(Nq,q,z);
  const G=new Map(R.map((r,i)=>[r.g,i<2?7742:4712]));
  const bank=new Map();
  for(const e of R) bank.set(e.f,(bank.get(e.f)||0n)+e.w);
  let z0=0n, adapted=0n, atomCount=0;
  for(const e of R)for(const f of R){
    if(e.f===f.f)z0+=e.w*f.w;
    if(f.f===G.get(e.g)){
      const u=e.a-f.a;
      ok(e!==f&&u===e.b-f.b&&u%q===0&&u%m!==0&&u%p!==0,
           "actual different fine digit eight-root atom");
      adapted+=e.w*f.w;++atomCount;
    }
  }
  ok(atomCount===8&&adapted===3990n&&z0===3601n&&adapted>z0,"own-row counterexample, including zero-shift diag");
  const incoming=new Map();
  for(const e of R){
    const y=G.get(e.g), S=incoming.get(y)||new Set();
    S.add(e.f);incoming.set(y,S);
  }
  const L=Math.max(...[...incoming.values()].map(v=>v.size));
  ok(L===3&&adapted*adapted<=BigInt(L)*z0*z0,"reverse distinct-bin transport");
  // Abstract growth only: k² unit source bins nominate a hub of weight k;
  // hub nominates one of the unit bins, so no self-diagonal is needed.
  for(const k of [3,10,31,100]){
    const L=k*k, budget=L+k*k, mass=(L+1)*k;
    ok(4*mass*mass>=L*budget*budget && mass*mass<=L*budget*budget,
       "square-root reverse concentration order");
  }
  return {p,q,t,s,z,Hq1,Hq2,atomCount,L,adapted:String(adapted),zeroShift:String(z0)};
}
if (typeof module!=="undefined"&&require.main===module) console.log("PASS",JSON.stringify(test()));
