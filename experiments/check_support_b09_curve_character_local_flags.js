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

function assert(b,msg){if(!b)throw Error(msg||"assertion");}
let outcomes=[],tests=0,peak=0,seed=777;
const rng=n=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)%n);
for(let p of [11,13,17,19,23,29,31,37])for(let kappa of [0,-3,7]){
 const {m,P,Q,parts}=field(p,kappa), fd=x=>m(3*x*x+kappa), inv=Array(p).fill(0), fibres=Array.from({length:p},()=>[]);
 for(let x=0;x<p;x++){
  fibres[P(x)].push(x);if(x)for(let y=1;y<p;y++)if(m(x*y)===1){inv[x]=y;break;}
 }
 const d=([x,y])=>m(P(x)-P(y)), C=([x,y])=>m(Q(x,y)*inv[m(x-y)]);
 let local=0;
 for(let j=0;j<60;j++){
  let u=rng(p),v=rng(p),z=rng(p),w=rng(p),a=1+rng(p-1),b=rng(p),X=z;
  if([u,v,z,w].some(x=>!fd(x))||!d([u,v])||!d([z,w]))continue;
  const s0=P(u),K=C([z,w]),T=m(d([z,w])-d([u,v]));
  const R=s=>m(1+b*(s-s0))?m(K+a*(s-s0)*inv[m(1+b*(s-s0))]):null;
  assert(R(s0)===K&&R(s0)!==null);
  const fix=new Set();tests++;
  for(let Y=0;Y<p;Y++){
   if(!d([X,Y]))continue;
   let Kb=C([X,Y]);
   for(let x=0;x<p;x++){
    if(R(P(x))!==Kb)continue;
    for(let y of fibres[m(P(x)-d([X,Y])+T)]){
     if(!d([x,y]))continue;
     const [B,A,H]=parts([x,y],[u,v]);
     if((!B||!A)&&H)fix.add(Y);
    }
   }
  }
  peak=Math.max(peak,fix.size);local=Math.max(local,fix.size);
  assert(fix.size<48,"uniform bad-Y projected fibre");
 }
 outcomes.push([p,kappa,local]);
}
console.log(JSON.stringify({tests,peak,outcomes}));
