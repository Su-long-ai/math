import assert from 'node:assert/strict';

const raw=[[[1,17],[8,10]],[[6,15],[4,5]],[[33,39],[9,45]],[[25,26],[2,31]]];
const gap=([u,l])=>u.reduce((s,x)=>s+x**3,0)-l.reduce((s,x)=>s+x**3,0);
assert.equal(new Set(raw.flat(2)).size,16);
assert.deepEqual(raw.map(gap),[3402,3402,3402,3402]);
const n=64,r2=new Map(),r4=new Map();
for(let x=1;x<=n;x++)for(let y=1;y<=n;y++) {
 const t=x**3+y**3;r2.set(t,(r2.get(t)||0)+1);
}
const v=[...r2], scores=[96768,34713,95445,33390];
for(const s of scores)for(const [t,w] of v)r4.set(s,(r4.get(s)||0)+w*(r2.get(s-t)||0));
assert.deepEqual(scores.map(s=>r4.get(s)),[198,168,276,132]);
function smul(a,b){
 const c=Array(a.length+b.length-1).fill(0);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];
 return c;
}
const ssub=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)-(b[i]||0));
const prod=([x,y])=>[x*y,-x-y,1];
const d=([[u,l],[U,L]])=>ssub(smul(prod(u),prod(L)),smul(prod(l),prod(U))).slice(0,4);
const D=(i,j)=>d([raw[i-1],raw[j-1]]);
const A=smul(D(1,3),D(2,4)),B=smul(D(1,4),D(2,3));
assert.deepEqual(ssub(A,B),smul(D(1,2),D(3,4)));

