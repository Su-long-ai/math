'use strict';
const assert=require('node:assert/strict');
const abs=a=>a<0n?-a:a,gcd=(a,b)=>b?gcd(b,a%b):abs(a),cb=a=>a**3n;
let graphCommon=0,gcdChecks=0,splittingChecks=0,cylinderChecks=0;
const sample=[10n,17n,3n,4n],base=sample.reduce((sum,x)=>sum+cb(x),0n),D=91n;
function common(x,y,u,v,D){
 const den=cb(u)+cb(v),a=x+y;
 if(!den||a*den!==cb(u)*D)return;
 const h=gcd(u,v),m=u/h,n=v/h;
 const d=cb(m)+cb(n);
 assert.equal(D%d,0n);
 assert.equal(gcd(cb(m),d),1n);
 assert.equal(cb(u)*D,den*a);
 graphCommon++;
}
common(...sample,D);
for(let u=-8n;u<=8n;u++)if(u)for(let v=-8n;v<=8n;v++)if(v&&u+v){
 const den=abs(cb(u)+cb(v)),a=(cb(u)+cb(v))>0n?cb(u):-cb(u);
 common(a-2n,2n,u,v,den);
}
assert.equal(base,6004n);
const roles=[-7n,-3n,1n,2n,5n,8n];
for(const x of roles)for(const y of roles)for(const u of roles)for(const v of roles){
 if(new Set([x,y,u,v]).size!==4||u+v===0n)continue;
 const C=cb(x)+cb(y)+cb(u)+cb(v),T=cb(u)+cb(v);
 if(!C)continue;
 for(const a of [1n,-2n,3n]){
  const b=cb(u)-a*y,R=a**3n*(C-cb(x))+b**3n;
  if(!R)continue;
  assert.equal(R%gcd(u,v)**3n,0n);
  gcdChecks++;
 }
 // Conic cylinder labels X=s1+s2,Y=s1+s3 and constant quadratic norm.
 const X=cb(x)+cb(y),Y=cb(x)+cb(u),norm=X*X-2n*Y*Y;
 if(!norm)continue;
 const A=cb(x),B=X-A,CC=Y-A,DD=C-A-B-CC;
 assert.deepEqual([B,CC,DD],[cb(y),cb(u),cb(v)]);
 assert.equal((A+B)**2n-2n*(A+CC)**2n,norm);cylinderChecks++;
}
function stripSupport(a,S){
 let x=abs(a),g;
 while((g=gcd(x,S))>1n)x/=g;
 return x;
}
for(let r1=-6n;r1<=6n;r1++)for(let r2=r1+1n;r2<=7n;r2++){
 for(let y0=-9n;y0<=9n;y0++)if(y0!==r1&&y0!==r2){
  const D0=(y0-r1)*(y0-r2),S=abs(D0*(r2-r1)*8n);
  for(let y=-12n;y<=12n;y++)if(y!==r1&&y!==r2){
   const n=8n*(y-r1)*(y-r2);if(n%D0)continue;
   const z=n/D0,k=BigInt(Math.round(Math.cbrt(Number(z))));
   if(cb(k)!==z)continue;
   for(const r of [r1,r2]){
    const w=stripSupport(y-r,S),t=BigInt(Math.round(Math.cbrt(Number(w))));
    assert.equal(cb(t),w);
   }
   const d1=y-r1,d2=y-r2;
   assert.equal(d1-d2,r2-r1);splittingChecks++;
  }
 }
}
// One single smooth cubic-score plane model, using scores only, not claiming integer roots.
const M=17,TN=1000n,c0=[TN,TN**2n,-(TN**3n),-(TN**4n)],sumC=c0.reduce((x,y)=>x+y,0n);
const C1=c0[2]-c0[0]-2n*c0[1],form=[[1n,0n],[0n,1n],[1n,2n],[-2n,-3n]];
for(const z of [-2n,-1n,0n,1n])assert.notEqual(C1,z*sumC);
const D2=(a,b)=>a[0]*b[1]-a[1]*b[0];
for(let i=0;i<4;i++)for(let j=0;j<i;j++)assert.notEqual(D2(form[i],form[j]),0n);
for(let j=1;j<4;j++){
 const p=[form[0][0]+form[j][0],form[0][1]+form[j][1]];
 for(const f of form)assert.notEqual(D2(p,f),0n);
}
let smoothGrid=0;const alphabets=form.map(()=>new Set());
for(let X=1n;X<=M;X++)for(let Y=1n;Y<=M;Y++){
 const s=form.map(([a,b],i)=>a*X+b*Y+c0[i]);
 assert.equal(s.reduce((x,y)=>x+y,0n),sumC);
 assert.equal(s[2]-s[0]-2n*s[1],C1);
 s.forEach((u,i)=>alphabets[i].add(u));smoothGrid++;
}
assert.ok(alphabets.every(a=>a.size<=5*M));
assert.ok(graphCommon>200&&gcdChecks>100&&splittingChecks>100&&cylinderChecks>100);
console.log(JSON.stringify({graphCommon,gcdChecks,splittingChecks,cylinderChecks,smoothGrid,alphabetSizes:alphabets.map(s=>s.size)}));
