/* Unrestricted three-edge jet certificate; node experiments/support_c08_three_free_level_jets.js */

function calc(modulus,width=9) {
 const mod=a=>(a%modulus+modulus)%modulus;
 const zeros=()=>Array(width+1).fill(0), lift=x=>{const a=zeros();a[0]=mod(x);return a;};
 const plus=(u,v)=>u.map((a,i)=>mod(a+v[i])), scale=(u,k)=>u.map(x=>mod(x*k));
 const prod=(u,v)=>u.map((a,i)=>i?mod(a*v[0]+u[0]*v[i]):mod(a*v[0]));
 const inv=x=>{for(let i=1;i<modulus;i++)if(mod(i*x)===1)return i;throw Error("nonunit "+x);};
 const fold=(x,den)=>mod(x*inv(den));const seed=(x,i)=>{const a=lift(x);a[i+1]=1;return a;};
 const pow=(a,b,max)=>{const out=Array.from({length:max+1},zeros);
   for(let i=0;i<a.length;i++)if(a[i].some(Boolean))for(let j=0;j<b.length&&i+j<=max;j++)if(b[j].some(Boolean))
     out[i+j]=plus(out[i+j],prod(a[i],b[j]));return out;
 };
 function binom(m,k) {let c=1;for(let i=1;i<=k;i++)c=fold(c*(m+i-1),i);return k%2?mod(-c):c;}
 function link(U,V,T,kappa,N){
   const ds=Array.from({length:N+1},zeros);
   for(let m=2;m<=N;m++){
     let value=m===2?T:zeros();
     if(m>=4) value=plus(value,scale(ds[m-2],-fold(kappa,3)));
     for(let i=2;i<m;i++){
       let j=m-1-i;if(j>=2&&j<m)value=plus(value,scale(prod(U,prod(ds[i],ds[j])),-1));
       for(let j=2;j<m;j++) {
         const l=m-2-i-j;
         if(l>=2&&l<m)value=plus(value,scale(prod(V,prod(ds[i],prod(ds[j],ds[l]))),-1));
       }
     }
     ds[m]=value;
   }
   return ds;
 }
 function compose(current,ds,N){
   let result=current.map(a=>[...a]); const u=Array.from({length:N},zeros);
   for(let i=2;i<N;i++)u[i+1]=current[i];
   const series=[Array.from({length:N},(_,i)=>i===0?lift(1):zeros())];
   for(let k=1;k<=N/3;k++)series.push(pow(series.at(-1),u,N));
   for(let m=2;m<=N;m++)for(let k=0;k<series.length;k++){
     const c=binom(m,k);
     for(let e=0;m+e<=N;e++)if(series[k][e]?.some(Boolean))
       result[m+e]=plus(result[m+e],scale(prod(ds[m],series[k][e]),c));
   }
   return result;
 }
 function rank(A){
   A=A.map(a=>[...a]);
   let s=0,det=1,piv=[];
   for(let i=0;i<A[0].length;i++){
     let j=s;while(j<A.length&&!A[j][i])j++;if(j===A.length)continue;
     if(j!==s){[A[j],A[s]]=[A[s],A[j]];det=mod(-det);}
     det=mod(det*A[s][i]);piv.push([s,i,A[s][i]]);
     const l=inv(A[s][i]); A[s]=A[s].map(a=>mod(a*l));
     for(let j=s+1;j<A.length;j++)if(A[j][i]){
       const c=A[j][i];A[j]=A[j].map((a,k)=>mod(a-c*A[s][k]));
     }
     s++;
   }
   return {s,det,piv};
 }
 function params(nodes,com,k=0){
   const f=x=>mod(x*x*x+k*x);
   return com.map(([v,y],i)=>{
     const W=nodes[i],Z=nodes[i+1],d=Z-W,a=fold(v-y,d),l=fold(y-W,d),B=mod(a-1);
     const A1=mod((a+l)**2-l*l-1),A2=mod((a+l)**3-l**3-1),t=mod(f(v)-f(y)-f(Z)+f(W));
     return [fold(A1,B),fold(A2,3*B),fold(t,3*B)];
   });
 }
 function calc(params,k=0,N=26){
   let cur=Array.from({length:N+1},zeros);
   for(let i=0;i<params.length;i++){
     const [U,V,T]=params[i];cur=compose(cur,link(seed(U,3*i),seed(V,3*i+1),seed(T,3*i+2),k,N),N);
   }
   return cur;
 }
 return {params,calc,rank,link,lift,mod};
}

