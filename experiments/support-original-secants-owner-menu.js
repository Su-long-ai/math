"use strict";
// Actual four-versus-four cubic scores. No mock residues or fake intersections.
const assert = require("node:assert/strict");
const abs = x => x < 0n ? -x : x;
const gcd = (a,b) => b === 0n ? abs(a) : gcd(b,a%b);
const gcdAll = xs => xs.reduce(gcd, 0n);
const cube = x => x*x*x;
const sum = xs => xs.reduce((a,b)=>a+b,0n);
const perms = ([x,y]) => [[x,y],[y,x]];
const pairs = xs => xs.flatMap((a,i)=>xs.slice(i+1).map(b=>[a,b]));
const complement = (xs,A) => xs.filter(x=>!A.includes(x));
const lin = (a,b) => [BigInt(a),BigInt(b)];
const plus=[lin(10,-1),lin(21,6),lin(22,8),lin(24,3)];
const minus=[lin(13,5),lin(31,8),lin(1,5),lin(14,-2)];
function polyadd(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n));}
function polymul(a,b){let c=Array(a.length+b.length-1).fill(0n);
  for(let i=0;i<a.length;i++) for(let j=0;j<b.length;j++) c[i+j]+=a[i]*b[j]; return c;}
const scale = (p,s)=>p.map(x=>x*s);
const pcube = a=>polymul(polymul(a,a),a);
function det(A) {
  let d=1n, sign=1n; A=A.map(r=>r.slice());
  for(let i=0;i<A.length-1;i++){
    let p=i; while(p<A.length && A[p][i]===0n)p++;
    if(p===A.length)return 0n;
    if(p!==i){[A[i],A[p]]=[A[p],A[i]]; sign=-sign;}
    for(let j=i+1;j<A.length;j++)for(let k=i+1;k<A.length;k++){
      const z=A[i][i]*A[j][k]-A[j][i]*A[i][k];
      assert.equal(z%d,0n); A[j][k]=z/d;
    }
    for(let j=i+1;j<A.length;j++) A[j][i]=0n;
    d=A[i][i];
  }
  return sign*A.at(-1).at(-1);
}
function resultant3(a,b) {
  const rows=[];
  for(const f of [a,b])for(let j=0;j<3;j++){
    const row=Array(6).fill(0n); for(let i=0;i<=3;i++)row[i+j]=f[i]; rows.push(row);
  }
  return det(rows);
}
const ev=(p,v,w)=>sum(p.map((a,i)=>a*v**BigInt(p.length-1-i)*w**BigInt(i)));
const polynomials = (P,Q)=>{
  const D=P.map((p,i)=>polyadd(Q[i],scale(p,-1n)));
  return [D.map(pcube).reduce(polyadd),
    D.map((d,i)=>scale(polymul(polymul(P[i],P[i]),d),3n)).reduce(polyadd)];
};
const score = (xs,k)=>sum(xs.map(x=>cube(x)+k*x));
function trueSecant(P,Q,k){
  const D=P.map((p,i)=>Q[i]-p);
  assert.equal(score(P,k),score(Q,k));
  const c=score(P,k), C=sum(D.map(cube)), N=sum(P.map((p,i)=>(3n*p*p+k)*D[i]));
  if(C===0n)return;
  const h=gcd(C,N), s=C/abs(C), a=s*N/h, b=abs(C)/h;
  const Z=P.map((p,i)=>b*p+a*D[i]), B=b/gcd(b,gcdAll(D));
  assert.equal(b/gcd(b,gcdAll(Z)),B);
  assert.equal(sum(Z.map(cube))+k*b*b*sum(Z),c*cube(b));
  // Clear 3(1-t)t^2 denominators and test the actual quadratic equation.
  const r=b-a;
  const A2=sum(P.map((p,i)=>p*Q[i]*Q[i]));
  const A1=sum(P.map((p,i)=>p*p*Q[i]));
  assert.equal(3n*r*a*a*A2+3n*r*r*a*A1+cube(r)*sum(P.map(cube))+
    k*b*b*(a*sum(Q)+r*sum(P))-k*cube(a)*sum(Q)+(cube(a)-cube(b))*c,0n);
  return {a,b,B,C,N,c};
}

