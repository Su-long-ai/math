
const END=[0,1,4,5,8,9,10], labels=["g1","g2","g3","t0","h","h1","h2"];
function run(p,A){
 const m=x=>((x%p)+p)%p;
 function pow(x,e){let r=1;for(x=m(x);e;e>>=1,x=m(x*x))if(e&1)r=m(r*x);return r}
 function inv(x){if(!m(x))throw Error("zero");return pow(x,p-2)}
 const D=(x,i=-1)=>[m(x),Array.from({length:12},(_,j)=>i===j?1:0)];
 const a=(x,y)=>[m(x[0]+y[0]),x[1].map((v,i)=>m(v+y[1][i]))];
 const n=x=>[m(-x[0]),x[1].map(v=>m(-v))], b=(x,y)=>a(x,n(y));
 const c=(x,y)=>[m(x[0]*y[0]),x[1].map((v,i)=>m(v*y[0]+x[0]*y[1][i]))];
 const f=(x,y)=>{let z=inv(y[0]);return c(x,[z,y[1].map(v=>m(-z*z*v))])};
 function ar(dual){
 const add=dual?a:(a,b)=>m(a+b), sub=dual?b:(a,b)=>m(a-b), mul=dual?c:(a,b)=>m(a*b), div=dual?f:(a,b)=>m(a*inv(b));
 const P=x=>mul(mul(x,x),x),Q=(x,y)=>add(add(mul(x,x),mul(x,y)),mul(y,y));
 const score=([x,y])=>sub(P(y),P(x)),gap=([x,y])=>sub(y,x);
 function phi([x,y],[z,w]){
  const j=sub(x,y),k=sub(z,w),u=sub(z,x),v=sub(w,y),
    den=sub(mul(u,Q(w,y)),mul(v,Q(z,x)));
  return div(mul(sub(mul(j,Q(z,w)),mul(k,Q(x,y))),mul(u,Q(z,x))),den);
 }
 function H(a,b,c,d){return div(mul(phi(a,b),phi(c,d)),mul(phi(a,c),phi(b,d)))}
 function all(R){
 const [a0,a1,a2,a3,x02,y02,x13,y13,x03,y03,x12,y12]=R;
 const e02=[x02,y02],e13=[x13,y13],e03=[x03,y03],e12=[x12,y12],
    h=score([a0,a1]),k=score([a2,a3]),r=score(e12),s=score(e13),t0=sub(score(e02),score([a0,a2]));
 return {
  g1:sub(add(h,r),score(e02)),g2:sub(add(h,s),score(e03)),g3:sub(add(score(e02),k),score(e03)),
  t0,h,k,r,s,h1:H([a0,a2],e02,[a1,a3],e13),h2:H([a0,a3],e03,[a1,a2],e12),
  c12:div(r,mul(gap(e12),gap(e12))),c13:div(s,mul(gap(e13),gap(e13)))
 };
 }
 return {P, score,H,all};
 }
 function rank(rows){
 let j=0,R=rows.map(x=>x.slice());for(let i=0;i<R[0].length&&j<R.length;i++){
  let k=j;while(k<R.length&&!R[k][i])k++;if(k===R.length)continue;
  [R[j],R[k]]=[R[k],R[j]];const z=inv(R[j][i]);R[j]=R[j].map(x=>m(x*z));
  for(let k=j+1;k<R.length;k++){let z=R[k][i];if(z)R[k]=R[k].map((x,h)=>m(x-z*R[j][h]));}j++;
 }
 return j;
 }
 let L=ar(true).all(A.map(D)), rows=(names,I)=>names.map(z=>I.map(i=>L[z][1][i]));
 const J7=rank(rows(labels,END)),tail=[rank(rows(["r","h2"],[10,11])),rank(rows(["s","h1"],[6,7]))];
 const cols=[1,3,6,7,8,9,10,11],cols2=[1,6,7,10,11],keys=["g1","g2","g3","h1","h2"];
 const fixedE=[rank(rows(keys,cols)),rank(rows([...keys,"r","s"],cols)),rank(rows([...keys,"r","s","c12","c13"],cols))];
 const fixedER=[rank(rows(keys,cols2)),rank(rows([...keys,"r"],cols2))];
 const {P,score,H,all}=ar(false), by=new Map(Array.from({length:p},(_,i)=>[P(i),i])), W=A.map(m);
 const out=[];
 for(let z=0;z<p;z++){
  let arr=W.slice();arr[1]=z;
  let r=m(L.r[0]+P(W[1])-P(z)),s=m(r+L.k[0]);if(!r||!s)continue;
  let LL=[],RR=[];
  for(let x=0;x<p;x++){
   let y=by.get(m(P(x)+r));if(y!==undefined)try{if(H([arr[0],arr[3]],[arr[8],arr[9]],[z,arr[2]],[x,y])===1)LL.push([x,y]);}catch(_){}
   let y2=by.get(m(P(x)+s));if(y2!==undefined)try{if(H([arr[0],arr[2]],[arr[4],arr[5]],[z,arr[3]],[x,y2])===1)RR.push([x,y2]);}catch(_){}
  }
  for(let [x,y] of LL)for(let [u,v] of RR){
   [arr[6],arr[7],arr[10],arr[11]]=[u,v,x,y];if(new Set(arr).size!==12||new Set(arr.map(P)).size!==12)continue;
   let t=all(arr);
   if(t.g1||t.g2||t.g3||t.t0||t.h1!==1||t.h2!==1)throw Error("failed literal test");
   out.push({z,e12:[x,y],e13:[u,v],r,s,sign:pow(m(r*s),(p-1)/2),ratio:m(t.c13*inv(t.c12))});
  }
 }
 return {p,J7,tail,fixedE,fixedER,L:Object.fromEntries(Object.entries(L).map(([k,v])=>[k,v[0]])),count:out.length,z:new Set(out.map(x=>x.z)).size,signs:[out.filter(x=>x.sign===1).length,out.filter(x=>x.sign===p-1).length],ratios:new Set(out.map(x=>x.ratio)).size,out};
}

