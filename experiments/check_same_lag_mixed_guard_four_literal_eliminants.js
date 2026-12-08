// Exact fixed-head eliminants in Z[k]/P for the four literal H' zeros/poles.
function four(E,b0,c0){
 const [a,y,A,Y]=E.map(BigInt),b=BigInt(b0),c=BigInt(c0),f=z=>z**3n+c*z,j=a-y,r=A-Y,G=f(a)-f(y),L=f(A)-f(Y);
 const Z=[0n,0n,0n],O=[1n,0n,0n],K=[0n,1n,0n],sc=(s,v)=>v.map(x=>s*x),cn=x=>[x,0n,0n],add=(x,y)=>x.map((v,i)=>v+y[i]);
 const mul=(x,y)=>{const w=[0n,0n,0n,0n,0n];for(let i=0;i<3;i++)for(let j=0;j<3;j++)w[i+j]+=x[i]*y[j];for(let t=4;t>=3;t--){w[t-1]+=3n*b*w[t];w[t-2]-=(3n*b*b+c)*w[t];w[t-3]+=G*w[t];}return w.slice(0,3)};
 const det=M=>{if(!M.length)return O;let v=Z;for(let col=0;col<M.length;col++)if(M[0][col].some(q=>q!==0n)){const sub=M.slice(1).map(row=>row.filter((_,k)=>k!==col));v=add(v,sc(col%2?-1n:1n,mul(M[0][col],det(sub))))}return v;};
 const norm=x=>{const e=[O,K,mul(K,K)],rows=e.map(u=>mul(u,x));return det(rows.map(row=>row.map(cn)))[0];};
 const res=(p,q)=>{const m=p.length-1,n=q.length-1;
 const shift=(l,k)=>Array.from({length:m+n},(_,i)=>i>=k&&i<k+l.length?l[l.length-1-(i-k)]:Z);
 return norm(det([...Array.from({length:n},(_,k)=>shift(p,k)),...Array.from({length:m},(_,k)=>shift(q,k))]));};
 const k2=mul(K,K),k3=mul(K,k2);
 const lower=[add(add(sc(j**3n,k3),sc(c*j*r*r,K)),cn(-L*r**3n)),sc(-3n*j*j*r,k2),sc(3n*j*r*r,K)];
 const pol=[[cn(a-b-A),O],[add(cn(r*(y-b-Y)),sc(r-j,K)),cn(r)],
 [add(cn(r*(b-a)*(b-y)-A*r*Y),sc(-r*(b-a)-A*j,K)),add(cn(r*(Y+A)),sc(j,K)),cn(-r)],
 [cn(f(a)-f(A)-f(b)),cn(c),Z,O]];return pol.map(q=>res(lower,q));}
