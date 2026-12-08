'use strict';
// node experiments/check_bihead_mixed_literal_h_primitive.js
const assert=require('node:assert/strict');
const K=11, src=[[2,1,6,3],[4,3,8,7],[4,3,7,8],[14,7,3,9],[9,3,13,10]];
const prime=p=>p>=2&&Array.from({length:Math.max(0,Math.floor(Math.sqrt(p))-1)},(_,i)=>i+2).every(d=>p%d);
let tests=0, short=0, equal=0, opposite=0, nonpure=0;
for(let q=13;q<431;q++) if(q%3===1&&prime(q)){
  const m=x=>(x%q+q)%q;
  const w=Array.from({length:q},(_,i)=>i).find(x=>x!==1&&m(x*x*x)===1);
  const inv=x=>{for(let a=1;a<q;a++)if(m(x*a)===1)return a;throw Error('nonunit '+x);};
  const c=x=>[m(x),...Array(K).fill(0)];
  const at=(d,x)=>Array.from({length:K+1},(_,i)=>i===d?m(x):0);
  const add=(a,b)=>a.map((x,i)=>m(x+b[i]));
  const neg=a=>a.map(x=>m(-x));
  const sub=(a,b)=>add(a,neg(b));
  const mul=(a,b)=>a.map((_,i)=>m(a.slice(0,i+1).reduce((s,x,j)=>s+x*b[i-j],0)));
  const cu=a=>mul(mul(a,a),a);
  const ord=a=>{const i=a.findIndex(x=>x!==0);return i<0?Infinity:i;};
  function lift(initial,eq,shift){
    const z=c(initial);
    assert.equal(eq(z)[shift],0);
    for(let d=1;d+shift<=K;d++){
      const L=eq(z)[d+shift];
      z[d]=1;
      const D=m(eq(z)[d+shift]-L);
      assert.notEqual(D,0);
      z[d]=m(-L*inv(D));
      assert.equal(eq(z)[d+shift],0);
    }
    return z;
  }
  for(const A of [1,2])for(const kap of [0,2,-3])for(const [a,y,b0,Y] of src){
    const f=z=>A*z*z*z+kap*z, G=m(f(a)-f(y)), L=m(f(b0)-f(Y));
    if(![G,L,G-L,a-y,b0-Y,a-b0,y-Y].every(x=>m(x)))continue;
    const al=m((a-y)*inv(b0-Y)), xi=m(L*inv(m(al*G)));
    if(m(xi-1)===0||m(xi+2)===0||m(L-al*al*al*G)===0||m(al*al-al+1)===0)continue;
    const gam=Array.from({length:q},(_,i)=>i).find(x=>m(x*x)===xi);
    if(gam===undefined)continue;
    const h=t=>m(-A*(t+1)*(t*t+t+1)), hx=t=>m(A*(t-1)*(t+1)*(t+1));
    for(const zeta of [1,w,m(w*w)]){
      const v=lift(zeta,z=>sub(add(mul(c(A),sub(c(1),cu(z))),mul(at(2,kap),sub(c(1),z))),at(3,G)),0);
      const k=sub(c(1),v), s=mul(c(al),k);
      if(zeta===1) {
        assert.equal(ord(k),3);
        assert.equal(k[3],m(G*inv(3*A)));
      }
      const rr=zeta===1?[gam,m(-gam)]:[al,m(-al*zeta)];
      for(let i=0;i<2;i++){
        const z=lift(rr[i],u=>sub(add(mul(c(A),sub(cu(u),cu(sub(u,s)))),mul(at(2,kap),s)),at(3,L)),zeta===1?3:0);
        const V=sub(z,s);
        const T=add(add(mul(c(A),sub(cu(z),c(1))),mul(at(2,kap),sub(z,c(1)))),at(3,f(a)-f(b0)));
        const N=sub(mul(sub(c(1),at(1,a)),sub(v,at(1,y))),mul(sub(z,at(1,b0)),sub(V,at(1,Y))));
        const d1=add(sub(z,c(1)),at(1,a-b0)), d2=add(sub(V,v),at(1,y-Y));
        const num=mul(T,N),den=mul(d1,d2), dn=ord(den), nn=ord(num);
        assert(Number.isFinite(dn));
        assert(nn>=dn);
        const observed=nn===dn?m(num[nn]*inv(den[dn])):0;
        const expect=zeta===1?h(rr[i]):(i===1?hx(al):(al===1?0:h(al)));
        if(observed!==expect) throw Error(JSON.stringify({q,A,kap,a,y,b0,Y,al,xi,zeta,i,dn,nn,observed,expect}));
        if(zeta===1)short++;
        if(al===1&&zeta!==1&&i===0){assert.equal(dn,2);assert(nn>=4);equal++;}
        if(al===q-1)opposite++;
        if(kap)nonpure++;
        tests++;
      }
    }
  }
}
assert(tests>100 && short>0 && equal>0 && opposite>0 && nonpure>0);
console.log(JSON.stringify({tests,short,equal,opposite,nonpure}));
