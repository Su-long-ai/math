// Two true signed-score levels; weighted Sidon--Walsh covariance Parseval regression.
// The actual C=220 input and edge compiler are shared with
// experiments/check_walsh_early_decoder_covariance.js (b976c505).
const P=[53,59,61,67,71,73,79,83,89,97,101,103], mod=(a,m)=>(a%m+m)%m;
function gcd(x,y){return y?gcd(y,x%y):x}
function inv(x,p){for(let i=1;i<p;i++)if(mod(x*i,p)===1)return i;throw Error("nonunit")}
const f=x=>x*x*x-111n*x, row=t=>{let u=BigInt(t),x=140n*u*u+118n*u+17n,y=140n*u*u+108n*u+17n,X=70n*u*u+59n*u+10n,Y=70n*u*u+19n*u-10n;return {t,x,y,X,Y,j:x-y,r:X-Y,G:f(x)-f(y),C:f(x)-f(y)-f(X)+f(Y)}};
const rows=Array.from({length:160},(_,i)=>row(i+1));
const vmod=(x,p)=>Number((x%BigInt(p)+BigInt(p))%BigInt(p));
const logs={};for(const p of P){let m=p*p,N=p*(p-1);for(let g=2;g<m;g++){if(g%p===0)continue;const a=new Map();let x=1;for(let i=0;i<N&&!a.has(x);i++,x=x*g%m)a.set(x,i);if(a.size===N){logs[p]={a,N};break}}}
const bankLCM=P.map(p=>logs[p].N).reduce((a,b)=>a/gcd(a,b)*b,1);
function edge(E,F,p){
 let {x,y,X,Y,j,r,G,C}=E,{x:u,y:v,X:U,Y:V,j:k,r:s}=F;
 if(C!==220n||F.C!==C||G===F.G||(G-F.G)%BigInt(p)!==0n)return;
 let g=x-u,h=y-v,c=X-U,d=Y-V,A=g-c,B=h-d,N=g*h-c*d, newC=f(x)-f(u)-f(X)+f(U), D= vmod(A*B,p);
 let I=C*(j-r)*k*s*(k-s)*(j*k-r*s);
 let bases=[x,y,X,Y,u,v,U,V].map(z=>vmod(z,p)).map(z=>Math.min(z,p-z));
 if(new Set(bases).size!==8||bases.includes(0)||!D||!vmod(I,p)||!vmod(newC*N,p))return;
 let port=mod(vmod(newC*N,p)*inv(D,p),p), ell=logs[p].a.get(vmod(I,p*p));
 if(ell%p===0)return; // nontrivial on the exclusive p-Sylow.
 return {p,F:F.t,t:G-F.G,I,port,ell,N:logs[p].N};
}
function pow(x,n,m){let z=1n;while(n>0n){if(n%2n)z=z*x%m;x=x*x%m;n/=2n}return z}
function inverse(x,m){let a=x,b=m,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a%b];[u,v]=[v,u-q*v]}return (u%m+m)%m}
const buckets=new Set(), graphs=rows.map(()=>new Map());
for(const E of rows)for(const F of rows){for(const p of P){let a=edge(E,F,p);if(!a)continue;let q=BigInt(p),v=q*q*q,g=pow((a.I%v+v)%v,q-1n,v);if(g===1n)continue;let gi=inverse(g,v),key=p+":"+(gi<g?gi:g);buckets.add(key);graphs[E.t-1].set(F.t-1,{...a,g,gi});break}}
const trueRoots=t=>[rows[t].x,rows[t].y,rows[t].X,rows[t].Y];
const trueP=(a,b)=>rows[a].j*rows[b].j-rows[a].r*rows[b].r;
function slope(a,p,source=true){let A=source?rows[a].j:rows[a].r,B=source?rows[a].r:rows[a].j;if(!vmod(B,p))return null;return vmod(A,p)*inv(vmod(B,p),p)%p}
let clusters=new Map();
let privateR=0,allRegular=0,examples=0,traces=0,finiteAliases=0,maxFibre=0,mx=0;
for(let i=0;i<rows.length;i++)for(let j=0;j<rows.length;j++){let vv=[...graphs[i].keys()].filter(f=>graphs[j].has(f));for(let m=0;m<vv.length;m++)for(let n=m+1;n<vv.length;n++){let x=vv[m],y=vv[n],qs=[graphs[i].get(x).p,graphs[i].get(y).p,graphs[j].get(x).p,graphs[j].get(y).p];if(new Set(qs).size!==4)continue;
let slots=[i,j,x,y].flatMap(t=>[rows[t].x,rows[t].y,rows[t].X,rows[t].Y]);if(new Set(slots).size!==16)continue;privateR++;
const what=(b,p)=>{let bot=vmod(trueP(i,x)*trueP(b,y),p);if(!bot)return null;return vmod(trueP(i,y)*trueP(b,x),p)*inv(bot,p)%p;};
if(qs.some(p=>[i,j].some(t=>slope(t,p)===null)||[x,y].some(t=>slope(t,p,false)===null)||slope(x,p,false)===slope(y,p,false)||slope(i,p)===slope(j,p)||[trueP(i,x),trueP(i,y),trueP(j,x),trueP(j,y)].some(t=>vmod(t,p)===0)))continue;
allRegular++;let key=[i,x,y].join(":");if(!clusters.has(key))clusters.set(key,{p:qs[0],q:qs[1],rr:[]});clusters.get(key).rr.push(j);
let fibre=0;for(let b=0;b<rows.length;b++){let z=qs.slice(0,2).every(p=>slope(b,p)!==null&&what(b,p)===what(j,p)),t=qs.slice(0,2).every(p=>slope(b,p)!==null&&slope(b,p)===slope(j,p));
if(z!==t)throw Error('two early prime comparison misread');traces++;if(z){fibre++;if(rows[b].j*rows[j].r!==rows[j].j*rows[b].r)finiteAliases++}}
maxFibre=Math.max(maxFibre,fibre);
const ord=(z,p)=>{let x=1;for(let k=1;k<p;k++){x=x*z%p;if(x===1)return k}throw Error('nonunit')};let mm=Math.min(...qs.map(p=>ord(what(j,p),p)));mx=Math.max(mx,mm);examples++;
}}


