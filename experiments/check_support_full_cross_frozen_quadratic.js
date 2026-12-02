(() => {
"use strict";
const eq=(a,b,s)=>{if(a!==b)throw Error(s+" ("+a+" != "+b+")")};
const k=5339n,f=x=>x**3n+k*x;
const K=(P,N)=>P.reduce((s,x)=>s*N.reduce((u,y)=>u*(x-y),1n),1n);
const sum=(P,F=x=>x)=>P.reduce((s,x)=>s+F(x),0n);
const pair=(P,F)=>P.flatMap((x,i)=>P.slice(i+1).map(y=>F(x)+F(y)));
const full=(m,j)=>m*m-j*j;
const sf=n=>{let d=n<0n?-1n:1n;if(n<0n)n=-n;for(let p=2n;p*p<=n;p++){
 let b=false;while(n%p===0n){n/=p;b=!b}if(b)d*=p;}return d*n;};
const isroot=value=>{
 if(value<0n)return false;
 let a=0n,b=1n;while(f(b)<=value)b*=2n;
 while(b-a>1n){const m=(a+b)/2n;if(f(m)<=value)a=m;else b=m;}
 return f(a)===value;
};
const P=[4n,11n],N=[1n,19n];
eq(K(P,N),3600n,"fixed cross product");
eq(sum(P,f)-sum(N,f),-32160n,"exact fixed score");
eq(sum(P)-sum(N),-5n,"fixed ordinary sum");
let mcount=0,regular=0,triAliases=0;
const all=new Set([...P,...N]), classes=new Set();
for(let m=90n;m<=450n;m+=3n){
   const X=[m*m-1n+m,m*m-1n-m],Y=[m*m-4n+2n*m,m*m-4n-2n*m];
   for(const a of [...X,...Y]){
       if(a<=0n||all.has(a))throw Error("moving root not positive and globally private");all.add(a);
   }
   mcount++;
   const px=[...P,...X],ny=[...N,...Y];
   eq(sum(X)-sum(Y),6n,"moving ordinary");
   eq(sum(X,x=>x**3n)-sum(Y,x=>x**3n),126n,"moving cube");
   eq(sum(X,f)-sum(Y,f),32160n,"true moving score");
   eq(sum(px,f),sum(ny,f),"true whole equality");
   eq(sum(px)-sum(ny),1n,"whole fixed ordinary");
   eq(K(X,Y),9n*full(m,1n)*full(m,3n),"varying internal cross product");
   eq(K(P,Y),full(m,2n)*full(m,4n)*full(m,3n)*full(m,5n),"external known positive");
   eq(K(X,N),full(m,1n)*full(m,2n)*full(m,4n)*full(m,5n),"external known negative");
   eq(K(px,ny), (180n*[1n,2n,3n,4n,5n].reduce((p,j)=>p*full(m,j),1n))**2n,"whole square tag");
   classes.add(sf(full(m,1n)*full(m,3n)).toString());
   for(const fn of [a=>a,a=>a*a,f])
     if(pair(px,fn).some(v=>pair(ny,fn).includes(v)))throw Error("an actual opposite pair alias");
   eq(4n*32160n-6n**3n-4n*k*6n,288n,"not intrinsic terminal");
   const native=(a,b,d,e)=>{
     const h=a-b-d+e,g=a-b,gp=d-e;
     return 4n*32160n-h**3n-4n*k*h-3n*h*g*gp;
   };
   eq(native(X[0],Y[0],Y[1],X[1]),450n-18n*m*m,"native nonterminal");
   eq(native(X[0],Y[1],Y[0],X[1]),450n-162n*m*m,"recut nonterminal");
   let success=true;
   for(let i=0;i<4;i++)if(isroot(sum(px.filter((_,j)=>i!==j),f))){success=false;triAliases++;}
   if(success)regular++;
}
if(regular<115||classes.size<115)throw Error("growth or actual frozen tests failed");
eq(all.size,4+4*mcount,"union support");
// Exact path-orientation polynomials for the positive proportional-gap mechanism.
const add=(a,b)=>{let c=Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n));while(c.length&&c.at(-1)===0n)c.pop();return c;};
const sc=(a,b)=>a.map(z=>z*b), sub=(a,b)=>add(a,sc(b,-1n));
const mul=(a,b)=>{let c=Array(a.length+b.length).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];while(c.length&&c.at(-1)===0n)c.pop();return c;};
const pow=(a,n)=>{let c=[1n];while(n--)c=mul(c,a);return c;};
const r=[0n,1n],cs=[1n,0n,-1n],one=[1n],r2=[0n,0n,1n];
const paths=[["b","+","b","-"],["+","b","b","-"],["+","b","-","b"]];
const cubicExpected=["-61,-84,30,80,30,6,1","-124,0,60,0,60,0,2","-61,84,30,-80,30,-6,1"];
for(let i=0;i<paths.length;i++){
 let w=[1n,-1n],X=[],Y=[];
 for(const a of paths[i]) {
   const z=add(w,a==="b"?r:a==="+"?one:[-1n]);
   const p=mul(w,z);
   if(a==="b")Y.push(sub(p,r2));else X.push(sub(p,one));w=z;
 }
 eq(w.join(),"1,1","true odd endpoints");
 const D3=add(add(sub(add(pow(X[0],3),pow(X[1],3)),add(pow(Y[0],3),pow(Y[1],3))),
                     sc(pow(cs,3),2n)),sc(mul(r2,cs),6n));
 eq(D3.join(),cubicExpected[i],"exact positive path cubic");
}
const result={tested:mcount,all_frozen:regular,triples_with_alias:triAliases,distinct_internal_classes:classes.size,known_fixed:[4,11,1,19],whole_squareclass:1,polynomial_kappa:5339,checked_positive_path_polynomials:paths.length};
if(typeof console!=="undefined")console.log(result);
return result;
})()
