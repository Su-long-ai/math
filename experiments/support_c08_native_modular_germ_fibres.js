/* True native modular complete-germ fibres. */

function lib(p){
 const mod=x=>(x%p+p)%p, inv=x=>{for(let a=1;a<p;a++)if(mod(a*x)===1)return a;throw Error("nonunit "+x);};
 const t=a=>{while(a.length&&a.at(-1)===0)a.pop();return a;};
 const add=(a,b)=>t(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+(b[i]||0))));
 const scale=(a,k)=>t(a.map(x=>mod(k*x)));
 const mul=(a,b)=>{if(!a.length||!b.length)return [];let w=Array(a.length+b.length-1).fill(0);
   for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)w[i+j]=mod(w[i+j]+a[i]*b[j]);return t(w);};
 function rem(a,b){a=[...a];const q=inv(b.at(-1));while(a.length>=b.length&&a.length){
   const j=a.length-b.length,c=mod(a.at(-1)*q);for(let i=0;i<b.length;i++)a[j+i]=mod(a[j+i]-c*b[i]);t(a);
 }return a;}
 const gcd=(a,b)=>{while(b.length)[a,b]=[b,rem(a,b)];return a;};
 const f=(x,k=0)=>mod(x*x*x+k*x),div=(a,b)=>mod(a*inv(b));
 function edge(r,s,slot,k){
    const x=r[0],y=r[2+slot],a=s[0],v=s[2],h=a-x,t=f(v,k)-f(y,k)-f(a,k)+f(x,k),L=div(y-x,h),alph=div(v-y,h),B=mod(alph-1);
    return [div((L+alph)**2-L*L-1,B),div((L+alph)**3-L**3-1,3*B),div(t,3*B)];
 }
 const reverse=([U,V,T])=>[mod(2-U),mod(1-U+V),mod(-T)];
 function discr([U,V,T],k){
    const c=[div(k,3),0,1],b=[0,U],cs=mul(c,c);
    return [
      mul(mul(b,b),cs),scale(mul(cs,c),-4*V),
      scale(mul(mul(b,b),b),4*T),[mod(-27*V*V*T*T)],scale(mul(b,c),-18*V*T)
    ].reduce(add,[]);
 }
 // Monic F(W,Z) in its actual outgoing node Z, after substituting Delta=Z-W.
 function edgepoly([U,V,T],k){
   const q=inv(V),z3=[1],z2=[0,mod((U-3*V)*q)],z1=[mod(div(k,3)*q),0,mod((3*V-2*U+1)*q)],
      z0=[mod(-T*q),mod(-div(k,3)*q),0,mod((-V+U-1)*q)];
   return [z0,z1,z2,z3]; 
 }
 function norm(B,F){
   const red=[];
   function mulz(a){
     const h=a[2];
     return [scale(mul(h,F[0]),-1),add(a[0],scale(mul(h,F[1]),-1)),add(a[1],scale(mul(h,F[2]),-1))];
   }
   let Z0=[[1],[],[]],x=[[],[],[]];
   for(let i=0;i<B.length;i++){x=x.map((z,j)=>add(z,scale(Z0[j],B[i])));Z0=mulz(Z0);}
   const y=mulz(x),z=mulz(y);
   const det=(a,b,c)=>add(mul(x[a],mul(y[b],z[c])),scale(mul(x[a],mul(y[c],z[b])),-1));
   return [det(0,1,2),det(1,2,0),det(2,0,1)].reduce(add,[]);
 }
 let sq=new Map;for(let a=0;a<p;a++)sq.set(mod(a*a),a);
 let non=2;while(sq.has(non))non++;
 const m2=([a,b],[c,d])=>[mod(a*c+non*b*d),mod(a*d+b*c)];
 function roots([U,V,T]){
   const d=mod(U*U-4*V);
   if(!d||!V||!mod(1-U+V)||!T)return [];
   const sqrt=sq.has(d)?[sq.get(d),0]:[0,sq.get(div(d,non))];
   const di=inv(2*V);
   return [[1,0],...[1,-1].map(s=>[mod(1+(-U+s*sqrt[0])*di),mod(s*sqrt[1]*di)])];
 }
 function test(edges,k=0){
   let prev=[1],res=[];let L=[[1,0]];
   for(const e of edges){
     const d=discr(e,k);res.push(gcd(prev,d).length-1);
     const rv=reverse(e),f=edgepoly(rv,k);
     prev=mul(discr(rv,k),norm(prev,f));
     const R=roots(e);L=L.flatMap(l=>R.map(r=>m2(l,r)));
   }
   return {branchGCD:res, count:new Set(L.map(l=>l.join(","))).size,degree:prev.length-1};
 }
 return {edge, reverse,test,mod,discr,roots,gcd,norm,edgepoly,m2};
}
function regression(){
 const check=(b,m)=>{if(!b)throw Error(m);};
 const original=[[3,83,41,66],[9,82,33,67],[4,61,10,22],[4,139,49,133],[5,60,6,8],[5,90,12,80]];
 const [r,rr,s,ss,u,uu]=original, p=263, G=lib(p);
 const A=[...new Set(original.flat())], tf=([a,b,c,d])=>a**3+b**3-c**3-d**3;
 check(A.length===22&&new Set(A.map(x=>G.mod(x**3))).size===22,"true global p-clean 22-root closed word");
 check(original.every(x=>tf(x)===215397)&&215397===819*p,"same original exact level and native prime");
 const E=[G.reverse(G.edge(r,s,0,0)),G.edge(r,u,1,0),G.reverse(G.edge(rr,uu,1,0)),G.edge(rr,ss,0,0)];
 const evidence=G.test(E);
 check(evidence.count===81&&evidence.branchGCD.every(x=>x===0),"all real modular products distinct, prior branch fields avoided");
 // Direct check of the nonzero fixed-shared-W coefficient of B^4 Disc in alpha.
 const M=1009,g=lib(M),mod=g.mod,mul=(...a)=>a.reduce((w,v)=>mod(w*v),1);
 const inv=a=>{for(let j=1;j<M;j++)if(mod(j*a)===1)return j;throw Error("unit");};
 let discLeadingChecks=0;
 for(const w of [0,1,11,207,507])for(const k of [0,1,-9])for(const rev of [false,true]){
   const x=9,a=14,y=18,r=a-x,L=mul(y-x,inv(r)),inv3=inv(3);
   function dd(j){
     // Work polynomially at alpha=1 too, without dividing by B.
     const B=mod(j-1),v=y+r*j,f=x=>mod(x**3+k*x),Te=mul(f(v)-f(y)-f(a)+f(x),inv3);
     let U=mod((L+j)**2-L*L-1),V=mul((L+j)**3-L**3-1,inv3),T=Te;
     if(rev){V=mod(B-U+V);U=mod(2*B-U);T=mod(-T);}
     const c=mod(w*w+inv3*k);
     return mod(mul(U,U,w,w,c,c,B,B)-4*mul(V,c,c,c,B,B,B)+4*mul(U,U,U,T,w,w,w)
               -27*mul(V,V,T,T)-18*mul(V,U,T,w,c,B));
   }
   let a0=Array.from({length:15},(_,i)=>dd(i));
   for(let j=0;j<12;j++)a0=a0.slice(1).map((v,i)=>mod(v-a0[i]));
   let c=mul(-1,r,r,r,r,r,r,inv3);
   for(let i=1;i<=12;i++)c=mul(c,i);
   check(c!==0&&a0.every(x=>x===c),"nonvanishing alpha^12 discriminant leading coefficient for every fixed W and either orientation");
   discLeadingChecks++;
 }
 const ps=1307,R=lib(ps),ms=R.mod,ii=a=>{for(let j=1;j<ps;j++)if(ms(a*j)===1)return j;throw Error("unit");},
       h=([a,b,c,d])=>[a,b,c,d], [x,xx,y,z]=[
       h([33,49,7,19]),h([50,75,58,59]),h([62,86,60,80]),h([110,112,42,136])];
 check([x,xx,y,z].every(a=>tf(a)===146384)&&146384===112*ps,"same original refined p and t0 for graph half-label ambiguity");
 const fx=x=>BigInt(x)**3n,R0=(x,y)=>BigInt(x*x+x*y+y*y);
 function graph(C,D,slot) {
   const [x,y,a,v]=[C[0],C[2+slot],D[0],D[2]],j=BigInt(x-y),q=BigInt(a-v),
      G=fx(x)-fx(y),D0=fx(a)-fx(v),P=BigInt(ps),m=z=>Number((z%P+P)%P);
   const N=(fx(a)-fx(x))*(j*j*R0(a,v)-G*q),M=j*G*(BigInt(a-x)*R0(v,y)-BigInt(v-y)*R0(a,x));
   return {Z:ms(m((G-D0)*BigInt(a-x))*ii(m(j-q))),Q:ms(m(N)*ii(m(M)))};
 }
 const data=[x,xx].map(r=>{
   const E=[R.reverse(R.edge(r,y,0,0)),R.edge(r,z,1,0)], info=R.test(E);
   check(info.branchGCD.every(a=>a===0)&&info.count===9,"two actual walks are in the full modular germ lane");
   const R1=graph(r,y,0),R2=graph(r,z,1),[U,V,T]=E[0],[P,J,W]=E[1];
   return [ms(R2.Z-R1.Z),ms(R2.Q*ii(R1.Q)),ms(T+W),ms(-U*T*T-P*W*W-2*T*W)];
 });
 check(data[0].join(",")==="1144,813,817,1197"&&data[1].join(",")==="1144,813,817,1147",
       "same old graph voltage and character do not determine higher modular jet");
 return {actualClosedWord:evidence,eqnChecks:discLeadingChecks,actualSameGraphHalfLabelDifferentJet:data};
}
if(typeof require!=="undefined"&&typeof module!=="undefined"&&require.main===module)
 console.log(regression());
