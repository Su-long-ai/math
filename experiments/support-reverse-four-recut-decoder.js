/* Exact finite arithmetic certificate for generic reverse degree one.
 * Physical fixture E=(19,21;6,14), F=(97,45;99,53), t=126.
 * This complements, but is not used as a proof of, the all-live reverse
 * bounded-fibre theorem in the note. */
const p=1009,m=x=>(x%p+p)%p;
const invs=Array(p).fill(0);invs[1]=1;for(let i=2;i<p;i++)invs[i]=m(-(p/i|0)*invs[p%i]);
const iv=x=>invs[m(x)];
const x=19,y=21,u=6,v=14,F=[97,45,99,53],t=126;
const f=x=>m(x*x*x), pack=([x,y,u,v])=>[m(x-y),m(u-v),m(f(x)-f(y)),m((x-y)*(u-v))];
const E=[[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]].map(pack);
const [r,s,g,z]=pack(F);
const h=E.map(([j,k,a,b])=>m((g-a)*(z-b)*iv((r-j)*(s-k))));
if(h.some(a=>!a))throw Error("need fixture prime");
const sc=(a,x)=>x.map(b=>m(a*b)), ad=(x,y)=>x.map((v,i)=>m(v+y[i])), sb=(x,y)=>x.map((v,i)=>m(v-y[i]));
const c=a=>[m(a),0,0,0], j=[0,1,0,0], k=[0,0,1,0];
const perms=(a)=>a.length<2?[a]:a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(w=>[v,...w]));
const ps=perms([0,1,2,3]).map(x=>[x,(-1)**x.flatMap((v,i)=>x.slice(i+1).filter(w=>w<v)).length]);
function calc(d){
 const A=[],U=[],V=[];
 for(let i=0;i<2;i++){
   const a=m(2*g-t+h[i]+h[i+2]), b=m(2*g-t-h[i]-h[i+2]),mu=m(h[i]-h[i+2]);
   if(!a)throw Error("degenerate");
   U.push(m(d+mu*(r+s)*iv(a))); V.push(m((b*z+(h[i+2]*s-h[i]*r)*d)*iv(a)));
 }
 const red=(a,u,v)=>a===0?[1,0]:a===1?[0,1]:[v,u];
 const multiply=(x,y)=>{
   const o=[0,0,0,0];
   for(let i=0;i<4;i++)if(x[i])for(let l=0;l<4;l++)if(y[l]){
      const [a,b]=red((i&1)+(l&1),U[0],V[0]),[c,d]=red((i>>1)+(l>>1),U[1],V[1]);
      const v=m(x[i]*y[l]);o[0]=m(o[0]+v*a*c);o[1]=m(o[1]+v*b*c);o[2]=m(o[2]+v*a*d);o[3]=m(o[3]+v*b*d);
   }return o;
 };
 const prod=(...args)=>args.reduce(multiply,c(1));
 const jk=sb(j,c(d)), kl=sb(k,c(d)), C1=sb(c(z),prod(j,jk)),C2=sb(c(z),prod(k,kl));
 const F1=sb(sc(g,C1),sc(h[0],prod(sb(c(r),j),sb(c(s),jk))));
 const F2=sb(sc(g,C2),sc(h[1],prod(sb(c(r),k),sb(c(s),kl))));
 const M1=prod(j,C1),M2=prod(k,C2),L=prod(M1,M2);
 const dd=sc(3,prod(sb(j,k),L));
 const nn=ad(prod(sb(prod(j,j),prod(k,k)),L),sb(prod(F2,M1),prod(F1,M2)));
 const dd2=prod(dd,dd), Y=sb(nn,prod(k,dd));
 const Q1=sb(prod(ad(sb(sc(3,prod(nn,nn)),sc(3,prod(j,nn,dd))),prod(j,j,dd2)),M1),prod(F1,dd2));
 const Qt=sb(prod(sb(F1,sc(t,C1)),dd2),prod(C1,jk,ad(sb(sc(3,prod(Y,Y)),sc(3,prod(jk,Y,dd))),prod(jk,jk,dd2))));
 const norm=u=>{
   const mat=[c(1),j,k,[0,0,0,1]].map(x=>prod(u,x));let det=0;
   for(const [y,s] of ps){let v=s;for(let i=0;i<4;i++)v=m(v*mat[i][y[i]]);det+=v;}return m(det);
 };
 return [0,1,2,3,4].map(a=>norm(ad(Q1,sc(a,Qt)))).concat(norm(dd));
}
const trim=a=>{while(a.length&&!a.at(-1))a.pop();return a;};
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>m((a[i]||0)+(b[i]||0)));
const sm=(a,b)=>a.map(x=>m(x*b));
const interp=ys=>{
 let A=[],base=[1];
 for(let i=0;i<ys.length;i++){
  const ev=(P,x)=>P.reduceRight((s,a)=>m(s*x+a),0);
  const c=m((ys[i]-ev(A,i))*iv(ev(base,i)));
  A=add(A,sm(base,c));base=add(sm(base,-i),[0,...base]);
 }return trim(A);
};
const ev=(P,x)=>P.reduceRight((s,a)=>m(s*x+a),0);
const rem=(a,b)=>{
 a=trim(a.slice()); while(a.length>=b.length&&b.length){const d=a.length-b.length,c=m(a.at(-1)*iv(b.at(-1)));for(let j=0;j<b.length;j++)a[j+d]=m(a[j+d]-c*b[j]);trim(a);}return a;
};
const quot=(a,b)=>{
 a=trim(a.slice()); let P=Array(Math.max(0,a.length-b.length+1)).fill(0);
 while(a.length>=b.length){const d=a.length-b.length,c=m(a.at(-1)*iv(b.at(-1)));P[d]=c;for(let j=0;j<b.length;j++)a[j+d]=m(a[j+d]-c*b[j]);trim(a);}if(a.length)throw Error("not divisible");return trim(P);
};
const gcd=(a,b)=>{while(b.length){const c=rem(a,b);a=b;b=c;}return a.length?sm(a,iv(a.at(-1))):[];};
const vals=Array.from({length:140},(_,d)=>calc(d));
const pol=Array.from({length:6},(_,i)=>interp(vals.slice(0,120).map(x=>x[i])));
for(let d=120;d<140;d++)for(let j=0;j<6;j++)if(ev(pol[j],d)!==vals[d][j])throw Error("bound");
const G=pol.slice(0,5).reduce(gcd), den=pol[5]; let sat=G, c0=[];
while(c0=gcd(sat,den),c0.length>1)sat=quot(sat,c0);

