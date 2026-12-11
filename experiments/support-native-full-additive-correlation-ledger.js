'use strict';
const assert = require('node:assert/strict');
const TAU=2*Math.PI;
const mod=(x,q)=>((x%q)+q)%q;
const gcd=(a,b)=>b===0?Math.abs(a):gcd(b,a%b);
const add=(A,k,w=1)=>A.set(k,(A.get(k)||0)+w);
const phase=(S,a,q)=>{
  let r=0,i=0;
  for(const [x,w] of S){ const v=TAU*mod(a*x,q)/q; r+=w*Math.cos(v); i+=w*Math.sin(v); }
  return [r,i];
};
const close=(x,y,T)=>assert.ok(Math.abs(x-y)<2e-9*T,'expected '+x+' and '+y+' to agree');
let ledgerChecks=0,weightedArcChecks=0,scalarChecks=0,gapChecks=0;
function profile(A,f,moduli){
  const X=A.map(f), B=new Map();
  for(const x of X)for(const y of X)add(B,x+y);
  const C=new Map(), rows=new Map();
  for(const[s,w]of B)for(const[t,v]of B){
    const c=s-t;
    add(C,c,w*v);
    if(!rows.has(c))rows.set(c,new Map());
    add(rows.get(c),s,w*v);
  }
  const N=new Map(), beta=new Map(),single=new Map();
  let T=0;
  for(const[c,u]of C){
    T+=u*u;
    const row=rows.get(c);
    for(const[b,w]of row) {
      add(beta,b,u*w);
      for(const[d,v]of row)add(N,b-d,w*v);
    }
    for(const x of X)for(const y of X)add(single,x,u*(B.get(x+y-c)||0));
  }
  assert.ok(T>0);
  assert.equal([...beta.values()].reduce((a,b)=>a+b,0),T);
  assert.equal([...single.values()].reduce((a,b)=>a+b,0),T);
  for(const[k,w]of N)assert.equal(w,(C.get(k)||0)**2);
  assert.equal(N.size,C.size);
  for(const q of moduli){
    let W=0; const residues=Array(q).fill(0); let hit=0,outsideW=0;const r=Math.max(1,Math.floor(q/8));
    for(const[c,row]of rows){
      const m=Array(q).fill(0),u=C.get(c);
      for(const [b,w]of row)m[mod(b,q)]+=w;
      const w=m.reduce((x,y)=>x+y*y,0);
      W+=w;
      for(let b=0;b<q;b++)for(let j=0;j<q;j++)residues[j]+=m[b]*m[(b+j)%q];
      // The menu and its multiplier genuinely vary with the true c.
      let a=1+mod(c,q-1);while(gcd(a,q)!==1)a=a===q-1?1:a+1;
      const c0=mod(c*c+7*c+1,q);
      let inMenu=0;
      for(let j=0;j<q;j++)if(mod(a*j-c0,q)<r)inMenu+=m[j];
      const good=m.map((v,j)=>mod(a*j-c0,q)<r?0:v);
      const wOut=good.reduce((x,y)=>x+y*y,0);
      outsideW+=wOut;
      assert.ok(inMenu*inMenu<=r*w);
      assert.ok((u-inMenu)**2<=q*wOut);
      for(let j=0;j<q;j++){
        const s=m.reduce((v,x,b)=>v+x*m[(b+j)%q],0);
        assert.ok(s<=w);
      }
      hit+=u*inMenu;
      weightedArcChecks++;
    }
    assert.ok(hit*hit<=r*T*W);
    assert.ok((T-hit)**2<=q*T*outsideW);
    assert.equal(residues[0],W);
    assert.equal(residues.reduce((a,b)=>a+b,0),T);
    assert.ok(residues.every(x=>x<=W));
    const lagFold=Array(q).fill(0);
    for(const[k,v]of N)lagFold[mod(k,q)]+=v;
    assert.deepEqual(residues,lagFold);
    const K=q*W/T;
    let wAgain=0;
    for(let a=0;a<q;a++){
      const [re,im]=phase(N,a,q);
      close(im,0,T);assert.ok(re>=-1e-8*T);
      wAgain+=re/q;
      if(gcd(a,q)===1 && W<T){
        assert.ok(re<=W+(T-W)*Math.cos(TAU/q)+1e-8*T);
        gapChecks++;
      }
      if(gcd(a,q)===1 && W/T<=0.25){
        const rho=1/(4*K);
        assert.ok(re<=0.5*T*(1+Math.cos(Math.PI*rho))+1e-8*T);
        gapChecks++;
      }
    }
    close(wAgain,W,T);
    ledgerChecks+=q;
  }
  const J=1+8*Math.max(...X.map(Math.abs));
  for(const q of moduli.slice(0,3))for(const a of [1,q-1]){
    let H=0, re1=0, im1=0,re2=0,im2=0;
    const F=(b)=>{
      let r=0,i=0;
      for(const x of X){const v=TAU*b*x;r+=Math.cos(v);i+=Math.sin(v);}
      return [r,i];
    };
    for(let j=0;j<J;j++){
      const [r0,i0]=F(j/J), [r,i]=F(j/J+a/q);
      const a0=r0*r0+i0*i0,a1=r*r+i*i;
      H+=a0*a0*a1*a1/J;
      // Z=F(theta+a/q) conj(F(theta)).
      const Zr=r*r0+i*i0,Zi=i*r0-r*i0;
      re1+=Zr*a0**3/J;im1+=Zi*a0**3/J;
      re2+=(Zr*Zr-Zi*Zi)*a0*a0/J;im2+=2*Zr*Zi*a0*a0/J;
    }
    close(H,phase(N,a,q)[0],T);
    const x=phase(single,a,q),y=phase(beta,a,q);
    close(re1,x[0],T);close(im1,x[1],T);close(re2,y[0],T);close(im2,y[1],T);
    scalarChecks++;
  }
  return {T,N};
}
const a=profile([1,2,4,5,7,8],x=>x**3,[7,17,35,49,85,119]);
const b=profile([-5,-3,-1,1,2,4,5],x=>x**3-7*x,[7,13,35,49,65,91]);
const c=profile([5,10,20,25,35,40],x=>x**3,[67,335,469,595,995,1105]);
const forced=phase(c.N,67,335);
close(forced[0],c.T,c.T);close(forced[1],0,c.T);
const fullCompositeZero=[...c.N].reduce((w,[k,v])=>w+(k%335===0?v:0),0);
assert.ok(fullCompositeZero<c.T && gcd(67,335)>1);
assert.ok(forced[0]>fullCompositeZero+(c.T-fullCompositeZero)*Math.cos(TAU/335));
// Primitive CRT phase need not split into two individually coherent roots.
// The actual x^3 positions are selected by the inverse cubic permutation.
const P=17,Q=23,D=P*Q,H=39;
const roots=new Map(Array.from({length:D},(_,x)=>[mod(x**3,D),x]));
assert.equal(roots.size,D);
const pure=Array.from({length:H},(_,j)=>roots.get(j+1));
assert.equal(new Set(pure).size,H);
assert.ok(pure.includes(1));
const inv=(a,q)=>{for(let j=1;j<q;j++)if(a*j%q===1)return j;throw Error('no inverse');};
const CRT=new Map(pure.map(x=>[x**3,1]));
const joined=Math.hypot(...phase(CRT,1,D))/H;
const left=Math.hypot(...phase(CRT,inv(Q,P),P))/H;
const right=Math.hypot(...phase(CRT,inv(P,Q),Q))/H;
assert.ok(joined>0.98 && left<0.1 && right<0.1);
for(const x of pure)assert.equal(mod((Q*inv(Q,P)+P*inv(P,Q)-1)*(x**3),D),0);
console.log(JSON.stringify({crtCancellation:{joined,left,right},ledgerChecks,weightedArcChecks,scalarChecks,gapChecks,T:[a.T,b.T,c.T],nonprimitive: {q:335,a:67,H:forced[0],W:fullCompositeZero}}));
console.log('PASS full true additive lag correlation, marginal phases, adaptive menus and composite order guard');
