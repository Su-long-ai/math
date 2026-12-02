// node experiments/support_multimark_conditioning.js
"use strict";
function test() {
 const P=x=>x*x*x,mod=(x,p)=>(x%p+p)%p,assert=(v,s)=>{if(!v)throw Error(s)};
 const X=Array.from({length:30},(_,i)=>2*i+1),Y=Array.from({length:30},(_,i)=>2*i+2),n=X.length+Y.length;
 const groups=[["composite",11,17],["composite",11,23],["composite",17,23],["physical",47,3],["physical",41,3],["physical",41,5]];
 const spec=[];
 function smooth(a,b,p){
  const [x,y,h]=a,[z,w,h2]=b,vals=[x,y,z,w]; if(mod(h,p)===0 || new Set(vals.map(x=>mod(P(x),p))).size<4||new Set(vals.map(x=>mod(3*x*x,p))).size<4)return false;
  // For X^3-Y^3=g, characteristic >3, only g=0 is projectively singular.
  return [x-y-z+w,x+y-z-w,x*x-y*y-z*z+w*w,(x-y)*(z-w)*((z+w)-(x+y))].every(v=>mod(v,p)!==0)&&mod(h-h2,p)===0;
 }
 for(const [mode,p,q] of groups){
  const h0=mode==="composite"?p*q:p,A=[...X,...Y],seen=new Set,dup=new Set;
  for(const u of A){let c=mod(P(u),h0);if(seen.has(c))dup.add(c);seen.add(c)}
  // Take one representative per score residue. In the physical example p<|A|;
  // choosing a representative rather than deleting both copies avoids an empty finite fixture.
  const keep=new Set;seen.clear();for(const u of A.slice().sort((x,y)=>x-y)){const a=mod(P(u),h0);if(!seen.has(a)){seen.add(a);keep.add(u)}}
  const rows=new Map;for(const x of X.filter(x=>keep.has(x)))for(const y of Y.filter(y=>keep.has(y))){const h=P(x)-P(y);let k=mode==="composite"?String(mod(h,h0)):[mod(h,p),mod(x,q),mod(y,q)].join(":");if(!rows.has(k))rows.set(k,[]);rows.get(k).push([x,y,h]);}
  let raw=0,pass=0,weights=new Map(),maxErr=0,first=null,byR=new Map;
  for(const [k,C]of rows){const R=2**Math.floor(Math.log2(C.length));for(const a of C)for(const b of C){const t=a[2]-b[2];if(t===0)continue;raw++;
   assert(t%(p*q)===0,"two prime divisors");if(mode==="physical")assert((a[0]-b[0])%q===0&&(a[1]-b[1])%q===0,"actual matched root gaps");
   const good=smooth(a,b,p)&&(mode==="physical"||smooth(a,b,q));if(!good)continue;pass++;if(!first)first=[a.slice(0,2),b.slice(0,2),t,k];
   const v=1/(n*n*C.length);weights.set(t,(weights.get(t)||0)+v);byR.set(R,(byR.get(R)||0)+v);
  }}
  const bins=mode==="composite"?p*q:p*q*q;for(const [r,v]of byR)assert(v<=2*bins*r/(n*n)+1e-15,"real row-mass cap");
  for(const [t,v]of weights)assert(Math.abs(v-weights.get(-t))<1e-12,"symmetric cleanup");
  for(const alpha of [0,1/9901,1/127,0.12767,0.73]){let rawSigned=0;
   for(const C of rows.values()){let re=0,im=0,removed=0;for(const a of C){let th=2*Math.PI*alpha*a[2];re+=Math.cos(th);im+=Math.sin(th);for(const b of C){if(a[2]===b[2]||!smooth(a,b,p)||(mode==="composite"&&!smooth(a,b,q)))removed+=Math.cos(2*Math.PI*alpha*(a[2]-b[2]));}}rawSigned+=(re*re+im*im-removed)/(n*n*C.length);}
   let direct=0;for(const [t,v] of weights)direct+=v*Math.cos(2*Math.PI*t*alpha);
   maxErr=Math.max(maxErr,Math.abs(rawSigned-direct));}
  assert(pass>0&&maxErr<1e-10,"nonempty real spectrum and exact row normalization");
  spec.push({mode,p,q,working_rows:rows.size,raw,pass,first,pointwise_err:maxErr,weights});
 }
 for(const mode of ["physical","composite"]){const sets=spec.filter(s=>s.mode===mode);let sum=new Map,over=new Map,ind=0;
 for(const s of sets)for(const [t,v]of s.weights){sum.set(t,(sum.get(t)||0)+v);over.set(t,(over.get(t)||0)+1);ind+=v*v;}
 let L2=0;for(const s of sum.values())L2+=s*s;
 assert(L2<=Math.max(...over.values())*ind+1e-12,"bounded label overlap");
 }
 return spec.map(({weights,...x})=>x);
}
if(typeof module!=="undefined"&&require.main===module)console.log(test());