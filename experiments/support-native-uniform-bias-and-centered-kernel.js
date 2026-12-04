'use strict';
const ok=(z,m)=>{if(!z)throw Error(m);};
const eu=(z,q)=>2*Math.PI*z/q;
function fourier(q){
 const m=x=>(x%q+q)%q, inv=new Int32Array(q);
 for(let x=1;x<q;x++)for(let y=1;y<q;y++)if(m(x*y)===1)inv[x]=y;
 const trig=Array.from({length:q},(_,x)=>[Math.cos(eu(x,q)),Math.sin(eu(x,q))]);
 const keys=[[1,1,1,1,1],[2,2,3,5,7],[9,2,11,0,0],[3,0,5,2,1],[1,0,0,0,0],[4,7,0,0,4],[2,4,4,0,3]];
 for(const [X,a,b,c,d] of keys){
  let R=0,I=0;
  for(let u=0;u<q;u++)for(let v=0;v<q;v++)for(let r=1;r<q;r++)for(let s=1;s<q;s++){
    const i=m(X*u*v*inv[m(r*s)]-a*u-b*v-c*r-d*s);
    R+=trig[i][0];I+=trig[i][1];
  }
  R/=q**4;I/=q**4;
  const k=m(a*b),w=k?m(X*c*d*inv[k]):0, base=k?q:c||d?0:q*q;
  const rr=(base*trig[w][0]-(c===0?q:0)-(d===0?q:0)+1)/q**3,ii=base*trig[w][1]/q**3;
  ok(Math.abs(R-rr)+Math.abs(I-ii)<1e-10,'two exact bilinear Fourier contractions');
 }
 return keys.length;
}
function model(q,kappa){
 const m=x=>(x%q+q)%q, P=x=>m(x*x*x+kappa*x), Q=(x,y)=>m(x*x+x*y+y*y+kappa), sq=x=>Math.min(m(x),m(-x));
 const inv=new Int32Array(q);for(let x=1;x<q;x++)for(let y=1;y<q;y++)if(m(x*y)===1)inv[x]=y;
 const byG=Array.from({length:q},()=>[]), score=new Int32Array(q*q),gap=new Int32Array(q*q),co=new Int32Array(q*q),bad=new Uint8Array(q**4);
 for(let a=0;a<q;a++)for(let b=0;b<q;b++){
   let i=a*q+b;score[i]=m(P(a)-P(b));gap[i]=m(a-b);co[i]=Q(a,b);
   byG[score[i]].push([a,b]);
 }
 for(let a=0;a<q;a++)for(let b=0;b<q;b++)for(let c=0;c<q;c++)for(let d=0;d<q;d++){
   const i=a*q+b,l=c*q+d,j=gap[i],k=gap[l];
   bad[i*q*q+l]=!j||!k||j===k||P(c)===P(a)||P(d)===P(b)||m(j*co[l]-k*co[i])===0||m((c-a)*Q(d,b)-(d-b)*Q(c,a))===0;
 }
 const rows=[];
 for(let G=1;G<q;G++)for(const [x,y] of byG[G])for(const [u,v] of byG[G]){
    const raw=[x,y,u,v];
    if(raw.some(x=>!x||!P(x)||!m(3*x*x+kappa))||new Set(raw.map(sq)).size!==4||new Set(raw.map(x=>sq(P(x)))).size!==4)continue;
    const ij=[x*q+y,u*q+v,x*q+u,y*q+v];
    if(bad[ij[0]*q*q+ij[1]]||bad[ij[2]*q*q+ij[3]])continue;
    rows.push([gap[ij[0]],gap[ij[1]],G,m(gap[ij[0]]*gap[ij[1]]),...ij]);
 }
 let bare=0,live=0,example;const hs=new Int32Array(q),Q2=q*q;
 for(let i=0;i<rows.length;i++){const E=rows[i];for(let j=0;j<rows.length;j++){
    const F=rows[j];
    if(E[0]===F[0]||E[1]===F[1]||E[2]===F[2]||E[3]===F[3])continue;
    bare++;
    if(bad[E[4]*Q2+F[4]]||bad[E[5]*Q2+F[5]]||bad[E[6]*Q2+F[6]]||bad[E[7]*Q2+F[7]])continue;
    const H=m((E[2]-F[2])*(E[3]-F[3])*inv[m((E[0]-F[0])*(E[1]-F[1]))]);
    ok(H!==0,'actual native H!=0');if(!example)example=[E,F,H];hs[H]++;live++;
 }}
 ok(live>0,'actual full phases live on nonzero old H native pairs');
 if(!kappa){
  ok(hs.slice(1).every(z=>z===hs[1]),'pure inert complete true raw chart has exact uniform nonzero H');
  const phi=(a,b,c,d)=>m(m(P(c)-P(a))*m((a-b)*Q(c,d)-(c-d)*Q(a,b))*inv[m((c-a)*Q(d,b)-(d-b)*Q(c,a))]);
  const un=E=>[Math.floor(E[4]/q),E[4]%q,Math.floor(E[5]/q),E[5]%q];
  const V=(E,F)=>m(phi(E[0],E[1],F[0],F[1])*phi(E[2],E[3],F[2],F[3])*inv[m(phi(...E)*phi(...F))]);
  const H=(E,F)=>m(m(P(E[0])-P(E[1])-P(F[0])+P(F[1]))*m((E[0]-E[1])*(E[2]-E[3])-(F[0]-F[1])*(F[2]-F[3]))*inv[m((E[0]-E[1]-F[0]+F[1])*(E[2]-E[3]-F[2]+F[3]))]);
  const [A,B,h]=example,E=un(A),F=un(B);
  for(let z=1;z<q;z++){
   const Ez=E.map(x=>m(x*z)), Fz=F.map(x=>m(x*z));
   ok(H(Ez,Fz)===m(z*z*z*h)&&V(Ez,Fz)===V(E,F),'actual complete V invariant and H scales cubically');
  }
 }
 let max=0,min=Infinity;
 for(let xi=1;xi<q;xi++){
  let re=0,im=0;for(let h=1;h<q;h++){const a=eu(m(xi*h),q);re+=hs[h]*Math.cos(a);im+=hs[h]*Math.sin(a);}
  const u=Math.hypot(re,im)/live;max=Math.max(max,u);min=Math.min(min,u);
 }
 ok(max<=12/q,'finite envelope typical of size O(1/q), not asymptotic proof');
 return {q,kappa,rows:rows.length,bare,live,scaledMax:q*max,scaledMin:q*min};
}
const verified=fourier(13)+fourier(17),counts=[[17,0],[23,0],[23,7]].map(a=>model(...a));
if(require.main===module)process.stdout.write(JSON.stringify({verified,counts})+'\n');
