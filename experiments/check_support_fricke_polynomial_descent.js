(function(){
function trim(a){while(a.length>1&&a.at(-1)===0n)a.pop();return a}
function add(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n)))}
function sc(a,t){return trim(a.map(e=>e*t))}
function mul(a,b){const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return trim(c)}
function cube(a){return mul(a,mul(a,a))}
function ep(a,z){return a.reduceRight((s,e)=>s*z+e,0n)}
function eq(a,b,msg){if(String(a)!==String(b))throw Error(msg+': '+a+' != '+b)}
const H=2n, h=4n;
function rootp([x,S,T]) {return [add(add(x,[1n]),add(S,T)),add(add(x,[1n]),sc(add(S,T),-1n)),
add(add(x,[-1n]),add(S,sc(T,-1n))),add(add(x,[-1n]),sc(add(S,sc(T,-1n)),-1n))]}
function move(z,j){const [u,v]=z.filter((_,i)=>i!==j);const out=z.map(x=>x.slice());out[j]=add(sc(mul(u,v),-2n),sc(z[j],-1n));return out}
let profiles=0,descents=0,positive_checks=0;
for(const q of [0n,1n,3n,8n])for(const k of [-7n,0n,5n]){
 const K=1n+q*q,t=2n*k*H+2n*H**3n+6n*(H**3n*q*q/4n);
 const f=(p)=>add(cube(p),sc(p,k)),start=[[1n],[0n,1n],[q,-1n]];
 function walk(z,d){
   const [x,S,T]=z,p=rootp(z),f0=mul(x,x),f1=mul(S,S),f2=mul(T,T),mix=sc(mul(x,mul(S,T)),2n);
   eq(add(add(f0,f1),add(f2,mix)),[K],"Fricke polynomial identity");
   eq(p.reduce((a,u,i)=>add(a,sc(u,i<2?1n:-1n)),[0n]),[h],"ordinary defect");
   eq(p.reduce((a,u,i)=>add(a,sc(f(u),i<2?1n:-1n)),[0n]),[t],"literal score");
   eq(h*(4n*t-h**3n-4n*k*h),12n*H**4n*q*q,"literal norm label");
   let ds=z.map((u,i)=>[u.length-1,i]).sort((a,b)=>a[0]-b[0]);
   if(ds[0][0]>0){eq(ds[2][0],ds[0][0]+ds[1][0],"max degree");eq(move(z,ds[2][1])[ds[2][1]].length-1,ds[1][0]-ds[0][0],"descent degree");descents++}
   for(const v0 of [6n,9n]){const [X,u,v,w]=p.map(a=>ep(a,v0));if([X,u,v,w].some(a=>a<=0n)||new Set([X,u,v,w]).size!==4)continue;
      let ff=x=>x**3n+k*x;eq(ff(X)-ff(X-h)-t,-3n*(v+w)*(u-v)*(u-w),"three actual factors");positive_checks++}
   profiles++;
   if(d>0)for(let j=0;j<3;j++)walk(move(z,j),d-1);
 }
 walk(start,4);
}
const P=rootp(move([[1n],[0n,1n],[3n,-1n]],0)),A=P.map(a=>ep(a,6n)),B=P.map(a=>ep(a,9n));
eq(A,[39n,33n,43n,25n],"first physical block");
eq(B,[111n,105n,121n,91n],"second physical block");
eq(new Set([...A,...B]).size,8,"eight actual physical roots");
for(const v of [A,B])eq(v[0]**3n+v[1]**3n-v[2]**3n-v[3]**3n,124n,"nonzero pure score");

