"use strict";
const m=(a,p)=>(a%p+p)%p;
function ok(b,s){if(!b)throw Error(s);}
function actual(){
 const H=[29,1,30,3],V=[2,4,8,13],X=[39,32,39,32],Y=[27,26,26,27];
 const p=113,T=-15255,P=x=>x**3,S=H.map((x,i)=>P(x)-P(X[i]));
 ok(new Set([...H,...V,...X,...Y]).size===12,"same original private witnesses");
 ok(S.every((s,i)=>P(V[i])-P(Y[i])===s-T)&&T%p===0,"exact old t and original vertical gauge");
 const curl=S[0]+S[1]-S[2]-S[3];
 ok(curl===-2637&&curl%293===0,"distinct actual linear curl prime");
 const a=S.map(BigInt),t=BigInt(T),q=449n;
 const L=(a[0]-t)*(a[1]-t)*a[2]*a[3],R=(a[2]-t)*(a[3]-t)*a[0]*a[1];
 ok(L-R===23073815503073160n&&(L-R)%q===0n,"unshifted exact vertical h mark");
 ok(a.every(x=>x%q!==0n&&(x-t)%q!==0n),"four literal native units");
}
function mobius(){
 let ct=0;
 for(let T of [-7,-3,1,3,7])for(let s= -12;s<=12;s++)if(s&&s!==T)
 for(let r=-12;r<=12;r++)if(r&&r!==T&&r!==s){
   let A=(r-T)*s,B=r*(s-T);
   for(let x=-16;x<=16;x++)if(x&&x!==T){
     const den=(B-A)*x+A*T;
     if(!den||B*T*x%den!==0)continue;
     const y=B*T*x/den;
     if(!y||y===T)continue;
     ok(((y-T)*x*B)===((x-T)*y*A),"literal exact fractional-linear fibre");
     ok(A*B*T*T%den===0,"fixed nonzero divisor payment on physical values");
     ct++;
   }
 }
 ok(ct>20,"tested unit Möbius solutions");
}
function joint(){
 const A=[[1,2,3,4],[1,2,0,1],[1,0,2,2]];
 const S=[[4,2,-1,3],[3,2,4,-5],[8,5,-1,1]];
 const T=3, log=new Map();let x=1;for(let k=0;k<6;k++){log.set(x,k);x=x*3%7;}
 const h=s=>{if(!m(s,7)||!m(s-T,7))return -1;return log.get(m((s-T)*[0,1,4,5,2,3,6][m(s,7)],7));};
 let count=0,all=0,re=0,im=0;
 for(let i=0;i<A.length;i++)for(let ii=0;ii<A.length;ii++)
 for(let j=0;j<A[0].length;j++)for(let jj=0;jj<A[0].length;jj++){
  const vals=[S[i][j],S[i][jj],S[ii][j],S[ii][jj]],h0=vals.map(h);
  if(h0.some(v=>v<0))continue;
  const w=A[i][j]*A[i][jj]*A[ii][j]*A[ii][jj],C=vals[0]-vals[1]-vals[2]+vals[3],D=h0[0]-h0[1]-h0[2]+h0[3];
  all+=w;if(C%5===0&&D%6===0)count+=w;
  for(let a=0;a<5;a++)for(let b=0;b<6;b++){
    const theta=2*Math.PI*(a*C/5+b*D/6);
    re+=w*Math.cos(theta);im+=w*Math.sin(theta);
  }
 }
 ok(Math.abs(re/30-count)<1e-8&&Math.abs(im)<1e-8&&count>=all/30,"actual joint curl trace identity and positive lower");
}
actual();mobius();joint();
if(typeof console!=="undefined")console.log("real unshifted gauge and arithmetic curl fibre regression PASS");
