// A true pure two-native-prime same-class board, with the clean-six/short-raw-defect ledger.
const board={
  "p": 571,
  "q": 997,
  "Q": 5,
  "y": 15,
  "z": -146411,
  "rr": {
    "F": [
      157,
      159,
      126,
      59
    ],
    "E": [
      [
        189,
        15,
        341,
        314
      ],
      [
        129,
        15,
        161,
        44
      ]
    ],
    "C": -1944783,
    "p": 571,
    "q": 997,
    "Q": 5,
    "z": -146411,
    "y": 15,
    "raw": [
      157,
      159,
      15,
      189,
      129,
      126,
      59,
      341,
      314,
      161,
      44
    ],
    "old": [
      [
        1,
        2
      ],
      [
        1,
        2
      ]
    ],
    "na": [
      [
        183,
        362
      ],
      [
        900,
        186
      ]
    ],
    "lags": [
      6897680,
      2293100
    ]
  },
  "rr1": {
    "F": [
      233,
      240,
      50,
      124
    ],
    "E": [
      [
        103,
        15,
        79,
        22
      ],
      [
        73,
        15,
        86,
        95
      ]
    ],
    "C": 606961,
    "p": 571,
    "q": 997,
    "Q": 5,
    "z": -1171288,
    "y": 15,
    "raw": [
      233,
      240,
      15,
      103,
      73,
      50,
      124,
      79,
      22,
      86,
      95
    ],
    "old": [
      [
        4,
        2
      ],
      [
        1,
        1
      ]
    ],
    "na": [
      [
        514,
        428
      ],
      [
        828,
        456
      ]
    ],
    "lags": [
      2264015,
      1560305
    ]
  },
  "candidates": 1987,
  "deep": 816,
  "old": {
    "h": 2,
    "v": 3,
    "l": 1,
    "k": 1,
    "real": 0.587785252292474
  }
};
const f=x=>x*x*x, g=([x,y])=>f(x)-f(y), lev=E=>g(E)-g(E.slice(2)), mod=(x,p)=>(x%p+p)%p;
function pow(x,e,p){let v=1;x=mod(x,p);while(e){if(e&1)v=v*x%p;x=x*x%p;e>>=1;}return v;}
function check(t,m){if(!t)throw Error(m);}
function port(E,F,p){
 const [a,y,A,Y]=E,[b,v,B,V]=F,j=a-y,r=A-Y,k=b-v,s=B-V,C=lev(E);
 const D=(a-b-A+B)*(y-v-Y+V), N=(b-a)*(v-y)-(B-A)*(V-Y),T=f(a)-f(A)-f(b)+f(B);
 const i=[C,j-r,k,s,k-s,j*k-r*s].reduce((a,b)=>a*mod(b,p)%p,1);
 check(mod(D,p)&&i,'literal live chart');
 const h=mod(mod(N,p)*mod(T,p)*pow(D,p-2,p),p);check(h,'zero crossed h');
 return [h,i];
}

