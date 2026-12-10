'use strict';
const assert=require('node:assert/strict');
const R=n=>Array.from({length:n},(_,i)=>i);
const tau=2*Math.PI, mod=(a,p)=>(a%p+p)%p;
const sinc=x=>x===0?1:Math.sin(x)/x;
const near=(a,b,eps=1e-8)=>assert(Math.abs(a-b)<=eps*Math.max(1,Math.abs(a),Math.abs(b)),a+' vs '+b);
const add=(M,k,v)=>M.set(k,(M.get(k)||0)+v);
const n=36, raw=R(n).map(j=>j+1);
function stock(kappa,p,theta,rad,seed,phi){
  const f=x=>x**3+kappa*x;
  const scoreMap=new Map(), freq=new Map();
  for(const x of raw)add(freq,mod(f(x),p),1);
  for(const x of raw)if(freq.get(mod(f(x),p))===1)scoreMap.set(x,f(x));
  const c=t=>Math.cos(tau*theta*t)*sinc(tau*rad*t);
  const role=x=>mod(Math.imul(x*31+seed,0x45d9f3b)>>>((x+seed)%13),4);
  const arms=[[],[]];
  for(const [x,F] of scoreMap)for(const [y,G] of scoreMap){
    const i=role(x); if((i!==0&&i!==2)||role(y)!==i+1)continue;
    const d=F-G;
    if(d===0||c(d)<0.055)continue;
    arms[i/2].push({x,y,d,amp:c(d)});
  }
  const bins=new Map();
  for(const U of arms[0])for(const S of arms[1]){
    const C=U.d-S.d;
    if(mod(C,p)===0||c(C)<0.055)continue;
    const key=C+':'+mod(U.d,p), rec={C,U,S,b:U.amp*S.amp,cc:phi?c(C):1};
    if(!bins.has(key))bins.set(key,[]);
    bins.get(key).push(rec);
  }
  const lambda=new Map(), mu0=new Map();
  let off=0,neg=0, proper=0;
  for(const rows of bins.values())for(const E of rows)for(const F of rows){
    const t=E.U.d-F.U.d;
    assert.equal(t,E.S.d-F.S.d);
    assert.equal(mod(t,p),0);
    if(t){
      off++;
      if(c(t)<-1e-10)neg++;
      assert.equal(new Set([E.U.x,E.U.y,E.S.x,E.S.y,F.U.x,F.U.y,F.S.x,F.S.y]).size,8);
      proper++;
    }
    const w=E.b*F.b*E.cc;
    add(mu0,t,w);
    add(lambda,t,w*c(t));
  }
  return {lambda,mu0,bins,c,off,neg,proper,theta,rad,p,kappa,seed,phi};
}
function analyze(o,needSign){
  const {p,c,bins,lambda,mu0,theta,rad}=o;
  assert(o.off>0&&(!needSign || o.neg>0));
  const T0=[...lambda.values()].reduce((a,b)=>a+b,0);
  const self=lambda.get(0), W=[...mu0.values()].reduce((a,b)=>a+b,0);
  const maxT=Math.max(...[...lambda.keys()].map(Math.abs));
  const inner=(a,D)=>{
    let R=0; for(const [t,b] of lambda)R+=b*Math.cos(tau*a*t/D);
    return R;
  };
  // Independent real PSD expansion through original row operators, not through lag bins.
  for(const aj of [0,1,2,11,17,p+2]){
    let direct=0;
    for(const rows of bins.values()){
      if(rows.length===1){direct+=rows[0].b**2*rows[0].cc;continue;}
      let avg=0;
      const cells=112;
      for(let i=0;i<cells;i++){
        const s=rad*(2*(i+.5)/cells-1);
        for(const sign of [-1,1]){
          const angle=sign*theta+s+aj/p**3;
          let re=0,im=0;
          for(const E of rows){
            re+=E.b*Math.cos(tau*E.U.d*angle);im+=E.b*Math.sin(tau*E.U.d*angle);
          }
          avg+=rows[0].cc*(re*re+im*im);
        }
      }
      direct+=avg/(2*cells);
    }
    near(direct,inner(aj,p**3),5e-7);
  }
  const mods=[];
  for(let j=1;j<=2;j++){
    const Q=p**j,D=p*Q,folded=Array(Q).fill(0);
    for(const [t,b] of lambda)addIndex(folded,mod(t/p,Q),b);
    const vals=R(Q).map(a=>folded.reduce((s,w,k)=>s+(w?w*Math.cos(tau*a*k/Q):0),0));
    assert(Math.min(...vals)>-1e-7);
    near(vals[0],T0);
    const A=vals.reduce((u,v)=>u+v*v,0)/Q;
    near(A,folded.reduce((s,v)=>s+v*v,0));
    near(vals.reduce((s,v)=>s+v,0)/Q,folded[0]);
    const s0=0.35;
    const heavy=new Set([0,...[...lambda.keys()].filter(t=>Math.abs(c(t))>=s0).map(t=>mod(t/p,Q))]);
    const lost=[...lambda].filter(([t])=>t!==0&&Math.abs(c(t))<s0).reduce((s,[,w])=>s+Math.abs(w),0);
    const inside=[...heavy].reduce((s,k)=>s+folded[k],0);
    assert(inside>=T0-lost-1e-8);
    assert(A>=((Math.max(0,T0-lost))**2/heavy.size)-1e-8);
    mods.push({j,Q,foldedSelf:folded[0],S:heavy.size,rms:Math.sqrt(A),maxNonprincipal:Math.max(...vals.slice(1))});
  }
  const Dmax=Math.floor(maxT/p);
  let j=1;while(p**j<=25*Dmax)j++;
  const Q=p**j,D=p*Q;
  const vals=R(Q).map(a=>inner(a,D));
  near(vals.reduce((s,z)=>s+z,0)/Q,self);
  const vmax=vals.reduce((a,b)=>Math.max(a,b),-Infinity),vmin=vals.reduce((a,b)=>Math.min(a,b),Infinity),span=vmax-vmin;
  const unit=R(Q).filter(i=>i%p!==0);
  const levels=[vmin+.35*span,vmin+.7*span].map(value=>unit.reduce((u,i)=>Math.abs(vals[i]-value)<Math.abs(vals[u]-value)?i:u,unit[0]));
  assert(span>1e-7&&levels[0]!==levels[1]);
  assert(Math.abs(vals[levels[0]]-vals[levels[1]])>.2*span);
  let exactConv=new Map();
  if(!needSign){
    for(const [t,w] of lambda){assert(w>=0);for(const [u,v] of lambda)add(exactConv,t+u,w*v);}
    const dot=[...exactConv].reduce((s,[z,w])=>s+w*c(z),0);
    const mu1=[...lambda].reduce((s,[z,w])=>s+w*c(z),0);
    assert(dot>=mu1*mu1-1e-8);
    const folded=new Map();
    for(const [t,w] of exactConv)add(folded,mod(t/p,p*p),w);
    const good=[...exactConv].filter(([t])=>c(t)>.8);
    const S=new Set(good.map(([t])=>mod(t/p,p*p)));
    const mass=good.reduce((s,[,w])=>s+w,0);
    const gmass=[...S].reduce((s,g)=>s+(folded.get(g)||0),0);
    assert(gmass>=mass-1e-8);
    assert([...folded.values()].reduce((s,w)=>s+w*w,0)>=mass*mass/S.size-1e-8);
  }
  console.log(JSON.stringify({p,kappa:o.kappa,phi:o.phi,off:o.off,neg:o.neg,proper:o.proper,theta,rad,seed:o.seed,bins:bins.size,W,T0,self,maxT,mods,
    overheightLevel:j,primitive:levels,levelValues:levels.map(i=>vals[i]),span,nonnegativeExactConvolution:exactConv.size}));
}
function addIndex(arr,i,w){arr[i]+=w;}
let first=null,second=null;
for(const p of [41,47,53,59,71])for(let seed=1;seed<=10;seed++)for(let h=1;h<=12;h++){
  if(!first){
    const o=stock(0,p,h/478921,1e-7,seed,true);
    if(o.off>=2&&o.neg>=1&&o.lambda.size>=3)first=o;
  }
  if(!second){
    const o=stock(-2,p,0,1e-9,seed,false);
    if(o.off>=2&&o.lambda.size>=3)second=o;
  }
  if(first&&second)break;
}
assert(first&&second);
analyze(first,true);analyze(second,false);
console.log('PASS: static physical four-color stock, unchanged five/six signed PSD, support-without-deletion bound, and two primitive overheight levels.');
