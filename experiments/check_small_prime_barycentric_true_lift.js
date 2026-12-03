'use strict';
function run(){
let tests=0,units=0,deeper=0,fivebits=0;
const mod=(x,p)=>(x%p+p)%p;
for(let [r,h] of [[5,1],[7,1],[5,2],[7,2],[11,1],[13,1]]){let R=r**h,eps=[1,1,-1,-1],x=[1,2,3,4],inv=b=>{for(let k=1;k<R;k++)if(mod(k*b,R)===1)return k;throw Error('nonunit')};
 let w=x.map((a,i)=>inv(x.reduce((z,b,j)=>j===i?z:z*(a-b),1)));
 for(let a=0;a<R;a++)for(let b=0;b<R;b++)for(let c=0;c<R;c++){
  let d=mod(a+b-c,R),del=[a,b,c,d];
  let js=k=>mod(x.reduce((z,xi,i)=>z+eps[i]*del[i]*xi**k,0),R),
  all=(js(0)===0&&js(1)===0&&js(2)===0);
  let t=mod(a*inv(w[0]),R);let line=del.every((di,i)=>mod(eps[i]*di-t*w[i],R)===0);
  if(line!==all)throw Error('line equivalence mismatch');tests++;if(!line)continue;
  let valuation=a=>{if(!a)return h;let v=0;while(a%r===0){a/=r;v++}return v};
  if(new Set(del.map(valuation)).size!==1)throw Error('non-synchronous');if(del[0]===0)deeper++;else units++;
  let y=x.map((xi,i)=>xi+R*del[i]), mj=(v,j)=>v.reduce((z,xi,i)=>z+eps[i]*xi**j,0);
  if([1,2,3].some(k=>mod(mj(x,k)-mj(y,k),R*R)))throw Error('jet lifting');
 }
 // Genuine 4-root rows at a fixed integer t with four distinct raw residues, confirm cap by three chosen slots and first-mod-r root branch.
 let M=5*r+9,bks=new Map;
 const P=v=>v*v*v+v;
 for(let x=1;x<=M;x++)for(let y=1;y<=M;y++)for(let z=1;z<=M;z++)for(let w=1;w<=M;w++){
   if(new Set([x%r,y%r,z%r,w%r]).size<4||[x,y,z,w].some(a=>mod(3*a*a+1,r)===0))continue;
   let t=P(x)+P(y)-P(z)-P(w);if(t===0||Math.abs(t)>115)continue;
   let key=[t,x%R,y%R,z%R,w%r].join('/'),val=w%R;if(bks.has(key)&&bks.get(key)!==val)throw Error('Hensel vertex');
   bks.set(key,val);
 }
 fivebits+=bks.size;
}
return {normalized_lift_comparisons:tests,nondeep_barycentric_solutions:units,fully_deep_barycentric_solutions:deeper,actual_small_exact_carry_raw_keys:fivebits};
}
if(typeof module!=='undefined'&&require.main===module)console.log(run());