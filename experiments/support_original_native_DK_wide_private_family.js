'use strict';
const assert=require('node:assert/strict');
const mod=(v,p)=>((v%p)+p)%p;
const pow=(x,k,p)=>{let y=1n;for(;k;k>>=1n,x=mod(x*x,p))if(k&1n)y=mod(y*x,p);return y;};
const f=x=>x*x*x-21n*x, stats=[];
let tested=0,sameMarkV1=0,rectExact=0,mixedNonprincipal=0;
for(const p0 of [127,257,521,1031,2053,4093]){
  const p=BigInt(p0),l=2n+2n*p,m=Math.floor(p0**0.8),base=BigInt(m*m)+10n*l;
  const keep=[],seenRaw=new Set(),seenF=new Set(),seenX2=new Set(),seenG=new Set(),seenJ=new Set();
  const signed=(A,p)=>A.flatMap(x=>[mod(x,p),mod(-x,p)]);
  for(let off=0;off<m;off++){
    const x=base+BigInt(off),A=x+2n*l,B=2n*x-l/2n,C=x-2n*l,D=2n*x+l/2n;
    const vals=[A,B,C,D],d=f(A)+f(B)-f(C)-f(D),K=(A-C)*(A-D)*(B-C)*(B-D);
    assert.equal(d,63n*l*(l*l-4n)/4n);assert.equal(mod(d,p),0n);assert.notEqual(mod(d,p*p),0n);
    assert.equal(A+B-C-D,3n*l);assert.equal(K,4n*l*l*x*x-9n*l**4n);sameMarkV1++;
    const R=signed(vals,p),S=signed(vals.map(f),p),xx=mod(x*x,p),G=f(A)-f(D),J=(f(A)+f(B)+f(C)+f(D))/2n;
    if(new Set(R).size!==8||new Set(S).size!==8||R.includes(0n)||S.includes(0n))continue;
    if(R.some(z=>seenRaw.has(z))||S.some(z=>seenF.has(z))||seenX2.has(xx)||seenG.has(mod(G,p))||seenJ.has(mod(J,p))) continue;
    for(const z of R)seenRaw.add(z);for(const z of S)seenF.add(z);seenX2.add(xx);seenG.add(mod(G,p));seenJ.add(mod(J,p));
    keep.push({x,A,B,C,D,d,K,j:A-D,k:C-B,G,J});
  }
  assert(keep.length>=m/30);
  const kk=new Set(keep.map(q=>mod(q.K,p))),w12=new Set(keep.map(q=>mod(q.A-q.D,p))),w21=new Set(keep.map(q=>mod(q.B-q.C,p)));
  assert.equal(kk.size,keep.length);assert.equal(w12.size,keep.length);assert.equal(w21.size,keep.length);
  const first=[];
  for(let i=0;i<keep.length;i++)for(let j=0;j<keep.length;j++)if(i!==j){
    const X=keep[i],Y=keep[j],C=X.G-Y.G,I=C*(X.j-Y.j)*X.k*Y.k*(X.k-Y.k)*(X.j*X.k-Y.j*Y.k);
    assert.notEqual(mod(I,p),0n);
    assert.equal(f(X.A)-f(X.D)-f(X.C)+f(X.B),X.d);
    assert.equal(X.d,Y.d);rectExact++;
    const a=X.A+X.B,b=X.D+X.C,c=Y.A+Y.B,d=Y.D+Y.C;
    const U=f(X.A)+f(X.B)-f(Y.A)-f(Y.B),Hn=U*(a*b-c*d),Hd=(a-c)*(b-d);
    assert.equal(U,X.J-Y.J);assert.equal(Hn*(X.x-Y.x),Hd*(X.J-Y.J)*(X.x+Y.x));
    assert.notEqual(mod(Hn,p),0n);assert.notEqual(mod(Hd,p),0n);
    if(i===0)first.push([Number(mod(Hn*pow(Hd,p-2n,p),p)),Number(mod(I,p))]);
    tested++;
  }
  let peak=0;
  if(p0===127){
    let generator=2n,logs;
    while(true){logs=new Map();for(let i=0,x=1n;i<p0-1;++i,x=mod(x*generator,p))logs.set(Number(x),i);if(logs.size===p0-1)break;generator++;}
    let c=0,v=0;
    for(let a=1;a<p0;++a)for(let b=1;b<p0-1;++b)if(b!==(p0-1)/2){
      let x=0,y=0;for(const [H,I] of first){const phase=2*Math.PI*(a*H/p0+b*logs.get(I)/(p0-1));x+=Math.cos(phase);y+=Math.sin(phase);}
      const sq=x*x+y*y;peak=Math.max(peak,sq);v+=sq;c++;
    }
    assert(v/c>=first.length/2);
    mixedNonprincipal=c;
  }
  stats.push({p:p0,m,nBlocks:keep.length,raw:keep.length*4,KResidues:kk.size,crossGapResidues:w12.size,peakSquared:peak});
}
console.log(JSON.stringify({tested,sameMarkV1,rectExact,mixedNonprincipal,stats}));
