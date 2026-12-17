// Finite identities for true rich-intercept graphs and thin-shape transpose.
// Run: node experiments/polylog_friable_intercept_cycles.mjs
// Does not test the rainbow extremal theorem, asymptotics, or S01.
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const mod=(x,m)=>(x%m+m)%m;
const check=(ok,why)=>{if(!ok)throw Error(why);};
const inc=(m,k,d=1)=>m.set(k,(m.get(k)||0)+d);
const choose=(r,k)=>{let x=1;for(let l=0;l<k;l++)x*=Math.max(0,r-l);return x;};
const primes=[2,3,5,7,11,13,17,19,23,29,31,37,41];
function smooth(H){
  let A=[1];
  for(const p of primes) A=A.concat(A.filter(x=>x*p<=H).map(x=>x*p));
  return A.sort((a,b)=>a-b);
}
function trueRow(A,step){
  const set=new Set(A); return A.filter(a=>set.has(a-step));
}
function colors(A,step){
  const c=new Map(), groups=[[],[],[]];
  for(const x of A){
    const unavailable=new Set([c.get(x-step),c.get(x+step)]);
    const d=[0,1,2].find(t=>!unavailable.has(t));c.set(x,d);groups[d].push(x);
  }
  for(const G of groups){const S=new Set(G); for(const x of G)check(!S.has(x+step),"time-color conflict");}
  return groups;
}
function classes(A,m){
  const out=Array.from({length:m},()=>[]);
  for(const x of A)out[mod(x,m)].push(x);
  return out.sort((a,b)=>b.length-a.length);
}
let seed=971;
function sample(A,k){
  const B=[...A];for(let i=0;i<k;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const j=i+seed%(B.length-i);[B[i],B[j]]=[B[j],B[i]];
  }
  return B.slice(0,k);
}

let rainbowPaths=0,rainbowEdges=0,actualPhysicalRoots=0,colorConflictsChecked=0;
const T=900000,A=smooth(T);
for(const [C,D,Mx,My] of [[2,3,5,7],[2,5,3,7],[3,5,2,2]]){
  const X=A.filter(x=>x<=T/C&&gcd(x,C*D)===1);
  const Y=A.filter(z=>z<=T/D&&gcd(z,C*D)===1);
  const SX=new Set(X), SY=new Set(Y);
  let found=0;
  for(let j=1;j<=1250&&found<5;j++){
    const l=colors(trueRow(X,D*j),D*j).flatMap(G=>classes(G,Mx)).sort((a,b)=>b.length-a.length)[0];
    const r=colors(trueRow(Y,C*j),C*j).flatMap(G=>classes(G,My)).sort((a,b)=>b.length-a.length)[0];
    colorConflictsChecked++;
    if(l.length<10||r.length<10)continue;
    for(let attempt=0;attempt<80;attempt++){
      const x=sample(l,10),z=sample(r,10);
      const bs=[],H=C*D*j, allPhysical=[];
      for(const u of x){
        check(SX.has(u)&&SX.has(u-D*j)&&mod(u-x[0],Mx)===0,"left true row/residue");
        allPhysical.push(C*u,C*(u-D*j));
      }
      for(const w of z){
        check(SY.has(w)&&SY.has(w-C*j)&&mod(w-z[0],My)===0,"right true row/residue");
        allPhysical.push(D*w,D*(w-C*j));
      }
      check(new Set(allPhysical).size===40,"separate actual roots across both time coordinates");
      for(let p=0;p<3;p++){
        const i=1+3*p;
        const path=[[0,i],[i,i],[i,i+1],[i+1,i+1],[i+1,i+2],[i+2,i+2],[i+2,0]];
        const b=path.map(([a,c])=>{
          const b0=C*x[a]-D*z[c];
          check(b0===C*(x[a]-D*j)-D*(z[c]-C*j)&&gcd(b0,C*D)===1,
            "genuine intercept at both time levels");
          return b0;
        });
        const sum=b.reduce((k,z,i)=>k+(i%2?-z:z),0);
        check(sum===C*x[0]-D*z[0]&&H!==0,"seven-edge shared endpoint difference");
        bs.push(...b);
      }
      if(new Set(bs).size!==21)continue;
      rainbowPaths+=3;rainbowEdges+=21;actualPhysicalRoots+=40;found++;break;
    }
  }
}

