// Exact finite check of adaptive algebraic menus on actual same-carry cubes.
function run(){
 const ck=(b,m)=>{if(!b)throw Error(m)},mod=(x,p)=>(x%p+p)%p,cube=x=>x*x*x;
 const p=43,A=[1,2,3,4,6,8,10,11,13,14,16,19,20,21,23,24,26,27,29,32,34,40],P=x=>cube(x),ph=x=>3*x*x;
 const mp=new Map,pts=[];for(let x of A)for(let y of A){let T=P(x)+P(y),C=mod(T,p),B=mod(ph(x)+ph(y),p);let v={x,y,T,C,B};pts.push(v);let ar=mp.get(T)||[];ar.push(v);mp.set(T,ar)}
 const levels=new Map;for(const u of pts)for(const v of pts){let t=u.T-v.T;if(!t||t%p!==0||new Set([u.x,u.y,v.x,v.y]).size!==4)continue;let q=levels.get(t)||[];q.push({u,v});levels.set(t,q)}
 let affine=0,vert=0,fullTranslate=0,examined=0;
 for(const [t,rows] of levels)for(const base of rows){const sl=mod(base.u.x+2*base.v.y,p), b=mod(base.u.B-sl*base.u.C,p),x0=base.u.x;
   let cov=(v)=>mod((v.C-cube(x0))**2*27-(v.B-3*x0*x0)**3,p)===0;
   // The implicit genuine translate has (B-3*x0²)^3=27(C-x0³)^2. It contains all second roots at x=x0.
   ck(A.every(y=>cov({C:mod(P(x0)+P(y),p),B:mod(ph(x0)+ph(y),p)})),'contained real translate');
   for(const r of rows){if(r===base)continue;examined++;
     if(mod(r.u.B-sl*r.u.C,p)===b)affine++;
     if(r.u.C===base.u.C)vert++;if(cov(r.u))fullTranslate++;
     ck(mp.get(r.u.T-t).some(v=>v.x===r.v.x&&v.y===r.v.y),'same-carry exact complement')}
 }
 ck(examined>0&&affine>0&&vert>0&&fullTranslate>0,'nonempty control');
 return {p,n:A.length,exactNonzeroNativeLevels:levels.size,examined,affine,vertical:vert,translatedCubic:fullTranslate}
}
if(typeof module!=='undefined'&&require.main===module)console.log(run());
