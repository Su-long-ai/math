(function main(){
const rows=(function(){
const add=(a,b,s=1n)=>{const c=Array(Math.max(a.length,b.length)).fill(0n);for(let i=0;i<c.length;i++)c[i]=(a[i]??0n)+s*(b[i]??0n);while(c.length>1&&c.at(-1)===0n)c.pop();return c};
const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return add(c,[])}, sc=(a,s)=>a.map(x=>x*s), cube=a=>mul(a,mul(a,a)), D=[1n,0n,-1n];
const evalp=(a,x)=>a.reduceRight((s,e)=>x*s+e,0n);
function perm(a) {if(a.length===0)return [[]];let out=[];for(let i=0;i<a.length;i++)if(a.indexOf(a[i])===i)for(const t of perm(a.filter((_,j)=>j!==i)))out.push([a[i],...t]);return out;}
function path(a) {let v=[1n,-1n],F3=add(sc(cube(D),2n),sc(mul([0n,0n,1n],D),6n)),F1=sc(D,2n),ns=[],es=[];for(const d of a){let step=({p:[0n,1n],m:[0n,-1n],u:[1n],d:[-1n]})[d],w=add(v,step),S=step.length===2?1n:-1n,N=add(mul(step,step),mul(v,w),-1n);F1=add(F1,N,S);F3=add(F3,cube(N),S);ns.push({N:N.map(String),S:String(S)});es.push([v.join(),w.join()].sort().join(':'));v=w;}return{path:a.join(''),F3:F3.map(String),F1:F1.map(String),ns,loop:new Set(es).size!==es.length};}
return [...perm(['p','p','u','d']),...perm(['d','d','p','m'])].map(path).filter(r=>!/ud|du|pm|mp/.test(r.path));
})();
const exceptional=(function(){
const gcd=(a,b)=>b===0?Math.abs(a):gcd(b,a%b);
const ex=new Map;
for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)for(const [a,b] of [[-k,j-2],[-k-2,j]]){if(!b||a*b<=0||Math.abs(a)>=Math.abs(b))continue;let c=gcd(a,b);ex.set(Math.abs(a)/c+"/"+Math.abs(b)/c,[Math.abs(a)/c,Math.abs(b)/c]);}
const by=[];
for(const [ratio,[a,b]] of ex) {const L=[2*a,2*b],start=2*(b-a),target=2*(b+a),D=L[1]**2-L[0]**2;
 const edges=(j,v,w)=>({j,N:L[j]**2-v*w,v,w});
 const same=(e,f)=>e.j===f.j&&Math.min(Math.abs(e.v),Math.abs(e.w))===Math.min(Math.abs(f.v),Math.abs(f.w))&&Math.max(Math.abs(e.v),Math.abs(e.w))===Math.max(Math.abs(f.v),Math.abs(f.w));
 function loops(count) {if(count.some(x=>x>1))return [];let ret=[];for(let j=0;j<2;j++)if(count[j])ret.push(edges(j,L[j]/2,-L[j]/2));return [ret];}
 const par=[edges(0,b-a,b+a),edges(1,b-a,-(b+a))];
 function addComplement(count){let k=count[0]+count[1];let out=loops(count);if(k>=2&&count.every(x=>x>=1))out.push(...loops(count.map(x=>x-1)).map(ar=>ar.concat(par)));
 if(k===3){const rec=(used,seq,bits)=>{if(seq.length===3){let T=seq.reduce((v,j,i)=>v+bits[i]*L[j],0); if(!T){out.push("free");return;}let v=-T/2,vs=[Math.abs(v)],es=[];for(let i=0;i<3;i++){let w=v+bits[i]*L[seq[i]];es.push(edges(seq[i],v,w));if(i<2)vs.push(Math.abs(w));v=w;}if(new Set(vs).size===3)out.push(es);return;}for(let j=0;j<2;j++)if(used[j]<count[j])for(let sign of [-1,1]){++used[j];rec(used,[...seq,j],[...bits,sign]);--used[j];}};
 rec([0,0],[],[]);
 }return out;}
 const P=[], free=[];
 function walk(v,used,seen,path){if(Math.abs(v)===target){for(const R of addComplement(used.map(x=>2-x))){if(R==="free"){free.push(path);continue;}const E=[...path,...R];if(E.length!==4||E.some(e=>e.N<=0)||new Set(E.map(e=>e.N)).size!==4)continue;
 const F1=2*D+E.reduce((t,e)=>t+(e.j===0?1:-1)*e.N,0),F3=2*D**3+6*L[0]**2*L[1]**2*D+E.reduce((t,e)=>t+(e.j===0?1:-1)*e.N**3,0);
 const sig=[...E].sort((e,f)=>e.j-f.j||e.N-f.N).map(e=>e.N);if(!P.some(p=>String(p.N)===String(sig)))P.push({N:sig,F1,F3});
 }return;}
 for(let j=0;j<2;j++)if(used[j]<2)for(const sign of [-1,1]){const w=v+sign*L[j], e=edges(j,v,w);if(seen.includes(Math.abs(w))||e.N<=0)continue;used[j]++;walk(w,used,[...seen,Math.abs(w)],[...path,e]);used[j]--;}}
 walk(start,[0,0],[start],[]);by.push({ratio,P,freeCount:free.length,free:free[0]});
}
return by;})();
const linearI=(function(){
const add=(a,b,s=1n)=>{const c=Array(Math.max(a.length,b.length)).fill(0n);for(let i=0;i<c.length;i++)c[i]=(a[i]??0n)+s*(b[i]??0n);while(c.length>1&&c.at(-1)===0n)c.pop();return c};
const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return add(c,[])}, sc=(a,s)=>a.map(x=>x*s), cube=a=>mul(a,mul(a,a)), D=[1n,0n,-1n];
const evalp=(a,x)=>a.reduceRight((s,e)=>x*s+e,0n);
function perm(a) {if(a.length===0)return [[]];let out=[];for(let i=0;i<a.length;i++)if(a.indexOf(a[i])===i)for(const t of perm(a.filter((_,j)=>j!==i)))out.push([a[i],...t]);return out;}
function path(a) {let v=[1n,-1n],F3=add(sc(cube(D),2n),sc(mul([0n,0n,1n],D),6n)),F1=sc(D,2n),ns=[],es=[];for(const d of a){let step=({p:[0n,1n],m:[0n,-1n],u:[1n],d:[-1n]})[d],w=add(v,step),S=step.length===2?1n:-1n,N=add(mul(step,step),mul(v,w),-1n);F1=add(F1,N,S);F3=add(F3,cube(N),S);ns.push({N:N.map(String),S:String(S)});es.push([v.join(),w.join()].sort().join(':'));v=w;}return{path:a.join(''),F3:F3.map(String),F1:F1.map(String),ns,loop:new Set(es).size!==es.length};}

const points=[[1n],[-1n],[1n,2n],[-1n,-2n],[-1n,2n],[1n,-2n]].map(s=>({s,f:[
add(add(sc(mul(s,s),1n),mul([1n,-2n],s)),[-1n,4n,-4n]), // actually using s2=2s, X+^*=s2²+(1-2c)s2+4c-4c²-1
add(add(sc(mul(s,s),-1n),mul([1n,2n],s)),[1n,4n,4n]),
add(add(sc(mul(s,s),1n),mul([1n,2n],s)),[-1n,-4n,-4n]),
add(add(sc(mul(s,s),-1n),mul([1n,-2n],s)),[1n,-4n,4n])
]}));
const s=[2n],t=[-2n];
for(const v of [s,t])points.push({s:v,f:[add(add(mul(v,v),mul([1n,-2n],v)),[-1n,4n,-4n]),add(add(sc(mul(v,v),-1n),mul([1n,2n],v)),[1n,4n,4n]),add(add(mul(v,v),mul([1n,2n],v)),[-1n,-4n,-4n]),add(add(sc(mul(v,v),-1n),mul([1n,-2n],v)),[1n,-4n,4n])]});
return points.slice(2).map(o=>({s:o.s.map(String),f:o.f.map(x=>x.map(String))}));})();

