// Exact complete-port valuation regression on two actual Mahler head stars.
// A finite example of the physical read order, not the general certificate.
const assert=require('node:assert/strict');
const p=223n, t0=87539319n, f=x=>x**3n;
const Q=(x,y)=>x*x+x*y+y*y;
const mod=(x,r)=>(x%r+r)%r;
const signed=(xs,fun)=>new Set(xs.flatMap(x=>[fun(x),-fun(x)].map(y=>mod(y,p)))).size===2*xs.length;
const rev=([x,y])=>[y,x],score=([a,b])=>f(a)-f(b);
function at([a,s],u){
 const V=9n*u**4n*s,A=(9n*u**3n-1n)*s,v=(9n*u**4n-3n*u)*s;
 const E=[[a,v],[A,V]];
 assert.equal(score(E[0])-score(E[1]),t0);
 return E;
}
const E=at([255n,414n],1n);
const groups=[[167n,436n],[228n,423n]],
      params=[[2n,8n,54n,118n],[5n,7n,13n,114n]];
const refs=params.map((l,i)=>l.map(u=>at(groups[i],u)));
const A=E.flat().concat(groups.map(g=>g[0])).concat(refs.flat().flatMap(R=>R.flat().slice(1)));
assert.equal(A.length,30);
assert.equal(new Set(A).size,A.length);
assert(t0%p===0n&&signed(A,x=>x)&&signed(A,f));
function val(a,p){assert.notEqual(a,0n);let k=0;while(a%p===0n){a/=p;k++;}return k;}
function theta(c,d,live=false){
 const [x,y]=c,[a,v]=d,j=x-y,G=score(c),q=a-v,U=f(a)-f(x);
 const P=j*j*Q(a,v)-G*q,B=(a-x)*Q(v,y)-(v-y)*Q(a,x);
 if(live) assert([j,G,q,score(d),U,P,B,a-x,v-y,j-q,G-score(d)].every(k=>k%p!==0n));
 assert(U!==0n&&P!==0n&&j!==0n&&G!==0n&&B!==0n);
 return [U*P,j*G*B];
}
const rs=[1489n,499n],x=E[0][0];
const Out=[];
for(let i=0;i<rs.length;i++){
 const r=rs[i];
 assert.equal(val(Q(groups[i][0],x),r),1);
 const values=refs.map(RR=>RR.map(R=>{
   const [a,b]=theta(E[0],R[0],true),[c,d]=theta(rev(R[1]),rev(E[1]),true);
   return val(a*c,r)-val(b*d,r);
 }));
 assert(values.every((V,j)=>V.every(v=>v===(i===j?1:0))));
 Out.push({r:String(r),owner:String(groups[i][0]),degree:values.map(V=>V.length),
   literalValuations:values,relativeToFirstGroup:values.map(V=>V.map(v=>v-values[0][0]))});
}
console.log(JSON.stringify({t:String(t0),p:String(p),n:A.length,stars:Out}));
