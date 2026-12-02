(function(){
const P=[[162n,1n],[28n,1n],[336n,12n],[44n,12n],[108n,9n],[2n,9n],[340n,10n],[120n,10n]],C=[[0,4],[6,1],[5,2],[3,7]],pairs=[];
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pairs.push([i,j]);
const f=x=>x**3n,mod=(v,p)=>((v%p)+p)%p,req=(v,m)=>{if(!v)throw Error(m);},distinct=v=>new Set(v).size===v.length;
const cp=([a,b])=>[a**3n,3n*a*a*b,3n*a*b*b,b**3n],sq=([a,b])=>[a*a,2n*a*b,b*b],add=(a,b,s=1n)=>a.map((v,i)=>v+s*b[i]),ep=(a,s)=>a.reduceRight((v,c)=>v*s+c,0n);
const nonprop=(a,b)=>a.some((v,i)=>v*b[3]!==b[i]*a[3]);
const V=C.map(([i,j])=>add(cp(P[i]),cp(P[j]),-1n)),T=add(V[0],V[1],-1n),U=add(V[0],V[2],-1n);
req(T.join()===add(V[2],V[3],-1n).join(),"literal whole scalar polynomial");
req(T.join()==="-36290232,-3701844,-127674,-1727"&&U.join()==="40924864,3827952,118908,271","literal axis cubics");
for(const z of [T,U]){req(z[3]%43n!==0n,"unramified test degree");for(let s=0n;s<43n;s++)req(ep(z,s)%43n!==0n,"irreducible mod43");}
for(const W of [...V,add(V[0],V[2]),U])req(nonprop(W,T),"native score-no-shared-factor");
for(const W of [...V,add(V[0],V[1]),T])req(nonprop(W,U),"switched score-no-shared-factor");
for(const [i,j]of [[0,1],[2,3],[0,2],[1,3]])for(const k of [-1n,1n]){const [a,b]=C[i],[c,d]=C[j];req(P[a].some((v,e)=>v-P[b][e]+k*(P[c][e]-P[d][e])!==0n),"native gap rejection polynomial");req(P[a].some((v,e)=>v+P[b][e]-P[c][e]-P[d][e]!==0n),"native sum rejection polynomial");}
function pow(a,e,p){let z=1n;for(a=mod(a,p);e>0n;e>>=1n,a=a*a%p)if(e&1n)z=z*a%p;return z;}
function inv(a,p){req(mod(a,p)!==0n,"inverse");return pow(a,p-2n,p)}
function prime(n){for(let j=2n;j*j<=n;j++)if(n%j===0n)return false;return n>=2n;}
function crt(rows){let x=0n,m=1n;for(const [p,r]of rows){x+=m*mod((r-x)*inv(m,p),p);m*=p;}return [x||m,m];}
let cand=1009n;const checks=[],mods=[[503n,170n],[509n,387n],[31n,1n],[37n,0n],[563n,0n]];
for(const [i,j]of pairs)for(const [kk,ll]of pairs){const k=kk+4,l=ll+4;
  const a=P[i][0]+P[j][0]-P[k][0]-P[l][0],b=P[i][1]+P[j][1]-P[k][1]-P[l][1],c=b+12n;
  const t=add(add(cp(P[i]),cp(P[j])),add(cp(P[k]),cp(P[l])),-1n),hom=(d)=>[i,j,k,l].reduce((x,q,k)=>x+(k<2?1n:-1n)*f(P[q][0]*d-P[q][1]*a),0n);
  req([a,b,c,hom(b),hom(c)].every(v=>v%53n!==0n),"every recut cert mod53");
  for(const op of [x=>x,sq,cp])req(add(add(op(P[i]),op(P[j])),add(op(P[k]),op(P[l])),-1n).some(v=>v!==0n),"cross pair polynomial nonidentity");
  const pp=[];for(const d of [b,c]){while(!prime(cand)||(a*d*hom(d))%cand===0n)cand++;const p=cand++;mods.push([p,mod(-a*inv(d,p),p)]);pp.push(p);}
  checks.push({a,b,c,t,pp});
}
const [s,B]=crt(mods),R=P.map(([x,y])=>x+y*s),tt=ep(T,s),uu=ep(U,s);
req(R.every(x=>x>0n)&&distinct(R)&&tt&&uu,"positive distinct original 8");
req(R.slice(0,4).reduce((a,x)=>a+f(x),0n)===R.slice(4).reduce((a,x)=>a+f(x),0n),"actual scalar collision");
for(const {a,b,c,t,pp:[p,q]} of checks){const t0=ep(t,s),h1=a+b*s,h2=a+c*s;req(t0&&h1&&h2&&h1%p===0n&&h2%q===0n&&h1%q!==0n&&h2%p!==0n&&t0%p!==0n&&t0%q!==0n,"two exclusive actual h primes");}
for(const [i,j]of pairs)for(const [k,l]of pairs)for(const op of [x=>x,x=>x*x,f])req(op(R[i])+op(R[j])!==op(R[k+4])+op(R[l+4]),"actual frozen cross-pair inequality");
function clean(R,p){const F=R.map(x=>mod(f(x),p)),D=R.map(x=>mod(3n*x*x,p));req(F.every(x=>x!==0n)&&D.every(x=>x!==0n)&&distinct(F.map(x=>x>p-x?p-x:x))&&distinct(D)&&distinct(R.map(x=>mod(x,p))),"literal p/q/r generic");}
function row(p,idx){const v=C.map(([i,j])=>mod(f(R[i])-f(R[j]),p)),g=C.map(([i,j])=>mod(R[i]-R[j],p)),S=C.map(([i,j])=>mod(R[i]+R[j],p));const [a,b,c,d]=idx;req(v[a]===v[b]&&v[c]===v[d]&&v[a]&&v[c]&&v[a]!==v[c]&&v[a]!==mod(-v[c],p),"native two rows");for(const [i,j] of [[a,b],[c,d]])req(g[i]&&g[j]&&g[i]!==g[j]&&g[i]!==mod(-g[j],p)&&S[i]!==S[j],"native gap/squared-gap/sum");}
for(const p of [503n,509n,563n])clean(R,p);
row(503n,[0,1,2,3]);row(509n,[0,2,1,3]);
function noncube(R,p){const F=R.map(x=>mod(f(x),p)), S=F.reduce((a,v)=>a+v,0n),C=new Set(Array.from({length:Number(p)},(_,i)=>mod(f(BigInt(i)),p)));req(F.every(v=>!C.has(mod(S-v,p))),"all left/right triple no cube");}
noncube(R.slice(0,4),31n);noncube(R.slice(4),37n);
const h1=-258n-17n*s,h2=-258n-5n*s;
req((h1-h2)%563n===0n&&h1%563n!==0n&&h2%563n!==0n,"same unit residue h");
req(T[0]%43n!==0n&&258n%43n===0n,"fixed rational orbits differ");

const pC=563n,ToF=([x,u,y,z])=>{const i=inv(x+u-y-z,pC);return [x+u+y+z,x-u+y-z,x-u-y+z].map(a=>Number(mod(a*i,pC)))};
const J=ToF([R[0],R[1],R[4],R[6]]),K=ToF([R[5],R[7],R[2],R[3]]);
function dist(V,W,n){const key=(a,b,c)=>(a*n+b)*n+c,m=(v)=>((v%n)+n)%n;const goal=key(...W),seen=new Set([key(...V)]),stack=[key(...V)],d=[0];for(let j=0;j<stack.length;j++){const q=stack[j];if(q===goal)return [d[j],j+1];const c=q%n,b=Math.floor(q/n)%n,a=Math.floor(q/(n*n));for(const z of [key(m(-2*b*c-a),b,c),key(a,m(-2*a*c-b),c),key(a,b,m(-2*a*b-c)),key(b,a,c),key(a,c,b)])if(!seen.has(z)){seen.add(z);stack.push(z);d.push(d[j]+1)};}return null;}
const distInfo=dist(J,K,Number(pC));req(distInfo,"same actual modulo orbit");
const result={shortest_displayed_generators:distInfo[0],visited_modular_vertices:distInfo[1],precise_recuts:checks.length,exclusive_primes:2*checks.length,CRT_digits:String(B).length,actual_height_digits:String(R.reduce((a,b)=>a>b?a:b)).length,native_primes:[503,509,563],all_checks:true};
if(typeof console!=="undefined")console.log(result);return result;
})()
