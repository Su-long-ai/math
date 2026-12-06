"use strict";
const assert=(x,msg)=>{if(!x)throw Error(msg)};
const Q=(x,y)=>x*x+x*y+y*y;
const mod=(x,p)=>(x%p+p)%p;
function pow(x,j,p){let v=1n;x=mod(x,p);for(;j;j>>=1n,x=x*x%p)if(j&1n)v=v*x%p;return v}
function mul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function add(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n))}
function scl(a,z){return a.map(a=>a*z)}
function evalp(a,x){return a.reduceRight((z,a)=>z*x+a,0n)}
function detr(a){if(!a.length)return 1n;return a[0].reduce((z,c,i)=>z+(!c?0n:(i%2?-c:c)*detr(a.slice(1).map(b=>b.filter((_,j)=>j!==i)))),0n)}
function res(a,b){
 const m=a.length-1,n=b.length-1;
 return detr([...Array(n).keys()].map(i=>[...Array(i).fill(0n),...a,...Array(n-1-i).fill(0n)])
   .concat([...Array(m).keys()].map(i=>[...Array(i).fill(0n),...b,...Array(m-1-i).fill(0n)])));
}
function polys(x,y,X,k){
 const a=x-X,r=y-x,c=(Q(x,y)+k)**2n-k*r*r;
 const N=[a*a+a*y+y*y,-a-2n*y,1n];
 const A=add(scl(N,r*r),[-4n*c]);
 const TF=add(mul(add(N,[4n*k]),[X*X,-2n*X,1n]),scl(mul([X*X+k,X,1n],[X*X+k,X,1n]),-4n));
 return {N,A,TF,r,c};
}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
let rows=0, factors=0, exclusions=0;
for(const k of [-4n,0n,1n,9n])for(let x=1n;x<=8n;x++)for(let y=1n;y<=8n;y++){
 if(x===y)continue;
 let bad=0;
 for(let X=1n;X<=30n;X++){
  const {N,A,TF,r,c}=polys(x,y,X,k);
  if(!c)continue;
  const Rn=res(N,TF),Ra=res(A,TF);
  if(!Rn||!Ra){bad++;continue}
  for(let Y=1n;Y<=20n;Y++){
   if(Y===X)continue;
   const nv=evalp(N,Y),av=evalp(A,Y),tv=evalp(TF,Y);
   assert(Rn%gcd(nv,tv)===0n && Ra%gcd(av,tv)===0n,"resultant common factor");
   assert(tv===(nv+4n*k)*(Y-X)**2n-4n*(Q(X,Y)+k)**2n);
   assert(av===nv*r*r-4n*c);rows++; factors+=2;
  }
 }
 assert(bad<=32,"bounded head exceptions");exclusions+=bad;
}
const E=[61795321n,59273063n,30267096n,1114829n];
const F=[96567969745n,96565641263n,4023616896n,1308605n];
const q=5693n,D=39097n;
const t=(a)=>a[0]**3n-a[1]**3n-a[2]**3n+a[3]**3n;
assert(t(E)===t(F)&&t(E)%D===0n);
const [x,y]=E,[X,Y]=F,k=mod(Q(x,y)*pow(y-x,q-2n,q),q);
assert(mod(Q(X,Y)*pow(Y-X,q-2n,q),q)===k);
assert(mod(x+y,q)!==0n && mod(X+Y,q)!==0n && mod(x+y+X+Y,q)!==0n,"both upper signs genuinely different from reflection");
const {N,A,TF,r,c}=polys(x,y,X,0n);
const nv=evalp(N,Y),av=evalp(A,Y),tv=evalp(TF,Y);
const test=(a)=>pow(a,(q-1n)/2n,q);
assert(test(-3n*nv*av)===1n&&test(-3n*nv*tv)===1n&&test(av*tv)===1n);
const det=(x+k)*(Y-k)-(y-k)*(X+k);
assert(mod((-3n*nv*av)*pow(r,q-2n,q)**2n-9n*det*det,q)===0n);
assert(mod((-3n*nv*tv)*pow(Y-X,q-2n,q)**2n-9n*det*det,q)===0n);
assert(res(N,TF)!==0n&&res(A,TF)!==0n);
console.log("PASS",rows,"integer pair tests;",factors,"resultant divisibilities;",exclusions,"exceptional-head tests; private true q,D,k and signs:",String(q),String(D),String(k),[test(-3n*nv*av),test(-3n*nv*tv),test(av*tv)].map(String).join(","));
