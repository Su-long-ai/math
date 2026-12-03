"use strict";
const assert=(x,s)=>{if(!x)throw Error(s)},mod=(x,m)=>(x%m+m)%m;
const prime=x=>{for(let y=2;y*y<=x;y++)if(x%y===0)return false;return x>1};
const X=180,A=Array.from({length:X+1},(_,i)=>i+X).filter((x,i)=>i%4===0||x%23===1||x%23===22);
const P=x=>x*x*x-3*x+5,P1=x=>3*x*x-3, Q=x=>(2*x-3)**3,Q1=x=>6*(2*x-3)**2;
let classes=0,lifts=0,crt=0,same=0;
for(const [F,F1,e] of [[P,P1,2],[Q,Q1,3]]){
 for(let p=14;p<=360;p++)if(prime(p)){
  const pe=p**e,roots=new Map(),simple=new Map();
  for(const x of A)if(F1(x)%p===0){const r=x%p,s=mod(F(x),pe);
   assert(!roots.has(r)||roots.get(r)===s,"exact stationary score congruence");
   roots.set(r,s);classes++;
  }else{
   const u=mod(F(x),pe),v=(simple.get(u)||0)+1;simple.set(u,v);
   assert(v<=3&&pe>X,"only finite literal nonstationary lift");
   lifts++;
  }
  assert(roots.size<=2,"actual critical residues");
 }
 const pp=[181,191,193,197,199,211];
 for(const p of pp)for(const q of pp)if(p<q){
  const a=p**e,b=q**e,max=4*Math.max(Math.abs(F(X)),Math.abs(F(2*X)));
  if(a*b<=2*max)continue;
  const Pp=[],Pq=[];
  for(let x=X;x<=2*X;x++){
    if(F1(x)%p===0)Pp.push(x);
    if(F1(x)%q===0)Pq.push(x);
  }
  const states=new Map();
  for(const x of Pp)for(const y of Pp)for(const z of Pq)for(const w of Pq)
   for(const s of [-1,1])for(const t of [-1,1]){
     const U=F(x)+s*F(y),V=F(z)+t*F(w),key=[U+V,mod(U,a),mod(V,b)].join(":");
     assert(!states.has(key)||states.get(key)===U,"strict pair CRT recovers literal subtotal");
     states.set(key,U);crt++;
   }
 }
 for(const p of [17,23,47,71]){
  const r=1,ff=j=>F(r+p*j);
  for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++)for(let c=-6;c<=6;c++){
   const d=a+b-c,AA=e===2?p**3:8*p**3,BB=e===2?3*r*p*p:(24*r-36)*p*p;
   assert(ff(a)+ff(b)-ff(c)-ff(d)===(3*AA*(a+b)+2*BB)*(a-c)*(a-d),"coefficient-height HW exact factor");
   same++;
  }
 }
}
const map=new Map();
let real=null,rectangles=0;
for(let a=0;a<A.length;a++)for(let b=a+1;b<A.length;b++)for(let c=b+1;c<A.length;c++)for(let d=c+1;d<A.length;d++){
 const v=[A[a],A[b],A[c],A[d]],S=v.reduce((s,x)=>s+P(x),0),data=map.get(S);
 if(!data){map.set(S,v);continue;}
 if(!data.every(x=>!v.includes(x)))continue;
 rectangles++;
 const raw=v.concat(data);
 if(!real&&raw.filter(x=>P1(x)%23===0).length>=3&&raw.some(x=>x%23===1)&&raw.some(x=>x%23===22)
    &&raw.some(x=>P1(x)%23!==0))real={left:v,right:data,score:S};
}
assert(real,"genuine same scalar collision with both critical branches and outside slot");
console.log(JSON.stringify({classes,lifts,crt,same,rectangles,real}));
