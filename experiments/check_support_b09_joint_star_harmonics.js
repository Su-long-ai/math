function field(p,kappa){
 const m=x=>((x%p)+p)%p;
 function pow(a,e){let x=1;for(a=m(a);e;e>>=1,a=m(a*a))if(e&1)x=m(x*a);return x;}
 const inv=x=>m(x)?pow(x,p-2):0;
 const P=x=>m(x*x*x+kappa*x);
 const Q=(x,y)=>m(x*x+x*y+y*y+kappa);
 function parts([x,y],[z,w]){
  const d0=m((z-x)*Q(w,y)-(w-y)*Q(z,x)),
   d1=m((x-y)*Q(z,w)-(z-w)*Q(x,y)),d2=m(P(z)-P(x));
  return [d0,d1,d2];
 }
 function phi(c,e){const [d0,d1,d2]=parts(c,e);return d0?m(d1*d2*inv(d0)):0;}
 function hol(c,e,c1,e1){const a=phi(c,e),b=phi(c1,e1),c0=phi(c,c1),d0=phi(e,e1);return a*b*c0*d0?m(a*b*inv(m(c0*d0))):0;}
 return {m,P,Q,phi,hol,parts};
}

function assert(x,msg){if(!x)throw Error(msg||"assertion")}
const p=521,t=9899,r=11,s=35,
 star=[[17,[7,24],[31,12]],[22,[38,42],[62,60]],[32,[82,84],[6,2]],[43,[21,46],[5,36]],[74,[49,81],[10,72]]],
 {m,hol,phi,Q}=field(p,0), pow=x=>x**3,matrix=[], inv=Array(p).fill(0);
for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(m(a*b)===1){inv[a]=b;break;}
for(const [x,a,b] of star)assert(pow(a[1])-pow(a[0])===pow(x)-pow(r)+t&&pow(b[1])-pow(b[0])===pow(x)-pow(s)+t);
function source(x,y,r,s,kappa,ctx,inv){
 const {m,Q,phi}=ctx,J=y-x,K=s-r,A=x+y,B=r+s,
    F=A*A+A*B+2*kappa-2*r*s,G=2*x*y-A*B-B*B-2*kappa,
    num1=m(J*G-K*F),den1=m(J*G+K*F),
    num2=m(J*Q(r,s)-K*Q(x,y)),den2=m(J*Q(r,s)+K*Q(x,y));
 return m(num1*inv[den1]*num2*inv[den2]);
}
for(let i=0;i<5;i++){
 matrix[i]=[];
 for(let j=0;j<5;j++){
  if(i===j){matrix[i][j]=1;continue;}
  const [x,a,b]=star[i],[y,c,d]=star[j];
  const H1=hol([r,x],a,[s,y],d),H2=hol([r,y],c,[s,x],b);
  assert(H1&&H2,"original two pair charts");
  const Vx=m(phi([r,x],a)*inv[phi([s,x],b)]),Vy=m(phi([r,y],c)*inv[phi([s,y],d)]);
  const S=source(x,y,r,s,0,{m,Q,phi},inv);
  const T=m(-phi(b,c)*inv[phi(a,d)]);
  const val=m(H1*inv[H2]);assert(val===m(m(Vx*inv[Vy])*S*T),"real fixed-left oriented crossed ratio");
  matrix[i][j]=val;
 }
}
const labels=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=0;k<5;k++)for(let l=k+1;l<5;l++){
 if(new Set([i,j,k,l]).size!==4)continue;
 labels.push(m(m(matrix[i][k]*matrix[j][l])*inv[m(matrix[i][l]*matrix[j][k])]));
}
assert(labels.length===30&&new Set(labels).size===30&&!labels.includes(1),"actual sample four-boxes");


const powers=(x,z)=>{if(z<0){x=inv[x];z=-z;}let u=1;for(;z;z>>=1,x=m(x*x))if(z&1)u=m(u*x);return u;};
const weights=[1,2,5,7,11], modes=[[1,1],[1,-1],[2,-3],[3,2],[4,0],[0,-3],[2,2]];
let root=2,index;
for(;root<p;root++){
 index=Array(p).fill(-1);let x=1;
 for(let i=0;i<p-1;i++,x=m(x*root))index[x]=i;
 if(index.slice(1).every(v=>v>=0))break;
}
const out=[];
for(let [aa,bb] of modes){
 let hist=Array(p).fill(0),sum=0;
 for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(i!==j){
  const [x,u,v]=star[i],[y,a,b]=star[j];
  const H1=hol([r,x],u,[s,y],b),H2=hol([r,y],a,[s,x],v);
  assert(H1&&H2);
  hist[m(powers(H1,aa)*powers(H2,bb))]+=weights[i]*weights[j];
  sum+=weights[i]*weights[j];
 }
 const exact=hist.reduce((a,v)=>a+v*v,0);let Haar=0;
 for(let k=0;k<p-1;k++){
  let u=0,v=0;
  for(let x=1;x<p;x++)if(hist[x]){
   const z=2*Math.PI*((k*index[x])%(p-1))/(p-1);u+=hist[x]*Math.cos(z);v+=hist[x]*Math.sin(z);
  }
  Haar+=(u*u+v*v)/(p-1);
 }
 assert(Math.abs(Haar-exact)<1e-7);
 out.push([aa,bb,sum,exact]);
}
const dims=[[13,8],[9,8],[13,12]],layout=(x,k)=>k>0?[k*x[0],k*x[1]]:[-k*x[1],-k*x[0]];
let dimChecks=0;
for(let a=-7;a<=7;a++)if(a)for(let b=-7;b<=7;b++)if(b)for(let d of dims)for(let e of dims){
 const x=layout(d,a),y=layout(e,b);
 if(x[0]===y[0]&&x[1]===y[1])assert(a===b&&d===e);
 dimChecks++;
}
console.log(JSON.stringify({p,t,out,dimChecks}));
