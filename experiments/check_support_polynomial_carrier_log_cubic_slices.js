"use strict";
const assert=(x,s)=>{if(!x)throw Error(s);};
const f=(x,k)=>x**3n+k*x, formal=(x,y,u,a,W,k,t)=>x**3n-y**3n-u**3n+(-x+y+u+a*W)**3n+(k*a-t)*W**3n;
let factor=0,affine=0,singularCases=0,cs=0;
for(let x=-6n;x<=6n;x++)for(let y=-5n;y<=5n;y++)for(let u=-5n;u<=5n;u++){
 assert(formal(x,y,u,11n,0n,-6n,725n)===3n*(x-y)*(x-u)*(y+u),"boundary triangle factor");
 factor++;
 for(const v of [-8n,12n]){
  const a=x-y-u+v,t=f(x,-6n)-f(y,-6n)-f(u,-6n)+f(v,-6n);
  assert(formal(x,y,u,a,1n,-6n,t)===0n,"actual nonpure fourth-root elimination");affine++;
 }
}
for(const [x,y,u] of [[1n,1n,1n],[1n,1n,-1n],[1n,-1n,1n]]){
 const v0=-x+y+u,a=11n;
 assert([x-y,x-u,y+u].filter(z=>z===0n).length===2&&v0!==0n,"triangle double but not triple, plus nonzero fourth coordinate");
 assert(3n*a*v0*v0!==0n,"unit transverse W-derivative at boundary vertices");
}
for(let mask=0;mask<16;mask++)for(const w of [-13n,-5n,-1n,1n,6n,17n]){
 const [x,y,u,v]=Array.from({length:4},(_,i)=>mask>>i&1?w:-w),a=x-y-u+v;
 const q=f(x,5n)-f(y,5n)-f(u,5n)+f(v,5n)-5n*a;
 if(a!==0n){assert(4n*q===a**3n||16n*q===a**3n,"finite critical class forced by equal squares");singularCases++;}
}
for(const h of [1n,4n,9n,13n,23n])for(let m=1n;m<=12n;m++){
 const x=6n*h*m**3n+h,y=6n*h*m**3n-h,z=6n*h*m*m;
 assert(f(x,0n)-f(y,0n)-f(z,0n)===2n*h**3n,"true one-pole polynomial carriers are not vacuous");cs++;
}
console.log("Log cubic slice geometry exact checks:",JSON.stringify({factor,affine,singularCases,cs}));
