'use strict';
const ok=(x,m)=>{if(!x)throw Error(m)};
function run(p,k){
 const r=x=>(x%p+p)%p,iv=Array(p).fill(0);
 for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(r(a*b)===1){iv[a]=b;break}
 const h=iv[2],f=Array.from({length:p},(_,x)=>r(x**3+k*x)),is=Array.from({length:p},(_,x)=>x).filter(x=>r(x*x+1)===0);
 const cases=[];
 for(let rho of is)for(let e=1;e<p;e++)if(!r(e**4+4*e**3+6*rho*e*e-4*e-1)){
   const a=iv[e],D=r(rho+e),Q=r(D**3-1+rho),B=r(3*(rho*D*D-1+rho));
   if(a===1||a===p-1||!r(a*a+1))continue;
   const gamma=r(1-B*iv[r(2*Q)]),eta=r(D*gamma-e);
   ok(Q&&eta&&gamma&&r(gamma**3-1),'degenerate test double-root case');
   ok(!r(1+eta**3-(1-rho)*gamma**3)&&!r(3*D*eta*eta-3*(1-rho)*gamma*gamma),'not a true double direction');
   ok(r(6*D*D*eta-6*(1-rho)*gamma),'unexpected triple direction');
   cases.push({a,rho,gamma,eta});
 }
 ok(cases.length,'missing actual tangent slopes');
 let infiniteCoefficientChecks=0;
 for(let {a,rho,gamma,eta} of cases)for(let sigma of is){
   let nonzeroA=false,nonzeroB=false;
   for(let u=0;u<p;u++){
     // At A'=0 take x'=1,w'=sigma and choose z'=u, solving the first coefficient.
     let y=r(gamma*(1+rho*sigma*a*a)-eta*a*a*u);
     nonzeroA ||= !!r(1+sigma**3-y**3-u**3);
     // At B'=0 take y'=1,z'=sigma and choose w'=u.
     let x=r((1+eta*a*a*sigma-rho*gamma*a*a*u)*iv[gamma]);
     nonzeroB ||= !!r(x**3+u**3-1-sigma**3);
     infiniteCoefficientChecks+=2;
   }
   ok(nonzeroA&&nonzeroB,'whole first-coefficient line is an isotropic potential component');
 }
 const pairs=Array.from({length:p},()=>[]);
 for(let x=0;x<p;x++)for(let w=0;w<p;w++)if(x!==w)pairs[r(f[x]+f[w])].push([x,w,r(3*(x*x+w*w))]);
 const row=(a,b)=>{const [x,w,A]=a,[y,z,B]=b;return new Set([x,y,z,w]).size===4?[x,y,z,w,A,B,r(x-y),r(z-w),r((x+y)*h),r((z+w)*h),r(f[x]-f[y])]:null};
 let pool=[];
 for(let C=1;C<3;C++)for(let a of pairs[C].slice(0,16))for(let b of pairs[C].slice(0,16)){const q=row(a,b);if(q)pool.push(q)}
 let q=pool[0],q0=pool.find(x=>x[4]!==q[4]&&x[5]!==q[5]&&x[6]!==q[6]&&x[7]!==q[7]);
 const H=(q,d)=>{const A=iv[r(q[6]-d[6])],B=iv[r(q[7]-d[7])];return A&&B?r((q[10]-d[10])*((d[8]-q[8])*A-(d[9]-q[9])*B)):null},
 W=(q,d)=>r((d[4]-q[4])*(d[5]-q[5]));
 const cs=cases.map(()=>new Uint16Array(p*p*p)), max=cases.map(()=>0),zeros=cases.map(()=>0);
 let live=0;
 for(let C=0;C<p;C++)for(let a of pairs[C])for(let b of pairs[C]){
  const d=row(a,b);if(!d)continue;
  const wh=W(q,d),w0=W(q0,d),j=H(q,d),j0=H(q0,d);
  if(!wh||!w0||wh===w0||j===null||j0===null)continue;
  const R=r(wh*iv[w0]),J=r(j-j0);live++;
  cases.forEach(({a},i)=>{
     const mu=r(d[6]-a*d[7]),id=(R*p+J)*p+mu;
     if(!mu)zeros[i]++;
     max[i]=Math.max(max[i],++cs[i][id]);
  });
 }
 return {p,k,cases,infiniteCoefficientChecks,live,max,zero_offset_fixtures:zeros};
}
console.log([[29,0],[41,2],[53,7],[101,5]].map(([p,k])=>run(p,k)));
