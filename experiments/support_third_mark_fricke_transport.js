'use strict';
// One record from the original 43-root, two-colour true chart. No generated intermediate is asserted physical.
const check=(b,w)=>{if(!b)throw Error(w)},f=x=>x**3+x,mod=(x,r)=>(x%r+r)%r;
const r=13,p=443,q=5581,aa=[77,53,83,1],bb=[13,38,18,26],old=[f(77)-f(83),f(1)-f(53),f(13)-f(18),f(26)-f(38)],t=old[0]-old[1],u=old[0]-old[2];
check(t===old[2]-old[3]&&t%p===0&&u%q===0&&t%q&&u%p&&new Set([...aa,...bb]).size===8,'original');
const h=([a,b,c,d])=>a+b-c-d,nu=([a,b,c,d])=>[a+b+c+d,a-b+c-d,a-b-c+d],K=(h)=>[3*h**3+4*(4*t-h**3-4*h),3*h**3],tr=B=>{let j=Array.from({length:r},(_,i)=>i).find(i=>mod(i*h(B),r)===1);return nu(B).map(n=>mod(-2*n*j,r))},k=([x,y,z])=>mod(x*x+y*y+z*z-x*y*z,r),key=x=>x.join(',');
const A=tr(aa),B=tr(bb);check(h(aa)===46&&h(bb)===7&&(h(aa)-h(bb))%r===0&&key(A)==='2,5,11'&&key(B)==='10,2,3','actual traces');const [n1,d1]=K(h(aa)),[n2,d2]=K(h(bb));check(BigInt(n1)*BigInt(d2)!==BigInt(n2)*BigInt(d1)&&k(A)===k(B)&&k(A)!==4,'levels local/not rational');
function next(v){let z=[];for(let i=0;i<3;i++){let w=v.slice();w[i]=mod(v[(i+1)%3]*v[(i+2)%3]-v[i],r);z.push(w)}z.push([v[1],v[0],v[2]],[v[0],v[2],v[1]]);return z}
let qq=[A],seen=new Map([[key(A),0]]);for(let i=0;i<qq.length;i++){let v=qq[i],d=seen.get(key(v));for(let w of next(v)){check(k(w)===k(A),'Vieta invariant');if(!seen.has(key(w))){seen.set(key(w),d+1);qq.push(w)}}}
check(seen.has(key(B)),'connected');const dist=seen.get(key(B));check(dist>0,'not same point');console.log(JSON.stringify({t,u,p,q,r,h:[h(aa),h(bb)],start:A,end:B,commutatorTrace:mod(k(A)-2,r),distance:dist,orbitSize:seen.size,unequalRationalLevels:true}));