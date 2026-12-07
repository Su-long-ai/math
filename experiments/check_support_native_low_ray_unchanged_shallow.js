// Real marked cubic pair + separately identified ordinary finite-field models.
const A=require("node:assert/strict");
const cub=x=>x*x*x;
const E=[12,10,88,85],F=[34,33,109,107];
const score=R=>[cub(R[0])-cub(R[1]),cub(R[2])-cub(R[3])];
const [G0,D0]=score(E),[G1,D1]=score(F);
A.equal(G0-G1,-2639); A.equal(G0-D0,G1-D1); A.equal((G0-G1)%(29*13),-0);
let models=0,fieldEdges=0,absoluteAliases=0,crossRayAliases=0,pairReads=0,
  maxAgainstOneSourceRay=0,maxOrderedTargetPairsAtFixedRays=0,maxPerFieldGapPair=0;
for(const p of [19,23,29,31,37,41,43,47,53,59,61]) {
 const mod=x=>(x%p+p)%p, inv=x=>{x=mod(x);for(let t=1;t<p;t++)if(mod(t*x)===1)return t;throw Error("inverse zero");};
 const pow=(a,n)=>{let y=1;while(n--){y=mod(y*a)}return y};
 for(const [kap,a,d] of [[0,3,7],[1,3,7],[2,1,4],[0,7,9]]) {
  const ff=x=>mod(x*x*x+kap*x);
  if(!mod(a*d*(a-d))||!mod(16*kap**3+27*a*a)||!mod(16*kap**3+27*d*d)) continue;
  const c=mod(a-d), fa=[], fd=[];
  for(let x=0;x<p;x++)for(let y=0;y<p;y++){const v=mod(ff(x)-ff(y));if(v===mod(a))fa.push([x,y]);if(v===mod(d))fd.push([x,y]);}
  const raw=[], seen=new Set, rays=new Set();
  for(const [x,y] of fa)for(const [u,v] of fd){
   const j=mod(x-y),r=mod(u-v);if(!j||!r||j===r)continue;
   // One legal finite-field midpoint sign per physical gap pair.
   const key=j+","+r;if(seen.has(key))continue;
   const z=mod(j*inv(r)),lam=inv(z);
   if(pow(z,3)===mod(a*inv(d))||pow(z,3)===pow(mod(a*inv(d)),3))continue;
   if(pow(lam,3)===mod(d*inv(a))||pow(lam,3)===pow(mod(d*inv(a)),3))continue;
   if(rays.size>=5&&!rays.has(z))continue;
   rays.add(z);seen.add(key);raw.push({x,y,u,v,j,r,z,lam,id:raw.length});
  }
  if(raw.length<3)continue;models++;maxPerFieldGapPair=Math.max(maxPerFieldGapPair,1);
  const both=new Map, scores=new Map;
  for(const X of raw){
   const labels=[];
   for(const Y of raw){
    const b0=X.x-Y.x,b1=X.y-Y.y,b2=X.u-Y.u,b3=X.v-Y.v;
    const D=mod((b0-b2)*(b1-b3));
    const I=mod(c*(X.j-X.r)*Y.j*Y.r*(Y.j-Y.r)*mod(X.j*Y.j-X.r*Y.r));
    if(!D||!I)continue;
    const H=mod(mod(b0*b1-b2*b3)*mod(ff(X.x)-ff(X.u)-ff(Y.x)+ff(Y.u))*inv(D));
    labels.push({Y,H,I});fieldEdges++;
   }
   for(const U of labels)for(const V of labels){
    if(U.Y.id!==V.Y.id&&U.I===V.I&&U.H===V.H){
     absoluteAliases++; if(U.Y.lam!==V.Y.lam)crossRayAliases++;
     const t=X.z+"/"+U.Y.id+"/"+V.Y.id;
     const f=(both.get(t)||0)+1;both.set(t,f);
     maxAgainstOneSourceRay=Math.max(maxAgainstOneSourceRay,f);A.ok(f<=63);
    }
    const z=X.id+"/"+U.Y.lam+"/"+V.Y.lam+"/"+mod(U.H+V.H)+"/"+mod(U.I*V.I);
    const n=(scores.get(z)||0)+1;scores.set(z,n);pairReads++;
    maxOrderedTargetPairsAtFixedRays=Math.max(maxOrderedTargetPairsAtFixedRays,n);
    A.ok(n<=4*2*(3**4)*7);
   }
  }
 }
}
A.ok(models>0&&fieldEdges>0&&pairReads>0&&crossRayAliases>0);
console.log(JSON.stringify({trueNativeEdge:1,p:29,Q:13,models,fieldEdges,absoluteAliases,crossRayAliases,pairReads,
  maxPerFieldGapPair,maxAgainstOneSourceRay,maxOrderedTargetPairsAtFixedRays,
  note:"field models are not additional physical integer stock"}));
