'use strict';
function run(){
const mod=(x,q)=>((x%q)+q)%q, check=(b,s)=>{if(!b)throw Error(s)};
const trim=(a)=>{while(a.length&&a[a.length-1]===0)a.pop();return a;};
const rem=(a,b,q,I)=>{a=a.slice();while(a.length>=b.length){let shift=a.length-b.length,c=mod(a[a.length-1]*I[b[b.length-1]],q);for(let j=0;j<b.length;j++)a[j+shift]=mod(a[j+shift]-c*b[j],q);trim(a);}return a;};
const gcd=(a,b,q,I)=>{while(b.length){let t=rem(a,b,q,I);a=b;b=t;}return a;};
const row=(S,C,k,q,I)=>[mod(C*C*I[S]*I[S],q),mod(-C,q),mod(S*S+3*k-C*I[S],q),mod(-S,q),1];
const evalP=(a,z,q)=>a.reduceRight((s,x)=>mod(s*z+x,q),0);
let checks={nativePairs:0,distinctRowGrams:0,coprimeGrams:0,overlapCounts:0,fixedScoreCells:0},maxRatio=0;
for(const q of [17,19,31,53,67,101,127,211]){let I=Array(q).fill(0),chi=Array(q).fill(-1);chi[0]=0;for(let a=1;a<q;a++){chi[a*a%q]=1;for(let j=1;j<q;j++)if(a*j%q===1){I[a]=j;break}}
for(const k of [-57,-1,0,1,2]){let B=Array.from({length:q},()=>new Map());const f=x=>mod(x*x*x+k*x,q);for(let x=0;x<q;x++)for(let u=x+1;u<q;u++){let C=mod(f(x)+f(u),q);if(C)B[C].set((x+u)%q,[x,u]);}
for(let C of [1,2,3,5,11]){let rows=[...B[C]].map(([S,[x,u]])=>({S,x,u,O:row(S,C,k,q,I)})),W=rows.map(({O})=>Array.from({length:q},(_,s)=>chi[evalP(O,s,q)]));checks.fixedScoreCells++;
for(let i=0;i<rows.length;i++){let A=rows[i],r=0;
for(let j=0;j<rows.length;j++){let D=rows[j],K=mod((A.x-D.x)*(A.x-D.u)*(A.u-D.x)*(A.u-D.u),q);
let lhs=mod(9*A.S*A.S%q*D.S%q*D.S%q*K,q),ww=mod(A.S*A.S*evalP(A.O,D.S,q),q),rhs=mod((A.S-D.S)**2*ww,q);
check(lhs===rhs,'symmetric quartic identity');if(i!==j)check(chi[K]===W[i][D.S],'actual quartic sign');checks.nativePairs++;
if(gcd(A.O,D.O,q,I).length>1){r++;continue}if(i===j)throw Error('source square/degenerate');
let h=W[i].reduce((s,x,k)=>s+x*W[j][k],0);
check(h*h<=49*q,'complete Weil Gram for coprime nonsquare source rows');maxRatio=Math.max(maxRatio,Math.abs(h)/Math.sqrt(q));checks.distinctRowGrams++;checks.coprimeGrams++;
}check(r<=16,'bounded overlap degree');checks.overlapCounts++;}
}}}
// Repeat on the actual old non-pure original q-marked integer rectangle.
const rows=[[202,1019,1021,2],[217,1169,1171,17],[233,1329,1331,33],[779,6789,6791,579]], qs=[1093,3691,877,1229],es=[[0,1],[2,1],[2,3],[0,3]],f=x=>x**3-x;
const BM=(x,p)=>((x%p)+p)%p;let native=[];
for(let col of [0,2])for(let e=0;e<4;e++){
const q=BigInt(qs[e]),[i,j]=es[e], [x,u]=rows[i].slice(col,col+2).map(BigInt),[a,b]=rows[j].slice(col,col+2).map(BigInt),S=x+u,s=a+b,C=BM(x**3n-x+u**3n-u,q);
check(C===BM(a**3n-a+b**3n-b,q)&&C!==0n&&BM(S-s,q)!==0n,'native q score');
const W=S*S*s*s*(S*S+s*s-S*s-3n)-C*S*s*(S+s)+C*C, K=(x-a)*(x-b)*(u-a)*(u-b);
check(BM(9n*S*S*s*s*K-(S-s)**2n*W,q)===0n,'integer q-marked identity');
native.push([Number(q),Number(C),Number(BM(S,q)),Number(BM(s,q))]);
}
check(rows.every(z=>f(z[0])+f(z[1])-f(z[2])-f(z[3])===1999800),'actual common integer carry');
return {checks,maxAbsGramOverSqrtQ:maxRatio,nativeFixedCarry:1999800,nativeUpperLower:native,scope:'native single-score signed kernels, not a global scalar norm'};
}
if(typeof module!=='undefined'&&require.main===module)console.log(run());