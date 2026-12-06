#!/usr/bin/env node
function run(log){
 const ok=(b,s)=>{if(!b)throw Error(s);},m=(x,p)=>((x%p)+p)%p;
 function inv(x,p){let a=p,b=m(x,p),u=0n,v=1n;while(b){const q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}ok(a===1n,"quotient unit");return m(u,p);}
 const val=(x,q)=>{let n=0;while(x%q===0n){x/=q;n++;}return n;};
 const g=([x,y],k)=>x**3n-y**3n+k*(x-y);
 const N=([x,y],k)=>x*x+x*y+y*y+k;
 const C=([x,y],k)=>[N([x,y],k),y-x];
 const D=(A,B)=>[A[0]*B[1]-B[0]*A[1],A[1]*B[1]];
 const R=(A,p)=>m(A[0]*inv(A[1],p),p);
 const ch=(a,q)=>{let b=1n,z=m(a,q);for(let k=(q-1n)/2n;k;k>>=1n){if(k&1n)b=m(b*z,q);z=m(z*z,q);}return b;};
 const add=(MP,key,V)=>{const A=MP.get(key)||[];A.push(V);MP.set(key,A);};
 const eq=(A,B)=>A+""===B+"";
 let privateN=0,unequal=0,verified=0,refinements=0,mixedChecks=0;
 for(const k of [0n,1n]){
   const M=43n,h=67n,colors=new Map(), shores=[];
   for(let x=1n;x<=M;x++)for(let y=1n;y<=M;y++)if(x!==y){
      const P=[x,y],a=C(P,k);add(colors,R(a,h),[P,a,g(P,k)]);
   }
   for(const list of colors.values())for(const [P,a,gP] of list)for(const [Z,b,gZ] of list){
      if(new Set([...P,...Z]).size!==4||D(a,b)[0]===0n||gP===gZ)continue;
      shores.push({P,Z,a,b,s:gP-gZ,w:1n+(P[0]+2n*P[1]+3n*Z[0]+5n*Z[1])%13n});
   }
   for(const q of [5n,7n,11n]){
      const bins=new Map();
      for(const E of shores){
        if(E.a[1]%q===0n||E.b[1]%q===0n||D(E.a,E.b)[0]%q===0n) continue;
        add(bins,[E.s,R(E.a,q),R(E.b,q)]+"",E);
      }
      let audited=0;
      for(const arr of bins.values()){
        if(arr.length<2)continue;
        if(audited++<25){
          const p=Number(q), table=new Map();
          const idx=U=>Number(R(U.a,q*q)/q)*p+Number(R(U.b,q*q)/q);
          for(const U of arr) table.set(idx(U),(table.get(idx(U))||0n)+U.w);
          const row=Array(p).fill(0n),col=Array(p).fill(0n);
          let W=0n;
          for(const [i,w] of table){row[Math.floor(i/p)]+=w;col[i%p]+=w;W+=w;}
          const inter=Array.from({length:p*p},(_,i)=>q*q*(table.get(i)||0n)-q*row[Math.floor(i/p)]-q*col[i%p]+W);
          const products=Array(p).fill(0n);
          for(let i=0;i<p*p;i++)for(let j=0;j<p*p;j++){
            const u=(Math.floor(i/p)-Math.floor(j/p)),v=(i%p-j%p);
            const k=((u*v%p)+p)%p;
            if(k)products[k]+=inter[i]*inter[j];
          }
          ok(products.reduce((a,b)=>a+b,0n)===inter.reduce((a,b)=>a+b*b,0n),"genuine digit mixed hyperbola sum identity");
          mixedChecks++;
        }
        const observed=new Map();
        for(const E of arr)for(const F of arr){
           const A=D(E.a,F.a), B=D(E.b,F.b);
           if(!A[0]||!B[0])continue;
           const e=val(A[0],q),d=val(B[0],q);
           ok(e>=1&&d>=1,"both true crossing divisibilities");
           const A0=R([A[0]/q**BigInt(e),A[1]],q),B0=R([B[0]/q**BigInt(d),B[1]],q);
           const lam=m(-A0*inv(B0,q),q),ix=[e,d,lam]+"";
           const deepA=q**BigInt(e),deepB=q**BigInt(d);
           const proc=U=>[R(U.a,deepA),R(U.b,deepB),
                  m(R(U.a,deepA*q)/deepA+lam*R(U.b,deepB*q)/deepB,q)];
           const fine=U=>[R(U.a,deepA*q),R(U.b,deepB*q)];
           ok(eq(proc(E),proc(F))&&!eq(fine(E),fine(F)),"true unary co-bin minus its deeper refinement");
           const quo=m(A0*B0*inv(m(R(D(E.a,E.b),q)*R(D(F.a,F.b),q),q),q),q);
           ok(ch(quo,q)===ch(-lam,q)&&quo!==0n,"literal unscaled cross-ratio angle");
           ok(m(quo*R(D(E.a,E.b),q)**2n,q)===m(A0*B0,q),"exact all-order unary calibration");
           observed.set(ix,(observed.get(ix)||0n)+E.w*F.w);
           if(new Set([...E.P,...E.Z,...F.P,...F.Z]).size===8){privateN++;if(e!==d)unequal++;}
           verified++;
        }
        for(const [ix,v] of observed){
           const [e,d,lam]=ix.split(",").map(BigInt),a=q**e,b=q**d;
           const S=new Map(),T=new Map();
           for(const U of arr){
             const Ea=R(U.a,a*q),Eb=R(U.b,b*q),w=U.w;
             const coarse=[Ea%a,Eb%b,m(Ea/a+lam*Eb/b,q)]+"";
             const fine=[Ea,Eb]+"";
             S.set(coarse,(S.get(coarse)||0n)+w);T.set(fine,(T.get(fine)||0n)+w);
           }
           const square=X=>[...X.values()].reduce((a,b)=>a+b*b,0n);
           ok(square(S)-square(T)===v,"exact weighted PSD square difference");
           refinements++;
        }
      }
   }
 }
 ok(privateN>10&&unequal>0&&verified>100,"true private unequal-depth coverage");
 log("PASS "+verified+" actual same-h angular pairs, "+privateN+" private, "+unequal+" private unequal-depth, "+refinements+" exact weighted co-bin differences, "+mixedChecks+" mixed hyperbola checks");
}
run(console.log);
