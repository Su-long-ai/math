// Actual integer-lag bins, modular conic reductions and the cubic row-feature obstruction.
// node experiments/check_native_rank_five_row_lift.js
// Finite tests are not used as a proof or to estimate the unrestricted eighth moment.
function check(p,c,n){
 const m=x=>(x%p+p)%p, iv=Array(p).fill(0);for(let i=1;i<p;i++){let j=1;while(i*j%p!==1)j++;iv[i]=j;}
 const f=x=>x*x*x+c*x, F=x=>m(f(x)), bins=new Map(), vals=Array.from({length:p},()=>[]);
 for(let v=0;v<n;v++)vals[F(v)].push(v);
 for(let a=0;a<n;a++)for(let y=0;y<n;y++)for(let b=0;b<n;b++)for(const v of vals[m(f(b)-f(a)+f(y))]){
  if(new Set([a,y,b,v]).size!==4)continue;const t=f(b)-f(a)-f(v)+f(y),j=m(a-y),k=m(b-v),B=m(b-a),u=m(v-y),G=m(f(a)-f(y)),g=m(f(b)-f(a));
  if(!t||t%p||!j||!k||!m(j+k)||!G||!g||!B||!u)continue;
  let R={a,y,b,v,t,B,u,j,k,G,g,C:m(j*k*(j+k))};if(!bins.has(t))bins.set(t,[]);bins.get(t).push(R);
 }
 function pair(x,z){return x.j!==z.j&&x.G!==z.G&&x.u!==z.u&&x.B!==z.B;}
 function bu(x,z){let B=x.B,u=z.u;return m(B-u)&&m(B+u)&&m(B*B+B*u+u*u+4*c);}
 function rank(rows){if(!rows.length)return 0;let a=rows.map(row=>row.map(m)),r=0;for(let j=0;j<a[0].length&&r<a.length;j++){let i=r;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[r]]=[a[r],a[i]];let v=iv[a[r][j]];for(let h=0;h<a[0].length;h++)a[r][h]=m(a[r][h]*v);for(let k=0;k<a.length;k++){if(k===r)continue;let t=a[k][j];for(let h=0;h<a[0].length;h++)a[k][h]=m(a[k][h]-t*a[r][h]);}r++;}return r;}
 function V(x){return [1,x.j,x.k,x.C];}function T(x){let v=V(x);return v.concat(v.map(z=>m(z*x.G)));}
 let fixtures=[...bins.entries()].sort((a,b)=>b[1].length-a[1].length), checked=0,upTo=0,conic=0,colstock=0,tensorMin=9,firstSix=null;
 let seed=9441;const rnd=N=>(seed=(seed*48271)%2147483647)%N;
 for(const [t,row] of fixtures.slice(0,70)){
  for(let h=0;h<4;h++){let A=[],tries=0;while(tries++<300&&A.length<6){let x=row[rnd(row.length)];if(bu(x,x)&&A.every(z=>pair(x,z)&&bu(x,z)&&bu(z,x)))A.push(x);}
   if(A.length<4)continue;checked++;upTo=Math.max(upTo,A.length);if(rank(A.slice(0,4).map(V))<3)throw Error('four real lifts on a forbidden line');let rt=rank(A.map(T));tensorMin=Math.min(tensorMin,rt);if(A.length===6&&!firstSix)firstSix={t,rows:A.map(r=>[r.a,r.y,r.b,r.v]),tensorRank:rt};
   for(let h=0;h<A.length;h++)for(let l=0;l<A.length;l++){let B=A[h].B,u=A[l].u,g=m(u-B);
    for(let J=0;J<p;J++)for(let a=0;a<p;a++){if(m(f(a+J+u)-f(a+J)-f(a+B)+f(a)))continue;conic++;
     // P_a(J) reduced to a linear form in a via the lag's quadratic coefficient 3(u-B).
     let c0=m(3*u*J*J+3*u*u*J+u**3-B**3+c*(u-B)),lin=m(-3*J*(u+B)*(J+u-B)*iv[g]), cn=m(J**3+c*J-J*c0*iv[g]);
     if(m(f(a+J)-f(a)-lin*a-cn))throw Error('conic linear coefficient');
     for(const r of [A[0],A[A.length-1]]){let K=m(J+g),W=m(m((J+r.j)*(K+r.k))*m(J*K-r.j*r.k)),v=m(J*K),L=m((r.j+r.k)*J+r.j*g);
      if(m(W-v*v-v*L+r.j*r.k*L+r.j*r.j*r.k*r.k))throw Error('cubic-lift recovery');}
    }
   }
   for(const y of row){if(A.every(x=>m((y.B-x.B)*(y.u-x.u))&&m(f(y.b)-f(y.a)-x.g)&&m(x.G-y.G)&&x.j!==y.j&&x.k!==y.k&&m(x.j*x.k-y.j*y.k)))colstock++;}
   if(checked>=12)break;
  }if(checked>=12)break;
 }
 // Every projected affine line in (j,k): only the excluded lines make the cubic affine.
 for(let h=0;h<p;h++)for(let b=0;b<p;b++){
  let roots=[];for(let j=0;j<p;j++){let k=m(h*j+b);roots.push(m(j*k*(j+k)));}
  let z=m(roots[1]-roots[0]);if(roots.every((v,j)=>v===m(roots[0]+j*z))&&roots.some((v,j)=>j&&m(h*j+b)&&m(j+h*j+b)))throw Error('live affine line');
 }
 if(!checked||!conic||!colstock||!firstSix)throw Error(JSON.stringify({p,c,checked,conic,colstock,upTo,firstSix}));
 return {p,c,n,checked,conic,colstock,firstSix};
}
const out=[[61,0,56],[59,1,54],[67,-1,60]].map(a=>check(...a));if(typeof console!=='undefined')console.log(JSON.stringify(out));out;