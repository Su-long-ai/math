'use strict';
const assert=require('node:assert/strict');
const place=[1,32,1024,32768], digit=(a,i)=>Math.floor(a/place[i])%32;
const K=(c,u=0)=>c?new Map([[u,BigInt(c)]]):new Map();
const xx=place.map(u=>K(1,u));
function plus(a,b,k=1n){const r=new Map(a);for(const [mon,c]of b){
 const z=(r.get(mon)??0n)+c*k;if(z)r.set(mon,z);else r.delete(mon);
}return r;}
const scale=(A,c)=>plus(new Map(),A,BigInt(c));
const sum=a=>a.reduce((p,q)=>plus(p,q),new Map());
const sub=(a,b)=>plus(a,b,-1n),minus=a=>scale(a,-1);
function mul(a,b){const r=new Map();for(const [i,u]of a)for(const[j,v]of b){
 const z=(r.get(i+j)??0n)+u*v;if(z)r.set(i+j,z);else r.delete(i+j);
}return r;}
const prod=A=>A.reduce((a,b)=>mul(a,b),K(1));
const deriv=(a,i)=>{const r=new Map();for(const[j,z]of a){const d=digit(j,i);if(d)r.set(j-place[i],z*BigInt(d));}return r;};
const dir=(a,V)=>sum(V.map((v,i)=>mul(deriv(a,i),v)));
function exactdiv(f,g){
 const lm=g=>Math.max(...g.keys()),a=lm(g),b=g.get(a);let r=f,h=new Map();
 while(r.size){
  const inx=lm(r),w=r.get(inx);
  assert.ok(place.every((_,i)=>digit(inx,i)>=digit(a,i)));
  assert.equal(w%b,0n);
  const part=K(w/b,inx-a);h=plus(h,part);r=sub(r,mul(part,g));
 }
 return h;
}
const det=(V,W,U)=>sum([prod([V[0],W[1],U[2]]),prod([V[1],W[2],U[0]]),prod([V[2],W[0],U[1]]),minus(prod([V[0],W[2],U[1]])),minus(prod([V[1],W[0],U[2]])),minus(prod([V[2],W[1],U[0]]))]);
const p=101,m=x=>(x%p+p)%p,mb=z=>Number((z%101n+101n)%101n);
function inv(x){for(let i=1;i<p;i++)if(m(x*i)===1)return i;assert.fail("not a unit");}
function trim(a){const A=a.slice();while(A.length&&!A.at(-1))A.pop();return A;}
function rem(a,b){let A=trim(a);while(A.length>=b.length&&A.length){
 const d=A.length-b.length,k=m(A.at(-1)*inv(b.at(-1)));
 for(let j=0;j<b.length;j++)A[d+j]=m(A[d+j]-k*b[j]);A=trim(A);
}return A;}
function gcd(a,b){let A=trim(a),B=trim(b);while(B.length){[A,B]=[B,rem(A,B)]}return A.map(z=>m(z*inv(A.at(-1))));}
const degree=(A,i)=>Math.max(...[...A.keys()].map(j=>digit(j,i)));
function evalExcept(A,i){
 const coordinates=[3n,4n,5n];coordinates.splice(i,0,0n);
 const r=Array(degree(A,i)+1).fill(0);
 for(const [j,c]of A){
  const D=digit(j,i),part=coordinates.reduce((a,b,k)=>i===k?a:a*b**BigInt(digit(j,k)),c);
  r[D]=m(r[D]+mb(part));
 }
 return trim(r);
}
function certify(f,g,wants){
 const out=[];
 for(let i=0;i<4;i++){
  assert.deepEqual([degree(f,i),degree(g,i)],wants);
  const a=evalExcept(f,i),b=evalExcept(g,i);
  assert.deepEqual([a.length-1,b.length-1],wants);
  const cert=gcd(a,b);assert.deepEqual(cert,[1]);out.push([a,b]);
 }
 return out;
}
for(const kap of [0,1]){
 const [a,b,c,d]=xx,e=sum(xx);
 const [A,B,C,D]=xx.map(z=>plus(scale(mul(z,z),3),K(kap)));
 const cubic1=xx.slice(0,2).map(x=>plus(prod([x,x,x]),scale(x,kap)));
 const cubic2=xx.slice(2).map(x=>plus(prod([x,x,x]),scale(x,kap)));
 const G1=sum(cubic1), G2=plus(cubic1[0],cubic2[0]), cubic=sum(cubic1.concat(cubic2));
 const Z=sum([prod([A,B,C]),prod([B,C,D]),minus(prod([A,C,D])),minus(prod([A,B,D]))]);
 const V=[mul(B,sub(D,C)),minus(mul(A,sub(D,C))),mul(D,sub(A,B)),minus(mul(C,sub(A,B)))];
 const WR=[mul(B,sub(c,d)),minus(mul(A,sub(c,d))),mul(D,sub(a,b)),minus(mul(C,sub(a,b)))];
 const U=[mul(C,sub(D,B)),mul(D,sub(A,C)),minus(mul(A,sub(D,B))),minus(mul(B,sub(A,C)))];
 for(const vv of [V,WR,U])assert.equal(dir(cubic,vv).size,0);
 for(const vv of [V,U])assert.equal(dir(e,vv).size,0);
 for(const vv of [V,WR])assert.equal(dir(G1,vv).size,0);
 assert.equal(dir(G2,U).size,0);
 const J=plus(a,b),R=plus(c,d); // actual ratio is -R/J
 assert.equal(sub(mul(J,dir(R,WR)),mul(R,dir(J,WR))).size,0);
 const J2=[sub(B,D),sub(C,A),sub(D,B),sub(A,C)];
 assert.equal(dir(cubic,J2).size,0);
 assert.equal(dir(plus(a,c),J2).size,0);
 assert.equal(dir(plus(b,d),J2).size,0);
 const brackets=U.map((u,i)=>sub(dir(u,WR),dir(WR[i],U)));
 const minor=det(WR,U,brackets);
 const F=exactdiv(exactdiv(minor,D),e);
 const c1=certify(Z,dir(Z,V),[2,4]);
 const c2=certify(F,dir(F,U),[5,7]);
 const brj=J2.map((u,i)=>sub(dir(u,WR),dir(WR[i],J2)));
 const FJ=exactdiv(exactdiv(det(WR,J2,brj),D),e);
 const EvsJ=sub(mul(B,C),mul(A,D));
 const c3=certify(FJ,dir(FJ,J2),[4,6]);
 const c4=certify(EvsJ,dir(EvsJ,J2),[2,4]);
 const JvsJ=sub(plus(A,D),plus(B,C));
 assert.equal(sub(dir(JvsJ,J2),scale(prod([plus(a,c),plus(b,d),sub(plus(a,b),plus(c,d))]),18)).size,0);
 console.log(JSON.stringify({kappa:kap,Zterms:Z.size,Fterms:F.size,FJterms:FJ.size,gapGap:c1,ratioGap:c2,ratioTwoGaps:c3,displacementTwoGaps:c4}));
}