function prime(p){if(p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true;}
const ordinary=(a,b)=>b?ordinary(b,a%b):Math.abs(a);
const menu=[];
for(let den=1;den<=3;den++)for(let num=-3;num<=3;num++){
 if(num!==0&&num!==den&&ordinary(num,den)===1)menu.push([num,den]);
}

function over(p){
 const m=x=>((x%p)+p)%p;
 const tr=a=>{a=a.map(m);while(a.length&&a.at(-1)===0)a.pop();return a;};
 const mx=(a,c)=>tr(a.map(x=>x*c));
 const add=(a,b)=>tr(ssub(a,b.map(x=>-x)));
 const sub=(a,b)=>tr(ssub(a,b));
 const mul=(a,b)=>a.length&&b.length?tr(smul(a,b)):[];
 const der=a=>tr(a.slice(1).map((x,j)=>x*(j+1)));
 function inv(x){
   assert.notEqual(m(x),0);
   let a=1,e=p-2; x=m(x);
   for(;e;e=Math.floor(e/2),x=m(x*x))if(e%2)a=m(a*x);
   return a;
 }
 function rem(a,b){
   assert.ok(b.length); a=tr(a); const i=inv(b.at(-1));
   while(a.length>=b.length){
     const k=a.length-b.length,u=m(i*a.at(-1));
     for(let j=0;j<b.length;j++)a[k+j]=m(a[k+j]-u*b[j]);
     while(a.length&&a.at(-1)===0)a.pop();
   }
   return a;
 }
 function gcd(a,b){while(b.length)[a,b]=[b,rem(a,b)];return a.length?mx(a,inv(a.at(-1))):[];}
 function power(a,e,f){
   let r=[1]; a=rem(a,f);
   for(;e;e=Math.floor(e/2),a=rem(mul(a,a),f))if(e%2)r=rem(mul(r,a),f);
   return r;
 }
 function det(A){
  A=A.map(a=>a.map(m)); let r=1;
  for(let i=0;i<A.length;i++){
   const k=A.findIndex((row,j)=>j>=i&&row[i]);
   if(k<0)return 0;
   if(k!==i){[A[k],A[i]]=[A[i],A[k]];r=-r;}
   const z=A[i][i], w=inv(z); r=m(r*z);
   for(let j=i+1;j<A.length;j++){const c=m(A[j][i]*w);
    for(let l=i;l<A.length;l++)A[j][l]=m(A[j][l]-c*A[i][l]);
   }
  }
  return m(r);
 }
 function resultantFixed(a,b,da,db){
  const rows=[];
  for(const [F,count] of [[a,db],[b,da]])for(let i=0;i<count;i++) {
    const row=Array(da+db).fill(0);
    F.forEach((x,j)=>{row[i+j]=x;});
    rows.push(row);
  }
  return det(rows); // constant sign convention irrelevant for the gcd test.
 }
 function certificate(){
  const a=tr(A), b=tr(B);
  if(a.length!==7||b.length!==7||gcd(a,b).length!==1||gcd(b,der(b)).length!==1)return null;
  const w=sub(mul(der(a),b),mul(a,der(b)));
  if(w.length!==11||gcd(w,der(w)).length!==1||gcd(w,b).length!==1)return null;
  let F=[];
  for(let i=0;i<=10;i++){
   let g=[1],v=1;
   for(let j=0;j<=10;j++)if(j!==i){g=mul(g,[-j,1]);v=m(v*(i-j));}
   F=add(F,mx(g,inv(v)*resultantFixed(w,sub(a,mx(b,i)),10,6)));
  }
  if(F.length!==11||gcd(F,der(F)).length!==1)return null;
  assert.equal(resultantFixed(w,sub(a,mx(b,11)),10,6),m(F.reduceRight((t,x)=>m(t*11+x),0)));
  return {p,w,criticalValues:F};
 }
 function cubicCount(num,den,degrees=false){
  const f=sub(mx(A,den),mx(B,num));
  if(f.length!==7||gcd(f,der(f)).length!==1)return null;
  const z=[0,1],x1=power(z,p,f),x2=power(x1,p,f),x3=power(x2,p,f);
  const l=gcd(f,sub(x1,z)).length-1;
  const d3=gcd(f,sub(x3,z)).length-1;
  assert.equal((d3-l)%3,0);const c=(d3-l)/3;if(!degrees)return c;
  const d2=gcd(f,sub(x2,z)).length-1;assert.equal((d2-l)%2,0);
  return {one:l,two:(d2-l)/2,three:c};
 }
 return {m,certificate,cubicCount};
}
let morse,combined,byLambda=Array(menu.length).fill(null),rationalObstruction=Array(menu.length).fill(null);
for(let p=47;p<10000;p++)if(p%3===2&&prime(p)){
 const F=over(p);const report=menu.map(([u,v],j)=>{
  const d=F.cubicCount(u,v,true);
  if(d&&!rationalObstruction[j]&&d.three===0&&d.one<3&&!(d.one&&d.two))
   rationalObstruction[j]={p,...d};
  return d?.three??null;
 });
 report.forEach((k,j)=>{if(k===0&&byLambda[j]===null)byLambda[j]=p;});
 if(morse===undefined) morse=F.certificate()??undefined;
 if(!combined&&report.every(k=>k===0)) {
   const cert=F.certificate();
   if(cert)combined={p,report,cert};
 }
 if(combined&&rationalObstruction.every(Boolean))break;
}
assert.ok(morse);
assert.ok(combined);
assert.ok(byLambda.every(Boolean));
assert.ok(rationalObstruction.every(Boolean));
const hist=[];
for(const p of [503,1013,2003]){
 assert.ok(prime(p)&&p%3===2);
 const F=over(p);assert.ok(F.certificate());
 const h=[0,0,0];let excluded=0;
 for(let l=2;l<p;l++) {
   const k=F.cubicCount(l,1);if(k===null)excluded++;else h[k]++;
 }
 assert.equal(h.reduce((s,x)=>s+x,0)+excluded,p-2);
 hist.push({p,h,excluded,nonrationalTau:3*(h[1]+2*h[2])});
}
console.log(JSON.stringify({raw,actualGap:3402,scores,counts:scores.map(s=>r4.get(s)),A,B,morse,menu,combined,byLambda,rationalObstruction,hist}));

const gd=(a,b)=>b===0n?(a<0n?-a:a):gd(b,a%b);
const val=(n,p,cap)=>{let j=0;while(j<cap&&n%p===0n){n/=p;j++;}return j;};
function cubePart(g,ps){
 return ps.reduce((t,p)=>t*p**BigInt(3*Math.floor(val(g,p,100)/3)),1n);
}
let checks=0, nontrivialLengthShrink=0, criticalCusp=0;
for(let h5=1;h5<=8;h5++)for(let h7=1;h7<=7;h7++)
for(let e5=0;e5<=Math.ceil(h5/3);e5++)for(let e7=0;e7<=Math.ceil(h7/3);e7++){
 const D=5n**BigInt(h5)*7n**BigInt(h7),r=5n**BigInt(e5)*7n**BigInt(e7),g=gd(D,r**3n);
 const x=2n*r,y=3n*r,t=x**3n+y**3n, W=133n;
 const off=t-55n*D;
 assert.equal(off%g,0n); const Eff=D/cubePart(gd(D,off),[5n,7n]);
 assert.ok(Eff*g**3n<=D*r**6n);
 let opts=0n;
 for(let j=0n;j<W;j++)if((off+D*j)%r**3n===0n)opts++;
 assert.ok(opts<=1n+W*g/r**3n);
 if(g<r**3n)nontrivialLengthShrink++;
 if(Eff*g**3n===D*r**6n&&r>1n)criticalCusp++;
 for(const c of [-83n,3402n,D,off]) {
  const E2=D/cubePart(gd(D,off+c),[5n,7n]), Ec=D/cubePart(gd(D,c),[5n,7n]);
  assert.ok(Eff*E2>=Ec*(D/cubePart(D,[5n,7n])));
 }
 checks++;
}
assert.ok(nontrivialLengthShrink&&criticalCusp);
const sat=[];
for(const t of [1n,5n,7n,35n]){
 const scale=t**3n,d1=5n*(t%5n===0n?125n:1n),d2=7n*(t%7n===0n?343n:1n),D=d1*d2;
 const pairs=raw.map(([U,L])=>[U,L].map(B=>B.reduce((v,x)=>v+(t*BigInt(x))**3n,0n)));
 const vals=[pairs[2][1],pairs[3][1]];
 const c=pairs[0][0]-pairs[0][1];
 assert.ok(pairs.every(([u,l])=>u-l===c));
 const delta=vals[0]-vals[1],a=delta/d1+1n,b=delta/d2+1n,len=delta/D+1n;
 assert.equal(delta%D,0n);
 assert.equal((vals[1]+pairs[0][0])+d1*(a-1n),(vals[0]+pairs[0][0]));
 assert.equal((vals[1]+pairs[1][0])+d2*(b-1n),(vals[0]+pairs[1][0]));
 assert.equal(D/cubePart(gd(D,vals[1]),[5n,7n]),35n);
 assert.equal(D/cubePart(gd(D,vals[1]+c),[5n,7n]),35n);
 sat.push({d1,d2,D,a,b,len,c,scale});
}
console.log(JSON.stringify({checks,nontrivialLengthShrink,criticalCusp,sat},(_k,v)=>typeof v==='bigint'?v.toString():v));
