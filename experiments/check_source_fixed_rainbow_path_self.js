// Node-only regression: actual polynomial-height positive cubic roots, full shared C=126 roster and real private primes.
'use strict';
const R=[[55,44,71,76],[55,46,2,41],[43,46,27,12],[43,44,20,13],[55,24,32,57],[29,24,12,23],[29,44,41,20]];
const cert=[[491,480,[86,295]],[491,94,[59,215]],[491,486,[99,111]],[491,72,[489,160]],[491,170,[413,297]],[503,445,[221,386]],[491,469,[460,257]]];

const m=(a,p)=>(a%p+p)%p, inv=(a,p)=>{let a0=m(a,p),b=p,u=1,v=0;while(b){let q=Math.floor(a0/b);[a0,b]=[b,a0-b*q];[u,v]=[v,u-v*q];}if(a0!==1)throw Error('bad inverse');return m(u,p);};
const f=(a,p)=>m(m(a*a,p)*a,p);
const rawE=(a,p)=>{let a3=f(a,p),a4=m(a3*a,p);return [5,m(9*a3-1,p),m(9*a4,p),m(9*a4-3*a,p)];};
const G=(A,p)=>m(f(A[0],p)-f(A[1],p),p);
const labels=(A,B,p)=>{let [x,y,Y,X]=A,[u,v,V,U]=B, j=m(x-y,p),k=m(X-Y,p),r=m(u-v,p),s=m(U-V,p),D=[m(x-u,p),m(y-v,p),m(X-U,p),m(Y-V,p)],d=D.map(m0=>m0);
 const h1=m(d[0]-d[2],p),h2=m(d[1]-d[3],p);if(!h1||!h2)return false;
 const Z=m(f(x,p)-f(u,p),p),Z1=m(f(X,p)-f(U,p),p);
 const H=m(m((Z-Z1)*inv(2,p),p)*m((d[0]+d[2])*inv(h1,p)+(d[1]+d[3])*inv(h2,p),p),p);
 const I=m(m(m(126*(j-r),p)*(k-s),p)*m(m(k*s,p)*(j*k-r*s),p),p);
 return H&&I?[H,I]:false;
};
const isP=p=>{for(let q=2;q*q<=p;q++)if(p%q===0)return false;return true;};
function good(a,B,p,Rs){const A=rawE(a,p), unaryA=A.map(j=>Math.min(j,p-j)),others=new Set(Rs.flat().map(j=>Math.min(m(j,p),p-m(j,p))));
const sa=A.map(j=>Math.min(f(j,p),p-f(j,p))),scOther=new Set(Rs.flat().map(j=>Math.min(f(m(j,p),p),p-f(m(j,p),p))));
if(new Set(sa).size!==4||sa.includes(0)||sa.some(j=>scOther.has(j)))return false;
if(new Set(unaryA).size!==4||unaryA.includes(0)||unaryA.some(j=>others.has(j))||!m(81*m(a*a,p)*m(A[1]*A[1],p),p))return false;
return G(A,p)===G(B,p)&&labels(A,B,p);}

