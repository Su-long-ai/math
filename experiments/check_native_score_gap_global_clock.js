// node experiments/check_native_score_gap_global_clock.js
// One shared ordinary exponent over all three native primes, original signed octet weights.
// Exact integer lags, residue-injective ±f; floating point only for classical complex phases.
const mod=(z,p)=>(z%p+p)%p,add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],ab=z=>Math.hypot(...z),sq=z=>z[0]**2+z[1]**2,ex=(t,p)=>[Math.cos(2*Math.PI*mod(t,p)/p),Math.sin(2*Math.PI*mod(t,p)/p)];
function prep(p,n){let iv=[0,1],logs=[],gen=1;for(let g=2;g<p;g++){let v=1,t=[];for(let i=0;i<p-1;i++){t[v]=i;v=v*g%p;}if(t.filter(x=>x>=0).length===p-1){gen=g;logs=t;break;}}for(let i=2;i<p;i++)iv[i]=mod(-Math.floor(p/i)*iv[p%i],p);const m=z=>mod(z,p),f=x=>x**3;
 let S=Array.from({length:n},(_,i)=>i+1);if(new Set(S.flatMap(a=>[m(f(a)),m(-f(a))])).size!==2*n)throw Error('signed collision');let rows=new Map();
 for(let a of S)for(let y of S)for(let b of S)for(let v of S){let t=f(a)-f(y)-f(b)+f(v);if(!t||t%p||new Set([a,y,b,v]).size!==4)continue;
 if(!rows.has(t))rows.set(t,[]);rows.get(t).push({f:[a,y,b,v],G:m(f(a)-f(y)),g:m(f(b)-f(a)),j:m(a-y),k:m(b-v),B:m(b-a),u:m(v-y)});}
 let W=0,A=0,clock=Array(21).fill(0),worst=0,liveRows=0,maxLevels=0,maxPlane=0;
 for(let [t,R] of rows){let fold=new Map();for(let x of R){let k=x.G+','+x.j;fold.set(k,(fold.get(k)||0)+1);}for(let v of fold.values())maxPlane=Math.max(maxPlane,v);
 for(let x of R){let ztab=new Map(),w=0;for(let y of R){if(new Set(x.f.concat(y.f)).size!==8)continue;let C=m(x.G-y.G),Z=m(C*(x.j-y.j)),den=m((y.B-x.B)*(y.u-x.u)),I=m(m(Z*(x.k-y.k))*m(x.j*x.k-y.j*y.k)*m(x.k*y.k)),H=m(m((y.g-x.g)*(x.B*x.u-y.B*y.u))*iv[den]);
 if(!den||!H||!I||!Z)continue;let sign=(x.f[0]*y.f[2]+x.f[1]+y.f[1])%3===1?-1:1,b=mul(ex(H,p),ex(logs[I]*5,p-1)).map(v=>v*sign),o=ztab.get(Z)||{k:0,s:[0,0]};o.k++;o.s=add(o.s,b);ztab.set(Z,o);w++;}
 if(!w)continue;liveRows++;W+=w;const M=Math.max(...[...ztab.values()].map(o=>o.k));A+=M;maxLevels=Math.max(maxLevels,ztab.size);
 let left=0,right=0;for(let o of ztab.values())right+=sq(o.s);if(right>M*w+1e-8)throw Error('weighted atom cap');
 for(let k=0;k<p-1;k++){let v=[0,0];for(let [z,o] of ztab)v=add(v,mul(o.s,ex(logs[z]*k,p-1)));left+=sq(v)/(p-1);if(k>0&&k<=21)clock[k-1]+=ab(v);}
 worst=Math.max(worst,Math.abs(left-right));}}
 if(!A||worst>1e-7)throw Error('empty/native Plancherel');
 // On a nonzero prediction menu the convolution Fourier transform is exactly a sum of Kloostermans.
 let menu=[1,5,11],freq=[[0,1],[1,0],[1,2],[2,3],[3,7],[0,0]],err=0;for(let [u,v] of freq){let a=[0,0],b=[0,0];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(menu.includes(m(x*y)))a=add(a,ex(u*x+v*y,p));
 if(!u&&!v)b=[menu.length*(p-1),0];else if(!u||!v)b=[-menu.length,0];else for(let s of menu){let f=[0,0];for(let x=1;x<p;x++)f=add(f,ex(x+u*v*s*iv[x],p));if(ab(f)>2*Math.sqrt(p)+1e-8)throw Error('Weil');b=add(b,f);}err=Math.max(err,ab([a[0]-b[0],a[1]-b[1]]));}
 if(err>1e-7)throw Error('menu FT');return {p,n,W,A,liveRows,maxLevels,maxPlane,clock,worst,err};}
const all=[[47,22],[53,24],[59,28]].map(a=>prep(...a)),W=all.reduce((s,v)=>s+v.W,0),A=all.reduce((s,v)=>s+v.A,0),c=all.map(v=>v.clock).reduce((a,b)=>a.map((z,i)=>z+b[i])),spec=c.reduce((s,v)=>s+v*v,0)/c.length;
if(spec>(58/21)*W*A+1e-6)throw Error('global shared weighted clock');
const out={bins:all.map(({clock,...v})=>v),totalW:W,totalMaxAtoms:A,actualCommonClockRMS:Math.sqrt(spec),provedUpper:Math.sqrt((58/21)*W*A)};if(typeof console!=='undefined')console.log(JSON.stringify(out));out;