'use strict';
const ck=(x,m)=>{if(!x)throw Error(m)};
function run(p,k){
 const r=x=>(x%p+p)%p,iv=Array(p).fill(0);
 for(let x=1;x<p;x++)for(let y=1;y<p;y++)if(r(x*y)===1){iv[x]=y;break}
 const f=Array.from({length:p},(_,x)=>r(x**3+k*x)),hs=iv[2],a0=Array.from({length:p},(_,x)=>x).find(x=>r(x*x+1)===0);
 const trim=P=>{P=P.map(r);while(P.length&&!P[P.length-1])P.pop();return P};
 const rem=(A,B)=>{while(A.length>=B.length&&A.length){let d=A.length-B.length,s=r(A[A.length-1]*iv[B[B.length-1]]);
    for(let i=0;i<B.length;i++)A[d+i]=r(A[d+i]-s*B[i]);A=trim(A);
  }return A};
 const sf=P=>{let A=trim(P),B=trim(P.slice(1).map((x,i)=>x*(i+1)));while(B.length){const C=rem(A,B);A=B;B=C}return A.length===1};
 const goodc=[];
 for(let c=1;c<p;c++){
   const norm=[c*c,0,c,0,1];
   const disc=[-7*c*c,-24*k*c,-10*c-48*k*k,-24*k,-7];
   if(sf(norm)&&sf(disc))goodc.push(c);
 }
 ck(goodc.length,'missing squarefree quadratic-tower witness');
 const pair=Array.from({length:p},()=>[]);
 for(let x=0;x<p;x++)for(let w=0;w<p;w++)if(x!==w)pair[r(f[x]+f[w])].push([x,w,r(3*(x*x+w*w))]);
 const mk=(L,N)=>{const [x,w,A]=L,[y,z,B]=N;return new Set([x,y,z,w]).size===4?[x,y,z,w,A,B,r(x-y),r(z-w),r((x+y)*hs),r((z+w)*hs),r(f[x]-f[y])]:null};
 let pool=[];
 for(let C=1;C<3;C++)for(let L of pair[C].slice(0,15))for(let N of pair[C].slice(0,15)){const q=mk(L,N);if(q)pool.push(q)}
 const q=pool[0],q0=pool.find(z=>q[4]!==z[4]&&q[5]!==z[5]);
 const H=(q,d)=>{const A=iv[r(q[6]-d[6])],B=iv[r(q[7]-d[7])];return A&&B?r((q[10]-d[10])*((d[8]-q[8])*A-(d[9]-q[9])*B)):null},
 W=(q,d)=>r((q[4]-d[4])*(q[5]-d[5]));
 let out=[];
 for(const a of [a0,r(-a0)]){
   let checked=0,live=0,max=0,cn=new Uint16Array(p*p);
   for(let C=0;C<p;C++)for(let L of pair[C])for(let N of pair[C]){
     const d=mk(L,N);if(!d||r(d[6]-a*d[7]))continue;
     const [x,y,z,w,A,B,g,t]=d,U=r((A+B)*hs),V=r((A-B)*iv[6]),u=r(x+a*w),S=r(x-a*w+y-a*z),X=r(u*u);
     ck(u===r(y+a*z),'isotropic common coordinate');
     ck(A===r(3*u*(x-a*w))&&B===r(3*u*(y-a*z)),'native potential product');
     ck(!r(3*S*S*iv[4]+g*g+3*u*u+3*a*u*S+4*a*k),'native midpoint conic factor');
     ck(!r(3*X*X+(2*a*U+4*a*k)*X+U*U*iv[3]+V*V),'true quadratic tower');
     checked++;
     const w1=W(q,d),w0=W(q0,d),J=H(q,d),J0=H(q0,d);
     if(!w1||!w0||w1===w0||J===null||J0===null)continue;
     const key=r(w1*iv[w0])*p+r(J-J0);live++;max=Math.max(max,++cn[key]);
   }
   let available=[];
   for(let g of [...new Set([q[6],r(a*q[7])])]){
     const seen=new Set;
     for(let u=1;u<p;u++)for(let S=0;S<p;S++){
       if(r(3*S*S*iv[4]+g*g+3*u*u+3*a*u*S+4*a*k))continue;
       const P=r((S+2*g)*hs),N=r((S-2*g)*hs),
         x=r((u+P)*hs),w=r((u-P)*iv[r(2*a)]),y=r((u+N)*hs),z=r((u-N)*iv[r(2*a)]),
         c=r(9*u*u*P*N), A=r(3*u*P),B=r(3*u*N);
       if(!c)continue;
       const h0=r(f[x]-f[y]),u1=r((x+y)*hs),v1=r((z+w)*hs);
       if(h0===q[10])continue;
       let numerator=0;
       if(g===q[6])numerator+=u1-q[8];
       if(g===r(a*q[7]))numerator+=-a*(v1-q[9]);
       if(r(numerator))seen.add(c);
     }
     available.push({r:g,model_parameters_with_actual_nonzero_pole:seen.size});
   }
   out.push({a,checked,live,max,available});
 }
 return {p,k,squarefree_tower_parameters:goodc.length,out};
}
console.log([[29,0],[41,2],[53,7],[89,5]].map(([p,k])=>run(p,k)));
