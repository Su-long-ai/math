// Finite identities for actual theta paths, their profile and overlap counts.
// Run: node experiments/polylog_friable_theta_paths.mjs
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
let absoluteProfiles=0,differenceProfiles=0,relativeProfiles=0,shiftedThinTerms=0;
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
      const bs=[], genuine=[],H=C*D*j, allPhysical=[];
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
        bs.push(...b);genuine.push(path.map(([a,c])=>({x:x[a],z:z[c]})));
      }
      if(new Set(bs).size!==21)continue;
      for(const G of genuine){
        const B=G.map(p=>C*p.x-D*p.z);
        const det=G.map(p=>p.x*(p.z-C*j)-(p.x-D*j)*p.z);
        for(let i=0;i<7;i++){
          check(det[i]===-j*B[i]&&det[i]%j===0&&det[i]!==0,"absolute determinant profile");
          absoluteProfiles++;
        }
        const d=B.slice(1).map((b,i)=>b-B[i]);
        check(d[0]%C===0&&d[1]%D===0,"label divisor recovery from one path");
        for(let i=0;i<6;i++){
          check(det[i+1]-det[i]===-j*d[i]&&d[i]!==0,"successive determinant increments");
          differenceProfiles++;
        }
      }
      for(let p=1;p<genuine.length;p++){
        const A0=genuine[0],A1=genuine[p];
        const b=A1.map((v,i)=>C*(v.x-A0[i].x)-D*(v.z-A0[i].z));
        check(b[0]%D===0&&b[6]%C===0,"label recovery from shared endpoints");
        let dx=0,dz=0;
        for(let i=0;i<7;i++){
          if(i%2===0){dz=(C*dx-b[i])/D;}
          else{dx=(b[i]+D*dz)/C;}
          check(dx===A1[i].x-A0[i].x&&dz===A1[i].z-A0[i].z,"back-substitution of relative vertices");
          const DD=(A1[i].x*(A1[i].z-C*j)-(A1[i].x-D*j)*A1[i].z)
            -(A0[i].x*(A0[i].z-C*j)-(A0[i].x-D*j)*A0[i].z);
          check(DD===-j*b[i]&&DD!==0,"true relative determinant color");
          if(i<6){
            if(i%2===0)check(dz!==0&&SY.has(A0[i].z)&&SY.has(A0[i].z-C*j)&&
              SY.has(A0[i].z+dz)&&SY.has(A0[i].z+dz-C*j),"real same-shift right parallelogram");
            else check(dx!==0&&SX.has(A0[i].x)&&SX.has(A0[i].x-D*j)&&
              SX.has(A0[i].x+dx)&&SX.has(A0[i].x+dx-D*j),"real same-shift left parallelogram");
            shiftedThinTerms++;
          }
          relativeProfiles++;
        }
        check(dz===0,"shared right endpoint displacement cancels exactly");
      }
      rainbowPaths+=3;rainbowEdges+=21;actualPhysicalRoots+=40;found++;break;
    }
  }
}


const lcm=(a,b)=>a/gcd(a,b)*b;
let crtCompatible=0,crtEmpty=0,strictCrt=0;
for(let h=1;h<=35;h++)for(let d=1;d<=18;d++)for(let e=1;e<=18;e++)
for(const q of [1,4,5,9,11])for(const C of [2,3,6]){
  const a=mod(h-3*d+5*e,q);
  const Q=q/gcd(q,C), L=lcm(lcm(d,e),Q);
  const good=[];
  for(let x=1;x<=230;x++)if(x%d===0&&(x-h)%e===0&&(C*x-a)%q===0)good.push(x);
  if(!good.length){crtEmpty++;continue;}
  check(a%gcd(C,q)===0&&h%gcd(d,e)===0,"real congruence consistency");
  for(const x of good){
    check(mod(x-good[0],L)===0&&mod(x/d-good[0]/d,L/d)===0,"exact effective CRT step after division");
  }
  if(gcd(d,h)===1&&gcd(e,h)===1){check(gcd(d,e)===1,"time support off actual time step");strictCrt++;}
  crtCompatible++;
}

function I(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1:0));}
function mult(A,B){return A.map(row=>B[0].map((_,j)=>row.reduce((s,z,i)=>s+z*B[i][j],0)));}
let momentGraphs=0,momentPositions=0,walkPairs=0,overlapWalks=0;
const A0=smooth(320);
for(const [C,D] of [[2,3],[2,5],[3,5]])for(let j=1;j<=12;j++){
  const X=trueRow(A0.filter(x=>gcd(x,C*D)===1),D*j).slice(0,4);
  const Y=trueRow(A0.filter(z=>gcd(z,C*D)===1),C*j).slice(0,4);
  if(X.length<3||Y.length<3)continue;
  const Z=[...X,...Y], n=Z.length;
  const g=Z.map((_,i)=>Z.map((_,r)=>
    Number((i<X.length)!==(r<X.length)&&(i+3*r)%5!==0&&(r+3*i)%5!==0)));
  const powers=[I(n)];for(let k=1;k<=14;k++)powers.push(mult(powers.at(-1),g));
  const F=Z.map((x,i)=>Z.map((z,r)=>Number(i!==r&&gcd(x,z)>=5)));
  const W=powers[14].reduce((s,row,i)=>s+row[i],0);
  const pairs=powers[7].flat().reduce((s,z)=>s+z*z,0);
  check(W===pairs,"shared endpoints exactly trace A^14");
  if(!W)continue;
  const S=Math.max(...F.map(row=>row.reduce((a,b)=>a+b,0)));
  const maxD=Math.max(...g.map(row=>row.reduce((a,b)=>a+b,0)));
  for(let l=1;l<=13;l++){
    let actual=0;
    for(let u=0;u<n;u++)for(let w=0;w<n;w++)if(F[u][w])
      actual+=powers[l][u][w]*powers[14-l][u][w];
    const upper=l===1||l===13 ? S*n**(1/14)*W**(13/14):
      S*maxD**(7/6)*n**(1/6)*W**(5/6);
    check(actual<=upper+1e-5,"endpoint-glued conflict count upper");
    momentPositions++;overlapWalks+=actual;
  }
  walkPairs+=pairs;momentGraphs++;
}

const rho=1/12-.00002,beta=.75-.0000025,eps=.002;
let ledgers=0;
for(let c=.101;c<=1.5*rho+1e-10;c+=.00033)
for(let d=.101;d<=1.5*rho+1e-10;d+=.00041){
  const v=c+d,t=v-2*rho,worst=beta-t;
  check(.414+(1-v)/3<worst,"absolute determinant-vector menu");
  check(.081+(2-v)/3<worst,"translated determinant-increment menu");
  check(.01+.07+(2-v)*(1/3-eps)<worst,"paired thin interior row capture");
  check((2-2*v+.492)/3<worst,"color increment window budget");
  check(.09/3+(.90-.09)*.01/1.01<.041,"open-step genuine fresh factor");
  check((.90-.78)/3<.041,"conditional paired-factor CRT overlap");
  ledgers++;
}
check(relativeProfiles>30&&shiftedThinTerms>30&&crtCompatible>1000&&momentPositions>40&&ledgers>2000,
  "nontrivial theta arithmetic replay");
console.log(JSON.stringify({rainbowPaths,absoluteProfiles,differenceProfiles,relativeProfiles,shiftedThinTerms,
  crtCompatible,crtEmpty,strictCrt,momentGraphs,momentPositions,walkPairs,overlapWalks,ledgers}));
