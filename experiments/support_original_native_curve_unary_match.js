'use strict';
const ck=(v,s)=>{if(!v)throw Error(s)}, p=53n,mod=(x)=>((x%p)+p)%p,cube=x=>x**3n;
const A=(u)=>[11n,4n*(6n*u**3n-1n),24n*u*u,4n*(6n*u**3n+1n)];
const B=(r)=>[1n,9n*(6n*r**3n-1n),54n*r*r,9n*(6n*r**3n+1n)];
const C=s=>cube(s[0])-cube(s[1])-cube(s[2])+cube(s[3]);
function pow(x,e){let r=1n;for(x=mod(x);e;e/=2n,x=x*x%p)if(e%2n)r=r*x%p;return r;}
function leg(x){let w=pow(x,(p-1n)/2n);return w===1n?1:w===0n?0:-1;}
function T(E,F){
const[a,y,A,Z]=E,[b,v,B,V]=F,t=cube(a)-cube(b)-cube(y)+cube(v);
ck(C(E)===1459n&&C(F)===1459n&&t===cube(A)-cube(B)-cube(Z)+cube(V),'true C and t equality');
const w=[...E,...F].flatMap(x=>[mod(x),mod(-x)]);
if(w.includes(0n)||new Set(w).size!==16||t%p!==0n||t%(p*p)===0n||!t)return null;
const j=a-y,r=A-Z,k=b-v,s=B-V,G=cube(a)-cube(b)-cube(A)+cube(B),l=a-b,e=y-v,R=A-B,S=Z-V,D1=l-R,D2=e-S,I=1459n*(j-r)*k*s*(k-s)*(j*k-r*s),HN=G*(l*e-R*S),HD=D1*D2;
if(![HN,HD,I].every(x=>mod(x)!==0n))return null;
return [t,mod(HN*pow(HD,p-2n)),mod(I),leg(HN*HD*I)];
}
let pair=null,checked=0;
for(let u0=1n;u0<p;u0++){
 const E=A(u0),c=[...Array(Number(p)).keys()].map(BigInt).filter(r0=>mod(cube(E[1])-cube(B(r0)[1])-1330n)===0n);
 ck(c.length===1,'actual cube-bijective u-match graph');const r0=c[0];if(!r0)continue;
 const Es=[A(u0),A(u0+p)],Fs=[B(r0),B(r0+p)];
 const roots=Es.flat().concat(Fs.flat());
 if(new Set(roots).size!==14)continue; // the fixed head on each shore occurs twice
 const cells=Es.flatMap(x=>Fs.map(y=>T(x,y)));if(cells.some(x=>!x))continue;
 ck(cells.every(x=>x[1]===cells[0][1]&&x[2]===cells[0][2]&&x[3]===cells[0][3]),'literal all four old words unchanged on actual lifts');
 pair={u0:String(u0),r0:String(r0),cells:cells.map(v=>v.map(String))};break;
}
ck(pair,'genuine native depth-one C4 in matching block');
console.log(JSON.stringify({p:String(p),C:1459,...pair}));
