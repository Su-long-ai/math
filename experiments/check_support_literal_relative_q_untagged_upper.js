'use strict';
const ck=(a,m)=>{if(!a)throw Error(m)};
function check(p,k,n,carry){
 const r=x=>(x%p+p)%p,I=Array(p).fill(0);
 for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(r(a*b)===1){I[a]=b;break}
 const f=x=>x**3+k*x,R=(x,y)=>r(x*x+x*y+y*y+k),prod=(a,b)=>{let c=Array(a.length+b.length-1).fill(0);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=r(c[i+j]+a[i]*b[j]);return c};
 let nn=0,active=0;
 for(let x=1;x<p;x+=13)for(let y=1;y<p;y+=17)if(x!==y){
   const j=r(x-y),G=r(f(x)-f(y)),M=r(x+y),D=r(31+x*y);
   if(!G)continue;
   for(let l=2;l<p;l+=37)if(r(l**3-1)){
      const P=prod([-x,1],[y*y+k,l*y,l*l]),Q=prod([-y,l],[x*x+k,x,1]),
        d2=r(P[2]-Q[2]),d3=r(P[3]-Q[3]);
      ck(d3===r(l*(l-1))&&d2===r((1+l)*(y-l*x)),'nonparallel theta denominator');
      const s=r(-G*(1-l)*I[r(j*j*(1+l+l*l))]-d2*I[d3]),
        expected=r(-G*(1-l)*I[r(j*j*(1+l+l*l))]+(1+l)*(y-l*x)*I[r(l*(1-l))]);
      ck(s===expected,'nonparallel theta first source term');nn++;
   }
   const D2=r(-2*j),D1=r(-j*M),D0=r(j*(x*y-k)+D*I[3]),
    C=r(4*k*I[3]+(D1*I[D2])**2-D0*I[D2]),
    expect=r(3*M*M*I[8]-j*j*I[8]+5*k*I[6]+D*I[r(6*j)]);
   ck(C===expect,'held-active parallel second coefficient');active++;
 }
 const by=new Map;
 for(let x=1;x<=n;x++)for(let y=1;y<=n;y++)if(x!==y){
   let g=f(x)-f(y);if(!r(g))continue;
   (by.get(g)??by.set(g,[]).get(g)).push([x,y]);
 }
 const rows=[];
 for(const [g,L] of by){let V=by.get(g-carry);if(!V)continue;
  for(let [x,y] of L)for(let [u,v] of V)if(new Set([x,y,u,v]).size===4)
    rows.push({x,y,u,v,j:r(x-y),k:r(u-v),g:r(g)});
 }
 function theta(x,y,A,V){
   const j=r(x-y),b=r(A-V),g=r(f(x)-f(y)),d=r(f(A)-f(V)),U=r(A-x),Vg=r(V-y);
   if(!j||!b||!g||!d||!U||!Vg||j===b||g===d)return 0;
   const den=r(j*g*r(U*R(V,y)-Vg*R(A,x)));
   return den?r(r(f(A)-f(x))*r(j*j*R(A,V)-g*b)*I[den]):0;
 }
 function phase(q,d){
   const a=I[r(q.j-d.j)],b=I[r(q.k-d.k)];if(!a||!b||q.g===d.g)return null;
   const H=r((q.g-d.g)*(1+(d.x-q.x)*a+(d.u-q.u)*b)),
    Q=r(theta(q.x,q.y,d.x,d.y)*theta(d.v,d.u,q.v,q.u));
   return Q?[H,Q]:null;
 }
 let max=0,maxD=0,native=0;
 for(let i=0;i<Math.min(42,rows.length);i++){
   const q=rows[i],q0=rows[(i*23+17)%rows.length];
   if(new Set([q.x,q.y,q.u,q.v,q0.x,q0.y,q0.u,q0.v]).size!==8)continue;
   const F=new Map, FD=new Map;
   for(let d of rows){
     const u=phase(q,d),v=phase(q0,d);if(!u||!v)continue;
     const qkey=r(u[0]-v[0])*p+r(u[1]*I[v[1]]),Dkey=qkey*p+d.g;
     F.set(qkey,(F.get(qkey)||0)+1);FD.set(Dkey,(FD.get(Dkey)||0)+1);
     max=Math.max(max,F.get(qkey));maxD=Math.max(maxD,FD.get(Dkey));native++;
   }
 }
 return {p,k,nonparallel_coefficients:nn,held_active_second_coefficients:active,
  integer_carry:carry,actual_records:rows.length,actual_relative_comparisons:native,
  observed_free_row_fibre:max,observed_held_row_fibre:maxD};
}
console.log([[743,0,160,374472],[743,0,160,1414672],[761,5,160,191772]].map(t=>check(...t)));
