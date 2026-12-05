'use strict';
const assert=require('node:assert/strict');
const red=(x,p)=>(x%p+p)%p;
function inv(x,p) {for(let y=1n;y<p;y++)if(red(x*y,p)===1n)return y;throw Error('nonunit');}
const cub=x=>x*x*x;
function score([x,y,u,v]){const j=x-y,k=u-v,g=cub(x)-cub(y);return {j,k,g,P:j*k,t:g-cub(u)+cub(v)};}
function recuts([x,y,u,v]){return [[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]].map(score);}
function B({j,k,P},u,v,d){return [u-v-d,-k*u-j*v,-j*u-k*v,P*(u-v+d)];}
const apply=([a,b,c,d],r,s)=>a*r*s+b*r+c*s+d;
const det=([a,b,c,d])=>a*d-b*c;
function test(E,F,p,expected){
  const R=recuts(E),S=score(F),t=R[0].t;
  assert(R.every(x=>x.t===t));
  assert.equal(S.t,t);
  assert.equal(R[0].P,R[2].P);assert.equal(R[1].P,R[3].P);
  assert.equal(R[0].j-R[0].k,R[1].j-R[1].k);
  assert.equal(R[0].g+R[2].g,t);assert.equal(R[1].g+R[3].g,t);
  const H=R.map(e=>red((S.g-e.g)*(S.P-e.P)*inv((S.j-e.j)*(S.k-e.k),p),p));
  assert(H.every(x=>x!==0n)); 
  const bs=[0,1].map(i=>B(R[i],H[i],H[i+2],R[i+2].g-R[i].g));
  bs.forEach((b,i)=>{
    const e=R[i],d=R[i+2].g-e.g;
    assert.equal(det(b),-e.P*d*d-(e.j+e.k)**2n*H[i]*H[i+2]);
    assert.equal(red(apply(b,S.j,S.k),p),0n);
  });
  assert(bs.some(b=>red(det(b),p)!==0n));
  assert(red(bs[0][0]*bs[1][1]-bs[0][1]*bs[1][0],p)!==0n);
  const candidates=[],live=[],three=[]; 
  function consistent(r,s,ix) {
    if(ix.some(i=>red((r-R[i].j)*(s-R[i].k)*(r*s-R[i].P),p)===0n))return false;
    const gs=ix.map(i=>red(R[i].g+H[i]*(r-R[i].j)*(s-R[i].k)*inv(r*s-R[i].P,p),p));
    return gs.every(g=>g===gs[0]); 
  }
  for(let r=1n;r<p;r++)for(let s=1n;s<p;s++)
    if(red(apply(bs[0],r,s),p)===0n&&consistent(r,s,[0,1,2]))three.push([r,s]);
  assert(three.length>=1&&three.length<=4);
  for(let r=1n;r<p;r++)for(let s=1n;s<p;s++)if(bs.every(b=>red(apply(b,r,s),p)===0n)) {
    candidates.push([r,s]);
    if(R.some(e=>red((r-e.j)*(s-e.k)*(r*s-e.P),p)===0n))continue;
    const gs=R.map((e,i)=>red(e.g+H[i]*(r-e.j)*(s-e.k)*inv(r*s-e.P,p),p));
    if(gs.every(g=>g===gs[0]))live.push([r,s,gs[0]]);
  }
  assert.deepEqual(candidates,expected);
  assert.deepEqual(live,[[red(S.j,p),red(S.k,p),red(S.g,p)]]);
  console.log('prime '+p+': '+candidates.length+' bilinear candidates, '+live.length+' literal live triple; '+three.length+' after three forecasts');
}
test([19n,21n,6n,14n],[97n,45n,99n,53n],101n,[[52n,46n],[75n,26n]]);
const z=7120n;
test([7n*z-2n,9n*z-2n,5n*z,8n*z-1n],[z,144n,73n,150n],23n,[[5n,6n],[7n,15n]]);
