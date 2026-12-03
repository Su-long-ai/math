// Dependency-free exact enumeration on real integer cubes, including modular duplicates.
function run(){
 const out=[]; for(const p of [7,11,13,47]){
 const X=[2,3,4,11,12,13,16,17,50,51,58,64], P=x=>x**3, Q=x=>3*x*x, mod=x=>(x%p+p)%p;
 const inc=(m,k,v=1)=>m.set(k,(m.get(k)||0)+v), sq=m=>[...m.values()].reduce((s,x)=>s+x*x,0), b=new Map(),bp=new Map(),s=new Map(),d=new Map(),T=new Map(),lit=new Map(),M=new Map();
 for(let x of X){inc(b,mod(x));inc(bp,mod(P(x)))}
 for(let x of X)for(let w of X){let U=P(x)+P(w),C=mod(U),a=mod(Q(x)+Q(w)); inc(s,[C,a].join());inc(d,C);inc(lit,U);
 for(let y of X)for(let z of X){let t=U-P(y)-P(z);if(!t||mod(t))continue;let k=[C,a,mod(Q(y)+Q(z))].join();if(!T.has(t))T.set(t,new Map());inc(T.get(t),k);inc(M,t)}}
 const assert=(b,s)=>{if(!b)throw Error(s)};assert(sq(s)<=6*sq(b)**2,'code');assert(Math.max(...d.values())<=sq(bp),'score');let totalF=0,totalG=0,groups=0,largest=0;
 for(let [t,f] of T){let el=[...f.entries()].map(([k,v])=>[...k.split(',').map(Number),v]),g=new Map(),Nj=Array(p).fill(0);for(let [c,a,z,v] of el)inc(g,[c,a].join(),v);
 for(let [c,a,z,v] of el)for(let [cc,aa,zz,ww] of el){let dx=mod(cc-c),dy=mod(aa-a),H=dx*dx+dx*dy+dy*dy+dx-dy+3;Nj[mod(zz-z-H)]+=v*ww}
 let m=M.get(t),Qj=Nj.reduce((s,n)=>s+n*n,0); assert(Nj.reduce((a,b)=>a+b,0)===m*m,'native mass');assert(p*Qj-m**4 <= p**3*sq(g)*sq(f),'all offset variance');
 totalF+=sq(f);totalG+=sq(g);largest=Math.max(largest,m);groups++}
 let D=Math.max(...lit.values()); assert(totalF<=totalG&&totalG<=D*Math.max(...d.values())*sq(s),'summed faithful-shore');
 let fixture=null;if(p===47){let code=(x,y,z,w)=>[mod(P(x)+P(w)),mod(Q(x)+Q(w)),mod(Q(y)+Q(z))],u=code(3,4,17,11),v=code(2,12,16,13);fixture=v.map((x,i)=>mod(x-u[i]));assert(fixture.join()==='1,35,3','real ordered fixture')}
 out.push({p,groups,largest,F2:totalF,G2:totalG,residueSquareCost:sq(b),fixture})}return out}
if(typeof module!=='undefined' && typeof require!=='undefined' && require.main===module) console.log(run());
