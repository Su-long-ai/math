import assert from 'node:assert/strict';
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{while(b!==0n)[a,b]=[b,a%b];return abs(a);};
const mod=(a,m)=>((a%m)+m)%m;
const sum=x=>x.reduce((a,b)=>a+b,0n);
const dot=(x,y)=>sum(x.map((v,i)=>v*y[i]));
const sq=x=>x*x, cube=x=>x*x*x;
const fv=(x,k)=>cube(x)+k*x, dv=(x,k)=>3n*sq(x)+k;
const FF=(x,k)=>sum(x.map(z=>fv(z,k)));
const meas=x=>[sum(x),x[0],x[1]];
const clean=(x,p)=>x.every((v,i)=>x.slice(i+1).every(w=>(v-w)%p!==0n&&(v+w)%p!==0n));
const pairs=[[0,1,2,3],[0,2,1,3],[0,3,1,2]];
function inv(a,m) {
  let r=m,s=mod(a,m),u=0n,v=1n;
  while(s) {const q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v];}
  assert.equal(r,1n);return mod(u,m);
}
function crt(a,m,b,n) {return mod(a+m*mod((b-a)*inv(m,n),n),m*n);}
function dirs(s,t) {
  return [
    -(s+1n)*sq(t)+(sq(s)+2n)*t-cube(s)+sq(s)-2n*s-1n,
    cube(t)-(s+1n)*sq(t)+(sq(s)+2n)*t+sq(s)-2n*s+1n,
    -cube(t)+(s+1n)*sq(t)-(sq(s)+2n)*t+2n*sq(s)-s+2n,
    (s-2n)*sq(t)+(1n-sq(s))*t+cube(s)-sq(s)+2n*s-2n,
  ];
}
function Rmod(x,u,k,m) {
  const A=dot(x.map(z=>dv(z,k)),u),B=3n*dot(x,u.map(sq));
  const a=mod(A*inv(B,m),m);
  return x.map((v,i)=>mod(v-a*u[i],m));
}
function Rdiff(x,u,k,h,p) {
  const A=dot(x.map(z=>dv(z,k)),u),B=3n*dot(x,u.map(sq));
  const da=6n*sum(x.map((z,i)=>z*h[i]*u[i])),db=3n*dot(h,u.map(sq));
  const l=mod((B*da-A*db)*inv(sq(B),p),p);
  return h.map((v,i)=>mod(v-l*u[i],p));
}
function pairCoords(x,j) {
  const [i,l,v,w]=pairs[j];
  const r=x[i]+x[l],s=x[v]+x[w],X=x[i]-x[l],Y=x[v]-x[w];
  return {r,s,X,Y,K:r*sq(X)+s*sq(Y)};
}
function Cvel(x,j) {
  const [i,l,v,w]=pairs[j], {r,s,X,Y}=pairCoords(x,j);
  const h=[0n,0n,0n,0n];
  h[i]=-s*sq(Y);h[l]=-h[i];h[v]=r*X*Y;h[w]=-h[v];return h;
}
function Cmod(x,j,t,m) {
  const [i,l,v,w]=pairs[j],{r,s,X,Y,K}=pairCoords(x,j);
  const D=1n-2n*r*X*t+r*K*sq(t), dinv=inv(D,m);
  const U=mod(-s*sq(Y)*t*dinv,m), V=mod(Y*(r*X*t-r*K*sq(t))*dinv,m);
  const z=x.slice();
  z[i]=mod(z[i]+U,m);z[l]=mod(z[l]-U,m);z[v]=mod(z[v]+V,m);z[w]=mod(z[w]-V,m);return z;
}
function det(a) {return a[0][0]*(a[1][1]*a[2][2]-a[1][2]*a[2][1])
 -a[0][1]*(a[1][0]*a[2][2]-a[1][2]*a[2][0])+a[0][2]*(a[1][0]*a[2][1]-a[1][1]*a[2][0]);}
