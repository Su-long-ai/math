
'use strict';
const assert = require('node:assert/strict');
const f=x=>x*x*x;
const mod=(x,q)=>(x%q+q)%q;
function inv(a,q) {
  a=mod(a,q);
  for(let z=1n;z<q;z++) if(mod(a*z,q)===1n) return z;
  throw Error('requested inverse of a nonunit');
}
const rat=(a,b,q)=>mod(a*inv(b,q),q);
const gap=([a,b])=>a-b;
const G=([a,b])=>f(a)-f(b);
const Q=(a,b)=>a*a+a*b+b*b;
const valR=(x,q)=>{assert.notEqual(x,0n);let w=0;while(x%q===0n){w++;x/=q;}return w;};
const check=(x,y)=>assert.equal(x,y);
function parts([x,y],[u,v]) {
  const j=x-y,r=u-v;
  return [f(u)-f(x), j*Q(u,v)-r*Q(x,y), (u-x)*Q(v,y)-(v-y)*Q(u,x)];
}
function phi(a,b,p) {
  const [u,n,d]=parts(a,b);
  assert(mod(u*n*d,p)!==0n);
  return rat(u*n,d,p);
}
function phase([e,i],[c,d],p){return rat(phi(e,c,p)*phi(i,d,p),phi(e,i,p)*phi(c,d,p),p);}
function sign(x,p){assert(mod(x,p)!==0n);for(let y=1n;y<p;y++)if(mod(y*y,p)===x)return 1;return -1;}
function bank(rows,p,t,dummy=[]) {
  const a=rows.flat(2).concat(dummy);
  check(new Set(a).size,a.length);
  check(new Set(a.flatMap(x=>[mod(x,p),mod(-x,p)])).size,2*a.length);
  check(new Set(a.flatMap(x=>[mod(f(x),p),mod(-f(x),p)])).size,2*a.length);
  check(mod(t,p),0n);
  rows.forEach(([e,i])=>check(G(e)-G(i),t));
  const scores=a.map(x=>mod(f(x),p));
  return rows.map(([e])=>scores.reduce((u,b)=>u+scores.filter(c=>mod(b-c-G(e),p)===0n).length,0));
}
function L([e,i],p){return mod(rat(Q(...e),gap(e),p)+rat(Q(...i),gap(i),p),p);}
function h([e,i],[c,d],p) {
  return mod((G(e)-G(c))*(rat(gap(c),gap(e)-gap(c),p)
             +rat(gap(i),gap(i)-gap(d),p)),p);
}
function hBank(rows,sourcenum,q,ss,hh,t,p,j,r,extra=[]) {
  const caps=bank(rows,p,t,extra);
  if(extra.length) assert.deepEqual(caps,[3,3,3,3,3]);
  for(const row of rows)check(L(row,q),10n);
  const actual=[];
  rows.forEach((row,h)=>{for(const c of row)check(mod(gap(c),q),h<sourcenum?j:r);});
  for(const left of rows.slice(0,sourcenum))for(const right of rows.slice(sourcenum)){
    check(h(left,right,q),hh);
    check(mod(parts(left[0],right[0])[1]+parts(left[1],right[1])[1],q),0n);
    check(mod(parts(left[0],right[0])[1]-rat(t*(j*j-r*r),2n*j*r,q),q),0n);
    phase(left,right,p);
    actual.push(sign(phase(left,right,q),q));
  }
  assert.deepEqual(actual,ss);
  check(actual[0]*actual[3]!==actual[1]*actual[2] ||
        (actual.length===6 && actual[0]*actual[5]!==actual[1]*actual[4]),true);
  return actual;
}
hBank([[[2n,35n],[133n,285n]],[[87n,69n],[72n,275n]],
       [[195n,158n],[223n,305n]],[[42n,73n],[137n,287n]]],
      2,17n,[-1,-1,-1,1],12n,20753621n,383n,1n,3n);
const signs=hBank([[[33n,168n],[133n,183n]],[[50n,100n],[38n,3n]],[[291n,290n],[106n,20n]],
                   [[81n,57n],[250n,243n]],[[113n,123n],[80n,5n]]],
      3,17n,[1,1,-1,-1,1,-1],14n,-929845n,857n,1n,7n,[212n,245n,1n,511n,19n,624n,520n,352n]);
check(signs.reduce((a,b)=>a+b,0),0);
{
  const E=[[94n,263n],[468n,416n]],F=[[241n,250n],[428n,318n]],q=17n,t=-47872799n;
  bank([E,F],877n,t);
  check(mod(t,q),0n);check(h(E,F,q),16n);
  check(L(E,q),9n); check(L(F,q),9n);
  for(const row of [E,F])check(mod(gap(row[0])-gap(row[1]),q),0n);
  check(mod(parts(E[0],F[0])[1],q),0n);
  check(mod(parts(E[1],F[1])[1],q),0n);
}
{
  const E=[[22n,67n],[167n,65n]],F=[[15n,312n],[160n,310n]],q=7n,t=-4672953n;
  bank([E,F],519217n,t);
  check(valR(gap(E[0])-gap(F[0]),q),1);
  for(const row of [E,F]){check(mod(gap(row[0])-gap(row[1]),q*q),0n);check(L(row,q*q),6n);}
  const ss=[];
  for(let i=0;i<2;i++){
    const [u,n,d]=parts(E[i],F[i]); check(valR(u*n,q),2);check(valR(d,q),1);
    ss.push(rat(u*n/(q*q),d/q,q));
  }
  const pred=[];
  for(let c=0;c<2;c++){
    const [x,y]=E[c],j=gap(E[c]),m=x+y,T=c===0?t:-t,L0=6n;
    const xp=rat(1n+rat(L0-j-rat(T,j*j,q),3n*m,q),2n,q);
    const nr=rat(T,j,q),dr=mod(-j*j-nr,q);
    pred.push(rat(-3n*x*x*xp*nr*((j-gap(F[c]))/q),dr,q));
  }
  check(ss[0],pred[0]);check(ss[1],pred[1]);
  check(mod(ss[0]*ss[1],q),5n);
}
console.log('joint true scorer regression: 2x2 non-gauge, 3x2 uniform native-bank cancellation, forced-zero clone and deep normalization');
