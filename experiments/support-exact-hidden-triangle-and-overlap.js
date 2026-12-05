'use strict';
const assert=(b,m)=>{if(!b)throw Error(m);};
const A=Array.from({length:15},(_,i)=>i+3),f=(x,k)=>x*x*x+k*x;
const options=(x,z,k)=>[x-z,x+z,x*x+x*z+z*z+k,x*x-x*z+z*z+k];
const add=(map,k)=>{const n=(map.get(k)||0)+1;map.set(k,n);return n;};
const sf=x=>{
 let t=x<0?-1:1;x=Math.abs(x);
 for(let p=2;p*p<=x;p++){
   let parity=0;while(x%p===0){x/=p;parity^=1;}
   if(parity)t*=p;
 }
 return t*x;
};
const primes=x=>{
 let P=[];x=Math.abs(x);
 for(let p=2;p*p<=x;p++)if(x%p===0){P.push(p);while(x%p===0)x/=p;}
 if(x>1)P.push(x);
 return P;
};
let cases=0,checked=0,maximumFactorFibre=0,maximumExactWordFibre=0,overlapChecks=0,rawSquareContacts=0;
for(const k of [0,5]){
 for(let m=0;m<8;m++){
  const eps=(i)=>m>>i&1?1:-1;
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const D=new Map(),W=new Map();
   for(const x of A)for(const z of A)for(const y of A){
    if(new Set([x,z,y]).size!==3)continue;
    const S=eps(0)*f(x,k)+eps(1)*f(z,k)+eps(2)*f(y,k);
    const u=options(x,z,k)[i], v=options(y,z,k)[j];
    if(!u||!v)continue;
    const word=u*v, d=sf(word);
    const z0=add(D,S+','+u+','+v);
    const z1=add(W,S+','+word);
    assert(z0<=12,'complete zero-dimensional degree product');
    const d1=sf(u),d2=sf(v);
    let O=1;
    for(const p of primes(d1).filter(p=>d2%p===0)){
      O*=p;
      const ex=i===0||i===2?1:-1;
      const ey=j===0||j===2?1:-1;
      const c=eps(0)*ex+eps(1)+eps(2)*ey;
      assert([1,-1,3,-3].includes(c)&&(S-c*f(z,k))%p===0,
             'true overlap may only divide the signed central score remainder');
      overlapChecks++;
      if(i<2&&j<2){
        const h=eps(0)*x+eps(1)*z+eps(2)*y;
        assert((h**3+k*c*c*h-c*c*S)%(p*p)===0,'exact raw overlap square contact without knowing centre');
        rawSquareContacts++;
      }
    }
    assert((d*O)%d1===0&&(d*O)%d2===0,'edge signed square classes divide full adjusted support');
    maximumFactorFibre=Math.max(maximumFactorFibre,z0);
    maximumExactWordFibre=Math.max(maximumExactWordFibre,z1);
    checked++;
   }
   cases++;
  }
 }
}
const hidden=[4,18,11],Y=[26,27,10,24,30],S=f(4,0)+f(18,0)-f(11,0);
assert(new Set([...hidden,...Y]).size===8,'all eight actual roots private');
assert(S===4565&&f(Y[0],0)+f(Y[1],0)-f(Y[2],0)-f(Y[3],0)-f(Y[4],0)===-S,'actual scalar witness');
const W=(4-11)*(11-18),overlap=7;
assert(W===49&&sf(W)===1&&(S-f(11,0))%overlap===0&&S!==f(11,0),'true overlapping squareclass, nonzero receiver remainder');
console.log(JSON.stringify({cases,checked,maximumFactorFibre,maximumExactWordFibre,overlapChecks,fixture:{hidden,Y,S,W,overlap,remainder:S-f(11,0)}}));
let slopeChecks=0,rationalSplits=0;
const gcf=(a,b)=>b?gcf(b,a%b):Math.abs(a);
for(let p=-28;p<=28;p++)for(let q=-28;q<=28;q++){
 if(!p||!q||p===q||gcf(p,q)!==1)continue;
 for(let mask=0;mask<8;mask++){
  const e=[0,1,2].map(i=>mask>>i&1?1n:-1n),P=BigInt(p),Q=BigInt(q);
  const a=e[0]+e[1]+e[2],b=3n*(e[0]*P+e[1]*Q),
        c=3n*(e[0]*P*P+e[1]*Q*Q),d=e[0]*P**3n+e[1]*Q**3n;
  const delta=b*b*c*c-4n*a*c*c*c-4n*b*b*b*d-27n*a*a*d*d+18n*a*b*c*d;
  assert(delta!==0n,'pure binary cubic always squarefree on distinct slopes');
  const slots=[p,q,0];
  let wanted=false;
  for(let i=0;i<3;i++){
   const j=(i+1)%3,k=(i+2)%3;
   if(2*slots[i]===slots[j]+slots[k]&&e[j]===e[k])wanted=true;
  }
  let realSplit=false;
  if(!d)realSplit=true;
  else {
    const ad=d<0n?-d:d,nums=[];
    for(let j=1n;j*j<=ad;j++)if(ad%j===0n)nums.push(j,-j,ad/j,-ad/j);
    for(let k=1n;k<=3n&&!realSplit;k++)if(a%k===0n)
      for(const v of nums)if(a*v**3n+b*v*v*k+c*v*k*k+d*k**3n===0n){realSplit=true;break;}
  }
  assert(realSplit===wanted,'rational infinity iff true arithmetic progression with correct cancelling signs');
  if(realSplit)rationalSplits++;
  slopeChecks++;
 }
}
console.log(JSON.stringify({slopeChecks,rationalSplits,actualSlope:{outer:[18,4],centre:11,p:1,q:-1,commonGap:7,S:4565}}));
const pure={X:[8,2,4],Y:[7,21,9,11,20],S:456,Q:[112,28],omega:30,p:7};
const mod=(x,n)=>((x%n)+n)%n;
const g=pure.p*pure.p;
const rawH=pure.X[0]+pure.X[1]-pure.X[2],hGauge=-12-6*pure.omega;
assert(mod(pure.omega*pure.omega+pure.omega+1,g)===0&&mod(pure.omega,pure.p)===2,'actual Eisenstein quadratic Hensel lift');
assert(new Set([...pure.X,...pure.Y]).size===8&&
f(8,0)+f(2,0)-f(4,0)===pure.S&&f(7,0)+f(21,0)-f(9,0)-f(11,0)-f(20,0)===-pure.S,'pure original eight distinct');
assert(mod(hGauge**3-pure.S,g)===0&&mod(rawH**3-pure.S,g)!==0,'genuine norm-congruence gauge cannot be replaced by ordinary h');
assert(pure.Q.every(v=>sf(v)===pure.p),'both odd natural cofactor packet labels');
console.log(JSON.stringify({rawSquareContacts,cofactorGauge:{...pure,rawH,gaugeLift:mod(hGauge,g)}}));
const cr={k:5,X:[2,36,19],Y:[18,21,3,4,38],S:39900,p:17,H:19,t:-49266};
assert(new Set([...cr.X,...cr.Y]).size===8&&f(2,5)+f(36,5)-f(19,5)===cr.S&&
 f(18,5)+f(21,5)-f(3,5)-f(4,5)-f(38,5)===-cr.S,'nonpure critical eight original roots');
