'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const A=Array.from({length:16},(_,i)=>i+2),f=(x,k)=>x*x*x+k*x;
const signs=[1,1,-1,-1];
const raw=(x,y,b)=>b?x+y:x-y;
const sqf=x=>{let s=x<0?-1:1;x=Math.abs(x);
for(let p=2;p*p<=x;p++){let b=0;while(x%p===0){b^=1;x/=p;}if(b)s*=p;}return s*x;};
const ov=(a,b)=>{for(let x=a,y=b;y;){[x,y]=[y,x%y];if(!y)return Math.abs(x);}return Math.abs(a);};
let treeTests=0,momentTests=0,packetTests=0,maxTree=0;
for(const k of [0,5]){
 const T=Array.from({length:8},()=>new Map());
 for(const a of A)for(const b of A)for(const c of A)for(const d of A){
  const X=[a,b,c,d];if(new Set(X).size!==4)continue;
  const S=X.reduce((q,x,i)=>q+signs[i]*f(x,k),0);
  const A1=f(a,k)+f(b,k),A2=-f(c,k)-f(d,k);
  const h=ov(sqf(A1),sqf(A2));
  assert(S%h===0,'actual overlap of complementary aligned squareclasses belongs to early subtotal');
  packetTests++;
  for(let j=0;j<8;j++){
    const gaps=[0,1,2].map(i=>raw(X[i],X[i+1],j>>i&1));
    const offsets=[0],dir=[1];
    for(let i=0;i<3;i++){
       if(j>>i&1){dir.push(-dir[i]);offsets.push(gaps[i]-offsets[i]);}
       else{dir.push(dir[i]);offsets.push(offsets[i]-gaps[i]);}
    }
    assert(X.every((x,i)=>x===dir[i]*X[0]+offsets[i]),'actual signed raw tree lifts');
    const sgn=dir.map((x,i)=>x*signs[i]), q=offsets.map((x,i)=>x*dir[i]);
    const C=sgn.reduce((a,b)=>a+b,0), L=q.reduce((a,b,i)=>a+sgn[i]*b,0),
       K=q.reduce((a,b,i)=>a+sgn[i]*b*b,0);
    assert(C||L||K,'no private true constancy on four raw nodes');
    momentTests++;
    const id=S+':'+gaps.join(',');
    const freq=(T[j].get(id)||0)+1;T[j].set(id,freq);
    assert(freq<=3,'read all four original raw roots from exact tree');
    maxTree=Math.max(maxTree,freq);treeTests++;
  }
 }
}
const H=[4,5,6,8],Y=[15,12,9,17],sum=(X,k)=>X.reduce((q,x,i)=>q+signs[i]*f(x,k),0);
const S=sum(H,0),d1=sqf(f(4,0)+f(5,0)),d2=sqf(-f(6,0)-f(8,0));
const overlap=ov(d1,d2);
assert(sum(Y,0)===S&&new Set([...H,...Y]).size===8&&overlap===7&&S%overlap===0,'true original complementary shared packet');
console.log(JSON.stringify({treeTests,momentTests,packetTests,maxTree,fixture:{H,Y,S,d1,d2,overlap}}));
const U=[4,11,10,17],V=[3,24,14,25],bad=sum(U,0);
assert(new Set([...U,...V]).size===8&&sum(V,0)===bad&&bad%7!==0,'real unaligned pair-squareclass overlap cannot be read from t');
assert((U[0]-U[1])===-7&&(U[2]-U[3])===-7&&sqf((U[0]-U[1])*(U[2]-U[3]))===1,'two genuine squares in wrong score orientation');
console.log(JSON.stringify({unaligned:{H:U,Y:V,S:bad,d1:-7,d2:-7,overlap:7}}));