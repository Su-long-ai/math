// Exact finite audit of joint shallow rectangle orthogonality on honest score products.
// All assignments below are genuine field points; the finite fixture alone isn't an integer-density estimate.
const mod=(x,p)=>(x%p+p)%p;
let out={products:0,rows:0,edges:0,sourcePairs:0,relativeValues:0,maxRayFibre:0,dataRectangles:0,nontrivialRectangles:0,bothRadial:0,targetOnlyRadial:0,sourceOnlyRadial:0,largestTraceOverCube:0};
for(const p of [11,13,17,19,23])for(const t of [0,1]){
 const fix=x=>mod(x,p), a=1,d=2,C=fix(a-d),f=x=>fix(x*x*x+t*x);
 if(!fix((27*a*a+16*t*t*t)*(27*d*d+16*t*t*t)))continue;
 const inv=Array.from({length:p},(_,i)=>i?[...Array(p).keys()].find(h=>i*h%p===1):0);
 const cl=g=>{let z=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(fix(f(x)-f(y))===g)z.push([x,y]);return z};
 let all=[];for(const [x,y] of cl(a))for(const [X,Y] of cl(d)){let j=fix(x-y),r=fix(X-Y),l=fix(r*inv[j]);
 if(!l||l===1||!fix(l**6-1)||!fix(l*l-4*l+1)||!fix(j**3*d-r**3*a)||!fix(j**3*d**3-r**3*a**3))continue;
 all.push({x,y,X,Y,j,r,l});}
 // deterministic dispersed subroster for cubic loops
 all=all.filter((_,i)=>i%Math.max(1,Math.ceil(all.length/110))===0);
 let m=all.length;if(m<2)continue;
 const K=all.map(e=>all.map(v=>{let {x,y,X,Y,j,r}=e,{x:u,y:w,X:U,Y:V,j:k,r:s}=v;
 let I=fix(C*(j-r)*k*s*(k-s)*(j*k-r*s)), D=fix((x-u-X+U)*(y-w-Y+V));if(!I||!D)return null;
 let h=fix((f(x)-f(X)-f(u)+f(U))*((x-u)*(y-w)-(X-U)*(Y-V))*inv[D]);return {h,I}}));
 let trace=0;
 for(let e=0;e<m;e++)for(let ep=0;ep<m;ep++){let buckets=new Map,rayCounts=new Map;
 for(let f=0;f<m;f++){let b=K[e][f],c=K[ep][f];if(!b||!c)continue;
 let h=fix(b.h-c.h),ratio=fix(b.I*inv[c.I]),key=h*p+ratio,ray=h*p+all[f].l;
 let n=(rayCounts.get(ray)||0)+1;rayCounts.set(ray,n);if(e!==ep){out.relativeValues++;out.maxRayFibre=Math.max(out.maxRayFibre,n);if(n>63)throw Error("ray fibre")}
 let prev=buckets.get(key)||[];for(let fp of prev)if(e!==ep){if(all[e].l!==all[ep].l&&all[f].l!==all[fp].l)throw Error("nonradial C4");
 let q=all[e].l===all[ep].l?(all[f].l===all[fp].l?"bothRadial":"sourceOnlyRadial"):"targetOnlyRadial";out[q]+=2;out.nontrivialRectangles+=2}
 trace+=2*prev.length+1;prev.push(f);buckets.set(key,prev)}
 if(e!==ep)out.sourcePairs++}
 if(trace>128*m**3)throw Error("trace bound");out.largestTraceOverCube=Math.max(out.largestTraceOverCube,trace/m**3);
 out.products++;out.rows+=m;out.dataRectangles+=trace;out.edges+=K.flat().filter(Boolean).length;
}
console.log(JSON.stringify(out));