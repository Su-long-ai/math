#!/usr/bin/env node
function run(log){
 const ok=(x,s)=>{if(!x)throw Error(s);},m=(x,p)=>((x%p)+p)%p,mb=(x,p)=>((x%p)+p)%p;
 const N=(X,B)=>{const t=X*X-1152n*B*B,u=18n*X*B-288n*B*B;return t*t+t*u-4n*u*u;};
 const f=x=>x**3n+2n*x,g=([x,y])=>f(x)-f(y),cc=R=>[g(R),(R[0]-R[1])**2n],dif=(x,y)=>[x[0]*y[1]-y[0]*x[1],x[1]*y[1]];
 const U=[[3n,13n],[6n,16n]], V=[[4n,10n],[9n,15n]], A=405n,B=77n;
 const [a,b,c,d]=[...U,...V].map(cc),ab=dif(a,b),cd=dif(c,d),ac=dif(a,c),bd=dif(b,d);
 ok(g(U[0])-g(U[1])===g(V[0])-g(V[1])&&A*ab[1]*cd[1]*ac[0]*bd[0]===B*ab[0]*cd[0]*ac[1]*bd[1],"literal 405/77 ratio on actual octet");
 ok(mb(N(1n,1n),4n)===3n&&[0n,1n,2n].every(z=>mb(N(z,1n),3n)===mb(z**4n,3n)),"fixed CRT prime controls");
 function pow(a,e,p){let r=1;a=m(a,p);while(e){if(e&1)r=m(r*a,p);a=m(a*a,p);e>>=1;}return r;}
 const limit=230000,Y=5000,sieve=new Uint8Array(limit+1),pr=[];
 for(let p=2;p*p<=limit;p++)if(!sieve[p])for(let i=p*p;i<=limit;i+=p)sieve[i]=1;
 for(let p=2;p<=limit;p++)if(!sieve[p])pr.push(p);
 const sm=pr.filter(p=>p<=Y).map(BigInt);
 // A bounded blacklist depending polynomially on a global index I.
 // For nonzero I^2+C, reduce the translated quartic mod this quadratic.
 const coupled=[7n,19n,57n,321n], resultants=[];
 for(const C of coupled){
    const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
    const scale=(a,s)=>[a[0]*s,a[1]*s];
    const mul=(a,b)=>[a[0]*b[0]-C*a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
    const X=[A,B],t=add(mul(X,X),[-1152n*B*B,0n]),u=add(scale(X,18n*B),[-288n*B*B,0n]);
    const [R,S]=add(add(mul(t,t),mul(t,u)),scale(mul(u,u),-4n));
    const res=R*R+C*S*S;
    ok(res>0n,"nonzero resultant from fixed rational shape and early polynomial");
    resultants.push(res);
 }
 let found=0, rootsChecked=0;
 const banned=new Set([5009,5011,5021,5023,5039,5051]);
 for(const p of pr){
   if(p<=Y||p%4!==3||banned.has(p)||pow(17,(p-1)/2,p)!==1||pow(41,(p-1)/2,p)!==1)continue;
   const q=BigInt(p);if(resultants.some(r=>r%q===0n))continue;
   const sqrt17=pow(17,(p+1)/4,p),sqrt41=pow(41,(p+1)/4,p),half=(p+1)/2,z=m(Number(A)*pow(Number(B),p-2,p),p);
   const rs=[sqrt17,-sqrt17].flatMap(x=>[sqrt41,-sqrt41].map(y=>m(6*m((1+x)*half,p)*m((1+y)*half-2,p),p)));
   if(new Set(rs).size!==4)continue;
   for(const r of rs){
     rootsChecked++;
     let i=m(r-z,p);while(i%4!==0||i<300)i+=p;
     const I=BigInt(i),F=N(A+I*B,B);
     ok(F%q===0n,"actual good split root at translated literal angle");
     if(F<=0n||F%(q*q)===0n||sm.some(t=>F%t===0n))continue;
     ok(F%4n===3n,"nonsplit determinant parity");
     ok(coupled.every(C=>(I*I+C)%q!==0n),"all index-dependent early tests excluded");
     found++;
     log("genuine source z=405/77, global candidate shift "+i+", actual q="+p+" > "+Y+", q≡3 mod4, tame split and odd norm factor; all four blacklist tests nonzero");
     break; // one illustrative witness per distinct prime
   }
   if(found===3)break;
 }
 ok(found===3&&rootsChecked>=3,"valid large literal cut");
 log("PASS "+found+" rough true norm examples, "+resultants.length+" exact early resultants");
}
run(console.log);
