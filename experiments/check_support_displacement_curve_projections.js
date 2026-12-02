// Exact exercise of the exceptional, good-projection and simultaneous-resonance logic.
// node experiments/check_support_displacement_curve_projections.js
'use strict';
function check(){
 const ok=(x,s)=>{if(!x)throw Error(s)}, f=x=>x**3n+6n*x, sum=a=>a.reduce((s,x)=>s+x,0n);
 const polys=new Map(),rall=[];
 for(let i=1;i<=16;i++)for(let j=i+1;j<=16;j++)for(let k=j+1;k<=16;k++)for(let l=k+1;l<=16;l++){
   const q=[i,j,k,l].map(BigInt),s=sum(q.map(f)).toString();if(!polys.has(s))polys.set(s,[]);polys.get(s).push(q);
 }
 let generic=0,fallback=0,threeOne=0,twoTwo=0,exceptHits=0,exceptZero=0,other=0;
 const I=[0,1,2,3],pairs=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pairs.push([i,j]);
 for(const bin of polys.values())for(const q of bin)for(const q2 of bin)for(let rot=0;rot<4;rot++){
   const p=q2.map((_,i)=>q2[(i+rot)%4]),d=p.map((x,i)=>x-q[i]),m=p.map((x,i)=>x+q[i]);
   if(d.some(x=>x===0n))continue;
   const S=sum(d),D=sum(d.map(x=>x**3n)), good=pairs.filter(([i,j])=>d[i]*d[j]>0n);
   ok(good.length>0,'sign partition');
   // Generate an ordinary nonvertical line through the actual image.
   const H=(x,y)=>y-17n*x-(D-17n*S);
   for(const omit of good){
     const inc=I.filter(i=>!omit.includes(i)),c=sum(inc.map(i=>d[i])),C=sum(inc.map(i=>d[i]**3n));
     if(!H(c,C))continue;
     const s=S-c,N=D-C;ok(s!==0n&&H(c,C)%s===0n&&N%s===0n,'integer divisors');
     ok((s**3n-N)/(3n*s)===d[omit[0]]*d[omit[1]],'recover pair');generic++;break;
   }
   // A monic-in-D nonvertical polynomial through the actual point AND all active projected pairs.
   const points=[[S,D],...good.map(o=>{const q=I.filter(i=>!o.includes(i));return [sum(q.map(i=>d[i])),sum(q.map(i=>d[i]**3n))]})];
   const F=(x,y)=>points.reduce((c,[a])=>c*(x-a),1n)+points.reduce((c,[,b])=>c*(y-b),1n);
   ok(points.every(([x,y])=>F(x,y)===0n),'bad projected fibres are real');fallback++;
   const pos=I.filter(i=>d[i]>0n),neg=I.filter(i=>d[i]<0n);
   if(pos.length===1||neg.length===1)threeOne++;
   else if(pos.length===2){twoTwo++; const E=d.map((x,i)=>x*m[i]**2n);
     if(!pos.some(i=>neg.some(j=>E[i]+E[j]!==0n)))ok(E[pos[0]]===E[pos[1]]&&E[neg[0]]===E[neg[1]],'simultaneous zero norms');}
   else other++;
   for(const i of I){
     const a=d[i];if(a**3n+(S-a)**3n!==D)continue;
     const o=I.filter(j=>j!==i),pair=pairs.find(([u,v])=>o.includes(u)&&o.includes(v)&&d[u]===-d[v]);ok(!!pair,'translated cubic forces opposite');
     const [u,v]=pair,K=f(p[u])-f(q[u])+f(p[v])-f(q[v]);
     ok(4n*K===3n*d[u]*(m[u]-m[v])*(m[u]+m[v]),'opposite product');
     if(!K){exceptZero++;ok(m[u]===m[v]||m[u]===-m[v],'K=0');}exceptHits++;
   }
 }
 ok(generic&&fallback&&threeOne&&twoTwo&&exceptHits&&exceptZero,'all structural branches tested');
 return {generic,fallback,threeOne,twoTwo,exceptHits,exceptZero,other};
}
if(typeof require!=='undefined'&&typeof module!=='undefined'&&require.main===module)console.log(check());
