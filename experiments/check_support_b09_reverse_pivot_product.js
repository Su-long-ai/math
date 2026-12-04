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
const p=521,t=9899,r=11,s=35,F=field(p,0),{m,P,Q,phi,hol,parts}=F,
star=[[17,[7,24],[31,12]],[22,[38,42],[62,60]],[32,[82,84],[6,2]],[43,[21,46],[5,36]],[74,[49,81],[10,72]]];
function pow(x,k){let h=1;for(;k;k>>=1,x=m(x*x))if(k&1)h=m(h*x);return h}
const inv=x=>m(x)?pow(m(x),p-2):0;
const regs=[];
let checked=0,pruned=0;
for(let i=0;i<star.length;i++)for(let j=0;j<star.length;j++)if(i!==j){
 const [x,d,f]=star[i],[y,g,e]=star[j], [z,w]=d,[u,v]=e;
 const A=[r,s,x,y],B=[z,u,w,v];assert(new Set([...A,...B,...f,...g]).size===12);
 const M=(x,i,j)=>m(P(x[j])-P(x[i]));
 const aa=(i,j)=>M(A,i,j),bb=(i,j)=>M(B,i,j),delta=A.map((x,i)=>m(P(B[i])-P(x)));
 const X=A.map((x,i)=>[x,B[i]]);
 const H=hol([r,x],[z,w],[s,y],[u,v]),
       J=hol([z,u],[r,s],[w,v],[x,y]);
 const t1=z**3-r**3-u**3+s**3;
 assert(w**3-z**3===x**3-r**3+t&&v**3-u**3===y**3-s**3+t);
 assert(s**3-r**3-(u**3-z**3)===t1);
 assert(y**3-x**3-(v**3-w**3)===t1);
 assert(m(delta[0]-delta[2])===0&&m(delta[1]-delta[3])===0);
 assert(m(delta[0]-delta[1])===m(t1));
 const A0=phi(X[0],X[2]),A1=phi(X[1],X[3]),B0=phi(X[0],X[1]),B1=phi(X[2],X[3]);
 assert(Boolean(H&&J)===Boolean(A0&&A1&&B0&&B1),"all new phase flags");
 if(!H||!J){pruned++;continue;}
 const VP=m(delta[0]*delta[0]*delta[2]*inv(m(bb(0,2)*A0))),
   VQ=m(delta[1]*aa(1,3)*inv(A1));
 const core=m(aa(2,3)*inv(m(bb(0,1)*B0*B1)));
 const [BH,NH]= parts(X[0],X[1]),[BT,NT]=parts(X[2],X[3]);
 assert(BH===m((s-r)*Q(z,u)-(u-z)*Q(r,s)));
 assert(core===m(BH*BT*inv(m(aa(0,1)*bb(0,1)*NH*NT))));
 assert(m(H*J)===m(m(VP*VQ)*core));
 checked++;regs.push([i,j,t1,H,J,m(H*J),core]);
}
assert(checked>=16&&pruned>0);
console.log(JSON.stringify({p,t,checked,pruned,first:regs.slice(0,5)}));
