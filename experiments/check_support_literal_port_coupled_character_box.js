"use strict";
function check(p,k,A){
 const m=x=>(x%p+p)%p,I=Array(p).fill(0);for(let j=1;j<p;j++)for(let t=1;t<p;t++)if(m(j*t)===1){I[j]=t;break}
 const inv=x=>{x=m(x);if(!x)throw Error("division");return I[x]};
 const f=x=>m(x*x*x+k*x),r=(x,y)=>m(x*x+x*y+y*y+k);
 const B=(x,y,a,b)=>m((a-x)*r(b,y)-(b-y)*r(a,x));
 const poly=(x,y,a,b)=>m((x-y)*r(a,b)-(a-b)*r(x,y));
 const face=(x,y,a,b,hor)=>{
   if(new Set([x,y,a,b]).size!==4)return 0;
   const d=B(x,y,a,b),x0=hor?f(b)-f(y):f(a)-f(x),n=poly(x,y,a,b);
   if(!d||!m(x0)||!n||!m(f(x)-f(y)))return 0;
   return m(x0*n*inv(d)*inv(f(x)-f(y)));
 };
 const mask=(x,y,a,b)=> ((x+3*y+5*a+b)%7===0)?0:1;
 const chi=new Map;
 for(let v=2;v<p;v++){
  chi.clear();let x=1;
  for(let i=0;i<p-1;i++){chi.set(x,i);x=m(x*v);}
  if(chi.size===p-1)break;
 }
 function eqc(x,y){if(Math.abs(x-y)>1e-7)throw Error("orthogonality");}
 let cubecases=0,adZero=0,live=0,harmless=0,nonconstant=0,hasGood=false;
 for(const b of A)for(const x of A)for(const X of A)
 for(const y of A)for(const Y of A)for(const a of A)for(const C of A){
   let ds=0,top=1,bottom=1,man=1;
   const hor=(x+y+a+b)%2===1;
   for(let mask0=0;mask0<8;mask0++){
    const r=[mask0&1?x:X,mask0&2?y:Y,mask0&4?a:C,b];
    const sgn=(-1)**(3-((mask0&1)>0)-((mask0&2)>0)-((mask0&4)>0));
    ds+=sgn*B(...r);
    const v=face(...r,hor);
    if(sgn>0)top=m(top*v);else bottom=m(bottom*v);
    man*=mask(...r);
   }
   cubecases++;
   if(m(ds)!==m((x-X)*(y-Y)*(a-C)))throw Error("three-variable additive denominator identity");
   if(!m(ds))adZero++;
   if(!top||!bottom||!man)continue;
   live++;
   const quotient=m(top*inv(bottom));
   if(quotient===1)harmless++;
   else if(m(3*b*b+k)){nonconstant++;hasGood=true;}
   if((cubecases%17)===0){
    let re=0,im=0;
    for(let j=0;j<p-1;j++){
     const h=2*Math.PI*j*chi.get(quotient)/(p-1);
     re+=Math.cos(h)/(p-1);im+=Math.sin(h)/(p-1);
    }
    eqc(re,quotient===1?1:0);eqc(im,0);
   }
 }
 if(adZero!==(A.length**6-(A.length**2-A.length)**3)*A.length)throw Error("denominator average duplication floor");
 if(!hasGood)throw Error("finite cube should include a genuinely nonprincipal quotient");
 return {p,k,cubecases,adZero,live,harmless,nonconstant};
}
console.log(JSON.stringify([check(23,0,[1,2,3,4,5,6,7]),check(29,-1,[1,2,3,5,8,11,14]),check(31,1,[1,2,4,8,11,15,29])]));