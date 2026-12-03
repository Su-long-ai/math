'use strict';
const assert=require('node:assert/strict');
const mod=(a,p)=>(a%p+p)%p;
function inv(a,p) { a=mod(a,p); for(let i=1n;i<p;i++) if(mod(a*i,p)===1n)return i; throw Error('not a unit'); }
function isprime(p){if(p<2n)return false; for(let i=2n;i*i<=p;i++)if(p%i===0n)return false;return true;}
function valuation(a,p){assert(a!==0n);let v=0;while(a%p===0n){a/=p;v++}return v;}
function physical(u) {return [[u+11n,u-11n,9n*u+21n,9n*u-21n],[10n*u+2n,10n*u-2n,12n*u+18n,12n*u-18n]];}
function moments([x,y,z,w]){return {L:x+y-z-w,U:x*x+y*y-z*z-w*w,t:x**3n+y**3n-z**3n-w**3n,K:(x-z)*(x-w)*(y-z)*(y-w)};}
function mark({L,U,t,K},p){
  assert(mod(64n*K**3n+t**4n,p)!==0n);
  const ee=3n*U,bb=-12n*L,cc=-18n*L*L,dd=-12n*L**3n+12n*t;
  const X=mod(dd**2n*inv(4n*ee**2n,p)-2n*cc*inv(3n,p),p);
  const Y=mod(dd**3n*inv(8n*ee**3n,p)-cc*dd*inv(2n*ee,p)+bb*ee,p);
  assert.equal(mod(Y*Y-X**3n-432n*K*X+432n*t*t,p),0n);
  return [X,Y];
}
function add(P,Q,A,p){
  if(P===null)return Q;if(Q===null)return P;
  const [x,y]=P,[u,v]=Q;
  if(x===u&&mod(y+v,p)===0n)return null;
  const s=(x===u?(3n*x*x+A)*inv(2n*y,p):(v-y)*inv(u-x,p));
  const X=mod(s*s-x-u,p),Y=mod(s*(x-X)-y,p);
  return [X,Y];
}
function order(P,A,p){
  let Q=null;
  for(let i=1n;i<2n*p+10n;i++){Q=add(Q,P,A,p);if(Q===null)return i;}
  throw Error('point order not found');
}
const primes=[];
for(let r=3071n;primes.length<24;r+=12n)if(isprime(r))primes.push(r);
for(let length of [1,2,4,8,16,24]){
  const bank=primes.slice(0,length),R=bank.reduce((a,b)=>a*b,1n);
  let u;for(let c=1n;c<=3059n;c++){const tmp=c*R;if(tmp%7n===2n&&tmp%19n===1n&&tmp%23n===1n){u=tmp;break;}}
  assert(u);const rows=physical(u),all=rows.flat();assert(new Set(all).size===8&&all.every(x=>x>0n));
  const [x,y]=rows.map(moments);
  const h=rows[0][0]**3n+rows[0][1]**3n-rows[1][0]**3n-rows[1][1]**3n;
  assert.equal(x.t,y.t);
  assert.equal(x.t,-208n*u*(7n*u*u+111n));
  assert.equal(h,-54n*u*(37n*u*u-9n));
  assert.equal(x.K,(64n*u*u-100n)*(64n*u*u-1024n));
  assert.equal(y.K,(4n*u*u-256n)*(4n*u*u-400n));
  assert.equal(x.K-y.K,48n*u*u*(85n*u*u-1444n));
  for(const r of bank){
    assert(r%12n===11n);
    assert.equal(valuation(x.t,r),1);assert.equal(valuation(h,r),1);
    assert.equal(valuation(x.K-y.K,r),2);
    assert.equal(mod(x.K,r),mod(102400n,r));assert.equal(mod(y.K,r),mod(102400n,r));
    assert.equal(new Set(all.map(a=>mod(a,r))).size,8);
    assert.equal(new Set(all.map(a=>mod(a**3n,r))).size,8);
    assert(all.every(a=>mod(3n*a*a,r)!==0n));
    assert.deepEqual(mark(x,r),[0n,0n]);assert.deepEqual(mark(y,r),[0n,0n]);
    assert.equal(order([0n,0n],432n*x.K,r),2n);
  }
  for(const [p,marks,orders] of [[7n,[[4n,6n],[0n,5n]],[5n,10n]],[19n,[[10n,16n],[7n,6n]],[18n,23n]]]){
    assert.deepEqual(mark(x,p),marks[0]);assert.deepEqual(mark(y,p),marks[1]);
    assert.equal(order(marks[0],432n*x.K,p),orders[0]);assert.equal(order(marks[1],432n*y.K,p),orders[1]);
  }
  assert.deepEqual([mod(x.t,23n),mod(x.K,23n),mod(y.K,23n)],[20n,14n,18n]);
  assert.equal(mod(64n*x.K**3n+x.t**4n,23n),0n); assert.equal(mod(64n*y.K**3n+y.t**4n,23n),16n);
}
console.log('six expanding true CRT fixtures (1..24 SS primes), order and nonisogeny certificates checked');
