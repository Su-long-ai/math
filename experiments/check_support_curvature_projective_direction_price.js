#!/usr/bin/env node
function run(log) {
 const ok=(x,s)=>{if(!x)throw Error(s);},mod=(a,q)=>(a%q+q)%q,Q=(x,y)=>x*x+x*y+y*y,f=x=>x**3n,T=([x,y,u,v])=>f(x)-f(y)-f(u)+f(v);
 function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
 function frac(a,b=1n){ok(b!==0n,"nonzero");let d=(b<0n?-1n:1n)*gcd(a,b);return[a/d,b/d];}
 function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
 const E=[30n,39n,6n,33n],k=399n,[x,y]=E,A=x+k,B=y-k;
 function F(q){return[6n*q-63n,3n*q-42n,6n*q-57n,3n*q-18n];}
 function intrinsic(W,num,den){
   return (W-x)*(den*den+num*den+num*num)+(2n*A+B)*den*den+(A+2n*B)*num*den;
 }
 ok(frac(Q(x,y),y-x).join()===frac(k).join(),"actual early curvature");
 ok(intrinsic(-63n,27n,31n)===0n&&intrinsic(0n,27n,31n)===2527n*63n,"explicit resultant for the constant predicted direction");
 const ps=[];
 for(let t=2000000;t<=2020000;t++)if(t%300===299&&prime(t))ps.push(BigInt(t));
 ok(ps.length>=5,"short actual prime band");
 const palette=[...E,...ps.flatMap(F)];ok(new Set(palette).size===palette.length,"actual distinct integer roots");
 let branches=0;
 for(const q of ps){
   ok(new Set(palette.map(v=>mod(v,q))).size===palette.length,"real global raw dictionary q injective");
   ok(new Set(palette.map(v=>mod(f(v),q))).size===palette.length,"real global score dictionary q injective");
   const W=F(q),[X,Y]=W;ok(T(W)===T(E)&&T(E)===3402n,"genuine nonzero old exact level, not merely same residue");
   const a=y-x,b=Y-X,D=a*Q(X,Y)-b*Q(x,y),N=(x-X)*Q(y,Y)-(y-Y)*Q(x,X);
   ok(a*b%q!==0n&&D!==0n&&D%q===0n&&mod(N,q)===mod(-88128n,q)&&N%q!==0n,"literal live alternate determinant and q numerator unit");
   ok(mod((x-X)*27n-(y-Y)*31n,q)===0n,"fixed early genuine projective direction");
   ok(intrinsic(X,27n,31n)===2527n*(X+63n)&&intrinsic(X,27n,31n)%q===0n,"q read from nonzero exact resultant on true fifth root");
   // A genuinely X-dependent rational forecast agrees at the same prime.
   ok(intrinsic(X,X+90n,31n)%q===0n&&intrinsic(X,X+90n,31n)!==0n,"nonconstant rational forecast also priced by its nonzero evaluation");
   branches++;
 }
 log("PASS "+branches+" actual superlinear q names, one exact source and one slope; q raw/score injection, nonzero resultants and live complementary face all passed");
}
run(console.log);
