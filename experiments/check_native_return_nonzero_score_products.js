// True zero-voltage C4s, score coefficients, genuine p-adic product depth and short offset.
const f=x=>x**3,mod=(x,p)=>(x%p+p)%p,G=F=>f(F[0])-f(F[1]),C=F=>G(F)-f(F[2])+f(F[3]);
const check=(b,m)=>{if(!b)throw Error(m);};
function live(E,F,p){
 const [x,y,X,Y]=E,[u,v,U,V]=F,j=x-y,k=X-Y,r=u-v,s=U-V,D=x-X+U-u,D2=y-Y+V-v;
 return [C(F),j*k-r*s,j-r,k-s,k,s,D,D2,f(x)-f(X)-f(u)+f(U),(x-u)*D2+(y-v)*D-D*D2]
  .every(z=>mod(z,p)!==0);
}
function product(d){
 let P=[1n];
 for(const b of d){let R=new Array(P.length+1).fill(0n);for(let j=0;j<P.length;j++){R[j]+=P[j]*b;R[j+1]+=P[j];}P=R;}
 return P;
}
const peval=(P,x)=>P.reduceRight((q,b)=>q*x+b,0n);
function valuation(v,p){if(v===0n)throw Error('zero');let t=0;while(v%p===0n){t++;v/=p;}return t;}
function fixture(F,E,p,Q,S,depth){
 const order=[F[0],F[2],F[3],F[1]],gd=order.map(G),B=mod(gd[0],Q),dd=gd.map(g=>BigInt((g-B)/Q));
 check(new Set(gd).size===4&&new Set(order.map(f=>mod(f[1]**3,p))).size===4,'not four distinct actual labels');
 for(const [k,is]of [[0,[0,1]],[1,[2,3]]])for(const i of is){
  const T=order[i];
  check(C(E[k])===S&&C(T)===S&&G(E[k])!==G(T)&&mod(G(E[k])-G(T),p*Q)===0&&live(E[k],T,p),'missing original live assigned edge');
 }
 check(new Set([...E.flat(),...F.flat()]).size===22,'not private actual 22-root return');
 check(dd.every((_,i)=>mod(gd[i],Q)===B),'not one old box');
 check(dd[0]+dd[2]===dd[1]+dd[3]&&gd[0]+gd[2]===gd[1]+gd[3],'not exact zero');
 check(mod(gd[0]-gd[1],p*Q)===0&&mod(gd[2]-gd[3],p*Q)===0&&mod(gd[0]-gd[2],p)!==0,'wrong genuine same-score-cell graph');
 const pp=product([dd[0],dd[2]]),mm=product([dd[1],dd[3]]),P=pp.map((v,i)=>v-mm[i]);
 check(P[0]!==0n&&P[1]===0n&&P[2]===0n&&valuation(P[0],BigInt(p))===depth,'need exact nonzero and the stated depth');
 check(dd[0]**2n+dd[2]**2n-dd[1]**2n-dd[3]**2n===-2n*P[0],'Newton check');
 const X=10000028n, actualX=BigInt(Q)*X-BigInt(B);
 const GP=product([BigInt(gd[0]),BigInt(gd[2])]),GM=product([BigInt(gd[1]),BigInt(gd[3])]);
 check(peval(GP,actualX)-peval(GM,actualX)===BigInt(Q)**2n*peval(P,X),'old full Q^k is only the scaling');
 return {scores:gd,normalized:dd.map(String),p,Q,S,firstMoment:0,polynomial:P.map(String),depth};
}
const A=fixture([[4,12,58,54],[4,9,114,113],[24,10,42,28],[24,1,62,57]],
 [[17,71,129,135],[22,79,41,80]],1811,1,-39312,1);
const B=fixture([[47,12,225,220],[47,9,140,126],[103,10,121,34],[103,1,167,143]],
 [[5,138,102,145],[3,18,86,11]],47,1,-640530,2);
const D=fixture([[282,34,380,349],[282,15,237,97],[382,33,421,307],[382,2,366,149]],
 [[166,11,12,176],[256,107,196,126]],1583,31,10023013,1);
const X=10000028n,Y=27646n,primes=[833197n,2503213n,10013851n,303011n],g=A.scores.map(BigInt);
for(let i=0;i<4;i++){
 const p=primes[i];
 check(p>Y&&valuation(X+g[i],p)===1,'wrong simple private prime');
 for(let d=2n;d*d<=p;d++)check(p%d!==0n,'not prime');
 for(let j=0;j<4;j++)if(i!==j)check((X+g[j])%p!==0n,'private prime collided');
 check(BigInt(A.polynomial[0])%p!==0n,'private ratio prime must be a unit on the difference');
}
// Synthetic three-slot Newton regression, NOT claimed to be a physical cubic cycle.
const plus=[48n,49n,-22n],minus=[1n,2n,72n],p=47n;
check(plus.every((x,i)=>(x-minus[i])%p===0n)&&new Set([...plus,...minus]).size===6,'wrong synthetic native score pairs');
const moment=j=>plus.reduce((s,x)=>s+x**j,0n)-minus.reduce((s,x)=>s+x**j,0n);
check(moment(1n)===0n&&moment(2n)===0n&&moment(3n)!==0n&&moment(3n)%p===0n,'bad high moment test');
const st={genuine:[A,B,D],privateRatioOffset:String(X),privatePrimes:primes.map(String),syntheticMoment3:String(moment(3n))};

