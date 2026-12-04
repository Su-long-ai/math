/* Exact finite histogram tests for the stationary Fermat tangent.
 * Complete histograms differing by a uniform constant give the same
 * nonzero additive-character sum. No floating point is used. */
const assert=(x,msg)=>{if(!x)throw Error(msg||"stationary tangent test");};
const fixtures=[
 {p:41,t:902,E:[1,14,8,11]},
 {p:41,t:533,E:[1,10,5,7]},
 {p:97,t:793072,E:[63,82,7,20]},
 {p:97,t:793072,E:[78,94,4,80]}
];
const retained=[];
for(const {p,t,E} of fixtures){
 const m=x=>((x%p)+p)%p;
 function pow(x,k){let a=1;for(x=m(x);k;k>>=1,x=m(x*x))if(k&1)a=m(a*x);return a;}
 const inv=x=>m(x)?pow(x,p-2):0;
 const sgn=[1,1,-1,-1],X=E.map((x,i)=>m(sgn[i]*x**3)),[A,B,C,D]=X;
 const eps=pow(E.reduce((a,x)=>m(a*x),1),(p-1)/2)===1?1:-1;
 assert(E.reduce((a,x,i)=>a+sgn[i]*x**3,0)===t&&t%p===0);
 for(let b=1;b<15;b++)assert(m(X.reduce((a,x,i)=>a+(b>>i&1)*x,0))!==0,"no proper signed score subsum");
 const qhist=Array(p).fill(0),qaff=Array(p).fill(0),chist=Array(p).fill(0);
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let z=0;z<p;z++){
  const w=m(-(A*x+B*y+C*z)*inv(D)),v=m(w+inv(D));
  qhist[m(A*x*x+B*y*y+C*z*z+D*w*w)]++;
  qaff[m(A*x*x+B*y*y+C*z*z+D*v*v)]++;
  chist[m(A*x*x*x+B*y*y*y+C*z*z*z+D*w*w*w)]++;
 }
 assert(qhist.every((a,z)=>a===(qhist[0]-(z!==0)*p*p*eps)),"exact quadratic Gaussian");
 assert(qaff.every(a=>a===p*p),"nonzero affine carry cancels");
 let expected=Array(p).fill(0),lines=[];
 for(let t=0;t<p;t++)if(m(B*(B+C)*t*t+2*A*B*t+A*(A+C))===0){
  const u=m(-(A+B*t)*inv(C)),c=m(A+B*t**3+C*u**3);
  assert(new Set([1,t,u,0]).size===4&&c&&c===m(D*t*(A+B*t)*inv(C)),"true null cubic");
  for(let v=0;v<p;v++)expected[m(c*v**3)]+=p;
  lines.push({t,u,c});
 }
 assert(lines.length===(eps===1?2:0));
 expected[0]+=eps===1?-p:p;
 assert(chist.every((a,z)=>a-expected[z]===chist[0]-expected[0]),"exact cubic-on-tangent histogram");
 let cubeProduct=null, classes=null;
 if(eps===1){
  const prod=m(A*A*D*D*(A+B)*(A+C)*inv(m(B*C*(B+C)**2)));
  assert(prod===m(lines[0].c*lines[1].c),"joint cubic coefficient norm");
  if(p%3===1){
   classes=lines.map(z=>pow(z.c,(p-1)/3));
   cubeProduct=pow(m((A+B)*(A+C)*(B+C)),(p-1)/3);
   assert(cubeProduct===m(classes[0]*classes[1]));
  }else{
   assert(chist.every((a,z)=>a===chist[0]+(z!==0)*p),"inert split sign");
  }
 }else assert(chist.every((a,z)=>a===chist[0]-(z!==0)*p),"inert anisotropic sign");
 retained.push({p,t,E,eps,lines,classes,cubeProduct});
}
const pair=retained.slice(2,4);
assert(pair[0].p===pair[1].p&&pair[0].t===pair[1].t&&pair[0].cubeProduct!==pair[1].cubeProduct);
const p=pair[0].p,sg=x=>Math.min((x%p+p)%p,(-x%p+p)%p);
const all=pair.flatMap(x=>x.E);
assert(new Set(all.map(sg)).size===8&&new Set(all.map(x=>sg(x**3))).size===8,"original signed raw/score privacy");
console.log(JSON.stringify(retained));
