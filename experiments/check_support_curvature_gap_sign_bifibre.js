// Run: node experiments/check_support_curvature_gap_sign_bifibre.js
function check(ok,msg){if(!ok)throw Error(msg);}
const kap=2,P=[3,13],Z=[6,16],F=[4,10],W=[9,15];
const g=([x,y])=> x**3+kap*x-y**3-kap*y, s=g(P)-g(Z);
const [an,bn]=[405,77];
check(g(F)-g(W)===s,"same actual integer score level");
for(const [q,shift] of [[311,28],[479,2],[719,18]]){
 const M=x=>(x%q+q)%q;
 function pow(x,j){let v=1;x=M(x);while(j){if(j%2)v=M(v*x);x=M(x*x);j=Math.floor(j/2);}return v;}
 const iv=x=>{check(M(x)!==0,"division by zero");return pow(x,q-2);};
 const sqs=Array.from({length:q},()=>[]);
 for(let x=0;x<q;x++)sqs[M(x*x)].push(x);
 const cur=A=>M(g(A)*iv((A[0]-A[1])**2));
 const p0=cur(P),p1=cur(Z),D0=M(p0-p1),z=M(an*iv(bn));
 const rr=M(D0*iv(z)),a=M(p0-rr),b=M(p1+rr),E=M(rr*(D0-rr));
 check(sqs[2].length&&sqs[3].length&&sqs[5].length&&sqs[7].length,"split in all four early fields");
 // This is the same polynomial filter as the earlier fixture, at its fixed translates.
 const xs=[];
 for(const A of sqs[2])for(const B of sqs[3]){
  const t=M(1+A+B),X=M(14+560*t*t*iv(M(t*t-5)**2));
  xs.push(X);
 }
 const v=M(z+shift);
 check(xs.some(X=>M(v**4-X*v*v+49)===0),"actual z is a root of known four-field splitting filter");
 const ds=M(-4*(4*kap)**3-27*(4*s)**2);
 check(M(p0*p1*a*b*E*s)!==0&&ds!==0&&M(b*b-kap)!==0,"regular uniform true residue fibre");
 const vals=[0,0,0],sample=[null,null,null];
 for(let u=1;u<q;u++){
  const vv=M(E*iv(u)),m=M(vv-u),w=M(vv+u),D=M(w*w+4*p0*p1);
  for(let h=1;h<q;h++){
   const discr=M((m*h)**2+4*b*(a*h*h-s));
   for(const y of sqs[discr]){
    const k=M((y-m*h)*iv(2*b));if(!k)continue;
    const H=M(a*h+u*k),J=M(b*k+vv*h);
    const cQ=M(H*iv(h)),cW=M(J*iv(k));
    if(new Set([p0,p1,cQ,cW]).size!==4)continue;
    check(M(h*H-k*J-s)===0&&M((p0-p1)*(cQ-cW)-z*(p0-cQ)*(p1-cW))===0,"actual fixed z and exact modular score relation");
    const hbox=sqs[M((4*H-h*h-4*kap)*iv(3))],kbox=sqs[M((4*J-k*k-4*kap)*iv(3))];
    for(const S of hbox)for(const T of kbox){
     const x=M((S+h)*iv(2)),y=M((S-h)*iv(2)),X=M((T+k)*iv(2)),Y=M((T-k)*iv(2));
     if(new Set([...P,...Z,x,y,X,Y].map(M)).size!==8)continue;
     const i=D===0?0:sqs[D].length?1:2;
     vals[i]++;
     if(!sample[i])sample[i]=[x,y,X,Y,D];
     check(M(g([x,y])-g([X,Y])-s)===0,"true native raw chords, not merely curvature variables");
    }
   }
  }
 }
 check(Math.min(vals[1],vals[2])>q*q/6,"positive proportion of both literal gap-discriminant signs");
 console.log({q,shift,rawNativeCounts:vals,oneFixtureEach:sample});
}
