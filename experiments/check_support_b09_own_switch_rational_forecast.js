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


const assert=(x,msg)=>{if(!x)throw Error(msg||"test");};
const p=521,t=9899,r=11,s=35,G=field(p,0),{m,P,phi,hol,parts}=G,
stars=[[17,[7,24],[31,12]],[22,[38,42],[62,60]],[32,[82,84],[6,2]],[43,[21,46],[5,36]],[74,[49,81],[10,72]]], weights=[2,1,5,9,3],
int=x=>x**3, Q=x=>m(x), logs=Array(p);
let gen=2;for(;gen<p;gen++){
 logs.fill(-1);let h=1;for(let e=0;e<p-1;e++){logs[h]=e;h=m(h*gen);}
 if(logs.slice(1).every(e=>e>=0))break;
}
const inv=x=>logs[m(x)]<0?0:pow(x,p-2);
function pow(x,a){
 x=m(x);if(a<0){x=inv(x);a=-a;}
 let q=1;
 for(;a;a>>=1,x=m(x*x))if(a&1)q=m(q*x);
 return q;
}
const X=[];
for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(i!==j){
 const [x,u,v]=stars[i],[y,a,b]=stars[j];
 assert(int(u[1])-int(u[0])===int(x)-int(r)+t);
 assert(int(b[1])-int(b[0])===int(y)-int(s)+t);
 const T1=int(u[0])-int(r)-int(b[0])+int(s), T2=int(a[0])-int(r)-int(v[0])+int(s);
 assert(m(T1)===m(P(u[0])-P(r)-P(b[0])+P(s)));
 assert(m(T2)===m(P(a[0])-P(r)-P(v[0])+P(s)));
 const H1=hol([r,x],u,[s,y],b),H2=hol([r,y],a,[s,x],v);
 assert(H1&&H2);
 X.push({i,j,T:[T1,T2],H:[H1,H2]});
}
const output=[];
for(const [slot,k] of [[0,1],[1,-2],[0,3]]){
 const pole=m(X[7].T[slot]);
 let zero=null,model=null;
 const W0=(i,j)=>i!==j&&((i*3+j*2+1)%4!==0);
 for(let i=0;i<5&&zero===null;i++)for(let s=i+1;s<5&&zero===null;s++)
  for(let j=0;j<5&&zero===null;j++)for(let r=j+1;r<5&&zero===null;r++){
   if(![[i,j],[s,r],[i,r],[s,j]].every(([a,b])=>W0(a,b)))continue;
   const A=[[i,j],[s,r],[i,r],[s,j]].map(([a,b])=>X.find(x=>x.i===a&&x.j===b));
   if(A.some(x=>m(x.T[slot])===pole))continue;
   const L=A.map(x=>m(x.T[slot])),V=A.map(x=>pow(x.H[slot],k));
   if(m(V[0]*V[1])===m(V[2]*V[3]))continue;
   for(let u=1;u<p;u++){
    if(u===pole||L.includes(u))continue;
    const B=L.map((x,k)=>m(m(x-u)*inv(m(x-pole))*V[k]));
    if(m(B[0]*B[1])!==m(B[2]*B[3]))continue;
    zero=u;model=[i,s,j,r];break;
   }
  }
 assert(zero!==null&&model,"rational switch forecast can actually rebalance an old box");
 const H=Array.from({length:5},()=>Array(5).fill(0)),W=H.map(row=>row.slice());
 let accepted=0,removed=0;
 for(const v of X){
  const T=m(v.T[slot]),{i,j}=v;
  if(T===zero||T===pole){removed++;continue;}
  H[i][j]=m(pow(v.H[slot],k)*m(T-zero)*inv(m(T-pole)));
  W[i][j]=m(i*3+j*2+1)%4!==0?1:0;
  accepted+=W[i][j];
 }
 assert(accepted>0&&removed>=1);
 let exact=0,haar=0;
 for(let i=0;i<5;i++)for(let s=0;s<5;s++)for(let j=0;j<5;j++)for(let r=0;r<5;r++)
  if(W[i][j]*W[i][r]*W[s][j]*W[s][r]&&m(H[i][j]*H[s][r])===m(H[i][r]*H[s][j]))exact+=weights[i]*weights[s]*weights[j]*weights[r];
 for(let q=0;q<p-1;q++)for(let i=0;i<5;i++)for(let s=0;s<5;s++){
  let A=0,B=0;
  for(let j=0;j<5;j++)if(W[i][j]*W[s][j]){
   const angle=2*Math.PI*((q*(logs[H[i][j]]-logs[H[s][j]]))%(p-1))/(p-1);
   A+=weights[j]*Math.cos(angle);B+=weights[j]*Math.sin(angle);
  }
  haar+=weights[i]*weights[s]*(A*A+B*B)/(p-1);
 }
 assert(Math.abs(exact-haar)<1e-7);
 output.push({slot,k,accepted,removed,exact,zero,pole,model});
}
// Check the literal switch cubic has variable score and meets each
// prospective score-gauge support in only a bounded D-menu.
const c=stars[0][1], [x,y]=c;
const Dseen=new Set,menus=Array.from({length:p},()=>new Set);
for(let u=0;u<p;u++)for(let v=0;v<p;v++)if(parts(c,[u,v])[0]===0){
 const D=m(P(u)-P(v));Dseen.add(D);menus[P(u)].add(D);
}
assert(Dseen.size>100&&Math.max(...menus.map(t=>t.size))<=6);
console.log(JSON.stringify({p,t,output,switchScores:Dseen.size,largestGaugeScoreMenu:Math.max(...menus.map(t=>t.size))}));
