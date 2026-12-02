// Run: node experiments/check_support_b10_dependent_cube_directions.js
'use strict';
const ck=(b,s)=>{if(!b)throw Error(s);};
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x;}
function cf(n){
  const s=n<0n?-1n:1n;let a=abs(n),m=1n,w=s;
  ck(a>0n,'nonzero leading class required');
  for(let p=2n;p*p<=a;p++){
    let j=0;while(a%p===0n){a/=p;j++;}
    m*=p**BigInt(j%3);w*=p**BigInt(Math.floor(j/3));
  }
  return {m:m*a,w};
}
function primitive([x,y],[xp,yp]){
  const s=gcd(x-xp,y-yp),a=(x-xp)/s,b=(y-yp)/s;
  ck(a&&b&&gcd(a,b)===1n,'literal row change must be primitive and off the axes');
  return {s,a,b,A:a**3n-b**3n};
}
function tuple(a,b){
  const leading=a**3n-b**3n,{m,w}=cf(leading),d=a-b,X=12n*m*w,Y=36n*m*(a+b);
  ck(leading===m*w**3n&&gcd(a,b)===1n&&d!==0n&&X!==0n,'invalid primitive direction');
  ck(Y*Y*d===X**3n-432n*m*m*d**3n,'failed exact Fermat twist');
  ck(6n*X*a===w*(36n*m*d+Y)&&6n*X*b===w*(Y-36n*m*d),'inverse map lost the direction');
  let v=-432n*m*m,u=1n;
  for(const p of [2n,3n])if(v%p**6n===0n){v/=p**6n;u*=p;}
  ck(v*u**6n===-432n*m*m&&6n%u===0n&&v%64n!==0n&&v%729n!==0n,'sixth-free normalization at 2,3');
  const rat=(n,d)=>{if(d<0n){d=-d;n=-n;}const g=gcd(n,d);return [n/g,d/g].join('/');};
  return {m,w,v,id:[m,rat(X,d),rat(Y,d)].join('|')};
}
const f=(x,k=0n)=>x**3n+k*x;
const score=([x,y],k=0n)=>f(x,k)-f(y,k);
function check(actual,z,k){
  const d=f(z[0],k)-f(z[1],k);
  ck(d!==0n&&new Set([...actual.flat(2),...z]).size===10,'not ten literal private roots');
  return actual.map(([A,B])=>{
    const {a,b,s,A:lead}=primitive(A,B);
    ck(lead!==0n&&d%s===0n&&score(A,k)-score(B,k)===d,'actual score and shift');
    const g=a*s,h=-b*s,p=A[0]+B[0],q=A[1]+B[1];
    const N=4n*d-g**3n-h**3n-4n*k*(g+h);
    ck(N===3n*(g*p*p+h*q*q)&&N!==0n,'live center norm');
    ck((3n*g*p)**2n+9n*g*h*q*q===3n*g*N,'exact signed center summand');
    return {a,b,s,lead,...tuple(a,b)};
  });
}
const dep=check([[[15n,184n],[3n,185n]],[[32n,51n],[22n,60n]]],[188n,187n],0n);
ck(dep[0].lead===1729n&&dep[1].lead===1729n&&dep[0].a===12n&&dep[0].b===-1n&&
   dep[1].a===10n&&dep[1].b===-9n&&dep.every(t=>t.m===1729n&&t.w===1n),'same rational leading cubeclass');
ck(dep[0].id!==dep[1].id&&cf(1729n**2n).m===1729n**2n,'two distinct actual twist points and inverse class');
console.log('private dependent raw B10',String(f(188n)-f(187n)),dep.map(x=>[x.a,x.b,x.m].map(String)));
const independent=check([[[81n,27n],[1n,2n]],[[50n,96n],[39n,110n]]],[80n,7n],6n);
ck(independent[0].lead===3971n&&independent[1].lead===4075n&&independent[0].lead===11n*19n**2n&&
   independent[1].lead===5n**2n*163n&&cf(independent[0].lead*independent[1].lead).m!==1n&&
   cf(independent[0].lead**2n*independent[1].lead).m!==1n,'independent physical leading classes');
console.log('private independent real B10',independent.map(x=>[x.a,x.b,x.m].map(String)));
const seen=new Set,class1=new Set;
let neg=0,rs=0;
for(let a=1n;a<=43n;a++)for(let b=-43n;b<=43n;b++)if(gcd(a,b)===1n&&a!==b){
  const r=tuple(a,b);
  ck(!seen.has(r.id),'ordered primitive directions collapsed');
  seen.add(r.id);class1.add(r.m);rs++;
  if(r.w<0n)neg++;
  const q=tuple(-a,-b);
  ck(q.id===r.id&&q.w===-r.w,'expected opposite primitive orientation');
}
ck(tuple(1n,-1n).m===2n&&tuple(1n,0n).m===1n&&rs>2000&&neg>400&&class1.size>500,'weak finite regression');
console.log('exact cubic twist parametrization',rs,neg,class1.size);
