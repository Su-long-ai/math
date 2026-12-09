'use strict';
const check=(b,label)=>{if(!b)throw Error(label)};
const f=x=>x**3,S=(x,y)=>f(x)-f(y),row=([x,y,u,v])=>S(x,y)-S(u,v);
const p=131,A=Array.from({length:65},(_,i)=>i+1),mod=x=>((x%p)+p)%p;
const inv=x=>{for(let j=1;j<p;j++)if(mod(x*j)===1)return j;throw Error("nonunit")};
const scalar=(F,i=0)=>S(F[i],F[i+1]);
const alt=(a)=>a[0]+a[1]-a[2]-a[3];
const sign=x=>Math.min(mod(x),mod(-x));
check(new Set(A.map(x=>sign(f(x)))).size===A.length&&A.every(x=>mod(f(x))),"global signed score dictionary is isolated");
function probe(E,F){
  const [a,y,A,Y]=E,[b,v,B,V]=F,j=a-y,r=A-Y,k=b-v,s=B-V,C=row(E);
  const C1=f(a)-f(A)-f(b)+f(B), D1=(a-b)-(A-B),D2=(y-v)-(Y-V),N=(b-a)*(v-y)-(B-A)*(V-Y);
  const I=mod(mod(C)*mod(j-r)*mod(k)*mod(s)*mod(k-s)*mod(j*k-r*s));
  return {H:mod(mod(C1)*mod(N)*inv(D1*D2)),I,units:[j,r,k,s,j+r,k+s,j-r,k-s,j*k-r*s,C1,D1,D2,N,C,scalar(E),scalar(E,2),scalar(F),scalar(F,2)].every(x=>mod(x))};
}
function assertNative(E,F,wanted){
  check(new Set([...E[0],...E[1],...F.flat()]).size===24&&[...E.flat(),...F.flat()].every(x=>A.includes(x)),"24 physical roots with only designed source overlap");
  for(let j=0;j<4;j++)check([E[0][j],E[1][j]].sort((a,b)=>a-b).join()===[E[2][j],E[3][j]].sort((a,b)=>a-b).join(),"actual source recombination");
  for(let i=0;i<4;i++){const t=scalar(E[i])-scalar(F[i]);check(row(E[i])===row(F[i])&&t!==0&&mod(t)===0&&probe(E[i],F[i]).units,"old original p-mark and every literal old H/I gate");}
  check(alt(F.map(q=>scalar(q)))===wanted&&alt(F.map(q=>scalar(q,2)))===wanted&&mod(wanted)===0,"two true eight-forms have the same common integer");
}
const DATA={"flat":{"E":[[50,1,2,6],[57,11,15,17],[50,11,15,17],[57,1,2,6]],"F":[[41,43,39,58],[49,42,25,54],[62,44,33,20],[60,29,46,45]],"C":[125207,185400,125207,185400],"u":-311780,"p":131},"nonf":{"E":[[4,54,25,1],[19,22,46,8],[4,22,25,1],[19,54,46,8]],"F":[[30,10,62,34],[41,55,15,6],[45,58,12,43],[11,39,65,44]],"C":[-173024,-100613,-26208,-247429],"u":90521,"p":131}};
{
  const {E,F,u}=DATA.flat;assertNative(E,F,u);
  check(row(E[0])===row(E[2])&&row(E[1])===row(E[3])&&row(E[0])-row(E[1])===S(E[0][0],E[1][0]),"flat same singleton exact identity");
  const d=scalar(F[0])-scalar(F[2]),e=scalar(F[3])-scalar(F[1]);
  check(d===-163730&&e===148050&&d-e===u&&mod(d)===20&&mod(e)===20&&row(F[0])===row(F[2])&&row(F[3])===row(F[1]),"true original unmarked refolds");
  const sourcePairs=A.flatMap(a=>A.filter(b=>S(a,b)===row(F[0])-row(F[1])).map(b=>[a,b]));
  check(sourcePairs.some(([a,b])=>a===50&&b===57)&&sourcePairs.length===1,"binary reconstruction of source singleton");
  for(let i=0;i<4;i++){
    const a=i%2?57:50;
    const q=A.filter(y=>mod(S(a,y)-scalar(F[i]))===0);
    check(q.length===1&&q[0]===E[i][1],"prime-matched actual old source mate read");
    const lower=A.flatMap(x=>A.filter(y=>S(x,y)===S(a,q[0])-row(F[i])).map(y=>[x,y]));
    check(lower.length===1&&lower[0][0]===E[i][2]&&lower[0][1]===E[i][3],"exact lower source receiver");
  }
  const old=E.map((e,i)=>probe(e,F[i]));
  const AM=mod(alt(old.map(x=>x.H))),MM=mod(old[0].I*old[1].I*inv(old[2].I*old[3].I));
  const g=probe(F[0],F[2]),h=probe(F[3],F[1]);
  check(AM===21&&MM===28&&mod(g.H-h.H)===70&&mod(g.I*inv(h.I))===60,"raw refold recipes do not preserve old literal curl");
  console.log("PASS: flat true inverse and unequal raw phase, p=131, d,d'="+d+","+e);
}
{
  const {E,F,u}=DATA.nonf;assertNative(E,F,u);
  const levels=F.map(row);
  check(new Set(levels).size===4&&levels.every(x=>x<0),"distinct levels of one sign");
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)if(new Set([i,j,k]).size===3)
    check(levels[i]+levels[k]!==2*levels[j],"true nonflat level list is AP-free");
  const W=F.flat(),hs=W.map((x,i)=>f(x)*(i<8?1:-1)*[1,-1,-1,1][i%4]),sq=new Int32Array(1<<16);
  for(let m=1;m+1<sq.length;m++){
    const v=m&-m, j=31-Math.clz32(v);sq[m]=sq[m^v]+hs[j];
    check(sq[m]!==0,"no proper inherited native zero subsum");
  }
  const map=new Map();let ct=0;
  for(let a=0;a<16;a++)for(let b=a+1;b<16;b++)for(let c=b+1;c<16;c++)for(let d=c+1;d<16;d++){
    const s=f(W[a])+f(W[b])+f(W[c])+f(W[d]), m=(1<<a)|(1<<b)|(1<<c)|(1<<d);
    const stack=map.get(s)||[];check(stack.every(k=>(k&m)!==0),"no two disjoint true 4-subsets share score");
    stack.push(m);map.set(s,stack);ct++;
  }
  check(ct===1820,"complete recut census");
  console.log("PASS: exact primitive signed support and no balanced 8-root recut; p=131, alternate="+u+", proper subsets=65534");
}
;
function fromOneRealSource(F, slot, root){
  const out=[], side=slot<2?0:2, other=side===0?2:0, left=(slot%2===0);
  for(const mate of A){
    if(mate===root)continue;
    const pair=left?[root,mate]:[mate,root], q=S(pair[0],pair[1]);
    if(mod(q-scalar(F,side)))continue;
    const restScore=side===0?q-row(F):q+row(F);
    for(const a of A)for(const b of A)if(a!==b&&S(a,b)===restScore){
      const E=side===0?[...pair,a,b]:[a,b,...pair];
      if(new Set([...E,...F]).size===8)out.push(E);
    }
  }
  return out;
}
{
 const {E,F}=DATA.nonf, sign=-1, delta=row(F[0])-row(F[2]);
 const possible=A.flatMap(x=>A.filter(y=>sign*S(x,y)===delta).map(y=>[x,y]));
 check(possible.length===1&&possible[0][0]===E[0][1]&&possible[0][1]===E[2][1],"nonflat single-slot pair from exact levels only");
 for(let i=0;i<4;i++){
   const q=fromOneRealSource(F[i],1,E[i][1]);
   check(q.length===1&&q[0].join()===E[i].join(),"all nonflat genuine source rows from target alone");
 }
}
{
 const data={"p":131,"E":[[27,40,18,8],[34,48,2,56],[27,48,2,8],[34,40,18,56]],"F":[[60,36,61,20],[30,35,44,59],[9,24,43,13],[29,21,22,52]],"C":[-49637,104320,-90405,145088],"u":151436},{E,F,u}=data;assertNative(E,F,u);
 const q=fromOneRealSource(F[0],0,E[0][0]);
 check(q.length===1&&q[0].join()===E[0].join(),"2|2 early one-root decoder");
 const R=fromOneRealSource(F[2],0,q[0][0]),S4=fromOneRealSource(F[3],1,q[0][1]);
 check(R.length===1&&S4.length===1&&R[0].join()===E[2].join()&&S4[0].join()===E[3].join(),"2|2 two mixed rows retain initial raw anchors");
 const last=[S4[0][0],R[0][1],R[0][2],S4[0][3]];
 check(last.join()===E[1].join(),"remaining 2|2 source reconstructed exactly");
 console.log("PASS: true nonflat 1|3 inverse and 2|2 one-root inverse, common totals "+DATA.nonf.u+" and "+u);
}
;
{
 const {E,out}={"E":[[5,1,2,9],[51,16,18,22],[5,16,18,22],[51,1,2,9]],"out":[{"F":[[38,43,24,34],[47,3,6,31],[13,49,39,56],[7,46,27,63]],"s":291606,"q":[24,81]},{"F":[[38,43,24,34],[47,3,6,31],[13,49,39,56],[65,59,30,45]],"s":125367,"q":[53,107]}],"p":131},rots=[];
 for(const {F,s} of out){
   assertNative(E,F,s);check(row(F[0])===row(F[2])&&row(F[1])===row(F[3]),"flat in shared full predecessor book");
   const H=E.map((x,i)=>probe(x,F[i])),q=probe(F[0],F[2]),z=probe(F[3],F[1]);
   check(q.units&&z.units&&H.every(x=>x.units),"refold recipes and old formulas all defined");
   rots.push([mod(alt(H.map(x=>x.H))-q.H+z.H),mod(H[0].I*H[1].I*inv(H[2].I*H[3].I)*inv(q.I)*z.I)]);
 }
 check(out[0].F.slice(0,3).toString()===out[1].F.slice(0,3).toString()&&out[0].F[3].toString()!==out[1].F[3].toString(),"same predecessor and two different genuine final targets");
 check(rots.toString()==="24,81,53,107","no fixed history-dependent phase rotation");
 console.log("PASS: fixed predecessor has two true corrections "+rots);
}
{
 const {E,F,u,p:q,N}={"E":[[84,158,63,103],[56,210,185,209],[84,210,185,209],[56,158,63,103]],"F":[[67,121,191,181],[40,192,244,248],[114,207,73,124],[130,242,85,213]],"u":10879001,"p":521,"N":260,"levels":[-2508928,-6287680,-5870592,-2926016]}, m=x=>((x%q)+q)%q;
 const sign=x=>Math.min(m(x),m(-x)),AA=Array.from({length:N},(_,i)=>i+1);
 check(new Set(AA.map(x=>sign(f(x)))).size===N&&AA.every(x=>m(f(x))),"signed score isolation on full p521 alphabet");
 check(new Set([...E[0],...E[1],...F.flat()]).size===24&&[...E.flat(),...F.flat()].every(x=>x>0&&x<=N),"full physical primitive exchange witness");
 for(let k=0;k<4;k++)check([E[0][k],E[1][k]].sort((a,b)=>a-b).join()===[E[2][k],E[3][k]].sort((a,b)=>a-b).join(),"true raw switch");
 function live(E,F){
   const [a,y,A,Y]=E,[b,v,B,V]=F,j=a-y,r=A-Y,k=b-v,s=B-V;
   const C1=f(a)-f(A)-f(b)+f(B),D1=(a-b)-(A-B),D2=(y-v)-(Y-V),H=(b-a)*(v-y)-(B-A)*(V-Y);
   return [j,r,k,s,j+r,k+s,j-r,k-s,j*k-r*s,C1,D1,D2,H,row(E),scalar(E),scalar(E,2),scalar(F),scalar(F,2)].every(x=>m(x));
 }
 for(let i=0;i<4;i++){const t=scalar(E[i])-scalar(F[i]);check(row(E[i])===row(F[i])&&t!==0&&m(t)===0&&live(E[i],F[i]),"true native equations and live p dictionary gates");}
 check(u&&m(u)===0&&alt(F.map(z=>scalar(z)))===u&&alt(F.map(z=>scalar(z,2)))===u,"same true nonzero pair of eight-term sums");
 const W=F.flat(), half=(X)=>{
   let Z=[{k:0,v:[]}];for(const x of X){const next=[];for(const z of Z)for(const h of [-1,0,1])next.push({k:z.k+h*f(x),v:[...z.v,h]});Z=next;}return Z;
 };
 const T=new Map;for(const z of half(W.slice(8))){const q=T.get(z.k)||[];q.push(z.v);T.set(z.k,q);}
 const found=[];
 for(const z of half(W.slice(0,8)))for(const v of T.get(-z.k)||[])found.push([...z.v,...v].join());
 const intended=W.map((_,i)=>(i<8?1:-1)*[1,-1,-1,1][i%4]);
 const expected=[intended.join(),intended.map(x=>-x).join(),W.map(()=>0).join()];
 check(found.length===3&&expected.every(e=>found.includes(e)),"full {-1,0,1} zero catalogue is 0 and the two old signs");
 console.log("PASS: all-sign primitive p="+q+", D="+u+", all 3^16 assignments certified by two 3^8 tables");
}