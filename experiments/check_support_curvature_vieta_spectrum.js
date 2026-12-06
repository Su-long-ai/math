#!/usr/bin/env node
function run(log){
 const ok=(v,s)=>{if(!v)throw Error(s);},m=(x,p)=>((x%p)+p)%p;
 function pow(a,b,p){let z=1n;for(a=m(a,p);b;b>>=1n,a=m(a*a,p))if(b&1n)z=m(z*a,p);return z;}
 const inv=(x,p)=>{ok(m(x,p)!==0n,"division by native zero");return pow(x,p-2n,p);};
 function add(A,B,p){if(A===null)return B;if(B===null)return A;const [x,y]=A,[u,v]=B;
  if(x===u&&m(y+v,p)===0n)return null;
  const l=m((x===u?3n*x*x:v-y)*inv(x===u?2n*y:u-x,p),p);const X=m(l*l-x-u,p);
  return [X,m(l*(x-X)-y,p)];
 }
 function pt(x,y,p){
  const a=m(x**3n+y**3n,p);ok(a!==0n&&m(x+y,p)!==0n,"unit normalization");
  const z=pow(a,(2n*p-1n)/3n,p);ok(m(z**3n,p)===a,"inert canonical cube root");
  const u=m(12n*z*inv(x+y,p),p),v=m(36n*(x-y)*inv(x+y,p),p);
  ok(m(v*v-u**3n+432n,p)===0n,"genuine Fermat point on E1");return [u,v];
 }
 function trio(E,p){
  const [x,y,X,Y]=E,u=x-X,v=y-Y,W=u**3n+v**3n;
  const r=m(((W-3n*u**3n)*(x+X)-3n*u*v*v*(y+Y))*inv(2n*W,p),p),
        s=m((-3n*u*u*v*(x+X)+(W-3n*v**3n)*(y+Y))*inv(2n*W,p),p);
  return add(add(pt(x,y,p),pt(X,Y,p),p),pt(r,s,p),p);
 }
 function order(A,p){let B=null;for(let j=1n;j<=p+1n;j++){B=add(B,A,p);if(B===null)return j;}throw Error("Hasse order for inert p");}
 function F2(p){
  const s=(a,b)=>[m(a[0]+b[0],p),m(a[1]+b[1],p)],n=a=>[m(-a[0],p),m(-a[1],p)],
   u=(a,b)=>[m(a[0]*b[0]-a[1]*b[1],p),m(a[0]*b[1]+a[1]*b[0]-a[1]*b[1],p)];
  const inv2=a=>{const r=inv(a[0]*a[0]-a[0]*a[1]+a[1]*a[1],p);return[m((a[0]-a[1])*r,p),m(-a[1]*r,p)];};
  const p2=(a,j)=>{let v=[1n,0n];for(;j;j>>=1n,a=u(a,a))if(j&1n)v=u(v,a);return v;};
  return {s,u,n,div:(a,b)=>u(a,inv2(b)),c:a=>[m(a,p),0n],chi:a=>p2(a,(p*p-1n)/3n)};
 }

 const jnorm=(a,q)=>m(a[0]*a[0]-a[0]*a[1]+a[1]*a[1],q),conj=(a,q)=>[m(a[0]-a[1],q),m(-a[1],q)];
 function Rraw(E,p){
  const [x,y,X,Y]=E,u=x-X,v=y-Y,W=u**3n+v**3n;
  return [m(((W-3n*u**3n)*(x+X)-3n*u*v*v*(y+Y))*inv(2n*W,p),p),
          m((-3n*u*u*v*(x+X)+(W-3n*v**3n)*(y+Y))*inv(2n*W,p),p)];
 }
 const params=(A,q,l)=>{
  const F=F2(q),U=F.div([m(2n*l,q),m(2n*l,q)],A),z=m(U[1]*inv(2n,q),q);
  ok(U[0]===m(1n+z,q),"real inverse-line conic coordinate");return z;
 };
 const P=(q,l,z)=>{
  const F=F2(q),A=F.div([m(2n*l,q),m(2n*l,q)],[m(1n+z,q),m(2n*z,q)]);
  ok(jnorm(A,q)===m(l*(A[0]+A[1]),q),"same actual directed curvature conic");return A;
 };
 function invFacts(q,z,w,E){
  const F=F2(q),R=Rraw(E,q),U=[m(1n+w,q),m(2n*w,q)],Ubar=conj(U,q),
    J=1n+3n*(z*z+z*w+w*w),H=[m(J+z+w,q),m(2n*(z+w),q)],B=conj(H,q),
    L=R[0]+R[1],S=R[0]**3n+R[1]**3n;
  const I0=m(L*jnorm(U,q)*inv((w+z)**2n,q),q),
    I1=F.div(F.u(F.u(R,U),F.c(w+z)),H),
    I2=m(S*jnorm(U,q)**2n*inv(jnorm(H,q),q),q);
  const dir=F.div(R,conj(R,q)),test=F.u(F.u(F.div(Ubar,U),F.div(H,B)),F.div(I1,conj(I1,q)));
  ok(dir+""===test+"","exact degree-three direction ratio");
  return [I0,I1,I2]+"";
 }
 const q=5693n,E=[61795321n,-59273063n,96567969745n,-96565641263n],A=E.slice(0,2).map(z=>m(z,q)),B=E.slice(2).map(z=>m(z,q));
 const lam=m(jnorm(A,q)*inv(A[0]+A[1],q),q);
 ok(lam===m(jnorm(B,q)*inv(B[0]+B[1],q),q)&&lam!==0n,"actual superlinear measured curvature pole");
 const z=params(A,q,lam),w=params(B,q,lam),I=invFacts(q,z,w,E);
 ok(I===invFacts(q,z,m(w+1n,q),[...A,...P(q,lam,m(w+1n,q))]),"actual measured octet invariants independent of w");
 const actualZ=trio(E,q);ok(actualZ!==null,"genuine actual directed Vieta point");
 let modes=0,checks=2,maxRatio=0;
 const key=z=>z===null?"O":z+"";
 for(const q of [11n,17n,23n,41n,47n,59n,83n,101n]){
  const l=2n,h=q+1n, rows=[];let generator=null;
  outer:for(let x=0n;x<q;x++)for(let y=0n;y<q;y++)if(m(y*y-x**3n+432n,q)===0n&&order([x,y],q)===h){generator=[x,y];break outer;}
  ok(generator!==null,"cyclic inert curve");
  let cur=null;const dic=new Map();for(let j=0n;j<h;j++){dic.set(key(cur),j);cur=add(cur,generator,q);}
  for(let z=0n;z<(q<8n?q:8n);z++){
   let ser=null,row=[];
   for(let w=0n;w<q;w++){
    if(w===z||m(w+z,q)===0n){row.push(null);continue;}
    const E=[...P(q,l,z),...P(q,l,w)];
    const I=invFacts(q,z,w,E);ok(!ser||I===ser,"exact Vieta invariants throughout real conic row");ser=I;checks++;
    row.push(dic.get(key(trio(E,q))));
   }
   rows.push(row);
  }
  for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++)for(let k=1n;k<h;k++){
   let re=0,im=0;
   for(let w=0;w<Number(q);w++)if(rows[i][w]!==null&&rows[j][w]!==null){
    const p=2*Math.PI*Number(m(k*(rows[i][w]-rows[j][w]),h))/Number(h);
    re+=Math.cos(p);im+=Math.sin(p);
   }
   const r=Math.hypot(re,im)/Math.sqrt(Number(q));ok(r<15,"small-field completed mode sanity");maxRatio=Math.max(maxRatio,r);modes++;
  }
 }
 log("PASS "+checks+" exact directed curvature/Vieta invariants and "+modes+" complete literal relative modes, max small-field/sqrt(q) "+maxRatio.toFixed(4)+"; genuine q5693 trio "+actualZ);
}
run(console.log);
