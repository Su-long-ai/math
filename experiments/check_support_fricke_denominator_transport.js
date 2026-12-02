(function(){
const P=[[157n,1n],[41n,1n],[310n,12n],[50n,12n],[137n,9n],[61n,9n],[314n,10n],[46n,10n]],C=[[0,4],[6,1],[5,2],[3,7]];
const f=x=>x**3n, mod=(a,p)=>((a%p)+p)%p;
function req(a,msg){if(!a)throw Error(msg)}
function eq(a,b,msg){req(String(a)===String(b),msg+" "+a+" != "+b)}
function distinct(a){return new Set(a).size===a.length}
const cp=([a,b])=>[a**3n,3n*a*a*b,3n*a*b*b,b**3n],add=(a,b,s=1n)=>a.map((v,i)=>v+s*b[i]);
const ep=(a,s)=>a.reduceRight((v,c)=>v*s+c,0n);
const V=C.map(([i,j])=>add(cp(P[i]),cp(P[j]),-1n)),T=add(V[0],V[1],-1n),U=add(V[0],V[2],-1n);
eq(T,add(V[2],V[3],-1n),"literal full cubic identity");
eq(T,[-29591683n,-3385653n,-126897n,-1727n],"literal t polynomial");
eq(U,[30862559n,2926317n,86277n,271n],"literal transverse polynomial");
for(const F of [T,U]){req(F[3]%41n!==0n,"leading cubic");for(let s=0n;s<41n;s++)req(ep(F,s)%41n!==0n,"no root at 41");}
const nonprop=(a,b)=>a.some((v,i)=>v*b[3]!==b[i]*a[3]);
for(const W of [...V,add(V[0],V[2]),U])req(nonprop(W,T),"native score resultant");
for(const W of [...V,add(V[0],V[1]),T])req(nonprop(W,U),"switched score resultant");
function ldiff(i,j){return [P[i][0]-P[j][0],P[i][1]-P[j][1]];}
function lsum(i,j){return [P[i][0]+P[j][0],P[i][1]+P[j][1]];}
function diff(a,b){return a.map((u,i)=>u-b[i])}
for(const ij of [[0,1],[2,3],[0,2],[1,3]]){
 const [i,j]=ij, gi=ldiff(...C[i]),gj=ldiff(...C[j]),si=lsum(...C[i]),sj=lsum(...C[j]);
 for(const a of [gi,gj,diff(gi,gj),diff(gi,gj.map(e=>-e)),diff(si,sj)])req(a.some(x=>x!==0n),"nonzero secant rejection polynomial");
}
const sqp=([a,b])=>[a*a,2n*a*b,b*b];
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=4;k<8;k++)for(let l=k+1;l<8;l++)for(const op of [a=>a,sqp,cp])req(add(add(op(P[i]),op(P[j])),add(op(P[k]),op(P[l])),-1n).some(x=>x!==0n),"nonidentity opposite pair");
function pow(a,e,p){let z=1n;for(a=mod(a,p);e>0n;e>>=1n,a=a*a%p)if(e&1n)z=z*a%p;return z;}
function inv(a,p){req(mod(a,p)!==0n,"inverse");return pow(a,p-2n,p)}
function crt(rows){let x=0n,m=1n;for(const [p,r] of rows){x+=m*mod((r-x)*inv(m,p),p);m*=p;}return x||m;}
function actual(s){return P.map(([a,b])=>a+b*s)}
function clean(p,R){const F=R.map(x=>mod(f(x),p)),W=R.map(x=>mod(3n*x*x,p)),J=R.map(x=>mod(x,p));req(!F.includes(0n)&&!W.includes(0n)&&distinct(F.map(x=>x>p-x?p-x:x))&&distinct(W)&&distinct(J),"all raw/signed scores/derivatives");}
function row(p,R,idx){const d=C.map(([x,y])=>mod(R[x]-R[y],p)),s=C.map(([x,y])=>mod(R[x]+R[y],p)),v=C.map(([x,y])=>mod(f(R[x])-f(R[y]),p));const [a,b,c,e]=idx;req(v[a]===v[b]&&v[c]===v[e]&&v[a]&&v[c]&&v[a]!==v[c]&&v[a]!==mod(-v[c],p),"distinct true rows");for(const [i,j] of [[a,b],[c,e]])req(d[i]&&d[j]&&d[i]!==d[j]&&d[i]!==mod(-d[j],p)&&s[i]!==s[j],"native gap/sum/square gap");}
function cubesNoTriple(R,p){const vals=R.map(x=>mod(f(x),p)),sum=vals.reduce((a,b)=>a+b,0n),poss=new Set(Array.from({length:Number(p)},(_,i)=>mod(BigInt(i)**3n,p)));req(vals.every(v=>!poss.has(mod(sum-v,p))),"full triple noncube");}
function fricke(R,p){const [x,u,y,z]=R,h=x+u-y-z,all=[x+u+y+z,x-u+y-z,x-u-y+z];return all.map(v=>Number(mod(v*inv(h,p),p)));}
function orbit(R,Q,r){const n=Number(r), key=(a,b,c)=>(a*n+b)*n+c,N=(v)=>((v%n)+n)%n;const goal=key(...Q),seen=new Set([key(...R)]),stack=[key(...R)],depth=[0];for(let j=0;j<stack.length;j++){const w=stack[j];if(w===goal)return [j+1,depth[j]];const c=w%n,b=Math.floor(w/n)%n,a=Math.floor(w/(n*n));for(const z of [key(N(-2*b*c-a),b,c),key(a,N(-2*a*c-b),c),key(a,b,N(-2*a*b-c)),key(b,a,c),key(a,c,b)])if(!seen.has(z)){seen.add(z);stack.push(z);depth.push(depth[j]+1);}}return 0;}
const p=509n,q=521n,r=563n,s=crt([[p,65n],[q,105n],[7n,4n],[19n,3n],[31n,1n],[37n,1n],[r,0n]]),R=actual(s);
req(R.every(x=>x>0n)&&distinct(R),"eight actual physical distinct roots");
const vals=C.map(([x,y])=>f(R[x])-f(R[y])),t=vals[0]-vals[1],u=vals[0]-vals[2];eq(t,vals[2]-vals[3],"actual t");eq(u,vals[1]-vals[3],"actual u");
req(t&&u&&t%p===0n&&u%q===0n,"literal independent score primes");
const g=C.map(([x,y])=>R[x]-R[y]),h1=g[0]-g[1],h2=g[2]-g[3];
eq(h1,-253n-17n*s,"actual first h");eq(h2,-253n-5n*s,"actual second h");
req(19n&&h1%19n===0n&&h2%19n!==0n&&t%19n!==0n,"first exclusive denominator");
req(h2%7n===0n&&h1%7n!==0n&&t%7n!==0n,"second exclusive denominator");
req((h1-h2)%r===0n&&h1!==h2&&h1%r!==0n&&h2%r!==0n,"ordinary prime common unit Fricke fibre");
for(const z of [p,q,r])clean(z,R);
row(p,R,[0,1,2,3]);row(q,R,[0,2,1,3]);
cubesNoTriple(R.slice(0,4),31n);cubesNoTriple(R.slice(4),37n);
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=4;k<8;k++)for(let l=k+1;l<8;l++)for(const op of [x=>x,x=>x*x,f])req(op(R[i])+op(R[j])!==op(R[k])+op(R[l]),"all frozen pair comparisons");
const B1=fricke([R[0],R[1],R[4],R[6]],r),B2=fricke([R[5],R[7],R[2],R[3]],r),steps=orbit(B1,B2,r);
req(steps,"same modular Fricke orbit by exact search");
eq(ep(T,0n)%23n,-21n,"fixed rational orbit separated at 23");
eq((-253n)%23n,0n,"fixed h0 denominator at 23");
const result={p:Number(p),q:Number(q),r:Number(r),s:String(s),t:String(t),u:String(u),h:[String(h1),String(h2)],exclusive_bad_primes:[19,7],modular_pair:[B1,B2],orbit_vertices_visited:steps[0],displayed_generator_distance:steps[1],all_frozen:true};
if(typeof console!=="undefined")console.log(result);return result;
})()
