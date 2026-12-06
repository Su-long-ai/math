#!/usr/bin/env node
function run(log){
 const ok=(x,s)=>{if(!x)throw Error(s);},m=(x,p)=>((x%p)+p)%p;
 function pow(a,b,p){let z=1n;for(a=m(a,p);b;b>>=1n,a=m(a*a,p))if(b&1n)z=m(z*a,p);return z;}
 const inv=(x,p)=>{ok(m(x,p)!==0n,"unit");return pow(x,p-2n,p);};
 function add(A,B,p){if(A===null)return B;if(B===null)return A;const [x,y]=A,[u,v]=B;
  if(x===u&&m(y+v,p)===0n)return null;
  const l=m((x===u?3n*x*x:v-y)*inv(x===u?2n*y:u-x,p),p), X=m(l*l-x-u,p);
  return [X,m(l*(x-X)-y,p)];
 }
 const neg=A=>A===null?null:[A[0],-A[1]],sig=A=>A===null?"O":A+"";
 function gc(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;}
 function F(a,b=1n){ok(b!==0n,"rational unit");let d=gc(a,b)*(b<0n?-1n:1n);return [a/d,b/d];}
 const prod=(a,b)=>F(a[0]*b[0],a[1]*b[1]),quo=(a,b)=>prod(a,F(b[1],b[0])),diff=(a,b)=>F(a[0]*b[1]-a[1]*b[0],a[1]*b[1]);
 const curv=e=>F(e[0]**2n+e[0]*e[1]+e[1]**2n,e[1]-e[0]),g=e=>e[0]**3n-e[1]**3n;
 const red=(r,q)=>m(r[0]*inv(r[1],q),q);
 let bins=0,sh=0,maxFrac=0,missing=0;
 for(const q of [59n,83n,101n,131n,167n,227n,257n]){
  const E=[],K=7n,qs=(q-1n)/2n;
  for(let u=0n;u<q;u++)for(let v=0n;v<q;v++)if(m(v*v-u**3n+432n,q)===0n)E.push([u,v]);
  ok(E.length===Number(q),"inert affine E1 points");
  for(const T of E)if(T[1]!==0n){
   const seen=new Set(),rows=[];
   for(const Z of E){
    const P=add(T,neg(Z),q);if(P===null)continue;
    const R=m(P[0]*inv(Z[0],q),q);seen.add(String(m(R*R,q)));
    // Same real group sum and same original q closing curvature K.
    const LZ=m(-1728n*K*inv(Z[0]**3n,q),q),score=m(-K*LZ**2n,q),root=pow(score,(2n*q-1n)/3n,q),
          LP=m(12n*root*inv(P[0],q),q);
    function D(A,L){
     let x=m(L*(1n+A[1]*inv(36n,q))*inv(2n,q),q), y=m(-L*(1n-A[1]*inv(36n,q))*inv(2n,q),q);
     return [x+q,y+q];
    }
    const rawP=D(P,LP),rawZ=D(Z,LZ);
    ok(m(g(rawP)-g(rawZ),q)===0n&&red(curv(rawZ),q)===K,"real signed Fermat horizontal score and bottom curvature");
    ok(red(curv(rawP),q)===m(K*R*R,q),"literal top curvature squared ratio");
    rows.push([rawP,rawZ]);sh++;
   }
   missing+=Number(qs)-seen.size;bins++;maxFrac=Math.max(maxFrac,seen.size/Number(qs));
   for(let j=1;j<rows.length;j++){
    const [P,Z]=rows[0],[R,W]=rows[j],a=curv(P),b=curv(Z),c=curv(R),d=curv(W);
    if([diff(a,b),diff(c,d),diff(a,c),diff(b,d)].some(r=>r[0]===0n))continue;
    const invRatio=quo(prod(diff(a,c),diff(b,d)),prod(diff(a,b),diff(c,d)));
    const deriv=quo(prod(invRatio,prod(diff(a,b),diff(c,d))),diff(b,d));
    ok(deriv+""===diff(a,c)+"","one literal cross-ratio projective regularization");
    ok(red(deriv,q)===m(red(a,q)-red(c,q),q)&&red(b,q)===red(d,q),"same measured closing field");
    break;
   }
  }
 }
 ok(missing>0&&maxFrac<=1,"square palette and a nontrivial empirical deficit");
 log("PASS "+bins+" true group-sum bins, "+sh+" normalized signed orientations, max small-field palette fraction "+maxFrac.toFixed(4)+", aggregate missing values "+missing);
}
run(console.log);
