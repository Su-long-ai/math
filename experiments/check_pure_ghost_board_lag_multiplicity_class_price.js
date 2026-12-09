// Finite actual sender/receiver check of the pure ghost double-norm and third-lag ledger.
const rows=[
  {
    "F": [
      5,
      17,
      40,
      41
    ],
    "y": 118,
    "C": 133,
    "Q": 5,
    "N": 1638244,
    "a": {
      "E": [
        104,
        118,
        80,
        101
      ],
      "p": 193,
      "Q": 5,
      "t": -513380
    },
    "b": {
      "E": [
        129,
        118,
        91,
        63
      ],
      "p": 199,
      "Q": 5,
      "t": 508445
    }
  },
  {
    "F": [
      20,
      24,
      31,
      33
    ],
    "y": 109,
    "C": 322,
    "Q": 5,
    "N": 1289205,
    "a": {
      "E": [
        125,
        109,
        87,
        9
      ],
      "p": 193,
      "Q": 5,
      "t": 663920
    },
    "b": {
      "E": [
        95,
        109,
        10,
        76
      ],
      "p": 199,
      "Q": 5,
      "t": -431830
    }
  }
];
const [p,q]=[193,199], Q=5;
const A=[...new Set(rows.flatMap(({F,a,b})=>[...F,...a.E,...b.E]))];
const f=u=>u**3, g=([a,b])=>f(a)-f(b), md=(u,p)=>((u%p)+p)%p;
function check(ok,why){if(!ok)throw Error(why);}
function cls(z){let D=1,m=Math.sign(z),n=Math.abs(z);for(let p=2;p*p<=n;p++)if(n%p===0){let j=0;while(n%p===0)n/=p,j++;D*=p**(j%3);m*=p**Math.floor(j/3);}if(n>1)D*=n;return [D,m];}
const H=new Map, cleanH=new Map, diffs=new Map;
for(const a of A)for(const b of A)for(const c of A)for(const d of A)if(new Set([a,b,c,d]).size===4){const t=f(a)-f(b)-f(c)+f(d);cleanH.set(t,(cleanH.get(t)||0)+1);}
for(const x of A)for(const y of A){const d=f(x)-f(y);diffs.set(d,(diffs.get(d)||0)+1);}
for(const [a,m] of diffs)for(const [b,n] of diffs){const t=a-b;H.set(t,(H.get(t)||0)+m*n);}
const ans=[];
for(const {F,y,N,a,b,C} of rows){
 const [D,m]=cls(N),[x,Y,u,v]=a.E,[X,Y2,U,V]=b.E;
 const h=g(F), l=g(F.slice(2)),S=g([u,v]),S2=g([U,V]);
 check(Y===y&&Y2===y&&h-l===C,'one true old box within row');
 check(N===D*f(m)&&f(F[1])+D*f(m)===f(y)+f(F[0]),'first exact norm');
 check(f(x)-D*f(m)===a.t&&f(X)-D*f(m)===b.t&&a.t&&b.t,'second two exact norms');
 check(a.t%p===0&&a.t%q!==0&&b.t%q===0&&b.t%p!==0&&a.t%Q===0&&b.t%Q===0,'actual assigned split native primes and strict cross exclusion');
 check(S-l===a.t&&S2-l===b.t,'real lower completion at both exact original lags');
 const z=f(x)-f(X);check(z!==0&&S-S2===z&&H.get(z)>0,'third exact recut lag carries actual four lower roots');
 const M=Math.max(...A.map(Math.abs)), mask=[];
 for(let t=-M;t<=M;t++)if(md(D*f(t),p)===md(f(x),p)&&md(D*f(t),q)===md(f(X),q))mask.push(t);
 check(mask.length<=9&&mask.includes(m)&&2*M<p*q,'finite genuine CRT class read');
 ans.push({y,C,N,D,m,exactLags:[a.t,b.t],rawHistogram:[H.get(a.t),H.get(b.t),H.get(z)],cleanRawHistogram:[cleanH.get(a.t)||0,cleanH.get(b.t)||0,cleanH.get(z)||0],third:z,CRT:mask});
}
let cells=0,lo=true;
for(const y of A)for(const p of [193,199]){
 let hist=new Map;
 for(const x of A)for(const b of A)for(const v of A){
   if(new Set([x,y,b,v]).size<4)continue;
   const z=f(y)+f(b)-f(v), t=f(x)-z;
   if(!z||!t||t%p)continue;
   const [D,m]=cls(z),rr=H.get(t),R=2**Math.floor(Math.log2(rr));
   const K=[D,R].join();
   if(!hist.has(K))hist.set(K,{D,R,upper:[],lags:new Set});
   const k=hist.get(K);
   k.lags.add(t);k.upper.push([x,b,v,m,t]);
 }
 for(const {D,R,lags,upper} of hist.values()){
   cells++;
   // Dispense with an unspecified divisor allowance on this finite example by measuring exact fibres.
   const muA=new Map,muB=new Map,fibZ=new Map;
   for(const [x,b,v,m,t] of upper) {
    check(f(v)+D*f(m)===f(y)+f(b)&&f(x)-D*f(m)===t,'independent norm reindexing');
    if(!muA.has(b))muA.set(b,new Set);muA.get(b).add([v,m].join());
    if(!muB.has(t))muB.set(t,new Set);muB.get(t).add([x,m].join());
    if(!fibZ.has(D*f(m)))fibZ.set(D*f(m),new Set);fibZ.get(D*f(m)).add([x,b,v].join());
   }
   const maxA=Math.max(...Array.from(muA.values(),z=>z.size)),maxB=Math.max(...Array.from(muB.values(),z=>z.size)),maxZ=Math.max(...Array.from(fibZ.values(),z=>z.size));
   const actual=upper.reduce((s,e)=>s+H.get(e[4]),0);
   check(actual<=2*R*Math.min(A.length*maxA*maxZ,lags.size*maxB*maxZ),'two actual dyadic class-load bounds');
 }
}
console.log(JSON.stringify({board:ans,rawPalette:A.length,classesChecked:cells}));