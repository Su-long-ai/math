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
let tested=0,taut=0,jet=0,nontrivial=0,byPrime=[];
for(let p of [47,53,59,71,107,113,167,173,191]){
 const {m,phi}=field(p,0), inv=Array(p).fill(0);
 for(let x=1;x<p;x++)for(let y=1;y<p;y++)if(m(x*y)===1){inv[x]=y;break;}
 const pow=(a,e)=>{let r=1;for(;e;a=m(a*a),e>>=1)if(e&1)r=m(r*a);return r;};
 const neg=a=>a&&[a[0],m(-a[1])];
 function add(a,b){
  if(!a)return b;if(!b)return a;
  if(a[0]===b[0]&&m(a[1]+b[1])===0)return null;
  const l=a[0]===b[0]?m(3*a[0]*a[0]*inv[m(2*a[1])]):m((b[1]-a[1])*inv[m(b[0]-a[0])]);
  const X=m(l*l-a[0]-b[0]);return[X,m(l*(a[0]-X)-a[1])];
 }
 function mul(k,a){if(k<0)return mul(-k,neg(a));let r=null;for(;k;a=add(a,a),k>>=1)if(k&1)r=add(r,a);return r;}
 function section(x,r,sigma,k){
  const lam=m(-sigma*r),W=pow(m(sigma*(x*x*x-r*r*r)),(2*p-1)/3);if(!W)return null;
  const a=m(W*inv[lam]),b=m(sigma*x*inv[lam]),g=m(a-b), S=m(a+b);if(!g)return null;
  const E=[m(12*inv[g]),m(36*S*inv[g])],j=((k%3)+3)%3,Q=j?[12,m(j===1?36:-36)]:null;
  const P=add(mul(k,E),Q);if(!P||!P[0])return null;
  const gg=m(12*inv[P[0]]),ss=m(P[1]*inv[m(3*P[0])]),
        U=m(W*m(ss+gg)*inv[2]),V=m(W*m(ss-gg)*inv[2]);
  assert(m(U**3-V**3-sigma*(x**3-r**3))===0,"actual finite-field star score");
  tested++;
  if(Math.abs(k)===1){
   assert((m(U-x)===0||m(U+x)===0||m(V-x)===0||m(V+x)===0),"degree-one section uses signed actual candidate head");
   taut++;
  }
  return[U,V];
 }
 let valid=0;for(let x=0;x<p;x++)for(let k of [-4,-2,-1,1,2,3,4,5])if(section(x,7,-1,k))valid++;
 const rows=[];let used=new Set([3,p-3,11,p-11]);
 for(let x=1;x<p;x++){
  let a=section(x,3,-1,2),b=section(x,11,-1,-2);
  if(!a||!b)continue;
  const rr=[x,...a,...b].map(z=>Math.min(z,p-z));
  if(rr.includes(0)||new Set(rr).size!==5||rr.some(z=>used.has(z)))continue;
  rr.forEach(z=>used.add(z));rows.push([x,a,b]);
 }
 let live=0;for(let [x,a,b] of rows)for(let [y,c,d] of rows)if(x!==y){
  let vals=[phi([x,11],[y,3]),phi([x,3],[y,11]),phi(b,c),phi(a,d)];
  if(vals.some(z=>!z))continue;
  let r=m(m(vals[0]*inv[vals[1]])*m(vals[2]*inv[vals[3]]));
  if(r!==1)nontrivial++;live++;
 }
 byPrime.push([p,valid,rows.length,live]);
}
for(let p of [7,13,19,31,37,43,61]){
 const m=x=>((x%p)+p)%p,inv=Array(p).fill(0);for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(m(a*b)===1){inv[a]=b;break;}
 const sum=(a,b)=>[m(a[0]+b[0]),m(a[1]+b[1])],neg=a=>a.map(x=>m(-x)),
    mul=(a,b)=>[m(a[0]*b[0]),m(a[0]*b[1]+a[1]*b[0])],
    div=a=>[inv[a[0]],m(-a[1]*inv[a[0]]*inv[a[0]])],S=x=>[m(x),0];
 for(let rho=2;rho<p;rho++)if(m(rho**3)===1)for(let z=1;z<p;z++)if(m(z**3)===1)for(let q=1;q<p;q++){
  const c=m(q*(rho+1)*inv[rho]),a=[z,m(2*z*c)],Y=[1,m(3*c)],b=div(a);
  const L=sum(mul(Y,sum(S(-1),sum(mul(S(2),b),mul(S(2),mul(b,b))))),
                 neg(sum(S(-1),sum(mul(S(2),a),mul(S(2),mul(a,a))))));
  assert(L[0]===0&&L[1]===m(c*(z===1?-15:3)),"parallel switch first nonzero coefficient");
  jet++;
 }
}
console.log(JSON.stringify({tested,taut,jet,nontrivial,byPrime}));
