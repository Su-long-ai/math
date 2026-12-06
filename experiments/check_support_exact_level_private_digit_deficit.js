#!/usr/bin/env node
function run(report){
 const check=(x,msg)=>{if(!x)throw Error(msg);};
 const isprime=p=>{if(p%2===0)return p===2;for(let j=3;j*j<=p;j+=2)if(p%j===0)return false;return true;};
 let pn=20000003;while(pn%12!==11||!isprime(pn))pn++;
 const p=BigInt(pn),mod=(x,m=p)=>(x%m+m)%m,U=p**5n,f=x=>x**3n,Q=(x,y)=>x*x+x*y+y*y;
 function inv(a){let [r,s,x,y]=[p,mod(a),0n,1n];while(s){let d=r/s;[r,s,x,y]=[s,r-d*s,y,x-d*y];}check(r===1n,"inverse");return mod(x);}
 const m=100n*p+1n,D=m*m+8n*m*p-4n*p*p;
 const a=D-16n*p*m,h=D-4n*p*m+8n*p*p,b=D,k=D-12n*p*m+8n*p*p;
 const t=a**3n+2n*h**3n;
 check(t===b**3n+2n*k**3n&&mod(t)===3n,"true tangent equal level");
 function generate(a,h,w){return [6n*h*w**3n+h,6n*h*w**3n-h,6n*h*w**2n,a];}
 function choose(a,h,d){let xb=49n*h,base=2n+p*mod(((mod(xb)+p*d-xb)/p)*inv(72n*h));
   let w=U+mod(base-U,p*p);
   check(w*100n<=101n*U&&mod(w)===2n,"real pinned parameter");
   let row=generate(a,h,w);
   check(mod(row[0]/p)===d,"actual next digit");
   return row;
 }
 function level([x,y,u,v]){return f(x)-f(y)-f(u)+f(v);}
 function checkColors(R){
  for(const [A,B,C] of [[1757n,8689n,x=>x],[305n,920n,f]]){
    const a=A*p/9001n,b=B*p/9001n,W=p/5n,H=p/2n;
    let r=R.map(x=>mod(a*C(x)+b));
    check(r[0]>=H&&r[0]<H+W&&r[2]>=H&&r[2]<H+W&&r[1]<W&&r[3]<W,"genuine raw/score intervals");
  }
 }
 function fac(x,y,u,v){return [(x-y)*Q(u,v)-(u-v)*Q(x,y),(u-x)*Q(v,y)-(v-y)*Q(u,x)];}
 const e=[choose(a,h,0n),choose(a,h,1n)], g=[choose(b,k,0n),choose(b,k,1n)], reference=generate(a,h,2n), lambda=Q(reference[1],reference[2]);
 check(level(reference)===t,"real early reference");
 function audit(E,F){
   check(level(E)===t&&level(F)===t&&new Set([...E,...F]).size===8,"actually private exact level");
   checkColors(E);checkColors(F);
   check(E.every((x,i)=>mod(x)===mod(F[i]))&&new Set(E.map(x=>mod(f(x)))).size===4,"first signatures and genuinely fresh internal support");
   let dif=Q(E[1],E[2])-lambda,dif1=Q(F[1],F[2])-lambda;
   check(dif&&dif1&&!mod(dif)&&!mod(dif1),"early true divisor certificate on both shores");
   let d=f(E[0])+f(E[3])-f(F[0])-f(F[3]);check(d&&!mod(d),"true d-native mark");
   const D1=F[0]-E[0], B1=F[2]-E[1],n=D1*Q(F[2],E[1])-B1*Q(F[0],E[0]);
   check(!mod(D1)&&mod(B1)&&mod(n),"literal pole without numerator cancellation");
   const G=[F[0],F[2],F[1],F[3]],at=([x,y,z])=>(z?G:E)[x+2*y];
   for(let ax=0;ax<3;ax++)for(let ay=0;ay<3;ay++)if(ax!==ay)
      for(let h=0;h<2;h++){let f0=(x,y)=>{let z=[];z[ax]=x;z[ay]=y;z[3-ax-ay]=h;return at(z);};
      const[N,D]=fac(f0(0,0),f0(1,0),f0(0,1),f0(1,1));
      check(N&&D,"every actual complete-word face live");}
   return mod(D1,p*p)===0n;
 }
 const H=e.map(E=>g.map(F=>audit(E,F)?1n:0n));check(H[0][0]&&!H[0][1]&&!H[1][0]&&H[1][1],"true desired cross digit equalities");
 function outcome(left,right){let A=0n,B=0n;for(let i=0;i<2;i++)for(let j=0;j<2;j++){A+=left[i]*right[j];B+=left[i]*right[j]*H[i][j];}return [A,B,p*B-A];}
 const plus=outcome([1n,1n],[1n,1n]),minus=outcome([1n,0n],[0n,1n]),exact=outcome([1n,0n],[1n,p-1n]);
 check(plus[2]>0n&&minus[2]<0n&&exact[2]===0n,"true signs and exact weighted neutral example");
 report("PASS actual growing prime "+p+", true unit t="+t+", private high digit matrix "+H);
 report("Positive centered numerator "+plus[2]+", negative "+minus[2]+", weighted neutral "+exact[2]+", true level "+t);
}
run(console.log);
