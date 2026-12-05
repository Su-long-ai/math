"use strict";
const ck=(q,m)=>{if(!q)throw Error(m)};
const recuts=([x,y,u,v])=>[[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]];
const fixtures=[[0,[19,21,6,14],126],[7,[12,9,10,3],-2]];
let fixturesGood=0,detTests=0,factored=0,rawTargets=0,normalPlanes=0,projectionTests=0;
for(const [kappa,E,t] of fixtures) for(const p of [101,103,107,109,113,127,131,137,139,149,151,157]) {
  const m=x=>((x%p)+p)%p,pow=(x,e)=>{let r=1;while(e){if(e&1)r=m(r*x);x=m(x*x);e=e>>1;}return r;};
  const inv=x=>{ck(m(x)!==0,"zero inverse");return pow(m(x),p-2)};
  const f=x=>m(x*x*x+kappa*x);
  const source=recuts(E).map(([x,y,u,v])=>({J:m(x-y),K:m(u-v),G:m(f(x)-f(y)),T:m(f(x)-f(y)-f(u)+f(v))}));
  ck(source.every(q=>q.T===m(t)),"literal true source recuts");
  if(source.some(z=>!z.J||!z.K)||new Set(source.map(z=>z.J)).size<4||new Set(source.map(z=>z.K)).size<4)continue;
  const P=q=>m(q.J*q.K);
  const a=(i,r,s)=>{const {J,K}=source[i],val=m((r*s-J*K)*inv(r-J)*inv(s-K));ck(val===m(1+J*inv(r-J)+K*inv(s-K)),"literal separable partial fractions");return val;};
  const DD=[];
  for(let i=0;i<4;i++){
    const [j,k,l]=[0,1,2,3].filter(j=>j!==i);
    const at=(q,j)=>a(q,source[i].J,source[j].K);
    const det=m(at(l,j)*at(j,k)*at(k,l)-at(k,j)*at(l,k)*at(j,l));
    if(kappa===0){const [num,den]=[[-19,250],[481,500],[62,125],[-91,500]][i];ck(m(det*den)===m(num),"characteristic zero determinant");}
    DD.push(det);detTests++;
    if(i===0){
      const [{J:A,K:B},{J:C,K:D}]=source;
      ck(m(A+D-C-B)===0,"true signed split gap identity");
      const den=[A-C,A+B,A+D,D+C,-A-D,A-C].reduce((u,v)=>m(u*v),1);
      const num=[A,A*A+C*D,C+B,A-C,B-A].reduce((u,v)=>m(u*v),1);
      ck(m(den*det)===num,"factored determinant");factored++;
    }
  }
  if(DD.some(z=>!z))continue;
  fixturesGood++;
  const normalBasis=[];
  const add=v=>{let w=v.slice();for(const [r,j] of normalBasis){let V=w[j];w=w.map((a,b)=>m(a-V*r[b]));}let j=w.findIndex(x=>x);if(j<0)return;let u=inv(w[j]);normalBasis.push([w.map(x=>m(x*u)),j]);};
  const d3=([a,b,c],[d,e,f],[g,h,i])=>m(a*m(e*i-f*h)-b*m(d*i-f*g)+c*m(d*h-e*g));
  const cols=[0,1,2,3];
  for(let rr=1;rr<=7;rr++)for(let ss=1;ss<=9;ss++)for(let x=1;x<=p;x++){
    const r=m(rr),s=m(ss);if(source.some(z=>z.J===r||z.K===s))continue;
    const y=m(x-r),g=m(f(x)-f(y));let u=0,v=0;
    let live=false;for(let u0=0;u0<p;u0++){let v0=m(u0-s);if(m(f(u0)-f(v0))===m(g-t)){u=u0;v=v0;live=true;break;}}
    if(!live)continue;
    ck(m(f(x)-f(y)-f(u)+f(v))===m(t),"actual native target");
    rawTargets++;
    const J=source.map((q,i)=>[a(i,r,s),m(-(g-q.G)*q.J*pow(inv(r-q.J),2)),m(-(g-q.G)*q.K*pow(inv(s-q.K),2))]);
    const normal=cols.map(i=>m((-1)**i*d3(...J.filter((_,j)=>i!==j))));
    if(normal.some(z=>z))normalPlanes++;
    add(normal);
  }
  ck(normalBasis.length===4,"actual native tangent normals span all directions");
  // All dotted linear functionals are nonzero on some tested normal, without enumerating p^4.
  for(const v of [[1,0,0,0],[1,1,1,1],[0,2,0,3],[0,0,3,7],[1,2,3,4]]){
    ck(normalBasis.some(([n])=>m(n.reduce((s,a,i)=>s+a*v[i],0))),"adaptive projection witness");projectionTests++;
  }
}
ck(fixturesGood>=12&&factored>=16&&projectionTests>=60,"finite coverage");
console.log(JSON.stringify({fixturesGood,detTests,factored,rawTargets,normalPlanes,projectionTests,status:"PASS"}));