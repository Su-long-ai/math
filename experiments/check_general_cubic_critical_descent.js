// Integral-coordinate CRT gates, critical AP root unions, and honest scalar descent.
const val=(a,p,cap)=>{if(!a)return cap;let b=0;a=Math.abs(a);while(b<cap&&a%p===0){a/=p;b++}return b},mod=(a,p)=>(a%p+p)%p;
const fs=[[1,0,1],[1,0,-3],[1,6,-2],[2,3,5],[3,2,-7],[5,3,2],[6,5,1],[10,6,1],[7,-10,3]];
let bez=0,ap=0,normchecks=0,arch=0,scale=0,minor=0;
for(const [A,B,D] of fs){
const f=x=>A*x*x*x+B*x*x+D*x, r=x=>3*A*x*x+2*B*x+D,
S=w=>3*A*A*w*w+2*A*B*w+4*A*D-B*B,Q=(x,w)=>A*(x*x+x*w+w*w)+B*(x+w)+D;
for(let x=-20;x<=20;x++)for(let w=-21;w<=20;w++){
let P=3*A*w+B,T=3*A*w*w+3*B*w+2*D,U=3*A*T-2*B*P-3*A*P*x;
if(r(w)*S(w)!==U*Q(x,w)+(P*(A*w+B)-A*T+A*P*x)*r(x))throw Error('actual integral resultant');
if(r(x)!==Q(x,w)+(x-w)*(A*(2*x+w)+B))throw Error('bad tangent identity');bez++}
for(let p of [2,3,5,7])for(let e=1;e<=3;e++){let m=p**e;
if(A%p){let g=p**Math.max(0,Math.ceil((e-val(9*A**3,p,e))/4));
for(const pol of [x=>r(x),x=>r(x)*S(x)]){let residues=new Set;for(let x=0;x<m;x++)if(!mod(pol(x),m))residues.add(x%g);
if(residues.size>4)throw Error('critical stencil root count');ap++}}
for(let w of [-7,-2,0,2,5,11]){let sets=Array.from({length:e+1},()=>new Set);
for(let x=0;x<m;x++){if(Q(x,w)%m)continue;let b=A%p?val(r(x),p,e):0;
sets[b].add(x%p**(e-b));if(A%p&&r(w)*S(w)%p**b)throw Error('missing partner residue');normchecks++}
if(sets.some(z=>z.size>2))throw Error('lost two root discs')}
}
const inf=-B/(3*A), lam=D-B*B/(3*A),rr=lam<0?Math.sqrt(-lam/(3*A)):0,
bounds=lam<0?[-100,inf-rr,inf,inf+rr,100]:[-100,inf,100];
for(let i=0;i+1<bounds.length;i++){let c0=lam<0?(i<2?inf-rr:inf+rr):inf, wgt=x=>lam<0?A*x*(x+rr):lam+A*x*x;
let ar=Array.from({length:55},(_,j)=>j-27).filter(x=>x>=bounds[i]&&x<=bounds[i+1]);
for(let z=0;z<ar.length;z++)for(let u=z+1;u<ar.length;u++){let x=ar[z],y=ar[u],X=Math.max(Math.abs(x-c0),Math.abs(y-c0)),q=Math.abs(Q(x,y));if(q<wgt(X)/6-1e-7||q>8*wgt(X)+1e-7)throw Error('bad real chart');if(Math.abs(f(x)-f(y))<Math.abs(y-x)*wgt(y-x)/6-1e-7)throw Error('false inverse chart');arch++}
}
for(let g of [2,3,5])for(let h of [-4,0,7]){let Z=[-2,0,1,3],xs=Z.map(z=>h+g*z),gg=z=>(f(h+g*z)-f(h))/g;
if(Z.some(z=>!Number.isInteger(gg(z))))throw Error('nonintegral reduction');let HH=xs=>Math.max(...xs)-Math.min(...xs),h1=Math.max(HH(xs),HH(xs.map(f))),h2=Math.max(HH(Z),HH(Z.map(gg)));if(h1!==g*h2)throw Error('height not reduced');
let sums=X=>{let m=new Map;for(let a of X)for(let b of X)for(let c of X)for(let d of X){let k=a+b+c+d;m.set(k,(m.get(k)||0)+1)}return [...m.values()].reduce((y,x)=>y+x*x,0)};
if(sums(xs.map(f))!==sums(Z.map(gg)))throw Error('moment failed affine descent');scale++}
}
console.log(JSON.stringify({primitiveCubics:fs.length,exactJointResultants:bez,criticalStencilAPChecks:ap,quadraticRootDirectionChecks:normchecks,monotoneRealSecantBounds:arch,fullMomentAffineHeightDescents:scale}));