/* Exact ordinary projective classes, tagged by real C; the negative C block
   is the physical sign reflection for the same odd integral cubic. */
function key(a,b){let h=gcd(a,b);a/=h;b/=h;if(b<0n){a=-a;b=-b}return a+"/"+b}
const token=new Map();
for(const C of [220n,-220n])for(const E of rows){
 const m=C/220n;let x=m*E.x,y=m*E.y,X=m*E.X,Y=m*E.Y;
 if(f(x)-f(y)-f(X)+f(Y)!==C)throw Error("reflected C");
 let id=C+":"+key(x-y,X-Y);if(!token.has(id))token.set(id,token.size+1);
}
const ids=(C,t)=>token.get(C+":"+key(rows[t].j,rows[t].r));
const bins=new Map(P.map(p=>[p,new Map()]));
for(const p of P)for(let i=0;i<rows.length;i++){
 const v=slope(i,p);if(v===null)continue;let m=bins.get(p);if(!m.has(v))m.set(v,[]);m.get(v).push(i);
}
const F=512,S=F*F,POLY=0x211; // X^9+X^4+1
function mul(a,b){let z=0;while(b){if(b&1)z^=a;b>>=1;a<<=1;if(a&F)a^=POLY}return z}
for(let a=1;a<F;a++)if(!Array.from({length:F-1},(_,i)=>i+1).some(b=>mul(a,b)===1))throw Error("field");
const code=i=>i+F*mul(mul(i,i),i);
let sm=new Map();
for(let i=1;i<=token.size;i++)for(let j=i+1;j<=token.size;j++){
 const k=code(i)^code(j);if(!k||sm.has(k))throw Error("pair Sidon");sm.set(k,i+":"+j);
}
const hist=new Float64Array(S), B=new Map(), D=new Map();
let self=0,other=0,ind=0,W=0,used=0;
const plus=(m,i,j,v)=>{const key=i*F+j;m.set(key,(m.get(key)||0)+v)};
const w=(C,t)=>1+((C===220n?t:2*t+1)%5)/8;
for(const C of [220n,-220n])for(const [prefix,{p,q,rr}] of clusters){
 let [E,F1,F2]=prefix.split(":").map(Number);if(rr.length<3)continue;
 const norm=rr.reduce((z,b)=>z+w(C,b),0), W_X=w(C,E)*w(C,F1)*w(C,F2)*norm;
 W+=W_X;used++;
 let up=new Map(),uq=new Map();
 for(const b of rr){
  const cs=bins.get(p).get(slope(b,p)), ds=bins.get(q).get(slope(b,q));
  const bp=cs.reduce((z,t)=>z+w(C,t),0),bq=ds.reduce((z,t)=>z+w(C,t),0);
  const pi=w(C,b)/norm;
  for(const a of cs){
   const i=ids(C,a),pa=w(C,a)/bp;up.set(i,(up.get(i)||0)+pi*pa);
   for(const c of ds){
    const j=ids(C,c),pc=w(C,c)/bq,amount=W_X*pi*pa*pc;
    plus(B,i,j,amount);
    if(i===j){if(i===ids(C,b))self+=amount;else other+=amount;}
   }
  }
  for(const c of ds){const j=ids(C,c);uq.set(j,(uq.get(j)||0)+pi*w(C,c)/bq);}
 }
 for(const [i,ai] of up)for(const [j,aj] of uq){const v=W_X*ai*aj;plus(D,i,j,v);if(i===j)ind+=v}
}
for(const [k,v] of B)hist[code(Math.floor(k/F))^code(k%F)]+=v;
for(const [k,v] of D)hist[code(Math.floor(k/F))^code(k%F)]-=v;
const mean=hist[0], V=hist.reduce((z,x,i)=>z+(i?x*x:0),0);
if(Math.abs(mean-self-other+ind)>1e-9*W)throw Error("mean pieces");
for(let h=1;h<S;h*=2)for(let j=0;j<S;j+=2*h)for(let i=0;i<h;i++){
 const x=hist[j+i],y=hist[j+i+h];hist[j+i]=x+y;hist[j+i+h]=x-y;
}
const obs=hist.reduce((z,x)=>z+x,0)/S, vobs=hist.reduce((z,x)=>z+(x-mean)**2,0)/S;
if(Math.abs(obs-mean)>1e-10*W||Math.abs(vobs-V)>1e-10*W*W)throw Error("Sidon Walsh Parseval");
function sign(seed,i){let x=seed&code(i),h=0;while(x){x&=x-1;h^=1}return 1-2*h}
for(const s of [1,3,23,101,8197,11171,40067,110011,260971]){
 let d=0;for(const [k,v] of B)d+=v*sign(s,Math.floor(k/F))*sign(s,k%F);
 for(const [k,v] of D)d-=v*sign(s,Math.floor(k/F))*sign(s,k%F);
 if(Math.abs(d-hist[s])>1e-9*W)throw Error("one index covariance");
}
if(!(used>0&&W>0&&mean>0))throw Error("empty weighted test");
console.log(JSON.stringify({realSignedLevels:2,actualPrefixes:used,oldWeight:W,exactSlopeClasses:token.size,sidonPairs:sm.size,globalParameters:S,self,other,independent:ind,mean,rms:Math.sqrt(V),note:"finite fixture only, no dense-asymptotic assertion"}));
