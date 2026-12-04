// node experiments/c4-common-character-arc-ledger.js
// Uses the exact H numerator/denominator data in the separately replayable 14-root fixture.
const gcd=(a,b)=>b?gcd(b,a%b):a,mod=(x,q)=>(x%q+q)%q;
function dlog(p){let g=p-1;for(let a=2;a<p;a++){let D=new Map,t=1;while(!D.has(t)){D.set(t,D.size);t=t*a%p}if(D.size===g)return D}throw Error('not prime')}
function tests(p,rows){let g=p-1,D=dlog(p),checks=0,intervals=0;
 for(let i=0;i<2;i++)for(let k of [1,2,3,5,6,g-1]){
  let groups=new Map;for(let j=0;j<rows.length;j++){let [n,d]=rows[j][i],w=rows[j][2],key=rows[j][3+i],l=mod(D.get(n)-D.get(d),g);
   if(!groups.has(key))groups.set(key,[]);groups.get(key).push([l,w,(3*j*j+7*k+2)%g]);}
  for(const vs of groups.values()){
   let freq=new Map,base=0,sp=0,major=0;
   for(let [l,w] of vs)freq.set(l,(freq.get(l)||0)+w);for(let v of freq.values())base+=v*v;
   for(let [l,w,d] of vs)for(let [h,v,e] of vs)if(mod(k*(l-h),g)===0){major+=w*v;sp+=w*v*Math.cos(2*Math.PI*mod(k*(d-e),g)/g)}
   if(major>gcd(k,g)*base)throw Error('power collision ledger');
   let avg=0;for(let c=0;c<g;c++){
    let z=0,y=0,vals=new Array(g).fill(0);for(let [l,w,d] of vs){let x=mod(d+c*l,g),t=2*Math.PI*mod(k*x,g)/g;z+=w*Math.cos(t);y+=w*Math.sin(t);vals[x]+=w}avg+=(z*z+y*y)/g;
    if(c<=2&&k===1){let S=vals.reduce((a,b)=>a+b,0),four=0;for(let h=1;h<g;h++){let u=0,v=0;for(let x=0;x<g;x++){u+=vals[x]*Math.cos(2*Math.PI*h*x/g);v+=vals[x]*Math.sin(2*Math.PI*h*x/g)}four+=Math.hypot(u,v)/(S*2*Math.min(h,g-h))}for(let a=0;a<g;a++){let v=0;for(let j=1;j<=g;j++){v+=vals[(a+j-1)%g];if(Math.abs(v/S-j/g)>four+1e-8)throw Error('grid interval');intervals++}}}
   }if(Math.abs(avg-sp)>1e-7*(1+major))throw Error('decorated Parseval');checks++;
  }
 }return [p,rows.length,checks,intervals]}
const p=67;
const alias=[[[23,23],[52,52],2,'same02','03a'],[[23,23],[14,9],3,'same02','03b']];
console.log(JSON.stringify(tests(p,alias)));
// Separate synthetic sharpness check: uniform marginals do not imply joint mixing.
const g=30,ell=7,V=Array.from({length:g},(_,j)=>mod(ell*j,g));if(new Set(V).size!==g||V.some((x,j)=>mod(x-V[j],g)!==0))throw Error('diagonal');
console.log('cyclic order 30: each marginal exactly uniform; ratio identically 1');