#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const f=x=>x**3n, ab=x=>x<0n?-x:x, mod=(x,p)=>(x%p+p)%p;
const gap=([x,y])=>x-y, S=([x,y])=>f(x)-f(y), Q=(x,y)=>x*x+x*y+y*y;
const N=(a,b)=>gap(a)*Q(...b)-gap(b)*Q(...a);
const D=([x,y],[z,w])=>(z-x)*Q(w,y)-(w-y)*Q(z,x);
function rat(a,b){assert(b);let x=ab(a),y=ab(b);while(y)[x,y]=[y,x%y];if(b<0n)x=-x;return [a/x,b/x];}
const mul=([n,d],[r,s])=>rat(n*r,d*s), add=([n,d],[r,s])=>rat(n*s+r*d,d*s), inv=([n,d])=>rat(d,n), neg=([n,d])=>[-n,d];
const phi=(a,b)=>rat((f(b[0])-f(a[0]))*N(a,b),D(a,b));
function v0(a,p){assert(a!==0n);let j=0;while(a%p===0n){a/=p;j++;}return j;}
const val=([n,d],p)=>v0(n,p)-v0(d,p);
const E1=[[165n,127n],[177n,6n]],E2=[[3n,78n],[145n,75n]],B=[[65n,158n],[15n,83n]],F=[[129n,55n],[172n,19n]],rows=[E1,E2,B,F],raw=rows.flat(2);
const old=[3359n,1039n,25411n,1721n],h=[113n,131n,149n,167n],v=[479n,839n],marks=[...h,...v];
const pairs=[[0,1],[0,2],[3,1],[3,2],[0,3],[1,2]],t=S(E1[0])-S(E1[1]);
assert.equal(new Set(raw).size,16);assert.equal(t,-3101275n);
function clean(x,p){
 for(const F of [a=>a,f])if(!mod(F(x),p)||raw.some(y=>y!==x&&(!mod(F(x)-F(y),p)||!mod(F(x)+F(y),p))))return false;
 return true;
}
function hv(E,F){
 const [e,i,c,d]=[...E,...F],[j,k,r,s]=[e,i,c,d].map(gap),D=S(e)-S(c);
 assert.equal(S(e)-S(i),t);assert.equal(S(c)-S(d),t);
 const A=[rat(D*r,j-r),rat(D*k,k-s),rat(t*k,k-j),rat(t*r,s-r)].reduce(add);
 const V=mul(mul(phi(e,c),phi(i,d)),inv(mul(phi(e,i),phi(c,d))));
 return [A,V];
}
const words=pairs.map(([i,j])=>hv(rows[i],rows[j]));
for(let i=0;i<6;i++){
 const q=marks[i],[p1,p2]=pairs[i];
 assert([...rows[p1].flat(),...rows[p2].flat()].every(x=>clean(x,q)));
 words.forEach(([A,V],j)=>{
  if(j!==i){assert(val(A,q)>=0);assert.equal(val(V,q),0);}
  else if(i<4){assert.equal(val(A,q),-1);assert.equal(val(V,q),0);}
  else{assert.equal(val(A,q),0);assert(val(V,q)>0);}
 });
}
const A=[words[0][0],neg(words[1][0]),neg(words[2][0]),words[3][0]].reduce(add),
      V=mul(mul(words[4][1],words[5][1]),inv(mul(words[3][1],words[0][1])));
assert(old.every(q=>val(A,q)===0&&val(V,q)===0));
const e=9n,ell=101n,Z=mul(rat(A[0]**e,A[1]**e),V);
const support=marks.filter(q=>mod(BigInt(val(Z,q)),ell)!==0n);
assert.deepEqual(support,marks);assert(h.every(q=>val(Z,q)<0));assert(v.every(q=>val(Z,q)>0));
const givenE1=E1,givenX=E2[0][0],hBank=support.filter(q=>q<371n),vBank=support.filter(q=>q>=371n);
const K=(a,q)=>mod(Q(...a)*pow(mod(gap(a),q),q-2n,q),q);
function pow(a,n,q){let b=1n;a=mod(a,q);for(;n;n>>=1n,a=mod(a*a,q))if(n&1n)b=mod(b*a,q);return b;}
const chords=raw.flatMap(x=>raw.filter(y=>x!==y).map(y=>[x,y]));
const others=(a)=>chords.filter(c=>S(c)===S(a)-t);
const decode=[];
for(const q0 of hBank)for(const y2 of raw){
 const e2=[givenX,y2];if(y2===givenX||!clean(y2,q0)||!clean(givenX,q0)||gap(e2)===gap(E1[0])||mod(gap(e2)-gap(E1[0]),q0))continue;
 for(const q1 of hBank)for(const q2 of hBank)for(const q3 of hBank){
  if(new Set([q0,q1,q2,q3]).size!==4)continue;
  for(const qB of vBank)for(const qF of vBank){
   if(qB===qF)continue;
   const Bs=chords.filter(a=>gap(a)!==gap(E1[0])&&!mod(gap(a)-gap(E1[0]),q1)&&mod(gap(a),qB)&&K(a,qB)===K(e2,qB)&&a.every(x=>clean(x,qB)));
   for(const b of Bs){
    const Fs=chords.filter(a=>gap(a)!==gap(e2)&&gap(a)!==gap(b)&&!mod(gap(a)-gap(e2),q2)&&!mod(gap(a)-gap(b),q3)&&mod(gap(a),qF)&&K(a,qF)===K(E1[0],qF)&&a.every(x=>clean(x,qF)));
    for(const c of Fs)for(const i2 of others(e2))for(const ib of others(b))for(const ic of others(c)){
     if(new Set([...givenE1.flat(),...e2,...i2,...b,...ib,...c,...ic]).size===16)decode.push([[[...e2],i2],[b,ib],[c,ic],[q0,q1,q2,q3,qB,qF]].flat(Infinity).join(','));
    }
   }
  }
 }
}
assert.deepEqual(decode,[[E2,B,F,[113n,131n,149n,167n,839n,479n]].flat(Infinity).join(',')]);
console.log(JSON.stringify({physicalPrefix:[...givenE1.flat(),givenX].map(String),signedValuations:marks.map(q=>val(Z,q)),decodedActualK4:decode.length}));

{
 const h0=7n;
 const colors=h.map(q=>{const a=-val(A,q);const lead=mod(A[0]*pow(A[1]/q**BigInt(a),q-2n,q),q);return pow(lead,q-2n,q);});
 let addWord=rat(0n,1n),mulWord=rat(1n,1n);
 for(let j=1n;j<=h0;j++){
   addWord=add(addWord,A);mulWord=mul(mulWord,V);
   h.forEach((q,k)=>{
    const a=-val(A,q);
    const leading=mod(addWord[0]*pow(addWord[1]/q**BigInt(a),q-2n,q),q);
    assert.equal(mod(colors[k]*leading,q),j);
   });
   v.forEach(q=>assert.equal(val(mulWord,q),Number(j)*val(V,q)));
 }
 console.log('actual natural additive–Mellin powers: all four pole digits and both zero valuations survive through h=7');
}
