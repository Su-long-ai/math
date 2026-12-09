// One old real four-slot source, one proper native prime, all its unit target completions.
// node experiments/check_original_same_source_quadratic_zero.js
const D=3367,C=728,p=47,s=14,f=x=>x**3,mod=x=>(x%p+p)%p;
const V=[[9,0],[1,0],[12,0],[10,0],[15,1],[2,1],[16,1],[9,1],[34,1],[33,1]],score=([a,b])=>a**3*(b?C:D),value=([a,b])=>a*(b?s:1),seen=[];
if(new Set(V.flatMap(v=>[score(v),-score(v)])).size!==20)throw Error('rational score injection');
for(let i=0;i<V.length;i++)for(let j=0;j<V.length;j++)if(score(V[i])-score(V[j])===C*D)seen.push([i,j]);
if(JSON.stringify(seen)!=='[[0,1],[2,3],[4,5],[6,7],[8,9]]')throw Error('other native score limit');
const arr=V.map(value),src=[9,1,2*s,15*s],t=C-D*s**3;
if(!t||t%p||new Set(arr.flatMap(v=>[mod(f(v)),mod(-f(v))])).size!==20)throw Error('bad original prime or signed scores');
const inv=x=>{x=mod(x);for(let i=1;i<p;i++)if(i*x%p===1)return i;throw Error('pole');},leg=z=>{let x=mod(z);if(!x)return 0;for(let i=1;i<p;i++)if(i*i%p===x)return 1;return -1;};
function R([a,y,b,v]){return {B:mod(b-a),u:mod(v-y),j:mod(a-y),k:mod(b-v),g:mod(f(b)-f(a)),G:mod(f(a)-f(y))};}
const tr=[9,1,2*s,15*s],out=[],nr=new Set();for(const b of arr)for(const v of arr)for(const z of arr)for(const w of arr){let x=[9,1,b,v],y=[2*s,15*s,z,w],t0=f(9)-f(1)-f(b)+f(v);if(!t0||t0%p||t0!==f(2*s)-f(15*s)-f(z)+f(w)||new Set(x.concat(y)).size!==8)continue;
 let A=R(x),B=R(y),h=mod(mod((B.g-A.g)*(A.B*A.u-B.B*B.u))*inv((B.B-A.B)*(B.u-A.u))),I=mod(mod((A.G-B.G)*(A.j-B.j))*mod((A.k-B.k)*(A.j*A.k-B.j*B.k))*mod(A.k*B.k)),target=leg(A.k*B.k);
 if(!I||!h)throw Error('not in live port');out.push({x,y,t:t0,H:h,I,sign:leg(h*I),target});}
if(out.length!==2||out[0].t!==out[1].t||out[0].sign*out[1].sign!==-1||out.some(z=>z.target!==-1))throw Error(JSON.stringify(out));
const result={p,s,source:src,t,scorePairs:seen,targets:out};if(typeof console!=='undefined')console.log(JSON.stringify(result));result;