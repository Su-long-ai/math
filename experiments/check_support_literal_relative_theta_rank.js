'use strict';
const ck=(x,m)=>{if(!x)throw Error(m)};
function run(p,k){
 const r=x=>(x%p+p)%p,iv=Array(p).fill(0);
 for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(r(a*b)===1){iv[a]=b;break}
 const prod=(a,b)=>{let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=r(c[i+j]+a[i]*b[j]);return c};
 let par=0,critical=0;
 for(let x=1;x<p;x+=2)for(let y=1;y<p;y+=3)if(x!==y&&r(x+y)){
   const j=r(x-y),M=r(x+y);
   for(let b of [j,r(-2*j),r(j+5),r(2*j+7)]){
     let dr=prod([-x,1],[b*b-b*y+y*y+k,y-2*b,1]),ds=prod([-b-y,1],[x*x+k,x,1]),D=dr.map((v,i)=>r(v-ds[i]));
     ck(D[3]===0&&D[2]===r(-2*j-b),'true theta parallel denominator degree');
     if(D[2]){
       let first=r(-b-D[1]*iv[D[2]]);
       ck(first===r((b-j)*M*iv[r(2*j+b)]),'true theta parallel first term');par++;
     }else{
       ck(D[1]===r(-3*j*M),'critical parallel leading term');
       let first=r(-b-D[0]*iv[D[1]]);
       ck(first===r(j-M*iv[4]-(3*j*j+4*k)*iv[r(4*M)]),'critical parallel Laurent first term');critical++;
     }
   }
 }
 // Test the three coefficient constraints for the actual parallel-marker
 // relative Q with no exceptional denominator, using real native source rows.
 const f=Array.from({length:p},(_,x)=>r(x**3+k*x)),pairs=Array.from({length:p},()=>[]);
 for(let x=1;x<p;x++)for(let w=1;w<p;w++)if(x!==w)pairs[r(f[x]+f[w])].push([x,w]);
 const sources=[];
 for(let C=1;C<8;C++)for(let L of pairs[C].slice(0,17))for(let R of pairs[C].slice(0,17)){
   const [x,u]=L,[y,v]=R;
   if(new Set([x,y,u,v]).size!==4||!r(x+y)||!r(u+v)||!r(f[x]-f[y]))continue;
   sources.push([r(x-y),r(u-v),r(x+y),r(u+v)]);
 }
 let relativeChecks=0,badMates=0;
 const q=sources[0],[j,a, ,N]=q;
 for(let z of sources){
   const [jp,b,Mp,Np]=z;
   if(j===jp||!r(2*jp+j)||r(2*a-j)===0||r(2*b-j)===0)continue;
   const C1=r((j-jp)*Mp*iv[r(2*jp+j)]),dN=r(N-Np);
   const zero=!r(j*j*dN-2*j*(a+b)*C1)
       &&!r(j*((2*b-a)*N-(2*a-b)*Np)-4*a*b*C1)
       &&!r(-2*a*b*dN+C1*j*j);
   if(zero){
     ck(!r(j**3-4*a*b*(a+b)),'forgot true exceptional second gap');
     if(a!==b&&r(2*a+b))ck(!r(2*(2*a+b)*C1-3*j*N),'fixed exceptional midpoint');
     badMates++;
   }
   relativeChecks++;
 }
 return {p,k,parallelChecks:par,criticalParallelChecks:critical,relativeChecks,badMates};
}
console.log([[47,0],[59,2],[101,5],[743,0]].map(([p,k])=>run(p,k)));