const isprime=p=>p>=2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,j)=>j+2).every(d=>p%d!==0);
function fac(z){let n=Math.abs(z),L=[];for(let p=2;p*p<=n;p++){let e=0;while(n%p===0)n/=p,e++;if(e)L.push([p,e]);}if(n>1)L.push([n,1]);return L;}
function signed(A,p){return [x=>x,f].every(d=>A.every(x=>mod(d(x),p)!==0)&&new Set(A.flatMap(x=>[mod(d(x),p),mod(-d(x),p)])).size===2*A.length);}
const {p,q,Q,y,z,rr,rr1}=board,rows=[rr,rr1],old=[],native=[],lags=[];
check(isprime(p)&&isprime(q)&&p%3===1&&q%3===1&&p<q&&q<2*p&&isprime(Q),'ordinary split banks');
const base=fac(z);check(base.some(([p,e])=>e%3)&&rr1.z===8*z,'same nontrivial pure Kummer line, different exact ordinates');
let full=[];
for(const R of rows){
 const {C,F,E}=R;
 check(C===lev(F)&&E.every(v=>lev(v)===C)&&E.every(v=>v[1]===y)&&R.z===f(y)+g(F),'exact shared target/head and original C');
 const raw=[...F,...E[0],E[1][0],...E[1].slice(2)];
 check(new Set(raw).size===11,'private genuine eleven-root wedge');
 full.push(...raw.filter(x=>x!==y));full.push(y);
 for(const [i,s,S] of [[0,p,q],[1,q,p]]){
   const t=g(E[i])-g(F);
   check(t===R.lags[i]&&t&&t%s===0&&t%S&&t%Q===0&&f(E[i][0])-t===R.z,'actual distinct and transverse original tags');
   check(pow(R.z,(s-1)/3,s)===1,'actual original nonprincipal cubic reading');
   lags.push(t);
 }
 old.push(E.map(x=>port(x,F,Q)));native.push([port(E[0],F,p),port(E[1],F,q)]);
}
const A=[...new Set(full)];
check(A.length===21&&full.filter(x=>x===y).length===2,'only actual shared y across the two whole wedges');
for(const [i,s] of [[0,p],[1,q]])check(signed([...new Set(rows.flatMap(R=>[...R.F,...R.E[i]]))],s),'physical shared-column raw and score injectivity');
const priv=lags.map((t,i)=>fac(t).filter(([d,e])=>e%3&&d!==p&&d!==q&&d!==Q&&lags.every((u,j)=>i===j||u%d)));
check(priv.every(v=>v.length),'each lag has a genuinely private extra noncube valuation');
check(rr1.E[0][0]!==2*rr.E[0][0]&&rr1.E[1][0]!==2*rr.E[1][0]&&rr1.lags.every((t,i)=>t!==8*rr.lags[i]),'no homothetic resonance at either native column');
const lg=x=>[1,2,4,3].indexOf(x);
const ch=mod(old[0][0][0]-old[0][1][0]-old[1][0][0]+old[1][1][0],5);
const cm=mod(lg(old[0][0][1])-lg(old[0][1][1])-lg(old[1][0][1])+lg(old[1][1][1]),4);
check(ch===2&&cm===3&&Math.cos(2*Math.PI*(ch/5+cm/4))>0.58,'genuine nonzero old curl with both old frequencies nonprincipal');
const clean=new Map;
for(const a of A)for(const b of A)for(const c of A)for(const d of A)if(new Set([a,b,c,d]).size===4){const t=f(a)-f(b)-f(c)+f(d);clean.set(t,(clean.get(t)||0)+1);}
const rec=[];
for(const {E} of rows){
   const [[x,_y,a,b],[X,_Y,c,d]]=E;
   const Delta=f(x)-f(X), h=a-b-c+d, counts=new Map;
   check(Delta===f(a)-f(b)-f(c)+f(d),'actual third exact six-root difference');
   for(const a of A)for(const b of A)for(const c of A)for(const d of A){
    if(new Set([x,X,a,b,c,d]).size!==6)continue;
    if(f(a)-f(b)-f(c)+f(d)!==Delta)continue;
    const H=a-b-c+d;
    check(Delta===f(a)-f(a-H)+3*(b-a+H)*(c-a+H)*(b+c),'exact signed four-root defect factorization');
    counts.set(H,(counts.get(H)||0)+1);
   }
   check(counts.size===1&&counts.get(h)===4&&h!==0,'genuinely clean six-root weighted support with nonzero raw defect');
   rec.push({Delta,h,clean:[...counts]});
}
check(lags.every(t=>clean.get(t)===8),'all four named lags are in the same measured clean shelf of this fixture');
console.log(JSON.stringify({p,q,Q,y,physicalRoots:A.length,fields:[z,8*z],old,native,privateValuations:priv,oldCurl:[ch,cm],namedLayers:lags.map(t=>[t,clean.get(t)]),six:rec}));