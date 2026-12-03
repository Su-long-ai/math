"use strict";
// Arbitrary signed table on a true-support model: H misses a fixed fraction,
// each H has at most 10 multiplicative label vectors; extra additive labels are squares.
const r=23,l=11;
const dims=[r,l,l,r,r], strides=dims.map((_,i)=>dims.slice(i+1).reduce((a,b)=>a*b,1));
const N=dims.reduce((a,b)=>a*b,1),hSupport=16;
const data=new Float64Array(N);
const sq=x=>x*x%r,code=L=>L.reduce((s,x,i)=>s+x*strides[i],0);
let z=1941251;
function random(){z=(z*16807)%2147483647;return z/2147483647;}
for(let h=0;h<hSupport;h++){let seen=new Set;for(let a=0;a<10;a++){
 const u=(3*h+2*a)%l,v=(5*h+3*a+1)%l,s=sq(7*h+a),t=sq(h+3*a);
 seen.add(u+":"+v);
 data[code([h,u,v,s,t])]+=2*random()-1;
 }
 if(seen.size>10)throw Error("conditional raw support");
}
const norm=L=>L.reduce((s,x)=>s+x*x,0);
function center(L,axis){
 const step=strides[axis],d=dims[axis],box=d*step;
 const c=new Float64Array(N);
 for(let base=0;base<N;base+=box)for(let b=0;b<step;b++){
  let s=0;for(let j=0;j<d;j++)s+=L[base+b+j*step];
  for(let j=0;j<d;j++)c[base+b+j*step]=L[base+b+j*step]-s/d;
 }
 return c;
}
const order=[1,2,3,4,0],steps=[];
const min=[1-10/l,1-10/l,1-(r+1)/2/r,1-(r+1)/2/r,1-hSupport/r];
let v=data;
for(let a=0;a<order.length;a++){
 const w=center(v,order[a]),ratio=norm(w)/norm(v);if(ratio+1e-10<min[a])throw Error("projection lost too much support energy");
 v=w;steps.push([order[a],ratio,min[a]]);
}
console.log(JSON.stringify({steps,final:norm(v)/norm(data),product:min.reduce((a,b)=>a*b,1)}));

