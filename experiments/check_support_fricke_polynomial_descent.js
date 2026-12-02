(function(){
function trim(a){while(a.length>1&&a.at(-1)===0n)a.pop();return a}
function add(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n)))}
function sc(a,t){return trim(a.map(e=>e*t))}
function mul(a,b){const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return trim(c)}
function cube(a){return mul(a,mul(a,a))}
function ep(a,z){return a.reduceRight((s,e)=>s*z+e,0n)}
function eq(a,b,msg){if(String(a)!==String(b))throw Error(msg+': '+a+' != '+b)}
const H=2n, h=4n;
function rootp([x,S,T]) {return [add(add(x,[1n]),add(S,T)),add(add(x,[1n]),sc(add(S,T),-1n)),
add(add(x,[-1n]),add(S,sc(T,-1n))),add(add(x,[-1n]),sc(add(S,sc(T,-1n)),-1n))]}
function move(z,j){const [u,v]=z.filter((_,i)=>i!==j);const out=z.map(x=>x.slice());out[j]=add(sc(mul(u,v),-2n),sc(z[j],-1n));return out}
let profiles=0,descents=0,positive_checks=0;
for(const q of [0n,1n,3n,8n])for(const k of [-7n,0n,5n]){
 const K=1n+q*q,t=2n*k*H+2n*H**3n+6n*(H**3n*q*q/4n);
 const f=(p)=>add(cube(p),sc(p,k)),start=[[1n],[0n,1n],[q,-1n]];
 function walk(z,d){
   const [x,S,T]=z,p=rootp(z),f0=mul(x,x),f1=mul(S,S),f2=mul(T,T),mix=sc(mul(x,mul(S,T)),2n);
   eq(add(add(f0,f1),add(f2,mix)),[K],"Fricke polynomial identity");
   eq(p.reduce((a,u,i)=>add(a,sc(u,i<2?1n:-1n)),[0n]),[h],"ordinary defect");
   eq(p.reduce((a,u,i)=>add(a,sc(f(u),i<2?1n:-1n)),[0n]),[t],"literal score");
   eq(h*(4n*t-h**3n-4n*k*h),12n*H**4n*q*q,"literal norm label");
   let ds=z.map((u,i)=>[u.length-1,i]).sort((a,b)=>a[0]-b[0]);
   if(ds[0][0]>0){eq(ds[2][0],ds[0][0]+ds[1][0],"max degree");eq(move(z,ds[2][1])[ds[2][1]].length-1,ds[1][0]-ds[0][0],"descent degree");descents++}
   for(const v0 of [6n,9n]){const [X,u,v,w]=p.map(a=>ep(a,v0));if([X,u,v,w].some(a=>a<=0n)||new Set([X,u,v,w]).size!==4)continue;
      let ff=x=>x**3n+k*x;eq(ff(X)-ff(X-h)-t,-3n*(v+w)*(u-v)*(u-w),"three actual factors");positive_checks++}
   profiles++;
   if(d>0)for(let j=0;j<3;j++)walk(move(z,j),d-1);
 }
 walk(start,4);
}
const P=rootp(move([[1n],[0n,1n],[3n,-1n]],0)),A=P.map(a=>ep(a,6n)),B=P.map(a=>ep(a,9n));
eq(A,[39n,33n,43n,25n],"first physical block");
eq(B,[111n,105n,121n,91n],"second physical block");
eq(new Set([...A,...B]).size,8,"eight actual physical roots");
for(const v of [A,B])eq(v[0]**3n+v[1]**3n-v[2]**3n-v[3]**3n,124n,"nonzero pure score");
const result={profiles,descents,positive_checks,actual_roots:[...A,...B].map(Number),t:124,h:4,physical_signed_squareclass:3};
if(typeof console!=="undefined")console.log(result);return result;
})()
