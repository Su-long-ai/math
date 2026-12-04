#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'), abs=x=>x<0n?-x:x, f=x=>x**3n, mod=(x,p)=>(x%p+p)%p;
const gap=([x,y])=>x-y, G=([x,y])=>f(x)-f(y), norm=([x,y])=>x*x+x*y+y*y;
const N=(a,b)=>gap(a)*norm(b)-gap(b)*norm(a);
const D=([x,y],[z,w])=>(z-x)*norm([w,y])-(w-y)*norm([z,x]);
const H=([x],[z])=>f(z)-f(x);
function inv(a,p){let r=1n; a=mod(a,p);assert(a);for(let e=p-2n;e;e>>=1n,a=a*a%p)if(e&1n)r=r*a%p;return r;}
function crt(at,moduli){
 let x=0n,L=1n;for(let i=0;i<at.length;i++)L*=moduli[i];
 for(let i=0;i<at.length;i++){const p=moduli[i],M=L/p,pi=p===moduli[0]?q:p;
  let j=inv(M,pi);
  if(p!==pi)j=mod(j*(2n-M*j),p);
  assert.equal(mod(M*j,p),1n);x+=at[i]*M*j;
 }return mod(x,L);
}
function row(T,g,h){
 const U=f(g)+f(h),L=6n*T*T*U,W=T*U*L;
 return [[1n+W,g*L],[W-1n,-h*L]];
}
const t=2n,q=719n,p=461n,p1=563n,qN=1433n,m=8;
const checkPr=(x)=>{for(let y=2n;y*y<=x;y++)assert(x%y);assert.equal(x%3n,2n);};
for(const z of [q,p,p1,qN])checkPr(z);
const live=(a,b,p)=>[N(a,b),D(a,b),H(a,b)].every(x=>mod(x,p));
function addHist(row,p,hist){
 const nn=row.flat().flatMap(x=>[String(mod(x,p)),String(mod(-x,p))]);
 if(nn.includes('0')||new Set(nn).size!==8||nn.some(r=>hist.has(r)))return false;
 nn.forEach(x=>hist.add(x));return true;
}
function qChart(mode){
 let result=[], hst=new Set(), ks=new Set();
 for(let a=0n;a<q&&result.length<2*m;a++){
   const g=mod((1n+a)*inv(2n,q),q),h=mod(1n-g,q),U=f(g)+f(h);
   if(!g||!mod(U,q))continue;
   let T=mod(g*inv(U,q),q),Z=row(T,g,h);assert.equal(mod(gap(Z[0]),q),1n);
   const x=mod(Z[0][0],q), k=String(mod(gap(Z[1]),q));
   if(k==='0'||k==='1'||ks.has(k)||!live(...Z,q)||result.some(R=>!live(R.Z[1],Z[1],q)))continue;
   if(!addHist(Z,q,hst))continue;
   const ca=mode==='affine'?x:mod(x*(x-1n),q);
   const a0=mod((gap(Z[0])-1n)/q,q);
   T+=q*mod((ca-a0)*inv(6n*g*g,q),q);
   Z=row(T,g,h);assert.equal(mod((gap(Z[0])-1n)/q,q),ca);
   ks.add(k);result.push({T,g,h,Z});
 }
 assert.equal(result.length,2*m);return result;
}
function ordinary(p,markedFirst){
 const hst=new Set(),A=[],B=[],Gs=new Set();
 for(const mark of [true,false]){
  const n=mod((mark?1n:2n)*inv(3n,p),p), out=mark?A:B;
  const squares=new Map();for(let d=0n;d<p;d++){let s=String(d*d%p);if(!squares.has(s))squares.set(s,[]);squares.get(s).push(d);}
  for(let s=1n;s<p&&out.length<m;s++){
   const Dsq=mod((4n*n-s*s)*inv(3n,p),p);
   for(const d of squares.get(String(Dsq))||[]){
    const T=inv(s,p),g=mod((s+d)*inv(2n,p),p),h=mod((s-d)*inv(2n,p),p),Z=row(T,g,h);
    const k=String(mod(gap(Z[1]),p)), j=String(mod(gap(Z[0]),p));
    assert.equal(j===k,mark);
    if(j==='0'||k==='0'||Gs.has(j)||Gs.has(k)||!addHist(Z,p,hst))continue;
    if(mark){Gs.add(j);Gs.add(k);}
    out.push({T,g,h});if(out.length===m)break;
   }
  }
  assert.equal(out.length,m);
 }return markedFirst?A.concat(B):B.concat(A);
}

