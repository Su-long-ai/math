// Exact original integers at a nonpure cubic level. No sampled residue law.
const gcd=(x,y)=>{if(x<0n)x=-x;if(y<0n)y=-y;while(y){[x,y]=[y,x%y]}return x};
const f=x=>x*x*x-111n*x;
function row(t){let u=BigInt(t),x=140n*u*u+118n*u+17n,y=140n*u*u+108n*u+17n,X=70n*u*u+59n*u+10n,Y=70n*u*u+19n*u-10n;return {j:x-y,r:X-Y,C:f(x)-f(y)-f(X)+f(Y)}}
const N=8,rows=Array.from({length:N},(_,k)=>row(1+k));
const P=(a,b)=>rows[a].j*rows[b].j-rows[a].r*rows[b].r,point=(a,b)=>[rows[a].j*rows[b].j+rows[a].r*rows[b].r,rows[a].j*rows[b].r,rows[a].r*rows[b].j];
const pts=rows.map((_,a)=>rows.map((_,b)=>point(a,b))),ps=rows.map((_,a)=>rows.map((_,b)=>P(a,b)));
function det(a,b,c){return a[0]*(b[1]*c[2]-c[1]*b[2])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0])}
const edge=(a,b)=>(3*a+5*b+a*b)%7!==1,weights=rows.map((_,i)=>1+i%3);
const counters=rows.map(()=>new Map());let walks=0,equal=0,nonRad=0,baseZero=0,weighted=0;
for(let a=0;a<N;a++)for(let b=0;b<N;b++)for(let c=0;c<N;c++)for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let z=0;z<N;z++){
 const A=ps[a][x]*ps[b][y]*ps[c][z],B=ps[b][x]*ps[c][y]*ps[a][z];
 const eq=A===B,C=det(pts[a][y],pts[b][z],pts[c][x]);
 if(eq!==(C===0n))throw Error('wrong cross pairing');
 walks++;if(eq){equal++;if(new Set([a,b,c]).size===3&&new Set([x,y,z]).size===3)nonRad++}
 if(![edge(a,x),edge(b,x),edge(b,y),edge(c,y),edge(c,z),edge(a,z)].every(q=>q))continue;
 let d=gcd(A,B)*(B<0n?-1n:1n),key=A/d+":"+B/d,w=weights[a]*weights[b]*weights[c]*weights[x]*weights[y]*weights[z];weighted++;if(eq)baseZero++;
 let h=counters[a];h.set(key,(h.get(key)||0)+w);
}
for(const h of counters)for(const v of h.values())if(v>h.get("1:1"))throw Error("fixed first raw source shifted ratio exceeds diagonal");
if(rows.some(e=>e.C!==220n)||!nonRad||!weighted)throw Error("not a true regression");
console.log(JSON.stringify({level:"220",walks,equal,nonRad,maskedWalks:weighted,maskedEquality:baseZero,pinnedRatioMenus:counters.map(h=>h.size),pinnedSources:counters.length}));
