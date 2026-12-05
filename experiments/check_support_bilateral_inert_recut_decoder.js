'use strict';
const assert=require('node:assert/strict');
function fixture(q,E,F,wantCollapse,actual) {
  const mod=x=>(x%q+q)%q, cube=x=>mod(x*x*x);
  const exact=x=>BigInt(x)**3n;
  const inv=Array.from({length:q},(_,a)=>Array.from({length:q},(_,b)=>b).find(b=>mod(a*b)===1)??0);
  const roots=Array.from({length:q},()=>[]);for(let a=0;a<q;a++)roots[mod(a*a)].push(a);
  function score([x,y,u,v]) {
    const j=mod(x-y),k=mod(u-v),g=mod(cube(x)-cube(y));
    return {j,k,g,P:mod(j*k),t:mod(g-cube(u)+cube(v))};
  }
  function recuts([x,y,u,v]) {return [[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]].map(score);}
  function phases(E,F) {
    return recuts(E).map(e=>{
      const num=mod((F.g-e.g)*(F.P-e.P)),den=mod((F.j-e.j)*(F.k-e.k));
      return den&&num&&e.j&&e.k?mod(num*inv[den]):-1;
    });
  }
  const Fr=score(F),{j:r,k:s,P,g,t}=Fr;
  const C=mod(2*g-t),H=phases(E,Fr);
  assert(r&&s&&mod(r-s)&&mod(r+s)&&C&&t);
  assert(H.every(h=>h>0));
  const ratioBad=[0,1].every(i=>mod(H[i+2]*r-H[i]*s)===0||mod(H[i+2]*s-H[i]*r)===0);
  assert(!ratioBad);
  if(actual) {
    const T=([x,y,u,v])=>exact(x)-exact(y)-exact(u)+exact(v);
    assert.equal(T(E),T(F));assert(T(E)!==0n);
  }
  const coeffs=[0,1].map(i=>[mod(H[i]+H[i+2]),mod(H[i+2]-H[i])]);
  const collapses=coeffs.filter(([a,b])=>mod(a+C)===0&&b===0).length;
  assert.equal(collapses,wantCollapse);
  for(const [a,b] of coeffs)if(mod(a+C)===0&&b!==0) {
    const slope=mod(-a*(r-s)*inv[mod(b*(r+s))]);
    assert(mod(slope*slope+3)&&mod(3*slope*slope+1));
  }
  if(collapses===1) {
    const delta=mod(-4*P*inv[mod(r-s)]);
    const [a,b]=coeffs.find(([a,b])=>mod(a+C)!==0||b!==0);
    for(let v=0;v<q;v++)if(mod(3*v*v+delta*delta)===0) {
      assert(mod((a+C)*(v*v-delta*delta)+2*b*(r+s)*v+2*a*(r-s)*delta+4*(a-C)*P)!==0);
    }
  }
  const answers=[];
  for(let d=0;d<q;d++) {
    const choices=coeffs.map(([a,b])=>Array.from({length:q},(_,v)=>v).filter(v=>
      mod((a+C)*(v*v-d*d)+2*b*(r+s)*v+2*a*(r-s)*d+4*(a-C)*P)===0
    ));
    for(const S of choices[0])for(const T of choices[1]){
      const a=mod(3*d),b=mod(6*S*T),c=mod(d*(d*d+3*S*S+3*T*T)-16*t);
      let centers=a?roots[mod(b*b-4*a*c)].map(v=>mod((-b+v)*inv[mod(2*a)])):b?[mod(-c*inv[b])]:c?[]:Array.from({length:q},(_,i)=>i);
      centers=[...new Set(centers)];
      for(const O of centers){
        const R=[O+d+S+T,O-d-S+T,O-d+S-T,O+d-S-T].map(v=>mod(v*inv[4]));
        const Sr=score(R);
        assert.equal(Sr.t,t);
        if(phases(R,Fr).every((value,i)=>value===H[i]))answers.push(R);
      }
    }
  }
  assert(answers.some(row=>row.every((v,i)=>v===mod(E[i]))));assert(answers.length<64);
  console.log(JSON.stringify({q,collapses,H,answers}));
}
fixture(101,[19,21,6,14],[97,45,99,53],0,true);
fixture(11,[5,1,3,9],[1,2,10,6],1,false);
fixture(17,[2,3,15,6],[1,4,3,5],2,false);
fixture(13,[7,3,5,8],[2,7,1,10],1,false);
fixture(13,[2,3,9,5],[2,7,1,4],0,false);
