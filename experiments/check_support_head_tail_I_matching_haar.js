'use strict';
const assert=require('node:assert/strict');
const m=(x,p)=>(x%p+p)%p;
const f=(x,k)=>x*x*x+k*x;
function pow(a,e,p){let r=1;while(e){if(e&1)r=m(r*a,p);a=m(a*a,p);e>>=1;}return r;}
function inv(a,p){assert.notEqual(m(a,p),0);return pow(a,p-2,p);}
function logtable(p){for(let a=2;a<p;a++){
  const M=new Map();let z=1;do{M.set(z,M.size);z=m(z*a,p);}while(z!==1);
  if(M.size===p-1)return M;
}throw Error('no generator');}
const same=(v,w)=>v.every((x,i)=>x===w[i]);
function word(E,F,k,p){
  const [x,u,X,U]=E,[y,v,Y,V]=F;
  const j=m(x-y,p),l=m(u-v,p),r=m(X-Y,p),s=m(U-V,p),C=m(f(x,k)-f(y,k)-f(X,k)+f(Y,k),p);
  return m(m(m(m(m(C*m(j*l-r*s,p),p)*m(j-r,p),p)*l,p)*s,p)*m(l-s,p),p);
}
function curve(p,k,K,support){
  const ret=[];
  for(const y of support)for(const v of support)if(m(f(y,k)-f(v,k),p)===K)ret.push([y,v]);
  return ret;
}
function good(row,p,k){
  return new Set([0,...row.flatMap(x=>[m(x,p),m(-x,p)])]).size===1+2*row.length&&
      new Set([0,...row.flatMap(x=>[m(f(x,k),p),m(-f(x,k),p)])]).size===1+2*row.length;
}
function W(y,v,K,p){
  const h=m(y-v,p),s=m(y+v,p);
  return [m(12*K*inv(h,p),p),m(36*K*s*inv(h,p),p)];
}
function unW(Q,K,p){
  if(!Q||!Q[0])return null;
  const [Y0,V0]=Q, h=m(12*K*inv(Y0,p),p),s=m(V0*inv(3*Y0,p),p);
  return [m((s+h)*inv(2,p),p),m((s-h)*inv(2,p),p)];
}
function plus(A,B,p){
  if(!A)return B;if(!B)return A;
  const [x,y]=A,[X,Y]=B;
  if(x===X&&m(y+Y,p)===0)return null;
  const k=x===X?m(3*x*x*inv(2*y,p),p):m((Y-y)*inv(X-x,p),p);
  const t=m(k*k-x-X,p);
  return [t,m(k*(x-t)-y,p)];
}
let gcount=0, comparisons=0, tested=0, maxclass=0, fourth=0, literalMasks=0;
for(const p of [193,241,313,433]) {
  const all=Array.from({length:p},(_,i)=>i);
  const omega=all.find(x=>x>1&&m(x**3,p)===1);
  for(const k of [0,1]) {
    const A=[];const used=new Set();
    for(const x of all.slice(1)){
      const z=m(f(x,k),p);if(!z||used.has(z)||used.has(m(-z,p)))continue;
      used.add(z);A.push(x);
    }
    let i=0;
    for(const [a,b,dual] of (k===0?[[2,2,false],[m(-omega,p),m(-pow(omega,2,p),p),false],[2,m(2*omega,p),true],[omega,pow(omega,2,p),true]]:[[0,0,false]])) {
      const K1=11,K2=k===0?m((dual?-1:1)*a**3*K1,p):13;
      if(!K2||K2===K1||[K1,K2].some(z=>!m(16*k*k*k+27*z*z,p)))continue;
      const E=curve(p,k,K1,A),H=curve(p,k,K2,A),EL=curve(p,k,K1,all),HL=curve(p,k,K2,all);
      const match=[];
      const occupy=new Set();
      for(const e of E)for(let j=0;j<H.length;j++){
        const w=(7*i+17*j+e[0])%H.length, row=[...e,...H[w]];
        if(occupy.has(w)||!good(row,p,k))continue;
        occupy.add(w);match.push(row);i++;break;
      }
      if(match.length<5)continue;
      const graphs=[];
      if(k===0) {
        const scale=EL.map(([y,v])=>dual?[y,v,m(a*v,p),m(b*y,p)]:[y,v,m(a*y,p),m(b*v,p)]);
        for(const F of scale)assert.equal(m(f(F[2],k)-f(F[3],k),p),K2);
        graphs.push(scale);
        const Q=W(HL.find(z=>z[0]!==z[1])[0],HL.find(z=>z[0]!==z[1])[1],K2,p);
        const translates=[];
        for(const F of scale){
          const X=W(F[2],F[3],K2,p), Z=unW(plus(X,Q,p),K2,p);
          if(Z)translates.push([F[0],F[1],...Z]);
        }
        if(!translates.every((F,j)=>scale[j]&&same(F,scale[j])))graphs.push(translates);
      }
      const correspondence=[];
      // Y=y+1 gives a bounded bidegree-three correspondence in the geometric product.
      for(const e of EL)for(const h of HL)if(m(e[0]+1-h[0],p)===0)correspondence.push([...e,...h]);
      graphs.push(correspondence);
      for(const G of graphs) {
        if(G.length<40)continue;
        const classMap=new Map();
        for(const e of match){
          const v=G.map(g=>word(e,g,k,p)), lead=v.find(x=>x!==0);
          if(!lead)continue;
          const key=v.map(x=>m(x*inv(lead,p),p)).join(',');
          classMap.set(key,(classMap.get(key)||0)+1);
          comparisons++;
        }
        maxclass=Math.max(maxclass,...classMap.values());
        assert((Math.max(0,...classMap.values()))<=12);
        gcount++;
      }
      const F=match.slice(0,14),R=match.slice(-14);
      const logs=logtable(p);
      const direct=R.map((e,i)=>F.map((f,j)=>m(i+2*j,4)!==0?word(e,f,k,p):0));
      if(F.length<5)continue;
      let expected=0,numeric=0;
      for(let i=0;i<R.length;i++)for(let j=0;j<R.length;j++){
        const bins=new Map();
        for(let z=0;z<F.length;z++){
          const c=direct[i][z],d=direct[j][z];if(!c||!d)continue;
          const ratio=m(c*inv(d,p),p);bins.set(ratio,(bins.get(ratio)||0)+1);
        }
        for(const k of bins.values())expected+=k*k;
        for(let z=0;z<p-1;z++){
          let re=0,im=0;
          for(const [c,k] of bins){const ang=2*Math.PI*logs.get(c)*z/(p-1);re+=k*Math.cos(ang);im+=k*Math.sin(ang);}
          numeric+=(re*re+im*im)/(p-1);
        }
        literalMasks++;
      }
      assert(Math.abs(expected-numeric)<1e-6);
      fourth+=expected;tested++;
    }
  }
}
assert(gcount>20&&comparisons>100&&tested>4);
console.log('PASS: '+gcount+' native graph tests / '+comparisons+' signed-private matched sources (max sampled projective class '+maxclass+'); '+tested+' coupled-mask Haar ledgers, '+literalMasks+' source-pair checks and '+fourth+' exact native fourth matches.');
