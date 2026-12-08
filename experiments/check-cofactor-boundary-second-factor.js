'use strict';
// node experiments/check-cofactor-boundary-second-factor.js
const abs=Math.abs,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const assert=(b,s)=>{if(!b)throw Error(s);};
let normSplit=0,shadow=0,nonempty=0,unique=0,triples=0,cross=0,crt=0,poly=0,nonprimitive=0;
for(const [a,b,c] of [[1,0,0],[1,1,3],[3,-5,2],[-2,4,1],[5,7,-3]]){
   const f=x=>((a*x+b)*x+c)*x;
   const q=(x,y)=>a*(x*x+x*y+y*y)+b*(x+y)+c;
   for(let h=-11;h<=13;h++)for(let z=-15;z<=14;z++)for(let s=-11;s<=13;s++){
     if(!s||h===z)continue;
     const rev=-h-b/a-z,C=q(h,z),J=s-(h-z)*C,T=(2*a*h+a*z+b)*C-a*s;
     const Kh=X=>X**3-(3*a*h*h+2*b*h+c)*X**2+(3*a*h+b)*s*X-a*s*s;
     assert(Kh(C)===J*T,'K_h simultaneous genuine boundaries');normSplit++;
     for(const p of [5,7,11,13,17,19,23,29,31])if(a%p&&s%p&&J%p===0){
       const diff=3*a*h+b;
       assert((T-(diff*C-2*a*s))%p===0,'literal repeated-level derivative');shadow++;
     }
     assert(abs(q(h,rev)-C)<1e-9,'opposite quadratic root');
   }
   // Test the lowest unique K-adic diagonal on actual two-chord rows.
   for(let h=-5;h<=5;h++)for(let z=-6;z<=6;z++)for(let v=-5;v<=5;v++)for(let w=-6;w<=6;w++){
     if(new Set([h,z,v,w]).size!==4)continue;
     const X=q(h,z),Y=q(v,w),gap=v-w,C=f(h)-f(z)+f(v)-f(w);
     if(!X||!Y||!C)continue;
     const J=C-(h-z)*X,T=(2*a*h+a*z+b)*X-a*C;
     assert(J===gap*Y,'actual companion');nonempty++;
     const r=3*a*h*h+2*b*h+c,p=3*a*h+b;
     const K=X**3-r*X**2+p*C*X-a*C*C;
     // One lowest (i,j)=(1,0) in P=K(X)+Y^2(1+X+Y).
     const P=K+Y*Y*(1+X+Y),normalized=gap*T+Y*(1+X+Y);
     assert(P===Y*normalized,'lowest removal on actual roots');unique++;
     for(const pp of [5,7,11,13,17,19,23])if(a%pp===0)continue;else if(Y%pp===0&&gap%pp===0){
       assert((3*a*v*v+2*b*v+c)%pp===0&&(3*a*w*w+2*b*w+c)%pp===0,'late radical only true critical pair');
     }
   }
   for(let x=-5;x<6;x++)for(let y=-8;y<9;y++)for(let z=-6;z<7;z++)for(let w=-11;w<12;w++){
     if(new Set([x,y,z,w]).size!==4)continue;
     const e2=x*y+x*z+x*w+y*z+y*w+z*w,e1=x+y+z+w;
     const P=q(x,y)*q(z,w),Q=q(x,z)*q(y,w),R=q(x,w)*q(y,z);
     const D=a*c-b*b-a*b*e1-a*a*e2;
     assert(P-Q===(x-w)*(y-z)*D,'cofactor cross-factor P/Q');
     assert(P-R===(x-z)*(y-w)*D,'cofactor cross-factor P/R');poly++;
     if(D){assert((P-Q)*(x-z)*(y-w)===(P-R)*(x-w)*(y-z),'raw crossratio');cross++;}
     let np=(x-w)*(y-z),nq=(x-z)*(y-w),ng=gcd(np,nq);np/=ng;nq/=ng;
     const u=y-x,v=z-x,t=w-x,g=gcd(u,v),A=u/g,B=v/g;
     // np/nq=t(u-v)/[v(u-t)], hence t=(g np A B)/(nq A+(np-nq)B).
     const denominator=nq*A+(np-nq)*B;
     assert(denominator*t===g*np*A*B,'rational raw recovery');crt++;
     assert((g*np*nq*(np-nq))%denominator===0,'true denominator divisor');
     const total=f(x)+f(y)-f(z)-f(w);
     const d=gcd(g,t), k=denominator/(g/d);
     assert(total%d===0&&Number.isInteger(k),'primitive denominator and exact level');
     assert(t*k===d*np*A*B,'proper Veronese form');
     if(total%g)nonprimitive++;
     triples++;
   }
}
const stats={normSplit,shadow,nonempty,unique,triples,cross,crt,poly,nonprimitive};
assert(normSplit>50000&&shadow>25000&&cross>120000&&nonprimitive>24000,'nonvacuity');
if(typeof console!=='undefined')console.log(JSON.stringify(stats));
stats;