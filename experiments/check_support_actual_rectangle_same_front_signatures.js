// Run with node experiments/check_support_actual_rectangle_same_front_signatures.js.
// Literal subset of 5cf6fd5, with rear physical endpoint separate from its exact pad weight.
"use strict";
const X = {"c":[13,18],"S":33670,"L":37310,"front":[[11,30,39],[17,55,58],[19,94,95],[21,3,29],[25,77,78],[27,20,28],[28,20,27],[29,3,21],[39,30,11],[53,83,77],[58,55,17],[63,105,98],[77,83,53],[78,77,25],[95,94,19],[98,105,63]],"rear":[[1,26,38],[8,47,52],[10,62,65],[11,1,33],[25,14,29],[26,1,27],[27,1,26],[29,14,25],[33,1,11],[38,26,1],[43,70,67],[49,59,50],[50,59,49],[51,67,59],[52,47,8],[59,67,51],[65,62,10],[67,70,43]]};
const rows = [{"u":[17,55,58],"v":[1,26,38],"p":443,"q":877,"W":"99","den":"1280"},{"u":[17,55,58],"v":[50,59,49],"p":1523,"q":877,"W":"704","den":"180"},{"u":[17,55,58],"v":[51,67,59],"p":12379,"q":877,"W":"1980","den":"64"},{"u":[17,55,58],"v":[52,47,8],"p":823,"q":877,"W":"495","den":"256"},{"u":[17,55,58],"v":[67,70,43],"p":6679,"q":877,"W":"1320","den":"96"},{"u":[21,3,29],"v":[50,59,49],"p":1523,"q":293,"W":"165","den":"768"},{"u":[21,3,29],"v":[51,67,59],"p":12379,"q":293,"W":"360","den":"352"},{"u":[21,3,29],"v":[67,70,43],"p":6679,"q":293,"W":"220","den":"576"},{"u":[77,83,53],"v":[1,26,38],"p":443,"q":5581,"W":"495","den":"256"},{"u":[77,83,53],"v":[50,59,49],"p":1523,"q":5581,"W":"3520","den":"36"},{"u":[77,83,53],"v":[51,67,59],"p":12379,"q":5581,"W":"7920","den":"16"},{"u":[77,83,53],"v":[52,47,8],"p":823,"q":5581,"W":"880","den":"144"},{"u":[95,94,19],"v":[50,59,49],"p":1523,"q":317,"W":"220","den":"576"},{"u":[95,94,19],"v":[52,47,8],"p":823,"q":317,"W":"99","den":"1280"}];
const check=(v,msg)=>{if(!v)throw Error(msg)};
const mod=(a,p)=>(a%p+p)%p;
const f=x=>x*x*x+x;
function chi(a,p){let x=mod(a,p),n=(p-1)/2,t=1;while(n){if(n&1)t=t*x%p;x=x*x%p;n>>=1}return t===p-1?-1:t;}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
const frontOf=new Map;
const tests=[5,7,11,13,17,19,23,29,31];
for(const R of rows){
  const [x,y,h]=R.u,[z,u,v]=R.v,[c1,c2]=X.c,a=f(x)-f(y),b=f(z)-f(h),c=f(c1)-f(c2),d=f(u)-f(v);
  check(new Set([...R.u,...R.v,...X.c]).size===8,'not eight literal roots');
  check(f(x)-f(y)+f(h)===X.S&&f(z)-f(u)+f(v)===X.L,'wrong literal front or back');
  check(a-b===c-d&&(a-b)%R.p===0&&(a-c)%R.q===0,'lost native p,q');
  check(BigInt(R.W)*BigInt(R.den)===126720n,'pad not reconstructed exactly');
  const key=R.u.join('/');
  if(!frontOf.has(key))frontOf.set(key,{U:R.u,rows:[],W:0n});
  const front=frontOf.get(key);front.W+=BigInt(R.W);
  const bits=tests.map(l=>{
    const phase=(x+l)%3===0&&(z+l)%4<2;
    const s=chi(a,l)*chi(b,l);
    return BigInt(s===0?1:phase?-s:s);
  });
  front.rows.push({W:BigInt(R.W),bits});
}
check(frontOf.size===4&&[...frontOf.values()].every(p=>p.rows.length>=2),'not genuinely same-front');
let groupDen=1n;
for(const group of frontOf.values())groupDen=lcm(groupDen,group.W);
let pairMoment=0n,gram=0n,chiMatches=0n;
for(const {W,rows:R} of frontOf.values()){
  const factor=groupDen/W;
  for(const r of R)for(const s of R){
    let rho=0n;
    for(let i=0;i<tests.length;i++)rho+=r.bits[i]*s.bits[i];
    pairMoment+=factor*r.W*s.W*rho*rho;
  }
  for(let i=0;i<tests.length;i++)for(let j=0;j<tests.length;j++){
    let k=0n;
    const hist=Array.from({length:4},()=>0n);
    for(const r of R){
      k+=r.W*r.bits[i]*r.bits[j];
      hist[(r.bits[i]<0n?2:0)+(r.bits[j]<0n?1:0)]+=r.W;
    }
    gram+=factor*k*k;
    chiMatches+=factor*hist.reduce((a,b)=>a+b*b,0n);
  }
}
check(pairMoment===gram,'weighted conditional Gram uses wrong first marginal');
let directMatches=0n;
for(const {W,rows:R} of frontOf.values()){
  const factor=groupDen/W;
  for(const r of R)for(const s of R){
    const S=BigInt(r.bits.filter((v,i)=>v===s.bits[i]).length);
    directMatches+=factor*r.W*s.W*S*S;
  }
}
check(chiMatches===directMatches,'same-front shared-word second moment wrong');

