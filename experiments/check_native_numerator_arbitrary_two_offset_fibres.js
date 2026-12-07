// Exhaustive affine covering of a true fixed-score residue product. The numerical numerator is rank-one incidence, not H' itself.
const mod=(x,p)=>(x%p+p)%p;let cases=0,sourcePairs=0,targetsExamined=0,maxFiber=0;
for(const p of [11,13,17])for(const kap of [0,1]){
 const f=x=>x**3+kap*x, cr=a=>{let A=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(mod(f(x)-f(y)-a,p)===0)A.push([x,y]);return A;};
 const a=1,b=2;if(!mod(a*b*(a-b)*(a+b)*(27*a*a+16*kap**3)*(27*b*b+16*kap**3),p))continue;
 let rows=[];for(const [x,y] of cr(a))for(const [X,Y] of cr(b))rows.push([x,y,X,Y]);
 let sources=rows.filter(([x,y,X,Y])=>mod(x**3+y**3,p)&&mod(X**3+Y**3,p));
 const outs=sources.map(([x,y,X,Y])=>rows.map(([u,v,U,V])=>mod((u-x)*(v-y)-(U-X)*(V-Y),p)));
 for(let i=0;i<sources.length;i++)for(let j=0;j<i;j++){let hit=new Uint8Array(p*p);for(let z=0;z<rows.length;z++){
 const h=++hit[outs[i][z]*p+outs[j][z]];if(h>18)throw Error("two-source 18 Bezout fibre");maxFiber=Math.max(maxFiber,h);}
 sourcePairs++;targetsExamined+=rows.length;}
 cases++;
}console.log(JSON.stringify({cases,sourcePairs,targetsExamined,maxFiber,note:"all paired output values checked; finite tests alone do not prove the uniform fibre"}));
