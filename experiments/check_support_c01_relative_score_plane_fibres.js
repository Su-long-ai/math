"use strict";
// Direct residue stress for fixed-score-plane relative C01 fibres.

function relativeTest(){
const insist=(c,m)=>{if(!c)throw Error(m)};
let count=0,identity=0,skipped=0,max=0,max1=0,srcs=0;
for(const [p,k] of [[23,0],[47,-3],[59,0],[71,4],[83,0]]){
 const m=x=>(x%p+p)%p;
 const I=Array(p).fill(0);I[1]=1;
 for(let i=2;i<p;i++)I[i]=m(-Math.floor(p/i)*I[p%i]);
 const f=x=>m(x**3+k*x),P=([x,y])=>m(3*(x*x+y*y)+2*k);
 function add(a,b){let c=[];for(let j=0;j<Math.max(a.length,b.length);j++)c.push(m((a[j]||0)+(b[j]||0)));while(c.length&&!c.at(-1))c.pop();return c}
 function mul(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=m(c[i+j]+a[i]*b[j]);return c}
 function rem(a,b){let c=[...a];while(c.length>=b.length){let u=m(c.at(-1)*I[b.at(-1)]),s=c.length-b.length;c=add(c,Array(s).fill(0).concat(b.map(x=>m(-u*x))))}return c}
 function gcd(a,b){while(b.length)[a,b]=[b,rem(a,b)];return a}
 const der=a=>a.slice(1).map((x,i)=>m(x*(i+1)));
 function branch(D){if(!D)return null;let a=[m(-27*D*D),0,0,1],b=add(mul([m(-2*k),1],mul([m(4*k),1],[m(4*k),1])),[m(-54*D*D)]);
 if(gcd(a,b).length!==1||gcd(a,der(a)).length!==1||gcd(b,der(b)).length!==1)return null;return [a,b,mul(a,b)]}
 function match(A,B,s,t){if(A.length!==B.length)return false;let u=[];for(let j=B.length-1;j>=0;j--)u=add(mul(u,[t,s]),[B[j]]);return A.every((x,i)=>x===m(u[i]*I[u.at(-1)]))}
 function edge(a,d){
  const [x,u,y,v]=a,[A,W,V,B]=d,j=m(x-y),k=m(u-v),r=m(A-V),s=m(W-B),g=m(f(x)-f(y)),G=m(f(A)-f(V));
  if(!j||!k||!r||!s||!g||!G||j===r||k===s||g===G)return null;
  return m(m(g-G)*m(1+m((A-x)*I[m(j-r)])+m((W-u)*I[m(k-s)])));
 }
 const cells=Array.from({length:p},()=>[]);
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(m(x*x-y*y))cells[m(f(x)+f(y))].push([x,y]);
 const clean=xs=>new Set(xs.map(x=>m(x*x))).size===xs.length;
 let sc=0;
 for(let C=1;C<p&&sc<26;C++){
  const D=m(C+7),L=cells[C],T=cells[D],G=branch(D);if(!G||!L.length)continue;
  for(let i=0;i<L.length&&sc<26;i++){
   const a=L[i],b=L[(i*3+2)%L.length],c=L[(i*9+4)%L.length],d=L[(i*11+5)%L.length],x=[...a,...b],y=[...c,...d];
   if(!clean([...x,...y]))continue;
   const A=P(a),B=P(b),A2=P(c),B2=P(d),da=m(A2-A),db=m(B2-B);if(!da&&!db)continue;
   sc++;srcs++;
   let bad=false;if(da&&db){const slope=m(-db*I[da]),offset=m((A2*B2-A*B)*I[da]);bad=G.some(U=>G.some(V=>match(U,V,slope,offset)));if(bad)skipped++}
   const W=new Map;
   for(const u of T)for(const v of T){
    const z=[...u,...v];if(!clean([...x,...y,...z]))continue;
    const h=edge(x,z),j=edge(y,z);if(h===null||j===null)continue;
    const S=P(u),T0=P(v),w=m(m(S-A)*m(T0-B)),z0=m(m(S-A2)*m(T0-B2));if(!w||!z0)continue;
    const R=m(w*I[z0]);if(R===1&&bad)continue;
    count++;if(R===1)identity++;
    const key=m(h-j)+":"+R,U=1+(W.get(key)||0);W.set(key,U);max=Math.max(max,U);if(R===1)max1=Math.max(max1,U);
   }
  }
 }
}
insist(srcs>=90&&count>100000&&identity>100,"sweep must exercise identity ratio on real field planes");
return{count,identity,skipped,srcs,max,max1};
}
const result=relativeTest();
if(typeof console!=="undefined")console.log(JSON.stringify(result));