const Ftwo=[[132,18,138,160],[142,32,193,201],[142,30,74,110],[132,4,146,166],[192,24,155,75],[192,20,149,5],[132,2,282,288]];
const Etwo=[[82,64,92,162],[12,398,184,418],[6,305,359,428]], SX=100000000127n, pp=17, ST=3762064;
const topScore=Ftwo.map(G).map(BigInt), HH=topScore.reduce((M,z)=>z>M?z:M,0n), PY=2n*HH;
const fi=[16482989n,2127719801n,25941073n,5263278949n,100007064191n,113002339n,401615663n];
check(new Set([...Ftwo.flat(),...Etwo.flat()]).size===36&&new Set(topScore).size===7
    &&new Set(Ftwo.map(R=>mod(f(R[1]),pp))).size===7,'two genuine loops did not keep private slots');
const families=[[0,1,2,3],[0,4,5,6]];
const Rs=families.map((L,j)=>{
  const K=mod(G(Ftwo[L[0]]),pp),K2=mod(G(Ftwo[L[2]]),pp);
  check(K!==K2&&mod(G(Ftwo[L[1]]),pp)===K&&mod(G(Ftwo[L[3]]),pp)===K2,'wrong assigned cell');
  check(Ftwo[L[0]][0]===Ftwo[L[3]][0]&&Ftwo[L[1]][0]===Ftwo[L[2]][0]&&Ftwo[L[0]][0]!==Ftwo[L[1]][0],'wrong physical head turn');
  const sig=[1n,-1n,1n,-1n];
  for(let i=0;i<4;i++){
    const E=i<2?Etwo[0]:Etwo[j+1],F=Ftwo[L[i]], z=SX+topScore[L[i]];
    check(C(E)===ST&&C(F)===ST&&G(E)!==G(F)&&mod(G(E)-G(F),pp)===0&&live(E,F,pp)&&z%BigInt(pp)!==0n,'unlive real common source');
  }
  check(L.reduce((z,i,k)=>z+topScore[i]*sig[k],0n)===0n,'not exact zero');
  const A=(SX+topScore[L[0]])*(SX+topScore[L[2]]),B=(SX+topScore[L[1]])*(SX+topScore[L[3]]);
  check(A!==B&&valuation(A-B,BigInt(pp))>=1,'not locally close but globally unequal');
  return {A,B};
});
for(let i=0;i<fi.length;i++){
 const q=fi[i];
 check(q>PY&&valuation(SX+topScore[i],q)===1,'bad family-wide prime');
 for(let d=2n;d*d<=q;d++)check(q%d!==0n,'a purported family prime was composite');
 for(let j=0;j<fi.length;j++)if(i!==j)check((SX+topScore[j])%q!==0n,'not private over both loops');
 const base=((-SX)%q+q)%q, original=base>HH?base-q:base;
 check(original===topScore[i],'private prime class did not recover the exact score');
}
const vm=Rs.map(({A,B})=>[fi[1],fi[4]].map(p=>valuation(A,p)-valuation(B,p)));
check(vm[0][0]===-1&&vm[0][1]===0&&vm[1][0]===0&&vm[1][1]===-1,'private Kummer valuation block is wrong');
st.samePrimeFamily={p:pp,S:ST,scores:topScore.map(String),privatePrimes:fi.map(String),offset:String(SX),valuationMinor:vm,localDepths:Rs.map(({A,B})=>valuation(A-B,BigInt(pp)))};


const decoded=families.map((fc,seq)=>{
 const z=fc.map(i=>Ftwo[i][1]);
 const singleGivenHead=Ftwo[fc[1]][0], namedVoltage=f(singleGivenHead)-f(z[1])-G(Etwo[0]);
 check(namedVoltage!==0&&mod(namedVoltage,pp)===0,'one designated head did not produce genuine prime dividend');
 let K=mod(G(Etwo[0]),pp);
 const read=[];
 for(let i=0;i<4;i++){
  const residue=mod(K+f(z[i]),pp);
  check(residue===mod(f(Ftwo[fc[i]][0]),pp),'head read drift');
  read.push(residue);
  if(i%2===1&&i+1<4)K=mod(K+f(z[i])-f(z[i+1]),pp);
 }
 return {singleGivenHead,namedVoltage,headScoreResidues:read};
});
// Test the opposite-sign two-missing algebra on a genuine mate word;
// exact *total* moments are supplied as data here, not assumed zero on this short example.
const wt=families[0].map(i=>BigInt(Ftwo[i][1])), U=wt[0]-wt[1], W=wt[0]**2n-wt[1]**2n;
check(U!==0n&&W%U===0n&&(W/U+U)/2n===wt[0]&&(W/U-U)/2n===wt[1],'two hidden opposite-signed mates not reconstructed');
st.rawWordDecode=decoded;

if(typeof console!=='undefined')console.log(JSON.stringify(st));st;