function abs(a){return a<0n?-a:a}
function gcd(a,b){return b===0n?abs(a):gcd(b,a%b)}
function R(n,d=1n){if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]}
function ap(a,b){return R(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function mp(a,b){return R(a[0]*b[0],a[1]*b[1])}
function sm(a,k){return R(a[0]*k,a[1])}
function lc(a,b){return a/gcd(a,b)*b}
function pole(a,p){if(!a[0])return -Infinity;let n=a[0],d=a[1],v=0;while(n%p===0n){n/=p;v--}while(d%p===0n){d/=p;v++}return v}
let rational_evaluations=0,padic_checks=0;
function phys([x,s,t]){
 const v=ap(s,t),w=ap(s,sm(t,-1n)),p=[ap(ap(x,R(1n)),v),ap(ap(x,R(1n)),sm(v,-1n)),ap(ap(x,R(-1n)),w),ap(ap(x,R(-1n)),sm(w,-1n))].map(a=>R(a[0],4n*a[1]));
 const h0=p.reduce((x,a)=>lc(x,a[1]),1n);return [h0,p.map(a=>(h0/a[1])*a[0])];
}
for(const q of [R(1n,2n),R(1n,3n),R(2n,5n),R(3n,7n),R(11n,30n)])for(const s of [R(1n,2n),R(5n),R(11n,3n)]){
 const start=[R(1n),s,ap(q,sm(s,-1n))];
 function walk(z,d){
   for(const p of [2n,3n,5n,7n]){const Q=pole(q,p);if(Q>0){if(Math.max(...z.map(a=>pole(a,p)))<Q)throw Error("Vieta valuation barrier");padic_checks++}}
   const [h0,vals]=phys(z);
   for(const k of [-7n,0n,5n]){
     const t0=vals.reduce((a,u,i)=>a+(i<2?1n:-1n)*(u**3n+k*u),0n);
     eq((4n*t0)%h0,0n,"integer actual divisibility");
   }
   rational_evaluations++;
   if(d>0)for(let j=0;j<3;j++){const rest=z.filter((_,i)=>i!==j),w=z.slice();w[j]=ap(sm(mp(...rest),-2n),sm(z[j],-1n));walk(w,d-1)}
 }
 walk(start,4);
}
const blocked=[58n,106n,86n,15n], hbar=63n, tbar=746697n,Lbar=2736741n;
eq(blocked.reduce((a,u,i)=>a+(i<2?1n:-1n)*u**3n,0n),tbar,"class-only fixture score");
eq(4n*tbar-hbar**3n,Lbar,"class-only fixture L");
eq(hbar*Lbar,3n*7581n**2n,"class-only fixture squareclass");
eq((4n*tbar)%hbar,21n,"class-only fixture not divisible");
eq(R(2n*7581n,hbar**2n),R(722n,189n),"class-only fixture q");
eq([R(265n,63n),R(23n,63n),R(-119n,63n)].map(a=>pole(a,3n)),[2,2,2],"balanced prime-three poles");
eq(pole(R(722n,189n),3n),3,"strict q pole");

let isolated_words=0;
for(const item of [
 {z:[R(265n,63n),R(23n,63n),R(-119n,63n)],p:3n,k:R(3n*189n**2n+3n*722n**2n,3n*189n**2n),twoQ:6},
 {z:[R(17n,5n),R(-11n,5n),R(-7n,5n)],p:5n,k:R(14739n,375n),twoQ:3}
]){
 const [x,y,z]=item.z;
 eq(ap(ap(mp(x,x),mp(y,y)),ap(mp(z,z),sm(mp(x,mp(y,z)),2n))),item.k,"isolated literal Fricke value");
 eq(pole(item.k,item.p),item.twoQ,"actual pole of K");
 function branch(v,last,prev,n){
  if(!n)return;
  for(let i=0;i<3;i++)if(i!==last){
   const rest=v.filter((_,j)=>i!==j),w=v.slice();w[i]=ap(sm(mp(...rest),-2n),sm(v[i],-1n));
   const h=pole(w[i],item.p);
   if(h<=prev||2*h<=item.twoQ||Math.max(...w.map(a=>pole(a,item.p)))!==h)throw Error("isolation failed");
   isolated_words++;branch(w,i,h,n-1);
  }
 }
 branch(item.z,-1,Math.max(...item.z.map(a=>pole(a,item.p))),6);
}
const result={profiles,descents,positive_checks,rational_evaluations,padic_checks,isolated_words,actual_roots:[...A,...B].map(Number),t:124,h:4,physical_signed_squareclass:3,balanced_block:blocked.map(Number)};
if(typeof console!=="undefined")console.log(result);return result;
})()