const fixtures = [
 {p:89, roots:[2304,5625,-2401,-4096,-3840,-512,10770,10276,-1812,-1631,13305,13096],
  t:82560763937n, D:73487009390051026n, sgn:1, expected:[55,24,28,27,40]},
 {p:257, roots:[131769,11664,-4096,-16,132033,23974,20880,19648,148665,99928,11808,3904],
  t:68719480832n,D:4335068159026n, sgn:256, expected:[254,95,112,142,169]}
];
function assert(a, m){if(!a)throw Error(m||"assertion")}
const eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
const abs=x=>x<0n?-x:x;
function factorSquareFree(a) {
 let sf=1n;
 for (let j=2n;j*j<=a;j+=j===2n?1n:2n) {
  let k=0;while(a%j===0n){a/=j;k++}if(k&1)sf*=j;
 }
 return sf*a;
}
function exact({p,roots,t,D,sgn,expected}){
 const A=roots.map(BigInt), P=x=>x**3n, mod=x=>Number((x%BigInt(p)+BigInt(p))%BigInt(p)),
 d=([x,y])=>P(y)-P(x), [a0,a1,a2,a3,x02,y02,x13,y13,x03,y03,x12,y12]=A;
 const chords=[[a0,a1],[x02,y02],[x03,y03],[x12,y12],[x13,y13],[a2,a3]];
 const V=[0n,d(chords[0]),d(chords[1]),d(chords[2])],roles=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
 const ds=chords.map(d);assert(ds.every(x=>x!==0n));
 assert(roles.every(([i,j],u)=>V[j]-V[i]===ds[u]),"every six-edge incidence holds exactly");
 assert(ds[1]-d([a0,a2])===t && ds[2]-d([a0,a3])===t && ds[3]-d([a1,a2])===t && ds[4]-d([a1,a3])===t);
 assert(t!==0n&&mod(t)===0);
 const incident=[chords[1],chords[4],chords[2],chords[3],[a0,a2],[a1,a3],[a0,a3],[a1,a2]];
 assert(new Set(incident.map(([x,y])=>mod(y-x))).size===8);
 assert(new Set(A.map(mod)).size===12 && new Set(A.map(x=>mod(P(x)))).size===12);
 const pool=(AA,z)=>AA.flatMap(x=>AA.filter(y=>P(y)-P(x)===z).map(y=>[x,y].join(","))).sort();
 const before=ds.map(z=>pool(A,z));
 const scores=A.map(P);
 function hollow(S){
  assert(S.every((x,i)=>!S.slice(i+1).includes(x)));
  for(let e of [1n,-1n]) for(let i=0;i<4;i++) for(let x of S){
   let b=V[i]-e*x;assert(V.filter(v=>S.includes(e*(v-b))).length<=2);
  }
 }
 hollow(scores);
 let M=A.reduce((s,x)=>s>abs(x)?s:abs(x),0n);
 const pad=A.slice(), used=new Set(A.map(mod)), S=pad.map(P), bad=new Set(ds.flatMap(d=>[d,-d]));
 for(let h=0;h<p;h++){
  if(used.has(h))continue;
  let q=0;
  for(let w=BigInt(h);w<=M;w+=BigInt(p)){
   let a=P(w);
   if(!S.some(b=>bad.has(a-b))){
    pad.push(w);S.push(a);used.add(h);q++;break;
   }
  }
  assert(q===1);
 }
 assert(pad.length===p && M>=BigInt(p*p) && M<=3n*BigInt(p*p));
 assert(new Set(pad.map(mod)).size===p&&new Set(pad.map(x=>mod(P(x)))).size===p);
 assert(ds.every((z,i)=>eq(pool(pad,z),before[i])));hollow(S);
 let actual=ds[3]*ds[4];
 const d0=factorSquareFree(abs(ds[3])), d1=factorSquareFree(abs(ds[4]));
 let x=d0,y=d1;while(y){let z=x%y;x=y;y=z;}
 assert(d0*d1/(x*x)===D&&D>1n&&actual>0n);
 let z=mod(actual),a=z,b=1;
 for(let e=(p-1)/2;e;e>>=1,a=(a*a)%p)if(e&1)b=(b*a)%p;
 assert(b===sgn,"actual opposite native symbols");
 const result=run(p,roots);
 assert(result.J7===7 && eq(result.tail,[2,2]));
 assert(eq(result.fixedE,[5,7,8])&&eq(result.fixedER,[4,5]));
 assert(result.L.h1===1&&result.L.h2===1);
 assert(eq([result.count,result.z,...result.signs,result.ratios],expected));
 if(p===89)assert(new Set(result.out.filter(x=>x.z===3).map(x=>x.ratio)).size>1);
 return {p,n:pad.length,M:Number(M),t:String(t),sf:String(D),sgn,hRank:result.J7,tail:result.tail,
         testCount:result.count,a1Count:result.z,signs:result.signs,ratios:result.ratios};
}
console.log(fixtures.map(exact));
