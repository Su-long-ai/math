#!/usr/bin/env node
function run(log){
 const ok=(p,s)=>{if(!p)throw Error(s);},gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
 const F=(a,b=1n)=>{ok(b!==0n,"zero rational denominator");const m=gcd(a,b)*(b<0n?-1n:1n);return [a/m,b/m];};
 const plus=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
 const minus=(a,b)=>plus(a,[-b[0],b[1]]);
 const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]);
 const equal=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 const res=(a,p)=>((a%p)+p)%p;
 function red(a,p){for(let j=1n;j<p;j++)if(res(j*a[1],p)===1n)return res(j*a[0],p);throw Error("nonunit");}
 const q=5693n,D0=39097n;
 const E=[61795321n,59273063n,30267096n,1114829n],G=[96567969745n,96565641263n,4023616896n,1308605n];
 const f=x=>x**3n;
 const old=(A,B)=>f(A)-f(B);
 const curvature=(x,y)=>F(y*y+x*y+x*x,y-x);
 const alt=(A,B)=>{
  const [x,y,u,v]=A,[X,Y,U,V]=B,a=x-X,c=y-Y,b=u-v,d=U-V,sg=old(x,y)-old(X,Y);
  ok(old(x,X)-old(u,v)===old(y,Y)-old(U,V),"alternate exact levels agree");
  return F(sg*(a*b-c*d),(a-c)*(b-d));
 };
 const [x,y,u,v]=E,[X,Y,U,V]=G, g=old(x,y),h=old(X,Y),t=g-old(u,v),sg=g-h,al=x-X,be=y-Y;
 const K=curvature(x,y),j=x-y,J=X-Y,s=x+y,S=X+Y, H=minus(alt(E,G),alt(G,E));
 ok(t!==0n&&t%D0===0n&&t===h-old(U,V),"actual old level and genuine D0");
 ok(red(K,q)===red(curvature(X,Y),q)&&res(sg,q)!==0n,"actual q curvature and unequal old scores");
 ok(equal(H,F(sg*(al+be),al-be)),"exact same octet reversed H cancellation");
 const rhs=mul(K,F(-(j+J)*(s-S))), poly=mul(K,plus(F(2n*X*X-2n*y*X-j*s+(-X+2n*x)*Y+2n*X*Y),mul(K,F(X-Y))));
 ok(red(H,q)===red(rhs,q)&&red(rhs,q)===red(poly,q),"actual conic simplification and linear coefficient");
 let tested=0,maxRatio=0;
 for(const p of [7,11,13,17,19,23,31,41,43]){
  const m=x=>((x%p)+p)%p,M=(u,v)=>[m(u[0]*v[0]-3*u[1]*v[1]),m(u[0]*v[1]+u[1]*v[0])],
        N=u=>m(u[0]*u[0]+3*u[1]*u[1]),eq=(u,v)=>u[0]===v[0]&&u[1]===v[1];
  const T=[];for(let a=0;a<p;a++)for(let b=0;b<p;b++)if(N([a,b])===1)T.push([a,b]);
  const h=T.length;ok(h===p+(p%3===1?-1:1),"split/nonsplit cardinal");
  let powers=[];for(const a of T){const test=[[1,0]];let b=a;while(!eq(b,[1,0])){test.push(b);b=M(b,a);}if(test.length===h){powers=test;break;}}
  ok(powers.length===h,"cyclic torus");
  for(const d of [1,2,3,4,5]){
   let base=null;for(let i=0;i<p&&!base;i++)for(let j=0;j<p&&!base;j++)if(N([i,j])===d)base=[i,j];
   ok(!!base,"nonzero norm surjective");
   const pts=powers.map(z=>M(base,z));
   ok(new Set(pts.map(JSON.stringify)).size===h,"regular orbit");
   const det=(a,b)=>m(a[0]*b[1]-b[0]*a[1]);
   for(let i=0;i<h;i++)for(let j=0;j<h;j++)ok(det(pts[i],pts[j])===det(base,pts[(j-i+h)%h]),"circulant determinant");
   for(let xi=1;xi<p;xi++)for(let k=0;k<h;k++){
    let re=0,im=0;for(let l=0;l<h;l++){let z=2*Math.PI*(m(xi*det(base,pts[l]))/p+k*l/h);re+=Math.cos(z);im+=Math.sin(z);}
    const ratio=Math.hypot(re,im)/Math.sqrt(p);maxRatio=Math.max(maxRatio,ratio);
    ok(ratio<=2+1e-10,"sqrt q torus convolution bound");tested++;
   }
  }
 }
 log("PASS exact physical H antisymmetrization and "+tested+" completed split/nonsplit eigenvalues; max ratio to sqrt(q)="+maxRatio.toFixed(6));
}
run(console.log);
