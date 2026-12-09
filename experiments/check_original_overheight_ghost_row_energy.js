/* Exact native check, no solver dependencies. Run node check_original_overheight_ghost_row_energy.js. */
function ck(ok,s){if(!ok)throw Error(s);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
class Q {
  constructor(a,b=1n){a=BigInt(a);b=BigInt(b);ck(b!==0n,'zero denominator');let g=gcd(a,b);if(b<0n)g=-g;this.a=a/g;this.b=b/g;}
  add(y){y=cv(y);return new Q(this.a*y.b+y.a*this.b,this.b*y.b);}
  sub(y){y=cv(y);return this.add(new Q(-y.a,y.b));}
  mul(y){y=cv(y);return new Q(this.a*y.a,this.b*y.b);}
  div(y){y=cv(y);return new Q(this.a*y.b,this.b*y.a);}
  eq(y){y=cv(y);return this.a===y.a&&this.b===y.b;}
  key(){return this.a+'/'+this.b;}
}
const cv=(x)=>x instanceof Q?x:new Q(x), p=71n;
function vp(x){x=cv(x);if(x.a===0n)return Infinity;let a=x.a,b=x.b,r=0;while(a%p===0n){a/=p;r++;}while(b%p===0n){b/=p;r--;}return r;}
function combo(G,t,s,P,U){
  G=cv(G);t=cv(t);s=cv(s);P=cv(P);U=cv(U);
  const T=t.add(s), z=t.mul(s), x=t.div(P).add(s.div(U)), y=t.div(P.sub(G).add(t)).add(s.div(U.sub(G).add(s)));
  const a=x.mul(y).sub(x.sub(y).mul(2)), c=x.mul(y).mul(G.mul(G.sub(T))).add(x.sub(y).mul(G.mul(T)));
  const a2=a.sub(4), q0=T.mul(T).div(4);
  function at(a,z){return a.mul(z).add(c);}
  const qa=P.div(P.sub(G).add(t)),qb=U.div(U.sub(G).add(s));
  ck(at(a,z).eq(z.mul(qa.sub(qb)).mul(qa.sub(qb)).div(qa.mul(qb)).mul(-1)),'physical first discriminant factor');
  ck(at(a2,z).eq(z.mul(qa.add(qb)).mul(qa.add(qb)).div(qa.mul(qb)).mul(-1)),'physical second discriminant factor');
  const mu=G.sub(T.div(2));
  ck(at(a2,q0).eq(mu.mul(x).sub(T).mul(mu.mul(y).add(T))),'double-lag factorization');
  return {x,y,a,a2,c,r:(a.a?c.div(a).mul(-1):null),s:(a2.a?c.div(a2).mul(-1):null),q0,value:at(a2,q0)};
}
function mod(a,m){a=BigInt(a)%m;return a<0n?a+m:a;}
function inv(a,m){let x=1n,y=0n,b=m;a=mod(a,m);while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y];}ck(a===1n,'not a unit');return mod(x,m);}
const qmod=(q,m)=>mod(q.a*inv(q.b,m),m);
const sign=(x)=>x>0n?1:x<0n?-1:0;
const f=(x,k)=>x*x*x+k*x;
function fieldSlotCheck(xx,k){
  const raw=xx.flatMap(x=>[mod(x,p),mod(-x,p)]);
  const val=xx.flatMap(x=>[mod(f(x,k),p),mod(-f(x,k),p)]);
  return !raw.includes(0n)&&!val.includes(0n)&&new Set(raw).size===raw.length&&new Set(val).size===val.length;
}
function rowScores(row,k){return row.map(x=>f(x,k));}
function validRows(rows,k){return fieldSlotCheck(rows.flat(),k);}
function search(k,tCase){
  const L=235n, forward=new Map(), by=[], byMod=Array.from({length:Number(p)},()=>[]);
  for(let a=2n;a<=L;a++)for(let b=1n;b<a;b++){
     const d=f(a,k)-f(b,k); if(d<=0n)continue;
     if(!forward.has(d)){forward.set(d,[a,b]);by.push(d);}
     if(!forward.has(-d)){forward.set(-d,[b,a]);by.push(-d);}
  }
  for(const g of by)byMod[Number(mod(g,p))].push(g);
  let state=31415927+tCase*13+Number(k)*103;
  function rng(n){state=(Math.imul(state,1664525)+1013904223)|0;return Math.floor((state>>>8)*n/16777216);}
  function gate(g,l){return tCase===0?g>0n&&l>0n:tCase===1?g>0n&&l<0n:g<0n&&l<0n;}
  for(let trial=0;trial<24000;trial++){
    const g0=by[rng(by.length)], l0=by[rng(by.length)];if(!gate(g0,l0))continue;
    const C=g0-l0;
    if(C===0n||g0%p===0n||l0%p===0n)continue;
    const E=[...forward.get(g0),...forward.get(l0)];if(!validRows([E],k))continue;
    const arr=[];
    for(const g of byMod[Number(mod(g0,p))]){
      const t=g0-g,l=g-C;if(t===0n||vp(t)!==1||!gate(g,l)||!forward.has(l))continue;
      if(tCase!==1 && sign(t)!==sign(g0))continue;
      const F=[...forward.get(g),...forward.get(l)];
      if(!validRows([E,F],k))continue;
      for(const [old,ss] of arr)if(sign(ss)===sign(t)&&validRows([E,old,F],k))return [g0,l0,E,old,F];
      arr.push([F,t]);
    }
  }
  throw Error('no genuine fixture '+k+','+tCase);
}
function pairStudy(k,tCase){
  const [G,L,E,F,Fp]=search(k,tCase);
  function lag(F){const [x,y,z,w]=rowScores(F,k),t=G-x+y;ck(t===L-z+w&&t%p===0n,'true two-chord lag');return t;}
  const t=lag(F),s=lag(Fp);ck(t!==s&&vp(t)===vp(s)&&sign(t)===sign(s),'signed native dyad');
  const [P,Q,R,S]=rowScores(F,k),[U,V,W,Z]=rowScores(Fp,k);
  const a=combo(G,t,s,P,U),b=combo(L,t,s,R,W),w=vp(t);
  for(const c of [a,b]){
     ck(vp(c.a)>0&&c.a.a!==0n,'p-divisible linear term');
     ck(vp(c.r)<2*w&&vp(c.s)===2*w&&vp(c.q0)>=2*w,'low high and centroid');
  }
  if(tCase===1)ck(!a.value.eq(0)||!b.value.eq(0),'opposite source signs safe');
  const roots=new Set([a.r.key(),a.s.key(),b.r.key(),b.s.key(),a.q0.key(),'infty']);
  ck(roots.size>=4,'checked physical pairs lie in genus receiver');
  const vector=F=>[cv(lag(F)),...rowScores(F,k).map(v=>cv(lag(F)/p).div(v))];
  const x=vector(F),y=vector(Fp),m=p**19n;
  for(let j=0;j<x.length;j++)ck(qmod(x[j].add(y[j]),m)===mod(qmod(x[j],m)+qmod(y[j],m),m),'true depth transport');
  return {k:String(k),tCase,E:E.map(String),F:F.map(String),Fp:Fp.map(String),t:String(t),s:String(s),oddPlaces:roots.size};
}
const out=[];for(const k of [0n,-1n,1n])for(const s of [0,1,2])out.push(pairStudy(k,s));
const c=combo(10,1,4,10,new Q(120,17));
ck(c.value.eq(0),'positive same orientation can hit centroid for ONE lane');
let poleChecks=0;
for(let G=4;G<19;G++)for(let L=G+1;L<24;L++)for(let t=1;t<G;t++){
  const s=2*L-t, x=new Q(2*L,G-L);
  for(const P of [G-t+1,G-t+7]){
    const pp=cv(s).div(x.sub(cv(t).div(P))), qq=pp.add(s-G);
    ck(pp.a<0n&&qq.a>0n,'smaller source branch regular at bigger source pole');
    const R=L-t+3, v=cv(t).div(R-L+t).add(cv(s).div(L-t));
    ck(v.sub(2).a>0n,'larger source branch pole does not cancel');
    poleChecks++;
  }
}
console.log(JSON.stringify({out,poleChecks,centroidOneLane:true}));
