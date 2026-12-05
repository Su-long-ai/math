'use strict';
const ok=(b,Msg)=>{if(!b)throw Error(Msg)};
let coeff=0,exact=0,banks=0,marked=0;
for(const p of [5,7,11,13,17,23,31]){
 const m=x=>(x%p+p)%p;
 for(let j=1;j<p;j++)for(let J=1;J<p;J++)if(J!==j)for(let k=1;k<p;k++){
    const h=m(3*j+k)||1, Dg=m(h*(j-J)*inv(j,p));
    const r=m(-J*k*Dg+h*(j-J)*k);
    ok(r===m(h*k*(j-J)*(j-J)*inv(j,p))&&r!==0,"nonzero k intercept at vanishing coefficient");
    coeff++;
 }
}
function inv(a,p){let z=1,s=a%p,e=p-2;while(e){if(e&1)z=z*s%p;s=s*s%p;e>>=1}return z}
const N=72,shift=1414,rows=[],S=new Map();
for(let x=1;x<=N;x++)for(let y=1;y<=N;y++)if(x!==y){
 const j=x-y,g=x*x*x-y*y*y;
 if(!S.has(g))S.set(g,[]);
 S.get(g).push({j,x,y});
}
for(const [g,as] of S)for(const a of as)for(const b of S.get(g+shift)||[]){
 if(new Set([a.x,a.y,b.x,b.y]).size!==4)continue;
 const j=BigInt(a.j),k=BigInt(b.j),G=BigInt(g);
 rows.push({j,k,G,P:j*k});
}
ok(rows.length>=100,"actual same T corpus");
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n));
const sc=(a,c)=>a.map(x=>x*c);
const mul=(a,b)=>{let r=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return r};
const det=A=>A.length===1?A[0][0]:A[0].reduce((a,x,i)=>a+(i&1?-1n:1n)*x*det(A.slice(1).map(r=>r.filter((_,j)=>j!==i))),0n);
const coeffs=(E,F,J,h)=>{
 const U=mul([-E.P,J],[-F.P,J]);
 const W=mul([-E.k,1n],[-F.P,J]),V=mul([-F.k,1n],[-E.P,J]);
 return add(sc(U,E.G-F.G),add(sc(W,h*(J-E.j)),sc(V,-h*(J-F.j))));
};
for(let i=0;i<250;i++){
 const E=rows[i%rows.length],F=rows[(11*i+2)%rows.length],D=rows[(37*i+5)%rows.length],h=BigInt(i%8+1);
 const J=BigInt(i%31+1);
 const a=coeffs(E,F,J,h),b=coeffs(E,D,J,h);
 if(!a[2]||!b[2])continue;
 const R=det([[a[2],a[1],a[0],0n],[0n,a[2],a[1],a[0]],[b[2],b[1],b[0],0n],[0n,b[2],b[1],b[0]]]);
 if(!R)continue;
 for(const p of [11n,13n,17n,19n,23n,29n,31n,83n,101n]){
    const m=x=>(x%p+p)%p;
    if([E.j,F.j,D.j].some(x=>m(J-x)===0n)||!m(J)) continue;
    banks++;
    for(let K=1n;K<p;K++){
       if([E.k,F.k,D.k].some(x=>m(K-x)===0n))continue;
       const P=m(J*K), Delta=m(P-E.P);
       if(!Delta)continue;
       let den=1n;while(m(den*Delta)!==1n)den++;
       const G=m(E.G+h*(J-E.j)*(K-E.k)*den);
       const polyval=U=>m((G-U.G)*(J*K-U.P)-h*(J-U.j)*(K-U.k));
       ok(polyval(E)===0n,"literal h first row");
       if(polyval(F)||polyval(D))continue;
       ok(m(R)===0n,"known source determinant bears prime name");
       marked++;
    }
 }
 const Fcell=U=>(U.G-E.G)*(U.P-E.P)-h*(U.j-E.j)*(U.k-E.k);
 // Evaluate same-gap limit identity even for exact physical rows.
 if(Fcell(F)===0n && E.j===F.j)ok(E.G===F.G||E.k===F.k,"exact equal-gap split");
 exact++;
}
ok(marked>0&&exact>50,"nonvacuous true modular fixtures");
console.log(JSON.stringify({rows:rows.length,coeff,exact,banks,marked}));
