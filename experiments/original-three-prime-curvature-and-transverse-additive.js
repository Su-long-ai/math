// Exact finite checks of the transverse curvature-bin rational graphs.
// Node.js, no dependencies. Finite field checks verify identities, not asymptotics.
'use strict';
const assert=(v,s)=>{if(!v)throw Error(s)};
let phi=0,exceptional=0,zero=0,witness=null;
for(const p of [7,11,13,17,19,23,29,31]) {
 const m=x=>(x%p+p)%p, inv=a=>{let b=1;for(let i=0;i<p-2;i++)b=m(b*a);return b}, div=(a,b)=>m(a*inv(m(b)));
 const graphs=new Map();
 for(let j=1;j<p;++j) for(let k=1;k<p;++k) for(let v=1;v<p;++v){
   const special=m(v-2*j*j)===0;
   // normalized lists: denominator monic; numerator gives k at j, or its slope in general.
   const code=special?[1,m(2*j),m(k*j)]:[2,j,m(-v),m(k*j),m(k*(j*j-v))];
   const key=code.join(':'); assert(!graphs.has(key),'ambiguous row'); graphs.set(key,true);
   for(let r=1;r<p;++r){
    if(m(r-j)===0||m(r+j)===0)continue;
    const den=m(r*(r+j)-v), num=m(k*(j*(r+j)-v));
    if(!den){assert(num!==0,'unremoved common zero');continue}
    const s=div(num,den);
    if(s===k||s===0)continue;
    assert(div((j+r)*(j*k-r*s),k-s)===v,'rational graph');
    if(special){assert(m(r+2*j)!==0 && div(k*j,r+2*j)===s,'once-cancelled graph');exceptional++}
    phi++;
   }
 }
 for(let j=1;j<p;j++)for(let k=1;k<p;k++)for(let r=1;r<p;r++) {
   if(m(r+j)===0||r===j)continue;
   const s=div(j*k,r); if(s===k||s===0)continue;
   assert(div((j+r)*(j*k-r*s),k-s)===0,'product principal');zero++;
 }
}
const upper=[[249,34],[54,52],[36,369],[327,465]], p=14813;
const m=x=>(x%p+p)%p, inv=a=>{let t=1,v=m(a),k=p-2;while(k){if(k%2)t=m(t*v);v=m(v*v);k=Math.floor(k/2)}return t}, div=(a,b)=>m(m(a)*inv(b));
const gap=([a,b])=>a-b, score=([a,b])=>a**3-b**3;
const [j,k,r,s]=upper.map(gap),[G,I,H,J]=upper.map(score), h=div(G,m(j*j));
assert(h===div(H,m(r*r)) && G-I===H-J,'true rational bank fixture');
assert(m(j-r)&&m(k-s)&&m(j+r)&&m(j*k-r*s),'live simple branch');
const horizontal=m(m(G-H)*m(div(r,j-r)+div(k,k-s)));
assert(horizontal===m(h*div(m(j+r)*m(j*k-r*s),k-s)),'true additive reduction');
witness={p,h,Hhor:horizontal,W:div(horizontal,h)};
console.log(JSON.stringify({phi,exceptional,zero,witness}));