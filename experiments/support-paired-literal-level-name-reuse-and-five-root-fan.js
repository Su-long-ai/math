'use strict';
const assert=require('node:assert/strict');
const abs=x=>x<0n?-x:x, f=x=>x**3n;
const sum=a=>a.reduce((x,y)=>x+y,0n),prod=a=>a.reduce((x,y)=>x*y,1n);
const read=X=>{
  const x=X.map((r,j)=>j%2?-f(r):f(r));
  return {s:sum(x),A:x.flatMap((v,i)=>x.slice(i+1).map(w=>v+w))};
};
function odd(n){
  n=abs(n);assert.notEqual(n,0n);const out=[];
  for(let p=2n;p*p<=n;p++){let e=0;while(n%p===0n){e++;n/=p;}
    if(e%2)out.push(p);}
  if(n>1n)out.push(n);return out;
}
const X=[3n,6n,1n,9n],Xp=[3n,6n,10n,12n],x=read(X),xp=read(Xp);
const avoid=A=>prod(A.flatMap((v,i)=>A.slice(i+1).map(w=>v-w)));
const packet=(B,A,W)=>A.map(a=>odd(B-a).filter(p=>W%p!==0n));
const set=a=>[...new Set(a)];
const ordered=a=>[...a].sort((a,b)=>a<b?-1:a>b?1:0);
function check(Y,Q,expected){
  assert.equal(new Set([...X,...Y]).size,8);
  assert.equal(new Set([...Xp,...Q]).size,8);
  assert.equal(read(Y).s,x.s);assert.equal(read(Q).s,xp.s);
  const B=read(Y).A[0],Bp=read(Q).A[0],D=B-Bp,bprime=xp.A.map(a=>a+D);
  const W=avoid(x.A),Wp=avoid(xp.A);
  const F0=set(packet(B,x.A,W).flat()),F1=set(packet(Bp,xp.A,Wp).flat());
  // Fixed extra early exclusions at the specified physical X and Xp.
  const v=W*prod(F0.filter(q=>!expected.includes(q)));
  const vp=Wp*prod(F1.filter(q=>!expected.includes(q)));
  const P=packet(B,x.A,v),Pp=packet(Bp,xp.A,vp);
  assert.deepEqual(ordered(set(P.flat())),ordered(expected));
  assert.deepEqual(ordered(set(Pp.flat())),ordered(expected));
  let unmatched=0,unmatchedOther=0;
  for(let i=0;i<6;i++)if(!bprime.includes(x.A[i])){
    const named=prod(bprime.map(y=>x.A[i]-y));
    assert.notEqual(named,0n);
    for(const p of P[i])assert.equal(named%p,0n);
    if(P[i].length)unmatched++;
  }
  for(let j=0;j<6;j++)if(!x.A.includes(bprime[j])){
    const named=prod(x.A.map(a=>bprime[j]-a));
    assert.notEqual(named,0n);
    for(const p of Pp[j])assert.equal(named%p,0n);
    if(Pp[j].length)unmatchedOther++;
  }
  assert(unmatched>0);
  if(D===0n)assert(unmatched>=2);
  else assert(unmatchedOther>0);
  return D;
}
assert.equal(x.s,-917n);assert.equal(xp.s,x.s);
assert.equal(check([16n,28n,27n,14n],[16n,28n,27n,14n],[151n,17n,23n,2141n]),0n);
assert.equal(check([2n,26n,75n,74n],[8n,15n,19n,17n],[83n]),-14705n);
const Xstar=[3n,25n,52n,50n], xs=read(Xstar);
assert.equal(xs.s,10n);assert.equal(new Set(xs.A).size,6);
const Bfan=new Set();
for(let r=4n;r<=40n;r++){
  const Y=[6n*r**3n+1n,6n*r**3n-1n,2n,6n*r*r],y=read(Y);
  assert.equal(y.s,xs.s);assert.equal(new Set([...Xstar,...Y]).size,8);
  const B=y.A[5];
  assert.equal(B,8n-216n*r**6n);
  assert(!xs.A.includes(B));
  Bfan.add(B);
}
assert.equal(Bfan.size,37);
console.log('PASS: same-target and shifted true name collisions; same five-root critical fan identity.');
