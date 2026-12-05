'use strict';
const assert = require('node:assert/strict');
const all = [];
for (const q of [7, 11, 13, 17, 23]) {
  const K = Math.floor(q ** .76), H = new Set();
  const m = x => ((x % q) + q) % q;
  for (let i = 1; i <= K; i++) {
    const h = m(5*q*q + q - 3 + i);
    if (h) H.add(h);
  }
  assert.ok(H.size < K); // The test interval includes the removed zero.
  const O = q-1;
  let g, lg;
  for (g=2; g<q; g++) {
    lg = Array(q).fill(-1);
    let r=1, j=0;
    while(lg[r]===-1){lg[r]=j++; r=m(g*r);}
    if(j===O)break;
  }
  const id = x => {
    for(let a=1;a<q;a++) if(m(a*x)===1)return a;
    throw Error('nonunit');
  };
  const T = 2*Math.PI;
  const D = [], M=[];
  let Dcount=0;
  for(let u=2;u<q;u++)for(let v=2;v<q;v++) {
    if (m(u*v)===1)continue;
    const a=m((1-u)*(1-v)*id(1-u*v));
    for(const h of H){D.push([m(a*h),lg[u],lg[v]]); Dcount++;}
  }
  for(let x=0;x<q;x++)for(let y=0;y<q;y++) {
    if(x===1||x===q-1||y===1||y===q-1||!m(x+y))continue;
    const a=m((x-1)*id(x+1)),b=m((y-1)*id(y+1));
    for(const h of H)M.push([m(2*h*id(x+y)),lg[a],lg[b]]);
  }
  assert.equal(Dcount,H.size*(q-2)*(q-3));
  function fsum(rows,i,j,k){
    let re=0,im=0;
    for(const [a,b,c] of rows) {
      const t=T*(i*a/q+(j*b+k*c)/O);
      re+=Math.cos(t);im+=Math.sin(t);
    }
    return [re,im];
  }
  let maxBad=0, maxGeneric=0, modes=0;
  for(let i=0;i<q;i++)for(let j=0;j<O;j++)for(let k=0;k<O;k++) {
    const [x,y]=fsum(D,i,j,k),[r,s]=fsum(M,i,j,k);
    assert.ok(Math.hypot(x-r,y-s)<1e-7);
    modes++;
    if(i===0&&j===0&&k===0) { assert.equal(x,Dcount); continue; }
    const bad = (i===0&&(j===0||k===0||j===k))||(i!==0&&j===0&&k===0);
    const v=Math.hypot(x,y);
    if(bad){maxBad=Math.max(maxBad,v); assert.ok(v<=K*q+1e-6);}
    else {
      maxGeneric=Math.max(maxGeneric,v);
      if(i===0)assert.ok(Math.abs(x-2*H.size)<1e-7);
      assert.ok(v<=20*q**1.5*Math.log(q));
    }
  }
  all.push({q,K,nonzeroH:H.size,modes,maxException:maxBad,maxGeneric});
}
console.log(JSON.stringify(all));