function mat(x,u,k,p,I) {
  const xr=Rmod(x,u,k,p);
  const cols=I.map(i=>meas(i<3 ? Cvel(x,i) : Rdiff(xr,u,k,Cvel(xr,i-3),p)));
  return [0,1,2].map(i=>cols.map(c=>mod(c[i],p)));
}
function find(x,k,p,preferred=null) {
  const Iall=[];
  for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)for(let c=3;c<6;c++)Iall.push([a,b,c]);
  const picks=preferred?[preferred]:Iall;
  for(let s=0n;s<=90n;s++) for(let t=0n;t<=90n;t++) {
    const u=dirs(s,t);
    assert.equal(sum(u.map(cube)),0n);
    if(sum(u)%p===0n||dot(x,u.map(sq))%p===0n) continue;
    const xr=Rmod(x,u,k,p);
    assert.equal(mod(FF(xr,k)-FF(x,k),p),0n);
    if(!clean(xr,p)) continue;
    for(const I of picks) {
      const J=mat(x,u,k,p,I);
      if(det(J)%p!==0n)return {s,t,I};
    }
  }
  return null;
}
function solve(J,r,p) {
  const Z=J.map((x,i)=>[...x,r[i]]);
  for(let i=0;i<3;i++) {
    let j=i;while(j<3&&Z[j][i]%p===0n)j++;
    assert(j<3);
    [Z[i],Z[j]]=[Z[j],Z[i]];
    const h=inv(Z[i][i],p);
    Z[i]=Z[i].map(v=>mod(v*h,p));
    for(let j=0;j<3;j++)if(j!==i){const d=Z[j][i];Z[j]=Z[j].map((v,a)=>mod(v-d*Z[i][a],p));}
  }
  return Z.map(row=>row[3]);
}
function mapmod(x,u,k,I,t,m) {
  let y=x.map(z=>mod(z,m));
  for(let i=0;i<I.length;i++) {
    if(t[i]===0n)continue;
    if(I[i]<3)y=Cmod(y,I[i],t[i],m);
    else y=Rmod(Cmod(Rmod(y,u,k,m),I[i]-3,t[i],m),u,k,m);
  }
  return y;
}
function params(x,u,k,p,e,depth,I,desired) {
  const J=mat(x,u,k,p,I);
  const t=[0n,0n,0n], x0=meas(x), pe=p**e;
  for(let j=0n;j<depth;j++) {
    const step=p**(e+j),mm=step*p;
    const current=meas(mapmod(x,u,k,I,t,mm));
    const res=desired.map((v,i)=>{
      const d=mod(x0[i]+pe*v-current[i],mm);
      assert.equal(d%step,0n);return d/step;
    });
    const add=solve(J,res,p);
    for(let i=0;i<3;i++) t[i]+=step*add[i];
  }
  const mm=p**(e+depth),y=mapmod(x,u,k,I,t,mm);
  assert.deepEqual(meas(y).map((v,i)=>mod(v-x0[i],mm)),desired.map(v=>mod(pe*v,mm)));
  return t;
}
function packed(z,d) {
  if(d===0n)throw new Error('unexpected zero denominator');
  const g=gcd(z.reduce(gcd),d)*(d<0n?-1n:1n);
  return [z.map(v=>v/g),d/g];
}
function Rexact([z,d],u,k) {
  const A=dot(z.map(v=>3n*sq(v)+k*sq(d)),u), B=3n*dot(z,u.map(sq));
  return packed(z.map((v,i)=>v*B-A*u[i]),d*B);
}
function Cexact([z,d],j,T,H) {
  const [i,l,v,w]=pairs[j],{r,s,X,Y,K}=pairCoords(z,j);
  const B=sq(d)*sq(H)-2n*r*X*T*H;
  const D=sq(d)*B+r*K*sq(T);
  const U=-s*sq(Y)*T*sq(d)*H;
  const V=Y*(r*X*T*sq(d)*H-r*K*sq(T));
  const out=z.map(a=>D*a);
  out[i]+=U;out[l]-=U;out[v]+=V;out[w]-=V;
  return packed(out,d*D);
}
function mapexact(x,u,k,I,t,H) {
  let box=[x,1n];
  for(let i=0;i<I.length;i++) {
    if(t[i]===0n)continue;
    if(I[i]<3) box=Cexact(box,I[i],t[i],H);
    else box=Rexact(Cexact(Rexact(box,u,k),I[i]-3,t[i],H),u,k);
  }
  return box;
}
function realRecord(k,M,old,ps) {
  const used=new Map();
  for(let a=1n;a<=M;a++)for(let b=a+1n;b<=M;b++) {
    const v=fv(a,k)+fv(b,k),key=mod(v,old);
    const prev=used.get(key)||[];
    for(const [r,s,w] of prev) if(new Set([r,s,a,b]).size===4&&w!==v&&ps.every(p=>clean([a,b,-r,-s],p)))return [a,b,-r,-s];
    prev.push([a,b,v]);used.set(key,prev);
  }
  return null;
}
function vpow(c,p) {let e=0n;while(c%p===0n){c/=p;e++;}return e;}
const fixtures=[],ps=[101n,103n],extra=7n;
for(const k of [0n,2n]) {
  const x=realRecord(k,130n,ps[0]*ps[1]*extra,ps);
  assert(x&&ps.every(p=>clean(x,p)));
  const c=FF(x,k),p0=ps[0],p1=ps[1];
  const a=find(x,k,p0);assert(a);
  const b=find(x,k,p1,a.I);assert(b,'two genuinely active p with a common successful test axis');
  const pol=crt(a.s,p0,b.s,p1),pot=crt(a.t,p0,b.t,p1);
  const u=dirs(pol,pot);assert.equal(sum(u.map(cube)),0n);
  const I=a.I, e=ps.map(p=>vpow(c,p));
  assert(e.every(v=>v>0n));
  const goals=[[13n,28n,77n],[88n,57n,42n]],depth=2n;
  const solution=ps.map((p,i)=>params(x,u,k,p,e[i],depth,I,goals[i]));
  const ext=extra**(vpow(c,extra)+12n), H=abs(c)*10n**65n+1n;
  const P0=p0**(e[0]+depth),P1=p1**(e[1]+depth);
  const tx=[0,1,2].map(i=>crt(crt(mod(solution[0][i]*H,P0),P0,mod(solution[1][i]*H,P1),P1),P0*P1,0n,ext));
  const [z,d]=mapexact(x,u,k,I,tx,H);
  assert.equal(sum(z.map(t=>cube(t)+k*sq(d)*t)),c*cube(d));
  assert(z.some((v,i)=>v!==d*x[i]));
  assert(z.every((v,i)=>abs(v-d*x[i])*10n**9n<d));
  for(let i=0;i<2;i++){
    const pp=ps[i],mm=pp**(e[i]+depth), y=z.map(t=>mod(t*inv(d,mm),mm));
    assert.deepEqual(meas(y).map((v,j)=>mod(v-meas(x)[j],mm)),goals[i].map(v=>mod(v*pp**e[i],mm)));
  }
  const qe=extra**vpow(c,extra);
  assert.deepEqual(z.map(t=>mod(t*inv(d,qe),qe)),x.map(t=>mod(t,qe)));
  const maxDigits=d.toString().length;
  fixtures.push({k:String(k),c:String(c),x:x.map(String),axes:I,dir:u.map(String),
    p:ps.map(String),extra:String(extra),depth:String(depth),goals:goals.map(g=>g.map(String)),maxDigits});
}
console.log(JSON.stringify({fixtures},null,2));
