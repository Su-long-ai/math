'use strict';
// Run: node experiments/check_true_cubic_positive_dyad_walk.js
// Deterministic integer recuts + a discrete Haar calibration and a separately enclosed circle band.
const assert=(ok,m)=>{if(!ok)throw Error(m)};
const eps=1e-9, pi=Math.PI, sum=a=>a.reduce((x,y)=>x+y,0);
const bump=(m,x,v=1)=>m.set(x,(m.get(x)||0)+v);
function conv(a,b){let r=new Map();for(const [x,c] of a)for(const [y,d] of b)bump(r,x+y,c*d);return r}
const sq=m=>sum([...m.values()].map(x=>x*x)), keys=m=>[...m.keys()];
const near=(a,b)=>Math.abs(a-b)<=eps*Math.max(1,Math.abs(a),Math.abs(b));
function run(A,k){
 const S=A.map(x=>x**3+k*x),n=A.length, span=Math.max(...S)-Math.min(...S);
 assert(new Set(S).size===n,'score is injective');
 const differences=new Map(), edges=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){let d=S[i]-S[j];bump(differences,d);edges.push(d)}
 const full=sq(conv(differences,differences));
 // same exact A for two finite cyclic calibrations, and every directed root counted with multiplicity
 const qs=[2**Math.ceil(Math.log2(4*span+1)),31];
 const V=n/2, trueHi=n, cyclic=[];
 for(const q of qs){
  const O=[],pow=[],tol=1e-7;for(let h=0;h<q;h++){
   let rr=0,ii=0;for(let s of S){rr+=Math.cos(2*pi*h*s/q);ii+=Math.sin(2*pi*h*s/q)}
   let v=rr*rr+ii*ii;pow.push(v**4);
   if(v>=V*V-tol&&v<trueHi*trueHi-tol)O.push(h)
  }
  let coeff=new Map(keys(differences).map(d=>[d,sum(O.map(h=>Math.cos(2*pi*d*h/q)))/O.length]));
  let [tau,D]=pick(coeff);let R=new Map(D.map(d=>[d,differences.get(d)])),m=sum([...R.values()]);
  let T=sq(conv(R,R));let positiveEdges=edges.filter(d=>R.has(d)),raw=0;
  for(let a of positiveEdges)for(let b of positiveEdges)for(let c of positiveEdges)for(let d of positiveEdges)if(a+b===c+d)raw++;
  assert(T===raw,'unfolded physical octet expansion');
  let Q4=new Map(),fullQ=new Map();
  for(let [s,v]of conv(R,R))bump(Q4,((s%q)+q)%q,v);
  for(let [s,v]of conv(differences,differences))bump(fullQ,((s%q)+q)%q,v);
  let W=sum(D.map(d=>R.get(d)*coeff.get(d))),P=new Map(D.map(d=>[d,R.get(d)*coeff.get(d)/W]));
  let freq=[],Pj=P,walk=[];
  for(let h=0;h<q;h++)freq.push(sum(D.map(d=>R.get(d)*Math.cos(2*pi*d*h/q)))**4);
  assert(near(sum(pow)/q,sq(fullQ))&&near(sum(freq)/q,sq(Q4)),'finite group orthogonality');
  if(q>4*span)assert(sq(Q4)===T&&sq(fullQ)===full,'no alias');
  else assert(sq(fullQ)>full,'aliased full count must overstate integer count');
  const mu=O.length/q,TB=sum(O.map(h=>pow[h]))/q,center=sum(D.map(d=>P.get(d)*coeff.get(d)));
  assert(sq(Q4)+eps>=mu*W**4,'finite band Jensen');
  for(let j=1;j<=3;j++){
   let pnext=conv(Pj,P),a=sq(Pj),b=sq(pnext),over=0;
   for(let [d,c]of P)for(let [s,y]of Pj)over+=c*y*(pnext.get(s+d)||0);
   let low=b/4,left=0,right=0,ret=0;
   for(let [d,c]of P)for(let [s,x]of Pj){let y=pnext.get(s+d)||0;
    if(x<low)left+=c*x*y;else if(y<low)right+=c*x*y;else ret+=c*x*y;}
   assert(near(over,b)&&b<=a+eps&&left<=low+eps&&right<=low+eps&&near(ret+left+right,b),'integer walk');
   let fold=new Map();for(let [s,v]of Pj)bump(fold,((s%q)+q)%q,v);
   let folded=sq(fold);assert(folded+eps>=mu*center**(2*j),'cyclic spectral Jensen');
   if(q>2*j*Math.max(...D.map(Math.abs)))assert(near(a,folded),'unaliased integer P_j moment');
   walk.push({j,support:Pj.size,a,folded,next:b,overlap:over,loss:[left,right]});Pj=pnext;
  }
  cyclic.push({q,unaliasedFull:q>4*span,band:[V,n],mass:mu,T_B:TB,firstMass:W,tau,D,labels:D.length,edges:m,
   rawIntegerT8:full,foldedT8:sq(fullQ),T_D:T,foldedT_D:sq(Q4),Jensen:mu*W**4,walk});
 }
 // Continuous Haar band. For almost every theta the upper condition is automatic
 // since the score span is nontrivial. Use |F| Lipschitz and exact full-cell cosine integrals.
 const N=262144,base=Math.min(...S),lip=2*pi*sum(S.map(s=>s-base)),rad=lip/(2*N)+1e-9;
 let inside=0,maybe=0,lowerTB=0,table=new Map(keys(differences).filter(d=>d>0).map(d=>[d,0]));
 for(let h=0;h<N;h++){let t=(h+.5)/N,re=0,im=0;for(let s of S){re+=Math.cos(2*pi*(s-base)*t);im+=Math.sin(2*pi*(s-base)*t)}
  let mag=Math.hypot(re,im);if(mag-rad>=V){inside++;lowerTB+=(mag-rad)**8/N;
   for(let d of table.keys())bump(table,d,Math.cos(2*pi*d*t)*Math.sin(pi*d/N)/(pi*d/N));
  }else if(mag+rad>=V)maybe++;}
 const mu0=inside/N,mu1=(inside+maybe)/N, cp=new Map(),ci=new Map();
 for(let [d,v]of table){const av=v/inside,err=2*maybe/inside+1e-9;for(let z of [-d,d]){cp.set(z,av);ci.set(z,[av-err,av+err])}}
 const [tau,D]=pick(cp);
 // All chosen readings strictly live in one dyad. If a boundary is not certified,
 // retain a subset rather than mis-certify the entire dyad.
 const safe=D.filter(d=>ci.get(d)[0]>=tau&&ci.get(d)[1]<2*tau);assert(safe.length>=2,'circle has certified positive dyad');
 const Wlo=sum(safe.map(d=>differences.get(d)*ci.get(d)[0])), TS=sq(conv(new Map(safe.map(d=>[d,differences.get(d)])),new Map(safe.map(d=>[d,differences.get(d)]))));
 const Whi=sum(safe.map(d=>differences.get(d)*ci.get(d)[1])), Plow=new Map(safe.map(d=>[d,differences.get(d)*ci.get(d)[0]/Whi]));let PJ=Plow,walkLower=[];for(let j=1;j<=3;j++){let actualNormLower=sq(PJ),rhsUpper=mu1*tau**(2*j);assert(actualNormLower+eps>=rhsUpper,'continuous-band actual P lower via coefficientwise bracketing');walkLower.push({j,actualNormLower,rhsUpper});PJ=conv(PJ,Plow)}
 assert(TS+eps>=mu1*Whi**4&&lowerTB>full/10,'continuous Jensen calibration, dominant band');
 // Translate count and true-octet upper, independent of P_j: tests two real (possibly asymmetric) supports.
 let X=new Set([0,...safe.filter(d=>d>0)]),Y=new Set([...keys(conv(new Map([[0,1],...[...X].map(x=>[x,1])]),new Map([...X].map(x=>[x,1]))))]);
 function roots(Q){let b=new Map();for(let s of S)for(let x of Q)bump(b,s-x);let v=sq(b);assert(sum([...b.values()])===n*Q.size,'first root moment');assert(BigInt(v)**4n<=BigInt(full)*BigInt(Q.size)**5n,'true high moment overlap');return {size:Q.size,incidence:sum([...b.values()]),second:v,octetBound:Math.pow(full*Q.size**5,.25)}}
 let physical={X:roots(X),Y:roots(Y)};
 console.log(JSON.stringify({A,k,scores:S,n,span,T8:full,distinctNonzeroDifferences:differences.size-1,maxNonzeroMultiplicity:Math.max(...keys(differences).filter(d=>d).map(d=>differences.get(d))),
  cyclic,circle:{cells:N,band:[V,n],inside,uncertain:maybe,mu:[mu0,mu1],lowerTB,tau,safe,Wlo,T_D:TS,Wupper:Whi,JensenUpper:mu1*Whi**4,walkLower},physical}));
 function pick(c){let best=-1,pick0;for(let l=0;l<=16;l++){let tau=2**(-l-1);let D=keys(c).filter(d=>d&&c.get(d)>=tau&&c.get(d)<2*tau);
   let v=sum(D.map(d=>differences.get(d)*c.get(d)));if(v>best){best=v;pick0=[tau,D.sort((a,b)=>a-b)]}}
  assert(best>0,'need a positive first-mass dyad');return pick0}
}
run([1,2,3,4,5],0);
run([2,3,4,5,6],-7);
