"use strict";
const FIX={"p":23,"q":29,"t":485576,"recut":2,"rows":[[108,97,36,57],[83,59,18,50],[130,10,120,26],[38,89,28,105]],"dif":[19,16]};
const EXT=[131,5471,31,137,37];

const ck=(q,m)=>{if(!q)throw Error(m)};
const fr=x=>x*x*x, rec=([x,y,u,v])=>[[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]], tr=([x,y,u,v])=>[x,u,y,v];
const tscore=([x,y,u,v])=>fr(x)-fr(y)-fr(u)+fr(v);
const sameQ=[FIX.p,FIX.q];
let nativeRows=0,allDead=0,deadBasePairs=0,maxDead=0,checked=0;
for(let p of sameQ){
 let m=x=>((x%p)+p)%p;
 const lifts=Array.from({length:p},()=>Array.from({length:p},()=>[]));
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(x!==y)lifts[m(x-y)][m(fr(x)-fr(y))].push([x,y]);
 for(const E of FIX.rows){
   const [x,y,u,v]=E,[...aa]=E.map(m),b=E.map(z=>m(fr(z)));
   ck(aa.every(z=>z)&&b.every(z=>z)&&new Set(aa.flatMap(z=>[z,m(-z)])).size===8&&new Set(b.flatMap(z=>[z,m(-z)])).size===8,"real signed-isolated row");
   ck([x+y-u-v,x+u-y-v,x+v-y-u].every(z=>m(z)),"three actual native folds absent");
   const O=rec(E).map(([x,y,u,v])=>({J:m(x-y),K:m(u-v),G:m(fr(x)-fr(y)),P:m((x-y)*(u-v))}));
   for(let k of ["J","K","G"])ck(new Set(O.map(z=>z[k])).size===4&&O.every(z=>z[k]!==0),"distinct native dead-state labels");
   ck(O[0].P===O[2].P&&O[1].P===O[3].P&&O[0].P!==O[1].P,"exact reversal product tags");
   let n=0,base=new Set();
   for(let r=1;r<p;r++)for(let s=1;s<p;s++)for(let g=0;g<p;g++){
      checked++;
      const all=O.every(z=>r===z.J||s===z.K||g===z.G||m(r*s)===z.P);
      if(!all)continue;
      ck(O.some(z=>m(r*s)===z.P),"a product tag is necessary");
      ck(O.some(z=>(r===z.J||s===z.K)&&m(r*s)!==z.P),"one remaining gap tag is necessary");
      base.add(r*p+s);n+=lifts[r][g].length*lifts[s][g].length;
   }
   ck(base.size<=8&&n<=32*p,"real all-four-dead states are only O(p)");
   maxDead=Math.max(maxDead,n/p);deadBasePairs+=base.size;allDead+=n;nativeRows++;
 }
}
const g=(x,y)=>{while(y)[x,y]=[y,x%y];return x<0n?-x:x;};
const Q=(a,b=1n)=>{ck(b!==0n,"literal rational pole");let d=g(a,b);return b<0n?[a/-d,b/-d]:[a/d,b/d];};
const plus=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]], mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]);
const BA=FIX.rows.map(r=>r.map(BigInt)), Sq=(a,b)=>a*a+a*b+b*b;
const phi=([a,b],[c,d])=>Q((fr(c)-fr(a))*((a-b)*Sq(c,d)-(c-d)*Sq(a,b)),(c-a)*Sq(d,b)-(d-b)*Sq(c,a));
const H=([x,y,u,v],[X,Y,U,V])=>Q((fr(x)-fr(y)-fr(X)+fr(Y))*((x-y)*(u-v)-(X-Y)*(U-V)),(x-y-X+Y)*(u-v-U+V));
const V=(a,b)=>div(mul(phi(a.slice(0,2),b.slice(0,2)),phi(a.slice(2),b.slice(2))),mul(phi(a.slice(0,2),a.slice(2)),phi(b.slice(0,2),b.slice(2))));
const pack=(a,b)=>rec(a).map(s=>H(s,tr(b))).concat([V(a,tr(b))]);
let [e,er,f,fr0]=BA;
ck(new Set(BA.flat()).size===16&&BA.every(z=>tscore(z)===BigInt(FIX.t)&&tscore(tr(z))===BigInt(FIX.t)),"16 distinct actual roots and exact common level");
let ps=[pack(e,f),pack(e,fr0),pack(er,f),pack(er,fr0)],[a,b,c,d]=ps,i=FIX.recut;
let C=plus(plus(a[i],d[i]),neg(plus(b[i],c[i]))),hol=a.map((z,i)=>div(mul(z,d[i]),mul(b[i],c[i])));
ck(C[0]===22763376n&&C[1]===11n&&hol.every(z=>z[0]>0n),"nonzero additive curl and five positive full holonomies");
const val=(x,p)=>{let [a,b]=x,n=0;while(a%p===0n){a/=p;n++;}while(b%p===0n){b/=p;n--;}return n;};
const modq=(z,p)=>{let [a,b]=z;for(let x=0n;x<p;x++)if((b*x-a)%p===0n)return x;throw Error("nonunit finite denominator");};
for(let j=0;j<2;j++){
 let p=BigInt(sameQ[j]);ck(BigInt(FIX.t)%p===0n&&modq(C,p)===0n,"each q genuinely native and divides nonzero curl");
 ck(modq(plus(a[i],neg(c[i])),p)===BigInt(FIX.dif[j]),"nonzero matching incoming increment");
 ck(ps.flat().every(z=>val(z,p)===0),"full word actually native unit on this fixture");
 for(const z of hol){let w=modq(z,p);ck(val(z,p)===0&&w!==0n&&(()=>{for(let a=1n;a<p;a++)if(a*a%p===w)return true;return false;})(),"each of the five true holonomies square at both q");}
}
for(let i=0;i<5;i++){
 let p=BigInt(EXT[i]);ck(BigInt(FIX.t)%p!==0n&&Math.abs(val(hol[i],p))===1&&hol.every((z,k)=>k===i||val(z,p)===0),"signed exterior identity minor");
}
ck(nativeRows===8&&allDead>0,"real CRT and all-dead coverage");
console.log(JSON.stringify({nativeRows,checked,allDead,deadBasePairs,maxDead:+maxDead.toFixed(4),t:FIX.t,nativePrimes:sameQ,recut:FIX.recut+1,curl:C.map(String),incoming:FIX.dif,exterior:EXT,status:"PASS"}));