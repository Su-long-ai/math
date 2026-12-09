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
 ck(Math.abs(x*v-y*u)===1,'each actual diagonal block unimodular at every fixed order');
 for(let j=0;j<cells.length;j++)if(i!==j)ck([q,r].every(p=>vals(cells[j],p).every(x=>x===0)),'all off-cell valuations vanish exactly');
}

function powN(x,e,p){let r=1;for(x=(x%p+p)%p;e;e=Math.floor(e/2),x=x*x%p)if(e%2)r=r*x%p;return r;}
const size=2**23,mark=new Uint8Array(size);for(let p=2;p*p<size;p++)if(!mark[p])for(let v=p*p;v<size;v+=p)mark[v]=1;
const reports=[];let chosen=false;
for(let exp=17;exp<=22&&!chosen;exp++){
 const lo=2**exp,hi=2*lo,B=3**8,counts=new Uint32Array(B),r0=new Uint32Array(B);let primes=0;
 for(let q=lo+((1-lo)%3+3)%3;q<hi;q+=3){if(mark[q])continue;let p=BigInt(q);if(cells.some(s=>s.t%p===0n||[s.numerator,s.denominator,s.I].some(x=>x%p===0n)))continue;
   primes++;let e=(q-1)/3,w=1;for(let g=2;w===1;g++)w=powN(g,e,q);w=Math.min(w,w*w%q);let ww=w*w%q, symbol=z=>z===1?0:z===w?1:z===ww?2:-1;
   const phase=(x)=>powN(Number(x%p),e,q);
   let ind=0;
   for(let s of cells){let h=phase(s.numerator),d=phase(s.denominator),i=phase(s.I);h=h*(d*d%q)%q;let a=symbol(h),b=symbol(i);ck(a>=0&&b>=0,'literal cubic character value');ind=(ind*3+a)*3+b;}
   counts[ind]++;if(!r0[ind])r0[ind]=q;
 }
 let missing=0,min=2**31,max=0;
 for(let i=0;i<B;i++){let n=counts[i];if(!n)missing++;min=Math.min(min,n);max=Math.max(max,n);}
 reports.push({lo,hi,primes,tables:B,missing,min,max,forTrivial:r0[0],forAllLast:r0[B-1]});
 if(!missing)chosen=true;
}
ck(chosen,'fixed-order m=3 actual complete phase table palette');
console.log(JSON.stringify(reports));

// A partial-power cover has multiple geometric components: the primitive twist Fourier mode still cancels.
{
 const p=97,m=8;
 let g=2;while(new Set(Array.from({length:p-1},(_,j)=>powN(g,j,p))).size!==p-1)g++;
 const c=[];
 for(let d of [1,2,4,8]){
  const h=[];
  for(let j=0;j<m;j++){let a=powN(g,j,p),n=0;
    for(let x=1;x<p;x++)for(let z=1;z<p;z++)if(powN(z,m,p)===a*powN(x,d,p)%p)n++;
    h.push(n);
  }
  ck(h.every((n,j)=>n===((j%d===0)?d*(p-1):0)),'exact nonprimitive twist component main terms');
  if(d<m)ck(h.every((n,j)=>n===h[(j+d)%m]),'nontrivial stabilizer invariance kills primitive mode');
  c.push([d,h]);
 }
 console.log(JSON.stringify({twistPrime:p,m,coverCounts:c}));
}
