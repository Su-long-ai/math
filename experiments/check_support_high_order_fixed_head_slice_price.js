'use strict';
// Algebraic receiver on the genuine four-head prototype. No point-count inferred.
const f=(x,k=0n)=>x*x*x+k*x;
const h=8n,y=19n,u=29n,v=12n,j=h-y,K=u-v,S=u+v;
const G=f(h)-f(y),t=G-f(u)+f(v),c=769135n,Q=G/j;
if(t!==-29008n||Q!==577n||K*K+(c+j)*K!==Q*(G-t))throw Error('wrong true plane trace');
if(3n*K*S*S!==4n*(G-t)-K**3n)throw Error('wrong actual midpoint lift');
if(h-j!==y)throw Error('tail reveal');
let identities=0;
for(let z=1n;z<15n;z++)for(let J=-7n;J<8n;J++)if(J)for(let kap=-5n;kap<6n;kap++){
 const left=f(z,kap)-f(z-J,kap),right=J*(J*J-3n*z*J+3n*z*z+kap);
 if(left!==right)throw Error('wrong monic upper graph');identities++;
}
console.log({identities,actualHead:String(h),trueTail:String(y),gap:String(j),rawLift:String(S)});
