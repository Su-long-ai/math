
'use strict';
const assert=(x,s)=>{if(!x)throw Error(s);};
const f=x=>x**3n-x, ks=-1n;
const rows=[[202n,1019n,1021n,2n],[217n,1169n,1171n,17n],[233n,1329n,1331n,33n],[779n,6789n,6791n,579n]];
const t=1999800n,l=198n;
const src=rows.slice(0,3);const [a,b,c,d]=rows[3],z=c+d,k=a-l,c0=f(a)-f(k)-t;
const sum=(a,b)=>a+b,T2=(a,b)=>a*a+b*b;
assert(rows.every(([w,x,y,z])=>f(w)+f(x)-f(y)-f(z)===t&&w+x-y-z===l),'genuine original fixed carry and physical ordinary bucket');
assert(z+l===a+b,'upper ordinary sum from lower actual sum');
assert(3n*z*T2(c,d)===3n*z*(z*z-2n*k*z+2n*k*k)+2n*c0,'actual rational lower moment chart');
assert(3n*z*T2(a,b)===3n*z*(a*a+(z-k)**2n),'actual upper raw moment chart');
const trim=p=>{while(p.length&&p.at(-1)===0n)p.pop();return p;};
const sc=(p,s)=>trim(p.map(x=>s*x));
const add=(...r)=>trim(Array.from({length:Math.max(...r.map(x=>x.length))},(_,i)=>r.reduce((v,x)=>v+(x[i]||0n),0n)));
const mul=(p,q)=>{let c=Array(p.length+q.length-1).fill(0n);for(let i=0;i<p.length;i++)for(let j=0;j<q.length;j++)c[i+j]+=p[i]*q[j];return trim(c);};
const sq=x=>mul(x,x);
const pols=[];
for(let i=0;i<src.length;i++){
 const [w,x,y,l0]=src[i],Su=w+x,Al=w*w+x*x,Sl=y+l0,Bl=y*y+l0*l0;
 const diff=(g,h,L,U)=>((g+h-L)**2n+2n*ks)**2n+3n*(g*g+h*h-U)**2n;
 const DG=2n*(Su-l-Sl)-l;
 assert(DG*DG+3n*l*l>0n,'cross large-branch necessary algebraic relation has no actual real root');
 for(const m3 of [12n,16n]){
  const Lp=[Su-l,-1n],Up=[Al-a*a-k*k,2n*k,-1n],Lp0=add(sq(Lp),[2n*ks]);
  const H1=add(sc(sq(Lp0),3n),sc(sq(Up),9n),[-m3]);
  const Lm=[Sl,-1n],Lp1=add(sq(Lm),[2n*ks]),Um=[-2n*c0,3n*(Bl-2n*k*k),6n*k,-3n];
  const H2=add(mul([0n,0n,1n],add(sc(sq(Lp1),3n),[-m3])),sq(Um));
  const evalp=(p,z)=>[...p].reverse().reduce((s,x)=>s*z+x,0n);
  assert(evalp(H1,z)===3n*diff(w,x,a+b,T2(a,b))-m3,'exact actual shifted upper norm');
  assert(evalp(H2,z)===z*z*(3n*diff(y,l0,z,T2(c,d))-m3),'exact actual shifted lower norm');
  pols.push(H1,H2);
 }
}
const allQ=[];
for(const q of [1009,1019,1031,1033,1049,1051,1061]){
 const m=x=>(x%q+q)%q,inv=[0,1];for(let i=2;i<q;i++)inv[i]=m(-Math.floor(q/i)*inv[q%i]);
 const tr=a=>{while(a.length&&!a.at(-1))a.pop();return a;};
 function rem(a,b){a=a.slice();for(let i=a.length-1;i>=b.length-1;i--){const c=m(a[i]*inv[b.at(-1)]);for(let j=0;j<b.length;j++)a[i-b.length+1+j]=m(a[i-b.length+1+j]-c*b[j]);}return tr(a);}
 const gd=(a,b)=>b.length?gd(b,rem(a,b)):a;
 const ps=pols.map(p=>p.map(k=>m(Number(k%BigInt(q)))));let sq=0,pair=0;
 for(let i=0;i<ps.length;i++){
  if(gd(ps[i],tr(ps[i].slice(1).map((x,j)=>m(x*(j+1))))).length===1)sq++;
  for(let j=i+1;j<ps.length;j++)if(gd(ps[i],ps[j]).length===1)pair++;
 }
 allQ.push({q,sq,pair});
}
assert(allQ.some(({sq,pair})=>sq===12&&pair===66),'there is a real fixed-bucket chart with all twelve actual tags independent');
console.log({nExactRows:rows.length,ell:Number(l),t:Number(t),physicalTarget:a.toString(),momentParameter:z.toString(),alli:allQ});
