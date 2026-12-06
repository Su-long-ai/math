
const assert=require("node:assert/strict");
const mod=(x,p)=>(x%p+p)%p,gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
const f=(x,k)=>x**3n+k*x,Q=(x,y,k)=>x*x+x*y+y*y+k;
const D=(x,y,X,Y,k)=>(X-x)*Q(y,Y,k)-(Y-y)*Q(x,X,k), N=(x,y,X,Y,k)=>(x-y)*Q(X,Y,k)-(X-Y)*Q(x,y,k);
const level=([x,y,u,v],k)=>f(x,k)-f(y,k)-f(u,k)+f(v,k);
const add=(a,k,v)=>a.set(k,(a.get(k)||0n)+v);
function phase(x,X,p,k){
  const a=mod(X-x,p);assert(a!==0n);
  for(let j=1n;j<p;j++)if(a*j%p===1n)return mod(j*Q(x,X,k),p);
  throw new Error("not prime");
}
function C(A,w,p,q,k){
 const colors=new Map(), ret=new Map();
 for(const x of A)for(const X of A)if(mod(X-x,p)===0n&&mod(X-x,q)!==0n){
  let c=phase(x,X,q,k),d=f(x,k)-f(X,k);
  if(!colors.has(c))colors.set(c,new Map());
  add(colors.get(c),d,w.get(x)*w.get(X));
 }
 for(const B of colors.values())for(const [a,wa]of B)for(const [b,wb]of B)add(ret,a-b,wa*wb);
 return ret;
}
const fixtures=[
 {E:[2,6,5,19],F:[1,16,3,22],k:0,p:1,q:229,r:11},
 {E:[2,4,10,3],F:[1,17,6,16],k:1,p:1,q:239,r:11},
 {E:[2,3,6,10],F:[1,15,14,19],k:-2,p:1,q:337,r:7},
 {E:[6,12,13,19],F:[1,22,3,24],k:0,p:5,q:163,r:13},
 {E:[13,10,23,20],F:[2,32,1,31],k:0,p:11,q:307,r:43},
];
for(let F0 of fixtures){
 let [E,F]=[F0.E.map(BigInt),F0.F.map(BigInt)],{k,p,q,r}=Object.fromEntries(Object.entries(F0).filter(([j])=>j!=="E"&&j!=="F").map(([j,n])=>[j,BigInt(n)]));
 const A=[...E,...F],w=new Map(A.map((x,i)=>[x,1n+BigInt(i%3)]));
 assert.equal(new Set(A).size,8);assert.equal(level(E,k),level(F,k));assert(level(E,k)!==0n);
 assert(E.every((x,i)=>mod(x-F[i],p)===0n));
 if(p>1n) assert(E.every((x,i)=>mod(x,p)!==0n&&mod(x-F[i],p*p)!==0n));
 for(const [q0,i] of [[q,0],[r,2]]){
   let x=E[i],y=E[i+1],X=F[i],Y=F[i+1],d=D(x,y,X,Y,k);
   assert(d!==0n&&d%q0===0n);
   assert(Q(x,X,k)%q0!==0n&&Q(y,Y,k)%q0!==0n&&N(x,y,X,Y,k)%q0!==0n);
   assert.equal(phase(x,X,q0,k),phase(y,Y,q0,k));
 }
 const B=C(A,w,p,q,k),G=C(A,w,p,r,k);let psd=0n;
 for(const [d,c]of B)psd+=c*(G.get(d)||0n);
 const lev=new Map();for(const x of A)for(const y of A)for(const u of A)for(const v of A){
   const R=[x,y,u,v],t=level(R,k);
   if(!lev.has(t))lev.set(t,[]);lev.get(t).push(R);
 }
 let raw=0n,privateHits=0;
 for(const set of lev.values())for(const X of set)for(const Y of set) {
   if(!X.every((x,i)=>mod(x-Y[i],p)===0n))continue;
   if([0,1].some(i=>mod(X[i]-Y[i],q)===0n)||[2,3].some(i=>mod(X[i]-Y[i],r)===0n))continue;
   if(phase(X[0],Y[0],q,k)!==phase(X[1],Y[1],q,k)||phase(X[2],Y[2],r,k)!==phase(X[3],Y[3],r,k))continue;
   raw += [...X,...Y].reduce((a,x)=>a*w.get(x),1n);
   if(new Set([...X,...Y]).size===8)privateHits++;
 }
 assert.equal(raw,psd);assert(privateHits>0);
 console.log("k="+k+" p="+p+" q="+q+" r="+r+" exact PSD "+raw+"; private hits "+privateHits);
}
let fixedLag=0,sameChord=0;
for(const k of [0n,1n,-2n])for(let x=1n;x<=14n;x++)for(let y=1n;y<=14n;y++)
for(let X=1n;X<=14n;X++)for(let Y=1n;Y<=14n;Y++){
 const a=X-x,b=Y-y;if(!a||!b||D(x,y,X,Y,k))continue;
 const h=gcd(a,b),A=a/h,B=b/h,d=f(X,k)-f(x,k)-f(Y,k)+f(y,k);
 assert.equal(Q(x,X,k)%A,0n);const m=Q(x,X,k)/A;
 assert.equal(d,m*h*(A-B)*(A+B));
 if(d===0n){assert(x===y&&X===Y);sameChord++;}else {assert(m!==0n&&d%m===0n&&d%h===0n&&d%(A-B)===0n&&d%(A+B)===0n);fixedLag++;}
}
assert(fixedLag>0&&sameChord>0);console.log({fixedLag,sameChord});

const kk=1n,E=[2n,3n,20n,8n],Fa=[1n,12n,18n,4n],Fb=[1n,13n,23n,19n],A0=[...new Set([...E,...Fa,...Fb])],Ap0=[...A0,7n,138n,9n,158n];
for(const [F,q,removed] of [[Fa,131n,[7n,138n]],[Fb,149n,[9n,158n]]]){
 const A=Ap0.filter((x,i)=>Ap0.every((y,j)=>i===j || (mod(x-y,q)!==0n&&mod(f(x,kk)-f(y,kk),q)!==0n&&mod(f(x,kk)+f(y,kk),q)!==0n)));
 assert(A0.every(z=>A.includes(z)));assert(removed.every(z=>!A.includes(z)));
 const [X,Y]=F;
 assert.equal(level(E,kk),level(F,kk));assert.equal(mod(D(E[0],E[1],X,Y,kk),q),0n);
 assert(N(E[0],E[1],X,Y,kk)%q!==0n);
 const opts=A.filter(y=>mod(D(E[0],E[1],X,y,kk),q)===0n);
 assert(opts.length<=2&&opts.includes(Y));
 assert.equal(X,1n);console.log("Same original five-prefix, unshifted q="+q+" predicts Y from "+opts.map(String).join(","));
}
