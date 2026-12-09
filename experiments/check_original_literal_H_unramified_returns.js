const ck=(v,s)=>{if(!v)throw Error(s)};
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function pp(n){n=abs(n);const out=[];for(let d=2n;d*d<=n;d++)if(n%d===0n){out.push(d);while(n%d===0n)n/=d}if(n>1n)out.push(n);return out;}
function val(x,p){let i=0; x=abs(x);while(x%p===0n){x/=p;i++;}return i;}
const V=(r,p)=>val(r.a,p)-val(r.b,p);
function rat(a,b){ck(a!==0n&&b!==0n,'nonzero real H');const d=gcd(a,b)*(b<0n?-1n:1n);return {a:a/d,b:b/d};}
const f=x=>x*x*x;
function real(E,F,p){
 const [a,y,A,Z]=E.map(BigInt),[b,v,B,V]=F.map(BigInt),t=f(a)-f(b)-f(y)+f(v);
 ck(t&&t===f(A)-f(B)-f(Z)+f(V)&&t%p===0n,'genuine integer lag');
 const ell=a-b,e=y-v,r=A-B,s=Z-V,G=f(a)-f(b)-f(A)+f(B);
 const H=rat(G*(ell*e-r*s),(ell-r)*(e-s));ck(H.b%p!==0n,'live original p');
 return {H,t};
}
function witnesses(list,marked){
 const zp=pp(list[marked].b), rest=list.filter((_,j)=>j!==marked);
 return zp.filter(q=>rest.every(H=>V(H,q)===0));
}
const E=[43,13,44,20],Ep=[61,52,47,26],F=[58,15,99,92],Fp=[129,42,131,56],p=53n;
const graph=[[E,F],[E,Fp],[Ep,F],[Ep,Fp]].map(([A,B])=>real(A,B,p).H);
const witnessesByEdge=graph.map((H,i)=>witnesses(graph,i));
ck(graph[2].b%11n===0n&&graph.filter((_,i)=>i!==2).every(H=>H.b%11n!==0n)&&graph[1].a%11n===0n&&!witnessesByEdge[2].includes(11n),'must exclude actual peer numerators, not only denominators');
ck(witnessesByEdge.some(x=>x.length),'genuine private rational pole in same native C4');
const n=graph[0].a*graph[1].b*graph[2].b*graph[3].a,d=graph[0].b*graph[1].a*graph[2].a*graph[3].b;
const C=rat(n,d);ck(abs(C.a)!==C.b,'actual rational curl nonprincipal');
const star=[[661,67,577,87],[747,712,99,348],[626,92,531,131]];
const P=101n,edges=star.slice(1).map(F=>real(star[0],F,P).H);
ck(witnesses(edges,0).length>0,'genuine private pole across actual lag upper row');
console.log(JSON.stringify({pC4:String(p),C4Values:graph.map(z=>z.a+'/'+z.b),trueCurl:C.a+'/'+C.b,fullPrivatePoles:witnessesByEdge.map(q=>q.map(String)),pStar:String(P),starValues:edges.map(z=>z.a+'/'+z.b),privateStar:witnesses(edges,0).map(String)}));
