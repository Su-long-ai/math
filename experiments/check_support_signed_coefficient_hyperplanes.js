// Exact identity regression for support-signed-coefficient-raw-hyperplanes.md.
"use strict";
function assert(b,m){if(!b)throw Error(m);}
const signs=[1,-1,-1,1], A=Array.from({length:25},(_,i)=>i-12).filter(Boolean);
const dot=(a,b)=>a.reduce((sum,x,i)=>sum+x*b[i],0);
const perms=[[0,1,2,3],[0,2,1,3],[0,3,1,2],[1,2,3,0],[1,3,2,0],[2,3,0,1]];
const fixtures=[
{X:[6,-5,7,-4], B:[7,7,2,1],kap:0,wantExceptional:true},
{X:[3,-4,-9,7], B:[0,0,0,2],kap:7},
{X:[-6,5,1,2], B:[1,1,0,0],kap:-3,wantZeroComplement:true},
{X:[3,-4,7,-9], B:[-7,-7,-2,0],kap:7},
{X:[-8,2,-5,10], B:[3,3,5,-8],kap:0}
];
let actual=0,exceptional=0,negativeDivisors=0,fixedU=0,zeroComplement=0,shifts=0;
for(const P of perms) for(const fixture of fixtures) {
   const {X,B,kap}=fixture, f=x=>x*x*x+kap*x, tt=X.map(f).reduce((s,v)=>s+v,0);
   assert(tt!==0,"nonzero exact level");
   const a=new Array(4),base=new Array(4);
   for(let j=0;j<4;j++) {a[P[j]]=signs[P[j]]*B[j];base[P[j]]=signs[P[j]]*X[j];}
   const C=dot(a,base); let hits=0, hasExceptional=false,hasZeroComplement=false;
   for(const x of A)for(const y of A)for(const u of A)for(const v of A) {
      const row=[x,y,u,v];
      if(new Set(row.map(Math.abs)).size<4||dot(a,row)!==C||dot(signs,row.map(f))!==tt) continue;
      hits++;actual++;
      const Z=P.map(j=>signs[j]*row[j]), U=Z[0]+Z[1];
      const b=B[0];let r=B[2],s=B[3],z=Z[2],w=Z[3];
      if(!s&&r){[r,s]=[s,r];[z,w]=[w,z];}
      assert(U!==0,"genuine signed pair sum");
      const S=tt-f(z)-f(w);
      assert(S===U**3-3*U*Z[0]*Z[1]+kap*U,"exact product completion");
      if(s){
         const bval=C-r*z, R=s**3*(tt-f(z))-bval**3-kap*s*s*bval;
         assert(s*w===bval-b*U&&R%U===0,"literal (signed) divisibility after scaling s^3");
         if(R===0){hasExceptional=true;exceptional++;}
         if(U<0)negativeDivisors++;
      }else{
         assert(b&&b*U===C,"fixed actual pair sum");
         fixedU++;
         if(f(z)+f(w)===0){
            assert(z+w!==0&&z*z-z*w+w*w+kap===0,"positive definite zero-score complement");
            hasZeroComplement=true;zeroComplement++;
         }
      }
   }
   assert(hits>=1,"supplied original row exists");
   if(fixture.wantExceptional)assert(hasExceptional,"exact exceptional R=0 example");
   if(fixture.wantZeroComplement)assert(hasZeroComplement,"nonalias fixed-kappa zero complement");
   shifts++;
}
console.log({actual,exceptional,negativeDivisors,fixedU,zeroComplement,shifts,status:"PASS"});