const mod=(v,p)=>Number((BigInt(v)%BigInt(p)+BigInt(p))%BigInt(p)), stats={sourceHeads:0,fieldSolutions:0,guardHits:[0,0,0,0],genuine17:null},sources=[[46,8,48,24],[46,96,120,136],[2,8,6,11],[5,12,1,3],[7,9,3,13]];
for(const c of [0,-111])for(const E of sources){const [a,y,A,Y]=E,j=a-y,r=A-Y,f=x=>x**3+c*x,G=f(a)-f(y),L=f(A)-f(Y);if(G===0||L===0||G===L||j*G===r*L)continue;
for(const b of [2,3,5,7,11,13,16,19,23,25,37,150]){const res=four(E,b,c);stats.sourceHeads++;
for(const p of [5,7,11,13,17,19,23,29]){if(!mod(j*r*G*L,p))continue;
 for(let k=1;k<p;k++){const v=b-k;if(mod(f(b)-f(v)-G,p))continue;for(let s=1;s<p;s++)if(!mod(j*k-r*s,p))for(let B=0;B<p;B++){const V=B-s;if(mod(f(B)-f(V)-L,p))continue;stats.fieldSolutions++;const g=[a-b-A+B,y-v-Y+V,(b-a)*(v-y)-(B-A)*(V-Y),f(a)-f(A)-f(b)+f(B)];
 for(let i=0;i<4;i++)if(!mod(g[i],p)){if(mod(res[i],p))throw Error('unexplained literal zero or pole');stats.guardHits[i]++;}
}}}}}
const E=[46,8,48,24],F=[150,128,131,99],p=17,f=x=>x**3,[a,y,A,Y]=E,[b,v,B,V]=F,j=a-y,r=A-Y,k=b-v,s=B-V;
if(f(a)-f(y)-f(A)+f(Y)!==56||f(b)-f(v)-f(B)+f(V)!==56||mod(f(a)-f(y)-f(b)+f(v),p)||mod(j*k-r*s,p)||!mod(j*s-r*k,p))throw Error('not a physical split');
const full=(top,low)=>{const [x,y,u,v]=top,[X,Y,U,V]=low, J=x-y,R=X-Y,K=u-v,S=U-V,C=f(x)-f(y)-f(X)+f(Y),M=J*K-R*S;return [C,J-R,K,S,K-S,M].map(q=>mod(q,p));};
const Otop=[a,y,b,v],Xtop=[a,b,y,v],Olow=[A,Y,B,V],Xlow=[A,B,Y,V];
stats.recuts17=[full(Otop,Olow),full(Otop,Xlow),full(Xtop,Olow),full(Xtop,Xlow)];if(stats.recuts17[0][5]||stats.recuts17[1][5]||stats.recuts17[2][0]||stats.recuts17[3].includes(0))throw Error('fixture should need early culls for OTHER quadrants');
stats.genuine17=[a-b-A+B,y-v-Y+V,(b-a)*(v-y)-(B-A)*(V-Y),f(a)-f(A)-f(b)+f(B)].map(q=>mod(q,p));
if(stats.genuine17.includes(0)||stats.guardHits.includes(0))throw Error('empty check');const ds=new Map,gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);for(let a=1;a<=67;a++)for(let y=1;y<=67;y++)if(a!==y){let g=f(a)-f(y);if(!ds.has(g))ds.set(g,[]);ds.get(g).push([a,y]);}
let cc=0;stats.firstFull=null;
for(const C of [6,19,26,36,56,63,72,90,91,117,126,133,189,252,504,728,1512]){const rs=[];for(const [g,L] of ds)for(const [a,y] of L)for(const [A,Y] of ds.get(g-C)||[])if(new Set([a,y,A,Y]).size===4)rs.push([a,y,A,Y]);
for(const E of rs)for(const F of rs){if(new Set([...E,...F]).size!==8)continue;const [a,y,A,Y]=E,[b,v,B,V]=F,j=a-y,r=A-Y,k=b-v,s=B-V,t=f(a)-f(y)-f(b)+f(v),mixed=j*k-r*s;if(!mixed||!t)continue;
for(const q of [5,7,11,13,17,19,23,29,31,37,41,43,47]){if(gcd(t,mixed)%q||!(j*r*k*s*(j-r))||mod(BigInt(j)*BigInt(r)*BigInt(k)*BigInt(s)*BigInt(j-r),q)===0)continue;
const scan=(i,l)=>{const [x,y1,u,v1]=i,[X,Y1,U,V1]=l,J=x-y1,R=X-Y1,K=u-v1,S=U-V1,C=f(x)-f(y1)-f(X)+f(Y1);return [C,J-R,K,S,K-S,J*K-R*S].map(a=>mod(a,q))};const ot=[a,y,b,v],xt=[a,b,y,v],ol=[A,Y,B,V],xl=[A,B,Y,V];
const gs=[scan(ot,ol),scan(ot,xl),scan(xt,ol),scan(xt,xl)];if(gs[0][5]!==0)throw Error('mixed');if(gs.slice(1).every(g=>!g.includes(0))){cc++;if(!stats.firstFull)stats.firstFull={C,q,E,F,stats:gs};}
}}}stats.genuineAllThree=cc;if(!cc)throw Error('no independent qualifying quartet');if(typeof console!=='undefined')console.log(JSON.stringify(stats));stats;
