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

function assert(x,s){if(!x)throw Error(s||"assertion");}
let tests=0,sections=0,eq=0,mixed=0;
for(let p of [19,31,37,43,61,67,73,79,97,103,127,139]){
 const {m}=field(p,0),inv=Array(p).fill(0);
 for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(m(a*b)===1){inv[a]=b;break;}
 const eta=[...Array(p).keys()].filter(x=>m(x**3)===1),o=eta[1];
 const norm=a=>a&&a.join(","),neg=a=>a&&[a[0],m(-a[1])];
 function add(a,b){
  if(!a)return b;if(!b)return a;if(a[0]===b[0]&&m(a[1]+b[1])===0)return null;
  const l=a[0]===b[0]?m(3*a[0]*a[0]*inv[m(2*a[1])]):m((b[1]-a[1])*inv[m(b[0]-a[0])]);
  const x=m(l*l-a[0]-b[0]);return[x,m(l*(a[0]-x)-a[1])];
 }
 function mul(k,a){if(k<0)return mul(-k,neg(a));let b=null;for(;k;a=add(a,a),k>>=1)if(k&1)b=add(b,a);return b;}
 const J=a=>a&&[m(o*a[0]),a[1]],Jx=(a,b,P)=>add(mul(a,P),mul(b,J(P)));
 const inf=eta.slice(1).map(v=>[0,m(36*(v+1)*inv[m(v-1)])]), L=inf[0],
  flex=[null,...inf,...eta.flatMap(v=>[[m(12*inv[v]),m(36)],[m(12*inv[v]),m(-36)]])];
 for(let [a,b] of [[2,1],[1,2],[2,-1],[3,1],[-2,1],[1,-2],[3,0],[-1,0]])for(let Q of flex){
  if(norm(add(J(Q),neg(Q)))!==norm(Jx(a,b,L)))continue;
  sections++;
  const r=7,sigma=-1, lam=m(-sigma*r);
  for(let x=0;x<p;x++){
   const C=m(sigma*(x**3-r**3)), Ws=[...Array(p).keys()].filter(W=>W&&m(W**3)===C);
   if(!Ws.length)continue;
   let vals=[];
   for(let W of Ws){
    const ab=m(W*inv[lam]),bb=m(sigma*x*inv[lam]),g=m(ab-bb),S=m(ab+bb);if(!g)continue;
    const P=[m(12*inv[g]),m(36*S*inv[g])],Z=add(Jx(a,b,P),Q);if(!Z||!Z[0])continue;
    const gap=m(12*inv[Z[0]]),sum=m(Z[1]*inv[m(3*Z[0])]),U=m(W*m(sum+gap)*inv[2]),V=m(W*m(sum-gap)*inv[2]);
    assert(m(U**3-V**3)===C,"original split curve score");
    vals.push([U,V].join(","));tests++;
   }
   if(vals.length){
    assert(vals.length===3&&new Set(vals).size===1,"literal rational section independent of cubic lift");
    eq++;
   }
  }
 }
 // An order-two switch polynomial cannot double-vanish at both primitive slopes
 // unless both leading chord pairs are parallel.
 for(let a of [1,2,3])for(let aa of eta)for(let c of [2,3,5])for(let cc of eta){
  const b=m(a*aa),d=m(c*cc),u=m(a*d-b*c),k3=m(a*b*(b-a)),k2=m((a+b)*u),k1=m((c+d)*u),k0=m(c*d*(c-d));
  const at=z=>m(k3*z**3+k2*z*z+k1*z+k0),der=z=>m(3*k3*z*z+2*k2*z+k1);
  if(eta.slice(1).every(z=>!at(z)&&!der(z)))assert(a===b&&c===d);
  mixed++;
 }
}
console.log(JSON.stringify({tests,sections,eq,mixed}));