const same=(got,want,msg)=>{if(JSON.stringify(got)!==JSON.stringify(want))throw new Error(msg+": "+JSON.stringify(got));};
same(rows.map(r=>r.path),["pupd","pdpu","uppd","updp","dppu","dpup","dpdm","dmdp","pddm","pdmd","mddp","mdpd"],"signed words");
same(rows.map(r=>r.ns.map(e=>e.N.join(","))),[
["-1,1,1","-1","-4,-2,1","-1,-3,-1"],
["-1,1,1","1","0,0,1","1,-1,-1"],
["-1,3,-1","-4,2,1","-4,-2,1","-1,-3,-1"],
["-1,3,-1","-4,2,1","-1","-1,-1,1"],
["1,1,-1","0,0,1","0,0,1","1,-1,-1"],
["1,1,-1","0,0,1","1","-1,-1,1"],
["1,1,-1","0,0,1","1","-1,-1,1"],
["1,1,-1","0,0,-1","1,-2,-4","-1,-3,-1"],
["-1,1,1","1","1","-1,-1,1"],
["-1,1,1","1","0,0,1","1,-1,-1"],
["-1,3,-1","1,2,-4","1,-2,-4","-1,-3,-1"],
["-1,3,-1","1,2,-4","0,0,-1","1,-1,-1"]
],"sign numerators on every path");
same(exceptional.map(e=>[e.ratio,e.P,e.freeCount]),[
["1/2",[{N:[1,5,4,19],F1:7,F3:1267}],6],["1/4",[],0],["1/3",[],0],["2/3",[],0]
],"finite exceptional graphs");
same(linearI.map(e=>e.f.map(a=>a.join(","))),[
["1,8,-4","1,4,4","1,4,4","1,-8,-4"],
["-1,8,4","-1,-4,-4","-1,-4,-4","-1,-8,4"],
["-1,4,-4","-1,8,4","-1,-8,4","-1,4,-4"],
["1,-4,4","1,8,-4","1,-8,-4","1,-4,4"],
["5,0,-4","-1,8,4","5,0,-4","-1,-8,4"],
["1,8,-4","-5,0,4","1,-8,-4","-5,0,4"]
],"linear centre type I symbolic anchor table");
const add=(a,b,s=1n)=>{const c=Array(Math.max(a.length,b.length)).fill(0n);for(let i=0;i<c.length;i++)c[i]=(a[i]??0n)+s*(b[i]??0n);while(c.length>1&&c.at(-1)===0n)c.pop();return c};
const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return add(c,[])},sc=(a,s)=>a.map(x=>x*s),cube=a=>mul(a,mul(a,a));
const freeTerms=[[1n,1n,-1n],[1n,-1n,-1n],[5n,0n,-1n],[1n]],sign=[1n,1n,-1n,-1n];
same(freeTerms.reduce((a,v,i)=>add(a,cube(v),sign[i]),[126n]).map(String),["2","0","75","0","-15","0","-1"],"free triangle net cubic");
same(freeTerms.reduce((a,v,i)=>add(a,v,sign[i]),[6n]).map(String),["2","0","-1"],"free triangle net linear");
// Symbolic in B, with all evaluations scaled by 2.
function type2(s) {const B=[0n,1n],D=mul(s,add(s,B));return [add(B,sc(D,2n)),add(add(add(B,[2n]),sc(s,2n)),sc(D,2n),-1n),add(add(add(B,[-2n]),sc(s,2n)),sc(D,2n)),add(B,sc(D,2n),-1n)].map(p=>p.join(","));}
same([[1n],[-1n],[0n],[0n,-1n],[1n,-1n],[-1n,-1n]].map(type2),[
["2,3","2,-1","2,3","-2,-1"],
["2,-1","-2,3","-2,-1","-2,3"],
["0,1","2,1","-2,1","0,1"],
["0,1","2,-1","-2,-1","0,1"],
["2,-1","2,1","2,-3","-2,3"],
["2,3","-2,-3","-2,1","-2,-1"]
],"linear centre type II symbolic anchor table");
const result={signed_paths:rows.length,exceptional_ratios:exceptional.length,rigid_layouts:exceptional.flatMap(e=>e.P).length,free_ratio:"1/2",type_I_anchor_sites:linearI.length,type_II_anchor_sites:6,free_triangle_coefficients:9};
if(typeof console!=="undefined")console.log(result);return result;
})()
