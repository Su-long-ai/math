'use strict';
const ck=(x,s)=>{if(!x)throw Error(s);},cube=x=>x*x*x,abs=x=>x<0n?-x:x;
const mod=(x,p)=>((x%p)+p)%p;
function pow(x,e,p){let r=1n;for(x=mod(x,p);e;e/=2n,x=x*x%p)if(e%2n)r=r*x%p;return r;}
function leg(x,p){const u=mod(x,p);if(!u)return 0;return pow(u,(p-1n)/2n,p)===1n?1:-1;}
function prime(p){if(p<2n)return false;for(let q=2n;q*q<=p;q++)if(p%q===0n)return false;return true;}
function val(n,p){let a=0;for(n=abs(n);n%p===0n;n/=p)a++;return a;}
const C=1449n, E=[[48n,47n,18n,8n],[55n,46n,41n,11n]], F=[[24n,56n,28n,57n],[19n,40n,9n,39n]];
const p0=[2081n,83n,12149n,701n], own=[[103n,43n],[19n,31n],[17597n,97n],[79n,139n]];
function Cscore(x){return cube(x[0])-cube(x[1])-cube(x[2])+cube(x[3]);}
function cell(x,z,p){
 ck(Cscore(x)===C&&Cscore(z)===C,'true common C');
 const[a,y,A,Z]=x,[b,v,B,V]=z,
 t=cube(a)-cube(b)-cube(y)+cube(v),l=a-b,e=y-v,r1=A-B,s1=Z-V,G=cube(a)-cube(b)-cube(A)+cube(B),j=a-y,r=A-Z,k=b-v,s=B-V,
 numerator=G*(l*e-r1*s1),denominator=(l-r1)*(e-s1),I=C*(j-r)*k*s*(k-s)*(j*k-r*s);
 ck(t!==0n&&t===cube(A)-cube(B)-cube(Z)+cube(V)&&prime(p)&&t%p===0n,'actual attached native prime');
 const signs=x.concat(z).flatMap(u=>[mod(cube(u),p),mod(-cube(u),p)]);
 ck(new Set(signs).size===16&&!signs.includes(0n),'actual signed-score injective in this cell');
 ck([numerator,denominator,I].every(u=>u%p!==0n),'native chart proper');
 return {t,p,numerator,denominator,I,symbol:[leg(numerator*denominator,p),leg(I,p)]};
}
ck(new Set(E.flat().concat(F.flat())).size===16,'all physical endpoints distinct');
const cells=E.flatMap((x,i)=>F.map((z,j)=>cell(x,z,p0[2*i+j])));
const vals=(c,p)=>[val(c.numerator,p)-val(c.denominator,p),val(c.I,p)];
for(let i=0;i<cells.length;i++){
 const [q,r]=own[i];let [x,y]=vals(cells[i],q),[u,v]=vals(cells[i],r);
 ck([q,r].every(z=>z>2n&&prime(z)&&!p0.includes(z)),'private valuations at actual odd fresh primes');
 ck(Math.abs(x*v-y*u)%2===1,'each diagonal block full rank modulo two');
 for(let j=0;j<cells.length;j++)if(i!==j)ck([q,r].every(p=>vals(cells[j],p).every(x=>x===0)),'all off-cell valuations vanish exactly');
}
function aux(want){
 for(let r=5n;r<100000n;r+=4n){
  if(!prime(r)||p0.includes(r)||cells.some(c=>[c.numerator,c.denominator,c.I].some(x=>x%r===0n)))continue;
  if(cells.every((c,j)=>leg(c.numerator*c.denominator,r)===want*c.symbol[0]&&leg(c.I,r)===want*c.symbol[1]))return r;
 }
 throw Error('aux fixture missing');
}
console.log(JSON.stringify({C:String(C),cells:cells.map((c,i)=>[String(c.t),String(c.p),c.symbol,own[i].map(q=>[String(q),vals(c,q)])]),same:String(aux(1)),opposite:String(aux(-1))}));
