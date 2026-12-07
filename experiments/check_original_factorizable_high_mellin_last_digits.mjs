#!/usr/bin/env node
import assert from "node:assert/strict";
const p=29n,mod=(x,q=p)=>((x%q)+q)%q;
const abs=x=>x<0n?-x:x;
const inv=x=>{for(let y=1n;y<p;y++)if(mod(x*y)===1n)return y; throw Error("zero");};
const tuples=[
 {c:0n,C:126n,E:[16n,8n,25n,23n],F:[[53n,47n,36n,12n],[57n,44n,51n,32n]]},
 {c:1n,C:70n,E:[40n,38n,21n,6n],F:[[22n,14n,31n,28n],[28n,14n,31n,22n]]},
];
const out=[];
for(const {c,C,E,F} of tuples){
 const f=x=>x*x*x+c*x, g=([x,y])=>f(x)-f(y);
 const rowC=([x,y,X,Y])=>g([x,y])-g([X,Y]);
 const h=z=>z*z*z+4n*c*z;
 const [x,y,X,Y]=E,j=x-y,r=X-Y;
 assert.equal(rowC(E),C);
 assert.notEqual(mod(j*j-r*r),0n);
 const code=(T,sw)=>{
   const [u,v,U,V]=T,k=u-v,s=U-V;
   const P=sw?-r*k+j*s:j*k-r*s;
   return C*(j-r)*k*s*(k-s)*P;
 };
 const hof=([u,v,U,V])=>{
   const l=f(x)-f(X)-f(u)+f(U);
   const d1=x-X+U-u,d2=y-Y+V-v;
   return mod(l*((x-u)*inv(d1)+(y-v)*inv(d2)-1n));
 };
 // The reference and each physical target share exact C and true unit chart;
 // first target needs the reversed-source scalar to avoid a zero at p.
 assert.equal(mod(code(F[0],false)),0n);
 const values=[];
 let lastDigits=0;
 for(const T of F){
  assert.equal(rowC(T),C);
  assert.notEqual(g(T),g(E)); assert.equal(mod(g(T)-g(E)),0n);
  const sig=[...E,...T].map(x=>{const a=mod(x);return a<p-a?a:p-a;});
  assert.ok(sig.every(Boolean));assert.equal(new Set(sig).size,8);
  const [u,v,U,V]=T,k=u-v,s=U-V;
  assert.notEqual(4n*C-h(k)+h(s),0n);
  const Aval=code(T,true),H=hof(T); values.push(Aval);
  assert.notEqual(mod(Aval),0n);
  const grad=T.map((z,i)=>(i===0||i===3?1n:-1n)*(3n*z*z+c));
  const at=grad.findIndex(z=>mod(z));
  assert.ok(at>=0);
  const free=[0,1,2,3].filter(i=>i!==at);
  const hist=Array(Number(p)).fill(0),ginv=inv(grad[at]);
  for(let a=0n;a<p;a++)for(let b=0n;b<p;b++)for(let d=0n;d<p;d++){
    const digs=[0n,0n,0n,0n]; [digs[free[0]],digs[free[1]],digs[free[2]]]=[a,b,d];
    digs[at]=mod(-ginv*grad.reduce((sum,z,i)=>sum+z*digs[i],0n));
    const Ylift=T.map((u,i)=>u+p*digs[i]);
    assert.equal(mod(rowC(Ylift)-C,p*p),0n);
    assert.equal(mod(g(Ylift)-g(E)),0n);
    assert.equal(hof(Ylift),H);
    const Da=code(Ylift,true)-Aval;
    assert.equal(mod(Da),0n);
    hist[Number(mod(Da/p))]++;
    lastDigits++;
  }
  assert.ok(hist.every(z=>z===Number(p*p)));
 }
 let d=2,N=p*p;
 const max=values.reduce((a,b)=>abs(b)>a?abs(b):a,0n);
 while(N/p<=2n*max*max){N*=p;d++;}
 const prods=values.flatMap(a=>values.map(b=>a*b));
 for(const a of prods)for(const b of prods){
   assert.equal(mod(a-b,N)===0n,a===b);
   assert.equal(mod(a-b,N/p)===0n,a===b);
 }
 out.push({c:String(c),C:String(C),p:String(p),targets:F.length,lastDigits,d,unshiftedScalarValues:values.map(String)});
}
console.log(JSON.stringify(out));