let nativeRows=0,fixedSumChecks=0,zeroSumChecks=0;
for(const kappa of [-3n,0n,11n]){
 const f=x=>x*x*x+kappa*x;
 for(let a=1n;a<=9n;a++)for(let x=1n;x<=9n;x++)for(let y=1n;y<=9n;y++)for(let d=1n;d<=9n;d++){
  if(new Set([a,x,y,d]).size!==4)continue;
  const b=-x,c=-y,e=a+b+c+d,C=f(a)+f(b)+f(c)+f(d);
  if(!C||!(a+b)||!(a+c)||!(c+d)||!(b+d))continue;
  const G1=f(a)+f(b),G2=f(a)+f(c);
  const L=(e-a)**3n+a**3n+kappa*e-C;
  assert.equal(L,3n*(b+c)*(c+d)*(d+b));fixedSumChecks++;
  assert.equal((a+b)-(-c-d),e);
  assert.equal((a+c)-(-b-d),e);
  assert.equal(G1+f(c)+f(d),G2+f(b)+f(d));nativeRows++;
  if(!e){assert.equal(C,-L);zeroSumChecks++;}
 }
}
assert.ok(nativeRows>3000&&zeroSumChecks>0);
console.log(JSON.stringify({nativeRows,fixedSumChecks,zeroSumChecks}));
