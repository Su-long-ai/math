#!/usr/bin/env node
"use strict";

// Exact fixtures for the two orientations of the actual ordinary-sum cut.
// Modular gcd checks are certificates over Q here (degrees/leads retained).
const fail = s => { throw new Error(s); };
const cube=x=>x*x*x;
const evaluate=(p,x)=>p.reduceRight((a,c)=>a*x+c,0n);
const mod=(a,p)=>(a%p+p)%p;
const primes=[5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n,53n,59n,61n,67n,71n,73n,79n,83n,89n,97n,101n,103n,107n,109n,113n,127n,131n,137n,139n,149n,151n,157n,163n,167n,173n,179n,181n,191n,193n,197n,199n];
const cert=p=>{
  for(const l of primes){
    if(mod(p[3],l)===0n)continue;
    let check=true;
    for(let x=0n;x<l;x++)if(mod(evaluate(p,x),l)===0n){check=false;break;}
    if(check)return Number(l);
  }
  fail("no irreducibility certificate");
};
const checkTrue=(C,...pts)=>{
  if(new Set(pts.flat().map(String)).size!==3*pts.length)fail("not all roots private");
  for(const [x,y,z] of pts)if(x<=0n||y<=0n||z<=0n||cube(x)-cube(y)-cube(z)!==C)fail("false roots");
};
function disc(a,b,x,y,C){
  const A=cube(a)-cube(b),B=3n*(a*a*x-b*b*y),D=3n*(a*x*x-b*y*y);
  const E=cube(x)-cube(y)-C;
  const witness=B*B*D*D-4n*A*D**3n-4n*B**3n*E-27n*A*A*E*E+18n*A*B*D*E;
  const d=a*y-b*x;
  const f=-27n*((cube(d)+(cube(a)+cube(b))*C)**2n-4n*cube(a*b)*C*C);
  if(witness!==f)fail("wrong discriminant");
  return f;
}
const sum1=-46682n, P=[1n,27n,30n], Q=[16n,37n,5n], R=[73n,75n,24n];
checkTrue(sum1,P,Q,R);
const [X,Y,Z]=P;
if(5n*(Q[0]-X)!==3n*(Q[0]+Q[1]-X-Y)||
   5n*(R[0]-X)!==3n*(R[0]+R[1]-X-Y))fail("not the same literal line");
const sCert=[Q,R].map(([x,y])=>cert([-4n*sum1,3n*(x+y)**2n,0n,1n]));
const delta=disc(3n,2n,X,Y,sum1);
const translated=disc(Q[0]-X,Q[1]-Y,X,Y,sum1);
if(translated!==5n**6n*delta)fail("projective class scaling");

const sum2=-4122n, A=[1n,3n,16n], B=[30n,11n,31n], D=[36n,5n,37n];
checkTrue(sum2,A,B,D);
if(B[0]+B[1]!==D[0]+D[1])fail("not the same other ordinary sum");
const [xa,ya,za]=A;
const lines=[B,D].map(([x,y,z])=>{
  const a=x-xa,b=y-ya;
  const p=[cube(za),3n*(a*xa*xa-b*ya*ya),3n*(a*a*xa-b*b*ya),cube(a)-cube(b)];
  if(evaluate(p,1n)!==cube(z))fail("not literal evaluation");
  return {a,b,p};
});
if(lines[0].a*lines[1].b===lines[1].a*lines[0].b)fail("same direction");
const lCert=lines.map(({p})=>cert(p));
const [dx,dy]=[B[0]-xa,B[1]-ya];
for(let j=-7n;j<12n;j++)disc(j,dx+dy-j,xa,ya,sum2);

const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n));
function mul(a,b){
 const out=Array(a.length+b.length-1).fill(0n);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)out[i+j]+=a[i]*b[j];
 return out;
}
const pow3=p=>mul(mul(p,p),p);
const scale=(p,c)=>p.map(x=>x*c);
function squarefreePrime(p){
  for(const l of primes){
    const trim=a=>{while(a.length&&a[a.length-1]===0n)a.pop();return a;};
    let a=trim(p.map(c=>mod(c,l)));
    if(a.length!==p.length)continue;
    let b=trim(a.slice(1).map((c,i)=>mod(c*BigInt(i+1),l)));
    while(b.length){
      let r=a.slice();
      let v=1n;while(mod(v*b[b.length-1],l)!==1n)v++;
      while(r.length>=b.length){
        const c=mod(r[r.length-1]*v,l), j=r.length-b.length;
        for(let i=0;i<b.length;i++)r[i+j]=mod(r[i+j]-c*b[i],l);
        trim(r);
      }
      a=b;b=r;
    }
    if(a.length===1)return Number(l);
  }
  fail("no binary sextic squarefreeness certificate");
}
function projectedDisc(x,y,d,C){
 const a=[0n,1n],b=[d,-1n];
 const P=add(pow3(add(scale(a,y),scale(b,-x))),scale(add(pow3(a),pow3(b)),C));
 const D=scale(add(mul(P,P),scale(pow3(mul(a,b)),-4n*C*C)),-27n);
 if(D.length!==7||D[6]===0n)fail("missing leading sextic");
 for(let j=-7n;j<12n;j++)if(evaluate(D,j)!==disc(j,d-j,x,y,C))fail("false projected sextic");
 return D;
}
const sFreeCert=[
 squarefreePrime(projectedDisc(X,Y,Q[0]+Q[1]-X-Y,sum1)),
 squarefreePrime(projectedDisc(xa,ya,dx+dy,sum2))
];
const base=[cube(Z),3n*(3n*X*X-2n*Y*Y),3n*(9n*X-4n*Y),19n];
const threeOffsets=[0n,5n,24n];
const naturalPrime=11n;
if(cert(base)!==11)fail("shifted line irreducibility certificate");
const actualZ=[P[2],Q[2],R[2]];
for(let i=0;i<threeOffsets.length;i++){
 if(evaluate(base,threeOffsets[i])!==cube(actualZ[i]))fail("false shifted count");
 for(let j=0;j<i;j++){
  if(mod(3n*base[3]*(threeOffsets[i]-threeOffsets[j]),naturalPrime)===0n)
   fail("translated leading-normalized pair aliases");
 }
}
const a0=3n,b0=2n,Dsw=-6n,w0=1n;
if((a0-b0)**2n-4n*Dsw*w0*w0!==(a0+b0)**2n ||
   (a0+b0)**2n+4n*Dsw*w0*w0!==(a0-b0)**2n)
 fail("switched class sum/gap norms");
for (const [x1,y1,Z1] of [Q,R]) {
 const gap=x1-y1,dg=gap-(X-Y),sx=X+Y+dg*(2n*a0-1n);
 if(sx!==x1+y1 || gap*(gap*gap+3n*sx*sx)-4n*sum1!==4n*cube(Z1))
  fail("true fixed ordinary gap formula");
}
const stats={firstFixtureTruePoints:3,forwardBoundaryCubicIrreducibleMod:sCert,
  secondFixtureTruePoints:3,reverseBoundaryCubicIrreducibleMod:lCert,sFreeCert,translatedFamilyCubicIrreducibleMod:11,trueGapSections:2,delta:String(delta)};
if(typeof console!=="undefined")console.log(stats);
stats;
