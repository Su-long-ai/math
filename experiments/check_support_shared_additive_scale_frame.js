// node experiments/check_support_shared_additive_scale_frame.js
"use strict";
const {field}=require("./check_support_shifted_native_gamma_shared_voltage.js");
const assert=(truth,message)=>{if(!truth)throw new Error(message);};

function frameFixture(){
 const p=167,t=73647,{m,f:P,code,phases,div}=field(p);
 const e=[66,34,57,22],h=[6,10,56,63],f=[55,60,12,50], eta=-1;
 const roots=[...e,...h,...f], ex=x=>x**3;
 assert(new Set(roots.flatMap(x=>[x,m(-x)])).size===24,"signed raw support");
 assert(new Set(roots.flatMap(x=>[P(x),m(-P(x))])).size===24,"signed score support");
 const carry=z=>ex(z[0])-ex(z[1])-ex(z[2])+ex(z[3]);
 assert([e,h,f].every(r=>carry(r)===t)&&m(t)===0,"common true level");
 const rows=Array(p).fill(0);
 for(const x of roots)for(const y of roots)rows[m(P(x)-P(y))]++;
 const all=[];
 for(const x of roots)for(const y of roots)for(const c of roots)for(const d of roots)
   if(new Set([x,y,c,d]).size===4&&carry([x,y,c,d])===t)all.push([x,y,c,d]);
 const C=all.map(code), b=C.map(z=>1/(roots.length**2*rows[z[3]]));
 const A=all.map((e,i)=>all.map((f,j)=>{
    if(new Set([...e,...f]).size!==8)return null;
    const [Ce,U,V,Ge]=C[i],[Cf,X,Y,Gf]=C[j];
    if(!(U&&X&&V&&Y)||m(U*V-X*Y)!==0)return null;
    try {
      const [H,Hc,theta1,theta2]=phases(e,f),Q=div(-Ge*theta1*theta2,Gf);
      return {lambda:div(U,X),color:m(Cf-Ce+eta*H),H,Hc,theta:[theta1,theta2],Q};
    } catch {return null;}
 }));
 const ix=z=>all.findIndex(q=>q.join()===z.join()), i=ix(e),k=ix(h),j=ix(f);
 const left=A[i][j],right=A[k][j];
 assert(left.lambda===131&&right.lambda===131&&left.color===118&&right.color===118,"same genuine color and scale");
 assert(C[i].join()==="49,158,22,30"&&C[k].join()==="97,158,22,51"&&C[j].slice(0,3).join()==="127,42,43","true signed tags");
 assert(left.H===127&&right.H===79,"relative physical H");
 assert(left.Q!==right.Q,"same selector does not reset native characters");
 // Weighted kernel coeffs before b_target; harmless unit decoration from the same faithful chi.
 const exp=(v)=>[Math.cos(2*Math.PI*m(v)/p),Math.sin(2*Math.PI*m(v)/p)];
 const mul=(u,v)=>[u[0]*v[0]-u[1]*v[1],u[0]*v[1]+u[1]*v[0]];
 const conjugate=v=>[v[0],-v[1]];
 const chi=q=>{const sign=field(p).exp(q,(p-1)/2);assert(sign===1||sign===p-1,"true character");return sign===1?1:-1;};
 let mismatch=0, checked=0, nCommon=0, crossScale=0, directShared=0,directSeparate=0;
 for(let i=0;i<all.length;i++)for(let k=0;k<all.length;k++){
   let explicit=0, frequency=0;
   for(let j=0;j<all.length;j++){
      const L=A[i][j],R=A[k][j];if(!L||!R)continue;
      const w=b[j]*chi(L.Q)*chi(R.Q);
      if(L.color===R.color) {
        if(L.lambda===R.lambda){explicit+=w;nCommon++;}
        else crossScale++;
      }
      if(L.lambda!==R.lambda)continue;
      for(let y=0;y<p;y++){
        frequency+=w*mul(exp(y*L.color),conjugate(exp(y*R.color)))[0]/p;
        checked++;
      }
   }
   if(Math.abs(explicit-frequency)>1e-11)mismatch++;
 }
 assert(mismatch===0,"actual weighted shared additive and scaling matrix equality");
 assert(nCommon>0&&checked>0,"nonvacuous frame");
 return {p,t,n:roots.length,nrecords:all.length,nCommon,crossScale,checked,rows:[rows[C[i][3]],rows[C[k][3]],rows[C[j][3]]],left,right};
}