function test(){
 const check=(x,w)=>{if(!x)throw Error(w);};
 const p=1009,C=calc(p),md=C.mod;
 const desired=Array.from({length:9},(_,i)=>2+3*i);
 const C0=[[8,3],[13,4],[11,7]],W0=[0,2,5,0];
 const U=C.params(W0,C0),R=C.calc(U);
 const vals=desired.map(i=>R[i][0]), A=desired.map(i=>R[i].slice(1));
 check(JSON.stringify(U)===JSON.stringify([[513,770,106],[6,8,336],[964,431,915]]),"pure true leading witness parameters");
 check(JSON.stringify(vals)===JSON.stringify([348,851,901,95,944,560,83,748,162]),"exact nine composite jet coefficients");
 const L=C.rank(A);
 check(L.s===9&&L.det===550,"unrestricted free (U,V,T) three-edge Jacobian");
 let rec=0;
 function checkEdges(nodes,companions,k0){
   const full=C.params(nodes,companions,k0), div=(a,b)=>{
     for(let t=1;t<p;t++)if(md(b*t)===1)return md(a*t);
     throw Error("nonunit");
   };
   const raw=[];
   for(let i=0;i<3;i++){
     const [v,y]=companions[i], w=nodes[i], z=nodes[i+1], d=z-w;
     const a=div(v-y,d),l=div(y-w,d),[u,V,T]=full[i];
     check(md(a**4+3*md(u*a+1-u)**2-4*a-12*V*md(a*(a-1)))===0,"physical monic shape-lift quartic");
     check(md(div(u*(a-1)-a*a+1,2*a)-l)===0,"recover literal companion offset");
     check(md(w*w*d+div(k0,3)*d+u*w*d*d+V*d**3-T)===0,"known literal start yields true actual next gap");
     const f=x=>x**3+k0*x;
     raw.push(f(v)-f(y)-f(z)+f(w));
     const E=C.link(C.lift(u),C.lift(V),C.lift(T),k0,26).map(x=>x[0]);
     for(let e=0;e>=-24;e--){
       let s=E[2-e]+div(k0,3)*(E[-e]||0);
       for(let a=2;a<E.length;a++){
         if(1-e-a>=2&&1-e-a<E.length)s+=u*E[a]*E[1-e-a];
         for(let b=2;b<E.length;b++)if(-e-a-b>=2&&-e-a-b<E.length)
           s+=V*E[a]*E[b]*E[-e-a-b];
       }
       check(md(s)===(e===0?T:0),"direct exact nonlinear Laurent coefficient check");rec++;
     }
   }
   const J=C.calc(full,k0);
   return {rank:C.rank(desired.map(i=>J[i].slice(1))),rawLevels:raw};
 }
 const pure=checkEdges(W0,C0,0);
 let nonpure;
 for(let s=11;s<51;s++){
   try{
    nonpure=checkEdges([13,2*s,5*s,29],C0.map(a=>a.map(x=>x*s)),5);
    if(nonpure.rank.s===9){nonpure.scale=s;break;}
   } catch(e) { if(!String(e).includes("nonunit"))throw e; }
 }
 check(nonpure?.rank.s===9 && new Set(nonpure.rawLevels).size===3,"real nonpure unequal-level path witness");
 return {det0:L.det, vals, recurrenceChecks:rec,
         nonpure:{scale:nonpure.scale,det:nonpure.rank.det,rawLevels:nonpure.rawLevels}};
}
if(typeof require!=="undefined"&&typeof module!=="undefined"&&require.main===module)
 console.log(test());