const dr=m(E[0][0]-E[0][1]), rootLists=[];
for(let i=0;i<2;i++){const a=m(2*g-t+h[i]+h[i+2]);const U=m(dr+(h[i]-h[i+2])*(r+s)*iv(a));rootLists.push([E[i][0],m(U-E[i][0])]);}
const branches=[];
for(const J of rootLists[0])for(const C of rootLists[1]){
 const K=m(J-dr), D=m(C-dr), Z1=m(z-J*K), Z2=m(z-C*D);
 if(!J||!C||!m(J-C)||!Z1||!Z2){branches.push({J,C,dead:true});continue;}
 const g1=m(g-h[0]*(r-J)*(s-K)*iv(Z1)),g2=m(g-h[1]*(r-C)*(s-D)*iv(Z2));
 const X=m((J*J-C*C-g1*iv(J)+g2*iv(C))*iv(3*(J-C)));
 branches.push({J,C,X,g1,g2,q1:m(f(X)-f(X-J)-g1),qt:m(g1-f(X-C)+f(X-C-K)-t)});
}
const known=[];for(let j=1;j<p;j++){const k=m(z*iv(j));if(!m(h[0]*(r-j)*(s-k)+h[2]*(r+k)*(s+j)))known.push({j,k,d:m(j-k)});}
const out={p,h,degrees:pol.map(x=>x.length-1),gcd:G,gcdDegree:G.length-1,sat,satDegree:sat.length-1,dReal:dr,branches,known,lead44:pol[1].at(-1),denRoots:Array.from({length:p},(_,i)=>i).filter(i=>!ev(den,i)),gcdRoots:Array.from({length:p},(_,i)=>i).filter(i=>!ev(G,i))};
if(out.gcdDegree!==5||out.satDegree!==1||out.sat[0]!==1003||out.known.length!==2||
   out.branches.filter(x=>x.q1===0&&x.qt===0).length!==1||out.lead44!==63)
  throw Error("certified reverse norm fixture changed");
globalThis.console?.log?.(JSON.stringify(out));