function curvatureBank(){
 const P=Number(qN), mod0=x=>(x%P+P)%P, I=new Int32Array(P);I[1]=1;
 for(let i=2;i<P;i++)I[i]=mod0(-Math.floor(P/i)*I[P%i]);
 const K=([x,y])=>mod0(x*x+x*y+y*y), Gap=([x,y])=>mod0(x-y), V=x=>mod0(x*x%P*x),
  DN= (a,b)=>mod0(Gap(a)*K(b)-Gap(b)*K(a)),
  DD=([x,y],[z,w])=>mod0((z-x)*K([w,y])-(w-y)*K([z,x]));
 function scan(f){
  for(let a=0;a<P;a++){
   let g=mod0((1+a)*I[2]),h=mod0(1-g),U=mod0(V(g)+V(h));if(!U)continue;
   for(let T=1;T<P;T++){
    const L=mod0(6*T*T%P*U),W=mod0(T*U%P*L);
    let e=[mod0(1+W),mod0(g*L)],i=[mod0(W-1),mod0(-h*L)];
    if(!Gap(e)||!Gap(i)||!W||!DN(e,i)||!DD(e,i))continue;
    if(!e.concat(i).every(x=>x)||new Set(e.concat(i).flatMap(x=>[x,mod0(-x)])).size!==8)continue;
    const ke=mod0(K(e)*I[Gap(e)]);if(!ke)continue;
    if(f({T,g,h,e,i,ke}))return;
   }
  }
 }
 const hist=new Int32Array(P);scan(o=>{hist[o.ke]++;return false;});
 let k0=1;for(let j=2;j<P;j++)if(hist[j]>hist[k0])k0=j;
 assert(hist[k0]>=P/3);
 const seen=new Set(),out=[];
 scan(o=>{
  if(o.ke!==k0||o.e.concat(o.i).flatMap(x=>[x,mod0(-x)]).some(x=>seen.has(x))||out.some(w=>!DD(w.i,o.i)))return false;
  o.e.concat(o.i).flatMap(x=>[x,mod0(-x)]).forEach(x=>seen.add(x));
  out.push(o);return out.length===2*m;
 });
 assert.equal(out.length,2*m);
 return {k0,size:hist[k0],values:out.map(({T,g,h})=>({T:BigInt(T),g:BigInt(g),h:BigInt(h)}))};
}
function rat(n,d){assert(d);return [n,d];}
const plus=(a,b)=>[a[0]*b[1]+a[1]*b[0],a[1]*b[1]];
function v(x,p){assert(x);let k=0;while(x%p===0n){x/=p;k++;}return k;}
const val=(r,p)=>v(r[0],p)-v(r[1],p);
const loc=(r,p)=>mod(r[0]*inv(r[1],p),p);
function replay(mode){
 const c=qChart(mode), l=ordinary(p,true),r=ordinary(p1,false), n=curvatureBank(), moduli=[q*q,p,p1,qN], L=q*q*p*p1*qN;
 const records=c.map((Q,i)=>{const candidates=[Q,l[i],r[i],n.values[i]];
 const lifts=['T','g','h'].map(slot=>crt(candidates.map(v=>v[slot]),moduli));
 const Z=row(L+lifts[0],4n*L+lifts[1],-2n*L+lifts[2]);
 assert(Z.flat().every(x=>x>0n));assert.equal(G(Z[0])-G(Z[1]),t);return Z;
 });
 const all=records.flat(2);assert.equal(new Set(all).size,8*m);
 let edges=0;
 for(const [e,i] of records.slice(0,m))for(const [c,d] of records.slice(m)){
  const [j,k,r,s]=[e,i,c,d].map(gap),del=G(e)-G(c),x=e[0],z=c[0],A=(j-1n)/q,B=(r-1n)/q;
  assert.equal(mod(j-r,q),0n);assert(mod(k-s,q)&&mod(A-B,q)&&mod(del,q));
  assert.equal(mod(j-k,p),0n);assert.equal(mod(r-s,p1),0n);
  assert(mod(j-k,p1)&&mod(r-s,p));assert(mod(j-r,p)&&mod(k-s,p)&&mod(j-r,p1)&&mod(k-s,p1));
  const hh=plus(plus(rat(del*r,j-r),rat(del*k,k-s)),plus(rat(t*k,k-j),rat(t*r,s-r)));
  const gh=plus(rat(del,1n),plus(rat(del*(z-x),j-r),rat(-del*(d[1]-i[1]),k-s)));
  for(const P of [p,p1,q])assert.equal(val(hh,P),-1*v(P===p?k-j:P===p1?s-r:j-r,P));
  assert.equal(val(hh,q),-1);assert.equal(val(gh,q),-1);
  const trim=h=>{let [a,b]=h;while(a%q===0n&&b%q===0n)[a,b]=[a/q,b/q];return loc([a,b/q],q);};
  const S=mode==='affine'?mod(x+z-1n,q):1n;
  const P=x=>x*x-x;
  const TT=mode==='affine'?mod(P(x)-P(z),q):mod(x-z,q);
  assert.equal(trim(hh),mod(3n*S,q));assert.equal(trim(gh),mod(-3n*TT,q));
  assert([[e,c],[i,d],[e,i],[c,d]].every(([a,b])=>live(a,b,q)));
  assert.equal(mod(N(e,c),qN),0n);assert(mod(D(e,c),qN)&&mod(D(i,d),qN));
  assert(live(e,i,qN)&&live(c,d,qN)&&mod(H(e,c),qN)&&mod(H(i,d),qN));
  assert(mod(j-r,qN));
  assert(v(N(e,c),qN)+v(N(i,d),qN)>0);edges++;
 }
 return {mode,levels:String(t),roots:all.length,edges,prime:[p,p1,q,qN].map(String),numeratorBin:n.k0,numeratorBinSize:n.size,
  maxDigits:Math.max(...all.map(x=>String(x).length))};
}
console.log(JSON.stringify([replay('affine'),replay('quadratic')]));
