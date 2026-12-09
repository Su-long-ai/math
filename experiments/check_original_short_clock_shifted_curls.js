// Node, exact short-clock test. Complete finite residue charts and a separate
// physical integral rectangle. Finite tests are not a density claim.
const mod=(a,p)=>(a%p+p)%p;
const verify=(x,s)=>{if(!x)throw Error(s);};
function tab(p){
 for(let g=2;g<p;g++){let z=1,L=new Map();while(!L.has(z)){L.set(z,L.size);z=(z*g)%p;}
  if(L.size===p-1)return {g,L};}
 throw Error("not a prime");
}
function invs(p){return Array.from({length:p},(_,i)=>Array.from({length:p},(_,j)=>j).find(j=>i*j%p===1)||0);}
function value(E,F,C,p,inv,f){
 const [x,y,X,Y]=E,[u,w,U,V]=F;
 const j=mod(x-y,p),r=mod(X-Y,p),k=mod(u-w,p),s=mod(U-V,p);
 const I=[C,j-r,k,s,k-s,j*k-r*s].reduce((z,w)=>mod(z*mod(w,p),p),1);
 const D=mod((x-u-X+U)*(y-w-Y+V),p);
 if(!I||!D)return null;
 const h=mod(mod(f(x)-f(X)-f(u)+f(U),p)*
        mod((x-u)*(y-w)-(X-U)*(Y-V),p)*inv[D],p);
 return {I,h};
}
function jrr(x,p,inv){const j=mod(x[0]-x[1],p),r=mod(x[2]-x[3],p);return [j,r,mod(r*inv[j],p)];}
const small={products:0,rows:0,rectangles:0,nonprincipalCurl:0,bothRaysNonidentical:0,
             fixedRayMax:0,shiftedTraceRatio:0,shortWindowH:0,shortNontrivial:0,scaledWindowChecks:0};
for(const p of [11,13,17,19,23,29])for(const t of [0,1]){
 const f=x=>mod(x**3+t*x,p),a=1,d=2,C=mod(a-d,p);
 if(!mod((27*a*a+16*t**3)*(27*d*d+16*t**3),p))continue;
 const inv=invs(p),{g,L}=tab(p),Dp=p*(p-1);
 const cl=n=>{let z=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(mod(f(x)-f(y),p)===n)z.push([x,y]);
             return z};
 let A=[];
 for(const [x,y] of cl(a))for(const [X,Y] of cl(d)){
   const e=[x,y,X,Y], [j,r,l]=jrr(e,p,inv);
   if(!l||l===1||!mod(l**6-1,p)||!mod(l*l-4*l+1,p)||
      !mod(j**3*d-r**3*a,p)||!mod(j**3*d**3-r**3*a**3,p))continue;
   A.push(e);
 }
 const stride=Math.max(1,Math.ceil(A.length/29));A=A.filter((_,i)=>i%stride===0);
 const m=A.length;if(m<2)continue;
 const K=A.map(E=>A.map(F=>value(E,F,C,p,inv,f))),R=A.map(E=>jrr(E,p,inv));
 let hist=new Map(),numHist=new Map();
 for(let u=0;u<m;u++)for(let v=0;v<m;v++){
   const [j,r,lambda]=R[u],[jp,rp,lambdap]=R[v],rv=[];
   const fixed=new Map();
   for(let w=0;w<m;w++){
      const U=K[u][w],V=K[v][w];if(!U||!V)continue;
      const l=R[w][2],h=mod(U.h-V.h,p),I=mod(U.I*inv[V.I],p);
      if(u!==v){
        const key=h*p+l,z=(fixed.get(key)||0)+1;fixed.set(key,z);
        verify(z<=63,"fixed-ray relative full additive fibre");
        small.fixedRayMax=Math.max(small.fixedRayMax,z);
      }
      rv.push({l,h,I,w});
   }
   for(const F of rv)for(const T of rv){
     const h=mod(F.h-T.h,p),c=mod(F.I*inv[T.I],p),x=mod((p-1)*h+p*L.get(c),Dp);
     verify(mod(x+h,p)===0&&x%(p-1)===L.get(c),"joint numerator not recoverable");
     if(lambda===lambdap)verify(c===1,"radial source has nonidentity product curl");
     else{
        const U=mod(mod(j-r*F.l,p)*inv[mod(jp-rp*F.l,p)],p);
        const rhs=mod(U*inv[c],p), R0=mod(r-rhs*rp,p);
        verify(R0!==0&&mod((j-rhs*jp)*inv[R0],p)===T.l,"relative curve did not read actual target ray");
        if(F.l!==T.l) small.bothRaysNonidentical++;
     }
     const k=h*p+c;
     hist.set(k,(hist.get(k)||0)+1);numHist.set(x,(numHist.get(x)||0)+1);
     small.rectangles++;if(c!==1||h)small.nonprincipalCurl++;
     if(x&&Math.min(x,Dp-x)<=Math.floor(p/2))small.shortNontrivial++;
   }
 }
 for(const count of hist.values()){
   verify(count<=128*m**3,"a shifted full mixed bin exceeds geometric certificate");
   small.shiftedTraceRatio=Math.max(small.shiftedTraceRatio,count/m**3);
 }
 verify(hist.size===numHist.size,"two-curl labels do not biject the one clock grid");
 const B=Math.floor(p/2);
 for(const k of [1,2,3,4,5,6])if(k<p)for(let a=0;a<Dp;a++){
   const hit=Math.min(mod(k*a,Dp),mod(-k*a,Dp))<=B;
   if(hit){
     const m=mod(k*a,Dp),h=mod(-a,p),ell=a%(p-1);
     verify(mod(k*h+m,p)===0&&mod(k*ell-m,p-1)===0,"scaled window pair did not read true curl");
     small.scaledWindowChecks++;
   }
 }
 small.products++;small.rows+=m;small.shortWindowH+=Math.ceil(Dp/(B||1));
}
const p=53,C=126,roots=[[43,13,44,20],[61,52,47,26],[58,15,99,92],[129,42,131,56]],
 f=x=>x**3, s=E=>f(E[0])-f(E[1]),inv=invs(p),{g,L}=tab(p),D=p*(p-1);
verify(new Set(roots.flat()).size===16,"fixture lacks 16 physical different roots");
const signed=new Set(roots.flatMap(E=>E.flatMap(x=>[mod(x,p),mod(-x,p)])));
verify(signed.size===32&&!signed.has(0),"fixture is not signed-injective");
for(const E of roots)verify(s(E)-f(E[2])+f(E[3])===C,"wrong exact level");
const vals=roots.slice(0,2).map(E=>roots.slice(2).map(F=>{
   verify(s(E)!==s(F)&&mod(s(E)-s(F),p)===0,"wrong original native mark");
   const out=value(E,F,C,p,inv,f);verify(out,"literal pole in fixture");return out;
}));
const [{h:h00,I:i00},{h:h01,I:i01}]=vals[0],
      [{h:h10,I:i10},{h:h11,I:i11}]=vals[1],
      h=mod(h00-h10+h11-h01,p),c=mod(i00*i11*inv[mod(i10*i01,p)],p),
      ell=L.get(c),m=mod((p-1)*h+p*ell,D);
verify(h===30&&c===33&&g===2&&ell===23&&m===23,"missing actual nonzero short curl");
verify(small.bothRaysNonidentical>0&&small.shortNontrivial>0,"trivial finite products");
console.log(JSON.stringify({small,physical:{p,C,roots,vals,h,c,g,ell,m,D}}));