let thinShapeTerms=0,thinnedAnchors=0,shiftFibers=0,determinants=0,secondMoments=0;
for(const H of [30,55,100])for(const D of [2,3,5,7]){
  const S=smooth(H), data=new Map(), diffs=new Map();
  for(const x of S)for(const y of S){
    inc(data,[x-y,mod(x,D)].join(":"));
    inc(diffs,x-y);
  }
  const L2=[...data.values()].reduce((a,b)=>a+b*b,0);
  const R2=[...diffs].reduce((n,[h,r])=>n+(h%D===0?r*r:0),0);
  check(L2===R2,"true shifted-square transpose");
  secondMoments++;
  for(const k of [3,4]){
    const shapes=new Map();
    for(const x of S){
      const shifts=S.filter(z=>z!==x&&(z-x)%D===0).map(z=>(z-x)/D);
      const walk=(J)=>{
        if(J.length===k-1){const key=J.join(":");if(!shapes.has(key))shapes.set(key,[]);
          shapes.get(key).push(x);return;}
        for(const j of shifts)if(!J.includes(j))walk([...J,j]);
      };
      walk([]);
    }
    for(const cap of [3,5,10,50]){
      let lhs=0,rhs=0;
      for(const anchors of shapes.values())for(const x of anchors)for(const y of anchors)if(x!==y){
        const r=data.get([x-y,mod(x,D)].join(":"));
        if(r<=cap)lhs++;
      }
      for(const [key,r] of data)if(!key.startsWith("0:")&&r<=cap)rhs+=choose(r,k);
      check(lhs===rhs,"distinct-anchor falling factorial identity");
      thinShapeTerms+=lhs;shiftFibers+=data.size;
    }
    thinnedAnchors+=shapes.size;
  }
}
for(const [C,D] of [[2,3],[2,5],[3,7],[5,6]]){
  const X=smooth(500).filter(x=>gcd(x,C*D)===1);
  const Y=new Set(X), S=new Set(X);
  for(let j=1;j<40;j++)for(const x of X)if(S.has(x-D*j))
  for(const z of X)if(Y.has(z-C*j)){
    const xp=x-D*j,zp=z-C*j, b=C*x-D*z;
    check(x*zp-xp*z===-j*b&&b!==0,"joint true determinant");
    const g=gcd(z-zp,x-xp);
    check((z-zp)/g===C&&(x-xp)/g===D,"unique coprime label recovery");
    determinants++;
  }
}

// Weighted distinct-color modular projection: brute force against the
// repeated-color union bound, independently from the rainbow theorem.
let weightedProjectionCases=0;
for(const M of [2,3,5])for(const q of [2,3,4]){
  const weights=new Map(Array.from({length:72},(_,i)=>[i*i+3*i+2,(i%7)+1]));
  let exact=0,rep=0,total=0,almost=0, W=0;
  for(const w of weights.values())W+=w;
  for(let c=0;c<M;c++){
    const entries=[...weights].filter(([b])=>b%M===c);
    const S=entries.reduce((t,[,w])=>t+w,0);
    total+=S**q;
    almost+=q*(q-1)/2*7*S**(q-1);
    const walk=(chosen,weight)=>{
      if(chosen.size===q){exact+=weight;return;}
      for(const [b,w] of entries) if(!chosen.has(b))walk(new Set([...chosen,b]),weight*w);
    };
    walk(new Set(),1);
  }
  rep=total-exact;
  check(total>=W**q/M**(q-1)-1e-7&&rep<=almost,"weighted modular distinct tuples");
  weightedProjectionCases++;
}

const rho=1/12-.00002,beta=.75-.0000025,delta=.0009,eps0=.003,omega=.00021;
let boxes=0;
for(let vC=.100;vC<=1.5*rho+1e-10;vC+=.0003)
for(let vD=.102;vD<=1.5*rho+1e-10;vD+=.0003){
  const v=vC+vD,t=v-2*rho;
  const AX=(2*(1-vC)-(1+delta)*vD)/3;
  const AY=(2*(1-vD)-(1+delta)*vC)/3;
  const theta=(1/3-eps0)*Math.max(1-vC,1-vD);
  check(Math.max(AX,AY)+theta/7+omega<beta-2*t,"strict C14/theta-free sector exponent");
  check(1/96-.0005 < 1/24-.00024-(3*t-beta*v)/2-.00022,
    "weighted distinct-intercept projection room");
  check((beta-2/3)*(1-vC)-vD/3>0&&(beta-2/3)*(1-vD)-vC/3>0,
    "separately paid higher-shape zero debit");
  check(.247/3+(2-v)/3<beta-t,"determinant quotient aggregate saving");
  boxes++;
}
check(rainbowPaths>=9&&thinShapeTerms>50&&determinantsOk(),"nontrivial replay coverage");
function determinantsOk(){return determinants>500&&boxes>2000;}
console.log(JSON.stringify({rainbowPaths,rainbowEdges,actualPhysicalRoots,colorConflictsChecked,
  thinShapeTerms,thinnedAnchors,shiftFibers,determinants,secondMoments,weightedProjectionCases,boxes}));