for(let j=0;j<7;j++){
  const [p,a,lab]=cert[j], real=good(a,R[j],p,R);
  if(!real||JSON.stringify(lab)!==JSON.stringify(real))throw Error('phase certificate');
}
// Use separate certificates across primes for the finite test. Chebotarev is only needed for the asymptotic bank in the note.
const B=20011, num=5, allP=new Set(), assign=[];
const A0=[...new Set(R.flat().concat([5]))], scores=R.map(([h,z])=>h**3-z**3);
function crossIndependent(p){
  const signf=A0.map(a=>Math.min(f(a,p),p-f(a,p)));
  return !signf.includes(0)&&new Set(signf).size===A0.length&&new Set(scores.map(a=>m(a,p))).size===7;
}
for(let i=0;i<num;i++){let rr=[];
 for(let j=0;j<7;j++){
 let got=false; for(let p=B;p<2*B&&!got;p++){
  if(allP.has(p)||!isP(p)||!crossIndependent(p))continue;
  for(let a=1;a<p;a++){const lab=good(a,R[j],p,R);if(lab){got={p,a,lab};break;}}
 }
 if(!got)throw Error('dyadic marked prime missing');
 rr.push(got); allP.add(got.p);
 }
 assign.push(rr);
}
const qb=x=>BigInt(x), modB=(a,p)=>(a%p+p)%p;
const chart=a=>[5n,9n*a**3n-1n,9n*a**4n,9n*a**4n-3n*a], gB=x=>x[0]**3n-x[1]**3n, lev=x=>gB(x)+x[2]**3n-x[3]**3n;
const targs=R.map(r=>r.map(qb));
for(const F of targs)if(lev(F)!==126n||modB(gB(F),2n)!==1n)throw Error('fixed stock');
const crt=rr=>{let a=1n,B=2n;
for(const {p,a:x} of rr){const k=m((x-Number(a%qb(p)))*inv(Number(B%qb(p)),p),p);a+=B*qb(k);B*=qb(p);}
return [a,B];};
const lattices=assign.map(crt);
let AA, Ts;
for(let attempt=1;attempt<=200;attempt++){
 Ts=lattices.map(([a,B],i)=>a+B*qb((attempt*(i+7)*(i+12)*11+13*i+17)%104729+1));
 AA=Ts.map(chart);
 const g=AA.map(gB);
 let gates=new Set(Ts).size===num;
 for(let i=0;i<num&&gates;i++)for(let j=0;j<7&&gates;j++){
  const p=qb(assign[i][j].p);
  const specific=new Set(AA[i].concat(targs[j]).map(x=>modB(x,p)).flatMap(x=>[x,modB(-x,p)]));
  const specificF=new Set(AA[i].concat(targs[j]).map(x=>modB(x**3n,p)).flatMap(x=>[x,modB(-x,p)]));
  if(specific.size!==16||specificF.size!==16){gates=false;break;}
  for(let l=0;l<num;l++)if(l!==i){
   const foreign=AA[l].slice(1);
   if(targs.some(F=>modB(g[l]-gB(F),p)===0n)||foreign.some(x=>specific.has(modB(x,p))||specificF.has(modB(x**3n,p)))){gates=false;break;}
  }
 } if(gates)break;
 AA=null;
}
if(!AA)throw Error('foreign isolation');
const paths=[[1,2,3],[4,5,6]], supports=[], cap=new Map();
let privacy=0,balance=0,channel=0;
for(let i=0;i<num;i++){
 const E=AA[i]; if(lev(E)!==126n)throw Error('source equation');
 const d=targs.map((F,j)=>{const t=gB(F)-gB(E),p=qb(assign[i][j].p);if(t===0n||t%(2n*p)!==0n)throw Error('wrong Qp lag');return t/(2n*p);});
 const add=paths.map(path=>{const ii=[0,...path];
  const sum=ii.reduce((s,j,k)=>s+(k%2?-1n:1n)*qb(assign[i][j].p)*d[j],0n);
  if(sum!==0n)throw Error('not exact closure'); balance++;
  return path.map((j,k)=>[assign[i][j].p,m((k%2?1:-1)*assign[i][j].lab[0],assign[i][j].p)]);
 });
 for(const ap of add){for(const [p,a] of ap){if(!a||cap.has(p))throw Error('physical support collision');cap.set(p,1);}supports.push(ap);}
 for(let j=0;j<7;j++){
 const p=qb(assign[i][j].p);const la=labels(E.map(x=>Number(modB(x,p))),R[j].map(x=>m(x,Number(p))),Number(p));
 if(JSON.stringify(la)!==JSON.stringify(assign[i][j].lab))throw Error('literal phase changed under integer lift');channel++;
 for(let u=0;u<num;u++)for(let v=0;v<7;v++){
  const zero=modB(gB(targs[v])-gB(AA[u]),p)===0n;
  if(zero!==(u===i&&v===j))throw Error('foreign genuine prime factor');privacy++;
 }}
}
// Exact CRT Fourier average: exponents are compared primewise, no floating point integral.
const states=supports.map(S=>new Map(S));
const seen=states.map((a,i)=>states.map((b,j)=>{const ps=new Set([...a.keys(),...b.keys()]);let ok=true;for(const p of ps)if(m((a.get(p)||0)-(b.get(p)||0),p))ok=false;
if(ok!==(i===j))throw Error('mixed path covariance');return +ok;}));
let fourth=0,sixth=0;
for(let i=0;i<num;i++){
 const [A,B]=[states[2*i],states[2*i+1]];
 for(let r=2;r<=3;r++)for(let u=0;u<2**r;u++)for(let v=0;v<2**r;v++){
  const C=new Map();const set=(m,sign)=>{for(const [p,a] of m)C.set(p,(C.get(p)||0)+sign*a);};
  for(let j=0;j<r;j++){set(u&(1<<j)?A:B,1);set(v&(1<<j)?A:B,-1);}
  const ok=[...C].every(([p,a])=>m(a,p)===0);
  if(r===2)fourth+=+ok;else sixth+=+ok;
 }
}
if(fourth!==6*num||sixth!==20*num)throw Error('balanced CRT paths');
const alphabet=new Set([...AA,...targs].flat());
const result={C:126,Q:2,sources:num,commonTargets:7,roots:alphabet.size,privateLagChecks:privacy,closedCircuits:balance,liveMixedLabels:channel,
 dyad:[B,2*B],seedTarget:R[0],longestRootDigits:Math.max(...[...alphabet].map(a=>String(a).length)),fourth,sixth,CRTGram:seen.map(r=>r.reduce((a,b)=>a+b,0))};
if(typeof console!=='undefined')console.log(JSON.stringify(result));
result;
