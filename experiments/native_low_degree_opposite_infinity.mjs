// Finite regression for the degree 6/9 alternate infinity proofs.
let big=0,small=0,matched=0;
for(const p of [7,13,19,31,37]){
  const m=x=>((x%p)+p)%p;
  const pow=(a,n)=>{let r=1;for(;n;n>>=1,a=m(a*a))if(n&1)r=m(r*a);return r;};
  const dv=(a,b)=>{if(!m(b))throw Error("nonunit");return m(a*pow(b,p-2));};
  const cube=Array.from({length:p-1},(_,j)=>j+1).filter(x=>pow(x,3)===1);
  const W=(w,h,r)=>[dv(r,(r-1)**2),dv(h*r,(h*r-w)**2),dv(-1,(r-1)**2),dv(-w,(h*r-w)**2)];
  const proportional=(c,z)=>z.every((v,i)=>m(v*c[0]-z[0]*c[i])===0);
  for(let B=1;B<p;B++)for(let D=1;D<p;D++)for(let E=1;E<p;E++){
    const w0=dv(-1,B),h0=dv(-D,E);
    let pass9=false,pass6=false;
    const deg2=cube.includes(w0)&&cube.includes(h0);
    const deg3=!cube.includes(w0)&&!cube.includes(h0);
    if(!deg2&&!deg3)continue; // The proof handles mixed degrees independently.
    for(const w of cube)for(const h of cube){
      if(w===w0||h===h0)continue;
      const r=dv(-(1+B*w),D+E*h);
      let pass=false;
      if(pow(r,3)!==1){
        if(proportional([1,B,D,E],W(w,h,r))){
          matched++;if(dv(w,h)!==dv(E,B*D))throw Error("necessary (2)");
        }else pass=true;
      }
      const r2=m(-h*r);
      if(pow(r2,3)!==1){
        if(proportional([1,B,m(-E),m(-D)],W(w,pow(h,2),r2))){
          matched++;if(m(w*h)!==dv(D,B*E))throw Error("necessary (3)");
        }else pass=true;
      }
      if(pass)pass9=true;
      if(pass&&dv(w,w0)===dv(h,h0))pass6=true;
    }
    if(deg3){if(!pass9)throw Error(["degree 9",p,B,D,E]);big++;}
    else{if(!pass6)throw Error(["degree 6",p,B,D,E]);small++;}
  }
}
if(big!==66150||small!==918||matched!==1518)throw Error([big,small,matched]);
console.log({degree9Normals:big,degree6Normals:small,matchedTests:matched});