function signedCRT(p,q){
  const m=p*q,F=Array(m).fill(0),G=Array(m).fill(0);
  for(const [x,y,h] of X.front)F[mod(f(h),m)]++;
  for(const [z] of X.rear)G[mod(f(z),m)]++;
  const byCode=new Map;
  for(const [x,y,h] of X.front){
    const k=(x+p)%3===0?1:0,l=(x+q)%3===0?1:0,id=2*k+l;
    if(!byCode.has(id))byCode.set(id,{k,l,F:Array(m).fill(0),g:Array(m).fill(0)});
    byCode.get(id).F[mod(f(h),m)]++;
  }
  const chi2=(a)=>chi(a,p)*chi(a,q);
  const F2=F.reduce((a,b)=>a+b*b,0),G2=G.reduce((a,b)=>a+b*b,0);
  let sumMax=0,cond=0;
  for(const {k,l,F:FF,g} of byCode.values()){
    for(const [z] of X.rear){
      const bit=((k===1&&(z+p)%4<2)?1:0)^((l===1&&(z+q)%4<2)?1:0);
      g[mod(f(z),m)]+=bit?-1:1;
    }
    check(g.every((t,i)=>Math.abs(t)<=G[i]),'signed true backing histogram domination');
    const s=g.map((_,r)=>g.reduce((a,b,w)=>a+b*chi2(w-r),0));
    const s2=s.reduce((a,b)=>a+b*b,0),g2=g.reduce((a,b)=>a+b*b,0);
    check(s2<=m*g2,'exact Paley CRT norm on signed histogram');
    const c=FF.reduce((a,b,i)=>a+b*s[i]*s[i],0),ff=Math.max(...FF);
    check(c<=ff*m*G2,'literal conditional CRT Gram');
    sumMax+=ff;cond+=c;
  }
  check(sumMax*sumMax<=4*F2&&cond<=sumMax*m*G2,'forecast code Cauchy bound');
}
for(let j=0;j<tests.length;j++)for(let k=j+1;k<tests.length;k++)signedCRT(tests[j],tests[k]);

// Honest paired Fan, small switched gap class is not fixed small raw score class.
const cube=x=>x**3n, h=13500n;
const pair=s=>({z:18n*s**4n,head:18n*s**6n-3n,tail:18n*s**6n+3n});
const A=pair(6n),B=pair(7n);
const chord=R=>cube(R.head)-cube(R.tail);
const c1=cube(h)-cube(A.z),c2=cube(h)-cube(B.z), d=c1-c2;
const g=A.head-B.head;
check(chord(A)-chord(B)===d&&B.tail-A.tail===-g&&d%g===0n,'true switched fixed class and actual gcd');
function square(n){if(n<0n)return false;let a=0n,b=n+1n;while(a+1n<b){let c=(a+b)/2n;if(c*c<=n)a=c;else b=c;}return a*a===n;}
check(!square(c1*c2),'this true small switched class is not score ratio square');
console.log(JSON.stringify({fronts:frontOf.size,records:rows.length,tests:tests.length,
                            gram:String(gram),switchClass:-1,scoreRatioSquare:false}));

const probe=[11n,19n,23n], smooth=5n*7n*13n;
const ca=10125n**3n-1125n**3n;
const cScore=s=>cube(h)-cube(18n*s**4n);
const modB=(x,p)=>(x%p+p)%p;
const sign=(x,p)=>chi(Number(modB(x,p)),Number(p));
const seeds=probe.map(p=>{
  const map=new Map;
  for(let s=0n;s<p;s++){
    const v=sign(cScore(s),p)*sign(ca,p);
    if(v!==0&&!map.has(v))map.set(v,s);
  }
  check(map.size===2,'missing actual score sign at witness prime');
  return map;
});
const CRT=probe.reduce((a,b)=>a*b,smooth), words=new Set(), rootSet=new Set(), many=[];
for(let bits=0;bits<8;bits++){
  let m=smooth,s=2n;
  for(let j=0;j<3;j++){
    const p=probe[j],v=(bits>>j)&1?-1:1;
    while(modB(s,p)!==seeds[j].get(v))s+=m;
    m*=p;
  }
  s+=100n*CRT;
  const a=pair(s), lower1=[2n+18n*s**3n,a.z+6n*s], all=[a.z,a.head,a.tail,...lower1];
  check(all.every(z=>z>0n)&&new Set(all).size===5,'nonprivate CRT row');
  for(const z of all){check(!rootSet.has(z),'root collision across CRT test words');rootSet.add(z);}
  check(chord(a)+cube(a.z)===-54n&&cube(lower1[0])-cube(lower1[1])+cube(a.z)===8n,'not on the actual moving ternary level');
  words.add(probe.map(p=>sign(cScore(s),p)*sign(ca,p)).join('/'));
  many.push(a);
}
check(words.size===8,'literal CRT score signs not all realized');
for(const U of many)for(const V of many)if(U!==V){
  const q=U.head-V.head;
  check(q%smooth===0n&&V.tail-U.tail===-q&&q!==0n,'physical smooth gcd/squareclass not preserved');
}
console.log('actual smooth-gcd CRT witnesses, separate score phase',words.size,rootSet.size,String(smooth));
