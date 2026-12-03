// node experiments/check_support_odd_power_switched_dispersion.js
'use strict';
const ck=(x,m)=>{if(!x)throw Error(m);},abs=x=>x<0n?-x:x;
function cfSquare(z){
 let d=1n,w=1n,a=abs(z);ck(a>0n,'nonzero signed class');
 for(let p=2n;p*p<=a;p++){
  let n=0;while(a%p===0n){a/=p;n++;}
  d*=p**BigInt((2*n)%3);w*=p**BigInt(Math.floor(2*n/3));
 }
 d*=a*a;ck(d*w**3n===z*z,'cubic class of square');return [d,w];
}
function row(t){
 const x=18n*t**6n-3n,y=x+6n,z=18n*t**4n;
 ck(x**3n-y**3n+z**3n===-54n,'actual pure ternary row on constant-gap line');
 return {x,y,z,t};
}
const A=row(5n),classes=new Set();
for(let n=6n;n<=42n;n++){
 const B=row(n),g=B.x-A.x,h=B.y-A.y,d=B.z**3n-A.z**3n;
 ck(g===h&&g!==0n&&d!==0n,'actual same-line switched gaps');
 ck((A.x**3n-A.y**3n)-(B.x**3n-B.y**3n)===d,'same exact actual B10 scalar');
 const [D,r]=cfSquare(g);
 ck(D*(-r)**3n===-g*h,'genuine signed cube class of negative square');
 classes.add(D);
}
ck(classes.size>=30,'same actual square class does not force constant cube class');
console.log('actual same-line cube labels / true companions',classes.size,37);
{
 const S=[[1n,0n],[0n,1n],[-1n,-1n]],target=[8n,11n],bases=[[7n,10n],[9n,12n]];
 const key=(a,b)=>[a,b].join('/'),dim=new Set,proj=new Set;
 for(const [x,y] of bases)ck((target[0]-x)*(target[1]-y)===1n,'real underlying split cubic fibre');
 for(const [a,b] of S)for(const [c,d] of S){
  const U=key(a+c,b+d),V=key(a+2n*c,b+2n*d);dim.add(U);proj.add(U+'|'+V);
 }
 ck(dim.size===6&&proj.size===9,'a second actual bounded linear form resolves the real algebraic fibre collisions');
 console.log('first and double linear projections on a cube-root fibre',dim.size,proj.size);
}
{
 const a=17n,b=-13n,base=6n,x0=80n,y0=190n;
 for(let t=1n;t<=10n;t++)if(t!==base){
  const x=x0+a*t,y=y0+b*t;
  const G=(x-(x0+a*base))*(y-(y0+b*base));
  ck(G===a*b*(t-base)**2n,'same true affine line has exact order two at the diagonal');
 }
 ck(2%2===0&&2%3!==0&&2%5!==0,'same order is square-trivial and odd-power nontrivial');
}
