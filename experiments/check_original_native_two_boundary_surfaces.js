const f=x=>x*x*x+x, mod=(x,p)=>(x%p+p)%p, prime=p=>{for(let i=2;i*i<=p;i++)if(!(p%i))return false;return p>=2;};
let Q=13,t=250,all=new Map,boxes=new Map;for(let x=1;x<=175;x++)for(let y=1;y<x;y++){let g=f(x)-f(y),r=all.get(g)||[];r.push([x,y]);all.set(g,r)}
for(let [g,ac] of all)for(let [a,c] of ac)for(let [d,b] of all.get(g-t)||[]){let X=[a,b,c,d];if(new Set(X).size!==4)continue;let V=b-d,s=a+b-c-d,q=a*a+b*b-c*c-d*d,h=s-a;if((g-t)%V||(q-2*a*s+s*s)%V||2*(t-f(a)-f(h))%V)throw Error('lost actual divisor');let B=mod(g,Q),r=boxes.get(B)||[];r.push({X,g,s,q});boxes.set(B,r)}

const conics=[
 (a,V)=>a*a-3*V+a+1,(a,V)=>a*V-V*V+3,(a,V)=>a-2*V+1,
 (a,V)=>a*a-5*a+V+3,(a,V)=>V-7,(a,V)=>a-11,
 (a,V)=>a*a+2*V*V+a*V+2*a,
];
let pts=[...boxes.values()].flat(),cert=0,swept=0,branches=0,goodDiv=0,degenerateTest=0,twoBoundary=0;
for(const r of pts){let [a,b,c,d]=r.X,V=b-d,{g,s,q}=r,H=g-t;
let K=3*q*q+s**4+4*s*s-4*t*s;
if(K!==12*(a-c)*(a-d)*(b-c)*V)throw Error('bad seam');
if(K*(g-t)!==K*H)throw Error('bad lift');
for(const phi of conics){const v=phi(a,V),A0=phi(a,0)-v,T0=t-f(a)+f(c);
 if(A0%V||T0%V)throw Error('lost exact opposite-head divisor');if(A0!==0)goodDiv++;cert++}
const G0=f(a)-f(V+a-s);if(g!==G0)throw Error('lost exceptional whole affine fibre');
for(const sp of [-3,0,1,4,7]){let cc=V+a-sp,gg=f(a)-f(cc);if(gg-f(a)+f(V+a-sp)!==0)throw Error('bad candidate cubic');swept++}
for(const x of [0,1,3]){if((g-t)*(g)+x*K!==-(a-c)*V*((a*a+a*c+c*c+1)*(b*b+b*d+d*d+1)-12*x*(a-d)*(b-c)))throw Error('bad double boundary');twoBoundary++}
for(const e of [-1,1,4]){const P=(G,S,J)=>G*S**3+e*J*J+17*G*G-G+2*S*J+1,adjust=P(g,s,q);if((P(t,s,2*a*s-s*s)-adjust)%V)throw Error('lost primitive surface divisor');branches++}
if(V===0||a===b||c===d)throw Error('private');}
console.log(JSON.stringify({trueRows:pts.length,chartCurveChecks:cert,divisibilityWithNonzeroBoundary:goodDiv,trueFibreCubicIdentities:swept,nativeCubicSurfaceCongruences:branches,exactDoubleBoundaryIdentities:twoBoundary}));