assert.deepEqual(plus.map(pcube).reduce(polyadd),minus.map(pcube).reduce(polyadd));
let maps=[];
for(const p0 of pairs(plus).filter(z=>z.includes(plus[0])))
for(const p1 of pairs(minus))
for(const r0 of perms(complement(minus,p1)))
for(const r1 of perms(complement(plus,p0))) {
  const P=[...p0,...p1.map(x=>scale(x,-1n))],Q=[...r0,...r1.map(x=>scale(x,-1n))];
  const [C,N]=polynomials(P,Q), R=resultant3(C,N);
  maps.push({P,Q,C,N,R});
}
assert.equal(maps.length,72);
const good=maps.filter(x=>x.R!==0n && x.C[0]!==0n);
assert.equal(good.length,72);
const pick=good[0];
let checked=0, minB, maxB=0n, maxDiv=0n;
for(let v=400n;v<440n;v++)for(let w=1n;w<=5n;w++){
  if(gcd(v,w)!==1n)continue;
  const roots=[...plus,...minus].map(x=>ev(x,v,w));
  assert.equal(new Set(roots).size,8);
  assert(roots.every(x=>x>0n));
  for(let m=1;m<255;m++) {
    const z=[...roots.slice(0,4),...roots.slice(4).map(x=>-x)];
    assert.notEqual(sum(z.filter((_,i)=>m>>i&1).map(cube)),0n);
  }
  for(const item of good){
    const P=item.P.map(x=>ev(x,v,w)), Q=item.Q.map(x=>ev(x,v,w));
    const s=trueSecant(P,Q,0n); if(!s)continue;
    assert.equal(s.C,ev(item.C,v,w)); assert.equal(s.N,ev(item.N,v,w));
    // Primitive binary substitutions force common values to divide the homogeneous resultant.
    const div=gcd(s.C,s.N);
    assert.equal(item.R%div,0n);
    assert.notEqual(s.c,0n);
    if(item===pick){
      if(minB===undefined||s.B<minB)minB=s.B;
      if(s.B>maxB)maxB=s.B;
      if(div>maxDiv)maxDiv=div;
    }
    checked++;
  }
}
assert(minB>400n**3n);
const nonpure=trueSecant([2n,8n,-4n,-10n],[12n,22n,-16n,-18n],-748n);
assert(nonpure && nonpure.b>1n);
const profiles=[2n,8n,-4n,-10n];
for(let m=1;m<16;m++)assert.notEqual(sum(profiles.filter((_,i)=>m>>i&1).map(cube)),0n);
console.log(JSON.stringify({recuts:maps.length, nonzeroHomogeneousResultant:maps.filter(x=>x.R!==0n).length,
  macroscopicAtZero:good.length, checked, first:{C:pick.C.map(String),N:pick.N.map(String),resultant:String(pick.R),
  minAffineDenominator:String(minB),maxAffineDenominator:String(maxB),maxRatioGcd:String(maxDiv)},
  nonpure:Object.fromEntries(Object.entries(nonpure).map(([k,v])=>[k,String(v)]))},null,2));

const row=s=>[21n*cube(s)+1n,9n*s*s,-(21n*cube(s)-1n),-15n*s*s];
let repeated=0, proper=0;
const menus=new Map(), allRatios=new Set();
for(let s=24n;s<=48n;s++)for(let v=72n;v<=96n;v++){
  if(gcd(s,v)!==1n)continue;
  const P=row(s),Q=row(v),test=trueSecant(P,Q,0n);
  assert.equal(test.c,2n);
  assert.equal(test.a*(v-s)*cube(v+s),-test.b*cube(s)*(2n*v+s));
  assert(test.b>=(v-s)*cube(v+s)/3n);
  assert.equal(test.B%cubedDen(v+s),0n);
  const a=[...P,...Q.map(q=>-q)], key=test.a+"/"+test.b;
  assert(!allRatios.has(key)); allRatios.add(key);
  if(new Set(a.map(abs)).size!==8){repeated++;continue;}
  let bad=false;
  for(let m=1;m<255;m++)if(sum(a.filter((_,i)=>m>>i&1).map(cube))===0n){bad=true;break;}
  if(!bad){proper++;menus.set(s,(menus.get(s)??0)+1);}
}
function cubedDen(s){return cube(s);}
assert(proper>300);
assert(Math.max(...menus.values())>15);
console.log(JSON.stringify({fixedC:2, labels:allRatios.size, proper,repeated,
  largestTrueSameOwnerMenu:Math.max(...menus.values())},null,2));
