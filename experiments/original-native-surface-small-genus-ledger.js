'use strict';
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a}
function cls(z){let a=Math.abs(z),c=1;for(let p=2;p*p<=a;p++){let v=0;while(a%p===0){a/=p;v++}c*=p**(v%3)}return c*a}
const add=(m,k,v)=>{if(!m.has(k))m.set(k,new Set());m.get(k).add(v)};
let truePairs=0,models=0,jPole=0,joint=0,single=0,two=0,group=0;
for(let x=1;x<=20;x++)for(let y=1;y<=20;y++)if(x!==y)for(const k of [0,1,-1,3]){
const a=x**3-y**3+k*(x-y),d=x-y,X=12*a/d,Y=36*a*(x+y)/d;
if(Y*Y!==X**3-12*k*X**2-432*a*a)throw Error('true curve');models++;
}
for(let a=-120;a<=120;a++)for(let C=-25;C<=25;C++){let b=a-C;if(!a||!b||!C)continue;const g=gcd(a,b),A=a/g,B=b/g;if(C%g)throw Error('gcd');
for(const [i,j] of [[1,1],[1,2]]){
const A0=cls(A),B0=cls(B);
if(gcd(A0,B0)!==1||cls((A0**i)*(B0**j))!==cls(A**i*B**j))throw Error('cube class');
let u=Math.round(Math.cbrt(A/A0)),v=Math.round(Math.cbrt(B/B0));
if(A0*u**3-B0*v**3!==C/g)throw Error('binary norm');joint++;
}}
for(const k of [-1,1,2,4,5])for(let a=-22;a<=22;a++)if(a){
const c4=2304*k*k, D=-2985984*a*a*(16*k**3+27*a*a);
const b2=-48*k,b4=0,b6=-1728*a*a,b8=20736*k*a*a;
if(D!==-b2*b2*b8-27*b6*b6||!c4)throw Error('quartic invariant');jPole++;
}
for(let u=-12;u<=12;u++)for(let v=-12;v<=12;v++)for(const k of [-3,1,2]){if(u===v)continue;
let a2=2*(u**3+k*u),b2=2*(v**3+k*v),C=a2-b2;if(!a2||!b2||!C)continue;
let X=12*(u*u+k);if(X**3-12*k*X**2!==432*a2*a2)throw Error('2 torsion');
if((2*u)**3+4*k*(2*u)-((2*v)**3+4*k*(2*v))!==4*C)throw Error('two rational roots');two++;}
for(let n=0;n<12;n++)for(let r=0;r<20;r++)if(2===9*(2*n-2)+6*r)throw Error('wild Riemann-Hurwitz');else group++;
console.log(JSON.stringify({chordModels:models,cubeClassNorms:joint,jPoleTests:jPole,evenGluePoints:two,genusTwoExclusions:group}));