assert(cr.t===-cr.S-f(21,5)&&cr.t%cr.p===0,'critical prime is early from true other four-score subtotal');
assert(cr.X.every(v=>(3*v*v+cr.k)%cr.p===0),'all three actual roots critical at p');
assert(Array.from({length:cr.p},(_,j)=>cr.H+cr.p*j).every(h=>(h**3+cr.k*h-cr.S)%(cr.p*cr.p)===0),'all p^2 lifts show simple Hensel cannot be claimed on this real branch');
console.log(JSON.stringify({nonpureEarlyCritical:cr,p2RootLifts:17}));
let foldedMenus=[];
for(const k of [0,5])for(const g of [x=>x*x,x=>f(x,k)**2]){
 const GS=new Set();let equalPairs=0;
 for(const a of A)for(const b of A)if(a!==b){
   const P=primes(g(a)-g(b));let ds=[1];
   for(const p of P)ds=ds.concat(ds.map(t=>t*p));
   for(const d of ds)if(d>1){GS.add(d);equalPairs++;}
 }
 let sum=0,thin=0,biggest=0;
 for(const G of GS){
   const bins=new Map();
   for(const x of A)add(bins,mod(g(x),G));
   for(const m of bins.values()){
     sum+=m*(m-1);
     if(m<=4)thin+=m*(m-1)*(m-2);
     biggest=Math.max(biggest,m);
   }
 }
 assert(sum===equalPairs&&thin<=4*sum,'full late squarefree divisor menu from nonzero folded exact pair differences');
 foldedMenus.push({k,moduli:GS.size,orderedPairs:sum,thinTriples:thin,biggest});
}
assert(new Set(pure.X.map(x=>mod(x*x,7))).size===3&&
 new Set(pure.X.map(x=>mod(f(x,0)**2,7))).size===1,'scorefold needed for actual cofactor overlap');
console.log(JSON.stringify({lateFolded:foldedMenus}));