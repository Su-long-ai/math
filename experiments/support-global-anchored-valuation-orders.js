/* All-order rational-root kernel comparison, then raw/cubic/cofactor CRT on the same actual octet. */
const req=(b,m)=>{if(!b)throw Error(m)},M=84,A=Array.from({length:M},(_,i)=>i+1),X=[4,12,10],Z=[2,10,6],Y=[3,22,8,16,19],f=x=>x**3;
for(const h of [X,Z])req(h[0]**3+h[1]**3-h[2]**3===792&&Y[0]**3+Y[1]**3-Y[2]**3-Y[3]**3-Y[4]**3===-792&&new Set([...h,...Y]).size===8,'actual original exact 5+3');
const mod=(x,l)=>(x%l+l)%l;
function vpList(n){let a=Math.abs(n),D=[];for(let p=2;p*p<=a;p++){let t=0;while(a%p===0){a/=p;t++;}if(t)D.push([p,t]);}if(a>1)D.push([a,1]);return D;}
function signedClass(factors,l){
 let s=0,d=new Map();for(const [n,e] of factors){if(!e)continue;if(!n)return null;if(l===2&&n<0)s=mod(s+e,l);
  for(const [p,w] of vpList(n)){const b=mod((d.get(p)??0)+e*w,l);if(b)d.set(p,b);else d.delete(p);}
 }return s+':'+[...d].sort((a,b)=>a[0]-b[0]).map(t=>t.join('=')).join(',');
}
let tests=0,dead=0;
for(const l of [2,3,5,7])for(let i=0;i<l;i++)for(let j=0;j<l;j++)for(let k=0;k<l;k++){
 if(!(i|j|k))continue;
 const e=[i,j,k],B=new Map();
 for(let h=0;h<3;h++)for(const [r,w] of [[X[h],e[h]],[Z[h],-e[h]]]){
  const t=mod((B.get(r)??0)+w,l);if(t)B.set(r,t);else B.delete(r);
 }
 if(!B.size){req(X.some(x=>Z.includes(x)),'actual shared root on vanished polynomial');dead++;}
 else req(B.size>=2&&mod([...B.values()].reduce((s,t)=>s+t,0),l)===0,'sum-zero leaves ≥2 rational roots');
 for(const a of A)if(![...X,...Z].includes(a)){
  const W=X.map((x,h)=>[x-a,e[h]]),U=Z.map((x,h)=>[x-a,e[h]]);
  const expo=[...W,...U.map(([x,h])=>[x,-h])];
  req(signedClass(expo,l)===signedClass([...B].map(([r,h])=>[r-a,h]),l),'actual ratio equivalent to rational associated ℓ-class');tests++;
 }
}
const Xsame=[12,4,10];req(Xsame[0]**3+Xsame[1]**3-Xsame[2]**3===792&&Xsame.every(x=>X.includes(x)), 'shared actual same-level comparison diagonal');for(const l of [2,3,5,7])for(const a of A)if(!X.includes(a))req(signedClass(X.map(x=>[x-a,1]),l)===signedClass(Xsame.map(x=>[x-a,1]),l),'all factors really cancel on a permuted physical triple');
const a=[23,24,35],Q=(x,y)=>x*x+x*y+y*y,R=(x,y)=>(x-y)**2*(x*x+x*y+y*y);
let results=[];
for(const typ of ['raw','cofactor','cubic']){
 const value=(x,y)=>typ==='raw'?x-y:typ==='cofactor'?Q(x,y):f(x)-f(y);
 const sep=(x,y)=>typ==='raw'?x-y:typ==='cofactor'?R(x,y):f(x)-f(y);
 const product=[],cands=[];
 for(let i=0;i<3;i++){
  const v=a.map((y,j)=>vpList(value(X[i],y)).filter(([p,e])=>e%2&&a.every((z,k)=>k===j||sep(y,z)%p)).map(([p])=>p));
  const rr=v.flat();req(new Set(rr).size===rr.length,'packets coprime per actual hidden slot');
  const moduli=rr.reduce((n,p)=>n*p,1);req(moduli>(typ==='cubic'?2*M**3:2*M),'over-height appropriate for actual chart');
  const C=[];for(let x=1;x<=M;x++)if(v.every((P,j)=>P.every(p=>value(x,a[j])%p===0)))C.push(x);
  req(C.includes(X[i])&&(typ==='cofactor'||C.length===1),'true root retained, exact iff linear/score tape');
  product.push(moduli);cands.push(C);
 }results.push({typ,product,cands});
}
console.log(JSON.stringify({tests,dead,anchors:a,results}));