function poleRegression(){
 let finiteJets=0,rankTests=0;
 for(const p of [11,23,31,43,47,59,67,71,83,107,131]){
  const {m,div,exp}=field(p);
  const n=(a,b)=>[m(a),m(b)], vadd=(a,b)=>n(a[0]+b[0],a[1]+b[1]);
  const vneg=a=>n(-a[0],-a[1]), vsub=(a,b)=>vadd(a,vneg(b));
  const vmul=(a,b)=>n(a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]);
  const vdiv=(a,b)=>vmul(a,n(div(b[0],b[0]*b[0]+b[1]*b[1]),div(-b[1],b[0]*b[0]+b[1]*b[1])));
  const vcube=x=>vmul(vmul(x,x),x), eq=(a,b)=>a.join()===b.join();
  const I=[0,1], C=[1,p-1], scale=(k,x)=>vmul([m(k),0],x);
  for(let i=0;i<p;i++)for(let j=0;j<p;j++){
    const z=[i,j];if(!eq(vcube(z),C))continue;
    const S=vsub(z,I);assert(vdiv(S,I)[1]!==0,"Fp independence of S,omega");
    for(let a=0;a<5;a++){
      const x=2+a,y=3+2*a,c=7+3*a,d=2+7*a,
        X=8-a,Y=1+3*a,C=8+a,D=4*a,A=7-a;
      const k=c-d,K=C-D;
      // Raw quotient (omega-c/V)/(S+k/V); independent direct expansion.
      const first=(x,d,k)=>vsub([m(A-x),0],vdiv(vsub([m(-d-k),0],vdiv(scale(k,I),S)),S));
      const direct=vsub(first(x,d,k),first(X,D,K));
      const claimed=vadd([m(-x+X),0],vadd(vdiv([m(c-C),0],S),vdiv(scale(k-K,I),vmul(S,S))));
      assert(eq(direct,claimed),"W-pole direct and claimed Laurent leading");
      rankTests++;
    }
  }
  for(let w=1;w<p;w++)if(exp(w,3)===p-1){
   for(let h=0;h<40;h++){
    const x=m(3*h+1),y=m(2*h-4),c=m(h*h+1),d=m(h-2);
    const X=m(5*h-4),Y=m(h*h+1),C=m(h+3),D=m(7*h*h+2);
    const j=m(x-y),k=m(c-d),J=m(X-Y),K=m(C-D),A=m(17*h+3),W=m(3*h*h+5),b1=m(h*h+8);
    function quotient(a,b){const q=[];for(let i=0;i<3;i++){let r=a[i];for(let j=0;j<i;j++)r-=q[j]*b[i-j];q[i]=div(r,b[0]);}return q;}
    function graph(x,c,j,k){
      const u=quotient([0,A-x,0],[1,j-A,0]);
      const v=quotient([w,-c,b1],[-w,k+W,-b1]);
      return u.map((a,i)=>m(a-v[i]));
    }
    const e=graph(x,c,j,k),f=graph(X,C,J,K),dx=x-X,dd=d-D,dj=j-J,dk=k-K;
    const first=m(-dx-div(dd,w));
    const second=m(-(dj+dx)*A+x*j-X*J+div((dk-dd)*W-d*k+D*K,w*w));
    assert(m(e[0]-f[0])===0&&m(e[1]-f[1])===first&&m(e[2]-f[2])===second,"W-finite direct two Laurent jets");
    if(p!==7){
      const score=h=>m((x+h)**3-(y+2*h)**3-(c-2*w*h)**3+(d-w*h)**3);
      const third=m(score(3)-3*score(2)+3*score(1)-score(0));
      assert(third===m(-84),"both-line-zero candidate cubic leading is -14");
    }
    finiteJets++;
   }
  }
 }
 assert(rankTests>40&&finiteJets>400,"nonvacuous algebraic stress");
 return {finiteJets,rankTests};
}
function frameTest(){return {fixture:frameFixture(),poleRegression:poleRegression()};}
if(typeof require!=="undefined"&&require.main===module)process.stdout.write(JSON.stringify(frameTest(),null,2)+"\n");