const alias=(()=>{

const M=(x,p)=>(x%p+p)%p;
const B=10,p=101,kap=-1;
const F=x=>x**3+kap*x;
const E=(x,y)=>x*x+x*y+y*y+kap;
const row=s=>[s+B*B,B*s-1,B*s+1,s-B*B];
const T=A=>F(A[0])+F(A[1])-F(A[2])-F(A[3]);
const J=A=>F(A[0])+F(A[1]);
const t=T(row(150));
const sq=(x,p)=>Number(BigInt(x)**2n%BigInt(p));
const primes=n=>{let a=Math.abs(n),L=[];for(let d=2;d*d<=a;d++)if(a%d===0){L.push(d);while(a%d===0)a/=d;}if(a>1)L.push(a);return L;};
const clean=(L,p)=>new Set(L.map(x=>sq(x,p))).size===L.length
 && new Set(L.map(x=>sq(F(x),p))).size===L.length;
function live(A,B,p){
 const f=x=>M(F(x),p), e=(x,y)=>M(E(x,y),p);
 function port(x,y,a,v){
 const j=M(x-y,p),q=M(a-v,p),h=M(j-q,p),r=M(a-x,p),s=M(v-y,p),G=M(f(x)-f(y),p),D=M(f(a)-f(v),p),U=M(f(a)-f(x),p),V=M(f(v)-f(y),p);
 return [j,q,h,r,s,G,D,M(G-D,p),U,V,M(j*j*e(a,v)-G*q,p),M(r*e(v,y)-s*e(a,x),p)].every(Boolean);
 }
 const [x,u,y,v]=A,[a,w,b,z]=B;
 return port(x,y,a,b)&&port(u,v,w,z)&&port(x,a,y,b)&&port(u,w,v,z);
}
function qmark(a,b){
 let h=J(a)-J(b); if(h%p===0||!live(a,b,p))return [];
 return primes(h).filter(q=>q>53&&q<5000&&q!==p&&t%q!==0&&clean(a.concat(b),q)&&live(a,b,q));
}

 const ES=[[0,1],[2,1],[2,3],[0,3]],P0=101,Q=[1093,3691,877,1229];
 const P=x=>x*x*x-x,mod=(x,m)=>(x%m+m)%m;
 const rs=[102n,117n,133n,679n],Rp=s=>[s+100n,10n*s-1n,10n*s+1n,s-100n];
 function rr(s,p){return Rp(s).map(x=>Number(mod(x,BigInt(p))));}
 let r0;
 for(let r=23;r<3000;r+=11){
   if(r===P0||Q.includes(r)||primes(r).length!==1||primes(r)[0]!==r)continue;
   let A=rr(rs[0],r);
   if([1,3].every(j=>clean(A.concat(rr(rs[j],r)),r)&&live(A,rr(rs[j],r),r))){r0=r;break;}
 }
 if(!r0)throw Error("no genuine independent prime with live two targets");
 let n=0n,step=1n;
 const ms=[P0,Q[1],Q[2],r0].map(BigInt),targets=ms.map((p,i)=>mod(i===3?rs[0]:rs[2],p));
 for(let z=0;z<ms.length;z++){while(n%ms[z]!==targets[z])n+=step;step*=ms[z];}
 rs[2]=n>100n?n:n+step;
 if(rs[0]===rs[2]||rr(rs[0],r0).some((v,i)=>v!==rr(rs[2],r0)[i]))throw Error("failed true slotwise alias");
 let W=rs.map(Rp),U=W.map(A=>P(A[0])+P(A[1]));
 if(new Set(W.flat()).size!==16||!W.every((A,i)=>U[i]-P(A[2])-P(A[3])===1999800n))throw Error("false exact physical roots or level");
 if(!clean(rs.flatMap(x=>rr(x,P0)),P0))throw Error("bad fixed native p");
 for(let e=0;e<4;e++){
  const [i,j]=ES[e],h=U[i]-U[j],q=Q[e];
  if(!h||h%BigInt(q)||h%BigInt(P0)===0n||1999800%q===0||!clean(rr(rs[i],q).concat(rr(rs[j],q)),q)
   ||!live(rr(rs[i],q),rr(rs[j],q),q)||!live(rr(rs[i],P0),rr(rs[j],P0),P0))throw Error("lost genuine old marks");
 }
 return {r0,sourceAlias:rr(rs[0],r0),S:rs.map(String),q:Q,roots:W.map(a=>a.map(String))};
})();
console.log(JSON.stringify({alias}));

const exactAmbient=(()=>{
 const rr=23, frequencies=[7,11,19],m=x=>(x%rr+rr)%rr;
 const cubes=new Map;for(let x=0;x<rr;x++)cubes.set(m(x*x*x),x);
 if(cubes.size!==rr)throw Error("cubic is not bijective");
 for(let a=0;a<rr;a++)for(let b=0;b<rr;b++)for(let c=0;c<rr;c++){
  const d=cubes.get(m(a*a*a+b*b*b-c*c*c-5));
  if(m(a*a*a+b*b*b-c*c*c-d*d*d)!==5)throw Error("wrong fixed residue level");
 }
 let checks=0,maxOff=0;
 for(const z of frequencies)for(let x=0;x<rr;x++)for(let y=0;y<rr;y++){
  let re=0,im=0;
  for(let a=0;a<rr;a++){
   const ph=2*Math.PI*m(z*((x-a)**2-(y-a)**2))/rr;
   re+=Math.cos(ph);im+=Math.sin(ph);
  }
  if(x===y){if(Math.abs(re-rr)+Math.abs(im)>1e-9)throw Error("lost diagonal");}
  else{maxOff=Math.max(maxOff,Math.hypot(re,im));if(maxOff>1e-9)throw Error("off-diagonal chirp Gram");}
  checks++;
 }
 return {r:rr,types:rr**3,checks,maxOff,exactTrace:"1/"+(rr**3)};
})();
console.log(JSON.stringify({exactAmbient}));
