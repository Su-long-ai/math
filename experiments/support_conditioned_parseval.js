// node experiments/support_conditioned_parseval.js
"use strict";
function test(){
const assert=(v,msg)=>{if(!v)throw Error(msg)},P=x=>x*x*x,mod=(z,p)=>(z%p+p)%p;
const X=[1,3,7,8,10,13],Y=[2,4,5,6,9,12],n=X.length+Y.length;
const primes=[17,23,29,41];let ws=[],maxerr=0,rows=0,records=0;
for(const p of primes){
let xs=[],ys=[],seen=new Set();
for(const a of [...X,...Y]){const b=mod(P(a),p);if(seen.has(b))continue;seen.add(b);(X.includes(a)?xs:ys).push(a)}
let groups=new Map;for(const x of xs)for(const y of ys){let h=P(x)-P(y),g=mod(h,p);if(!groups.has(g))groups.set(g,[]);groups.get(g).push([x,y,h])}
let w=new Map;for(const [g,C]of groups){rows++;for(const [x,y,a]of C)for(const [z,s,b]of C){if(a===b)continue;assert(new Set([x,y,z,s]).size===4,"four true roots");assert(mod(a-b,p)===0,"native prime");w.set(a-b,(w.get(a-b)||0)+1/(n*n*C.length));records++;}}
let phase=0;for(let i=0;i<30;i++){
phase=i/1153;let lhs=0;for(const [t,mass] of w)lhs+=mass*Math.cos(2*Math.PI*t*phase);
let rhs=0;for(const C of groups.values()){let re=0,im=0,diag=0;for(const a of C){let v=2*Math.PI*a[2]*phase;re+=Math.cos(v);im+=Math.sin(v);for(const b of C)if(a[2]===b[2])diag++}rhs+=(re*re+im*im-diag)/(n*n*C.length);}
maxerr=Math.max(maxerr,Math.abs(lhs-rhs));}ws.push(w);}
let mean=new Map;for(const w of ws)for(const[t,m]of w)mean.set(t,(mean.get(t)||0)+m/ws.length);
let separate=0,combined=0,B=0;for(const w of ws)for(const v of w.values())separate+=v*v;
for(const[t,m]of mean){combined+=m*m;B=Math.max(B,ws.filter(w=>w.has(t)).length);}
assert(combined<=B*separate/ws.length**2+1e-12,"bounded prime overlap");
let N=16384,physical=0;for(let i=0;i<N;i++){let a=0;for(const[t,m]of mean)a+=m*Math.cos(2*Math.PI*t*i/N);physical+=a*a/N;}
assert([...mean.keys()].every(t=>Math.abs(t)<N/2),"alias-free Fourier grid");assert(Math.abs(physical-combined)<1e-10,"full Parseval");
const T=Array.from({length:10},(_,i)=>i),S=T.flatMap(x=>T.filter(y=>x!==y).map(y=>[x,y])),H=new Map;
for(const a of S)for(const b of S){let d=(a[0]-b[0])+','+(a[1]-b[1]);H.set(d,(H.get(d)||0)+1);}
let energy=[...H.values()].reduce((a,b)=>a+b*b,0);
assert(maxerr<1e-10&&B>=1&&energy>=S.length**4/H.size-1,"honest checks");
return {p:primes,physical_rows:rows,four_root_records:records,max_frequency_prime_overlap:B,pointwise_reconstruction_error:maxerr,independent_spectral_mass:separate,mean_spectral_mass:combined,union_difference_support:H.size,ordinary_union_energy:energy};}
if(typeof module!=="undefined"&&require.main===module)console.log(test());