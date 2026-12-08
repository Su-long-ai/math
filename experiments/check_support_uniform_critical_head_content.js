"use strict";
const ck=(x,m)=>{if(!x)throw Error(m);};
const abs=x=>x<0n?-x:x, md=(x,m)=>((x%m)+m)%m;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function eg(a,b){if(!b)return [a,1n,0n];const [d,u,v]=eg(b,a%b);return[d,v,u-(a/b)*v];}
function iv(a,m){const [d,u]=eg(md(a,m),m);ck(d===1n,"inversion");return md(u,m);}
function crt(a,m,b,n){return md(a+m*md((b-a)*iv(m,n),n),m*n);}
function vp(a,p){a=abs(a);ck(a,"zero valuation");let v=0;while(a%p===0n){v++;a/=p;}return v;}
function chk(A,p,e,h,X,Y,Z,r,W,a,sgn){
 const D=3n*A, B=1n, C0=(1n-a*a)/D,ff=x=>x**3n-3n*a*a*x;
 ck(gcd(gcd(A,B),C0)===1n&&3n*A*C0===B*B-a*a,"true primitive cubic");
 ck(X+Y===r&&X-Y===W,"true r and W");
 ck(4n*(Z+2n*a)*(Z-a)**2n===-3n*r*W*W,"critical curve equation");
 ck(ff(X)+ff(Y)+ff(Z)===2n*ff(r/2n)-2n*a**3n,"true critical subtotal");
 const slots=[h,X,Y,Z].map(z=>{ck((abs(z)-B)%D===0n&&abs(z)>B,"actual distinct positive lattice");return (abs(z)-B)/D;});
 ck(new Set(slots.map(String)).size===4,"private raw roots");
 const raw=(Z-a)/D,q=vp(raw,p),c=vp(Z-a,p);
 ck(q>=1&&c===e+q,"selector primitive p-adic lift");
 const win=sgn===1?r:W,lose=sgn===1?W:r;
 ck(vp(lose,p)===0&&vp(win/D,p)>=q,"large prime survives content");
 const F=x=>A*x**3n+B*x*x+C0*x;
 for(const z of slots)ck(ff(D*z+B)-ff(B)===27n*A*A*F(z),"physical affine scale");
 return {q,v:vp(win/D,p),max:String(slots.reduce((a,b)=>a>b?a:b,0n))};
}
function run(){
 let ordinaryR=0,ordinaryW=0,qmin=Infinity,minGain=Infinity;
 for(const p of [5n,7n,11n,17n,23n])for(let e=1;e<=3;e++)for(let ss=1;ss<=4;ss++){
  const A=p**BigInt(e),D=3n*A,a=1n+D,q=p**BigInt(ss),u=4n*D*q+1n;
  let V=crt(md(2n*iv(u,2n*D),2n*D),2n*D,md(-3n*a*iv(D*q,u*u),u*u),u*u)+2n*D*u*u*17n;
  const Z=a+D*q*V,W=u*V,r=-4n*(Z+2n*a)*D*D*q*q/(3n*u*u),X=(r+W)/2n,Y=(r-W)/2n,h=-(D+1n);
  ck(X>0n&&Y<0n&&Z>0n,"first balanced physical signs");
  const d=chk(A,p,e,h,X,Y,Z,r,W,a,1);
  qmin=Math.min(qmin,d.q);minGain=Math.min(minGain,d.v-d.q);ordinaryR++;
 }
 for(const p of [7n,17n,23n])for(let e=1;e<=3;e++)for(let ss=1;ss<=4;ss++){
  const A=p**BigInt(e),D=3n*A,a=1n+D,q=p**BigInt(e+ss);
  let v=1n;while(md(v*v-2n,A)!==0n)v++;
  while(v<8n*D||gcd(v,6n)!==1n)v+=A;
  const km=crt(iv(v*v,3n),3n,md(a*iv(2n,q),q),q);
  const k=crt(km,3n*q,md(a*iv(2n,v),v),v)+51n*v*3n*q;
  const r=-2n*v*v*k,Z=6n*k-2n*a,W=2n*(Z-a)/v,X=(r+W)/2n,Y=(r-W)/2n,h=D+1n;
  ck(X<0n&&Y<0n&&Z>0n,"second balanced physical signs");
  const d=chk(A,p,e,h,X,Y,Z,r,W,a,-1);
  qmin=Math.min(qmin,d.q);minGain=Math.min(minGain,d.v-d.q);ordinaryW++;
 }
 return {ordinaryR,ordinaryW,qmin,minGain};
}
if(typeof console!=="undefined")console.log(JSON.stringify(run()));
