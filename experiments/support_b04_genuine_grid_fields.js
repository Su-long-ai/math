/* Genuine native-labelled B04 grid, fields, and two auxiliary-prime residue loops.
 * Run: node experiments/support_b04_genuine_grid_fields.js */
function test() {
  const ok=(a,b)=>{if(!a)throw Error(b);};
  const mod=(x,p)=>(x%p+p)%p, m=(x,p)=>(x%p+p)%p;
  const pow3=x=>x**3n;
  const f=x=>pow3(x);
  const pcount=p=>{
    let c=1;
    for(let x=0;x<p;x++)for(let y=0;y<p;y++) if(m(y*y-x*(x*x+3*x+9),p)===0)c++;
    return c;
  };
  ok(pcount(5)===4&&pcount(7)===8,"torsion good point counts");
  let local=0;
  const squares=new Set(Array.from({length:81},(_,x)=>x*x%81));
  for(let u=0;u<81;u++)for(let v=0;v<81;v++){
    if(u%3===0&&v%3===0)continue;
    ok(!squares.has(m(-(u**4)-6*u*u*v*v+27*v**4,81)),"2-isogeny descent no primitive -1 class");
    local++;
  }
  for(let j of [-19n,-7n,1n,2n,21n])for(let b of [-13n,-2n,1n,8n,22n])for(let z of [-17n,0n,1n,33n]){
    const B=j*b, p=-12n*B,q=-12n*B*(j+b),r=-12n*B*B;
    const R=z**3n+2n*p*z*z+(p*p-4n*r)*z-q*q;
    ok(R===(z-8n*B)**3n-16n*j*j*b*b*(9n*j*j-14n*j*b+9n*b*b),"shifted genus-two resolvent");
  }
  const xx=(r,h)=>[h*(6n*r**3n-1n),h*(6n*r**3n+1n),h*6n*r*r];
  const U=[158n,175n,147n].map(r=>xx(r,9n)), V=[1167n,924n,826n].map(r=>xx(r,4n));
  const PP=[1327n,1597n,563n], QQ=[1627n,1051n,2143n];
  const Pub=[1n,11n], A=[...U.flat(),...V.flat(),...Pub], S=-1458n,L=-128n,c=-1330n;
  const isPrime=p=> {for(let j=2n;j*j<=p;j++)if(p%j===0n)return false;return p>1n;};
  ok(new Set(A).size===A.length&&A.length===20,"true grid plus shared literal c chord");
  ok(new Set([...PP,...QQ]).size===6&&[...PP,...QQ].every(isPrime),"literal distinct axis primes");
  for(let p of [...PP,...QQ])ok(new Set(A.map(x=>mod(f(x),p))).size===A.length,"global true score cleanliness");
  let physical=0;
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    const [x,y,u]=U[i],[z,v,w]=V[j];
    const a=f(x)-f(y), b=f(z)-f(u),d=f(v)-f(w),t=a-b,k=a-c;
    ok(a-b===c-d&&t===S-f(z)&&k===L-f(u)&&u!==z,"literal old equality with original S,L");
    ok(t!==0n&&k!==0n&&t%PP[j]===0n&&k%QQ[i]===0n,"old native labels attached on true axes");
    physical++;
  }
  const H=u=>u[0]-u[1]+u[2], Q=u=>u[0]*u[0]-u[1]*u[1]+u[2]*u[2];
  const fld=(u,z)=>9n*(Q(u)-z*z)**2n-12n*(S-f(z))*(H(u)-z);
  const E=[[0,0,true],[1,0,false],[1,1,true],[0,1,false]];
  const D=E.map(([i,j])=>fld(U[i],V[j][0]));
  function sign(D,p) {
    const v=Number(mod(D,BigInt(p)));
    if(!v)return 0;
    for(let i=1;i<=p/2;i++)if(i*i%p===v)return 1;
    return -1;
  }
  const rows=[],tags=[],B=Array(4).fill(0);
  for(let p=5;p<500;p++)if(isPrime(BigInt(p))){
    const Ls=D.map(d=>sign(d,p));
    if(Ls.includes(0))continue;
    const row=Ls.reduce((u,v,i)=>u+((v===-1)?1<<i:0),0);let r=row;
    for(let i=3;i>=0;i--)if(r>>i&1){
      if(B[i])r^=B[i];else{B[i]=r;rows.push(row);tags.push(p);break;}
    }
    if(B.every(Boolean))break;
  }
  ok(B.every(Boolean),"TRUE four independent leading exact squareclasses");
  let top=0n, bot=1n;
  for(let [i,j,forward] of E){
    const z=V[j][0], t=S-f(z), a=(forward?1n:-1n)*t*(z-U[i][2]), b=H(U[i])-z;
    top=top*b+a*bot;bot*=b;
  }
  ok(top!==0n&&bot!==0n,"actual cycle all-unit holonomy nonzero");
  function count(pB) {
    const p=Number(pB), rs=x=>Number(mod(x,pB));
    const prod=(a,b)=>a*b%p, add=(a,b)=>m(a+b,p);
    const cube=x=>prod(prod(x,x),x);
    const inv=x=>{for(let y=1;y<p;y++)if(prod(x,y)===1)return y;throw Error("singular physical gap");};
    const Xp=E.map(([i,j,forward])=>{
      const z=V[j][0],Uu=U[i],y=Uu[2],N1=rs(Uu[0]-Uu[1]),N2=rs(Uu[1]-y),gap=rs(z-y),T=rs(S-f(z));
      const al=prod(N1,inv(gap)), l=prod(N2,inv(gap));
      const A1=add(add(prod(2,prod(al,l)),prod(al,al)),-1);
      const A2=add(add(add(prod(3,prod(al,prod(l,l))),prod(3,prod(prod(al,al),l))),cube(al)),-1);
      const P0=prod(3,A1),C0=prod(3,m(al-1,p));
      const row=Array.from({length:p},()=>[]);
      for(let w=0;w<p;w++) for(let out=0;out<p;out++){
        const B=m(out-w,p), u=prod(A2,cube(B)),v=prod(P0,prod(w,prod(B,B))),r=prod(C0,prod(prod(w,w),B));
        if(add(add(u,v),r)===T) {
          if(forward) row[w].push(out);else row[out].push(w);
        }
      }
      ok(row.every(a=>a.length<=3),"native chart monic in its traversal direction");
      ok((forward?row[rs(y)].includes(rs(z)):row[rs(z)].includes(rs(y))),
        "actual source survives its genuine crossed native contour");
      return row;
    });
    let loops=0, starts=0;
    for(let i=0;i<p;i++){
      let c=0;
      for(let a of Xp[0][i])for(let b of Xp[1][a])for(let d of Xp[2][b])if(Xp[3][d].includes(i))c++;
      loops+=c;if(c)starts++;
    }
    ok(starts>0&&starts<p&&loops<Math.sqrt(p),"finite contour seeds on an actual supplemental native prime");
    return {p,starts,loops};
  }
  return {local,physical,rankWords:rows,rankPrimes:tags,unitJetNonzero:top!==0n,
          supplemental:[count(PP[2]),count(QQ[2])]};
}
if(typeof module!=="undefined"&&typeof require!=="undefined"&&require.main===module)
 console.log(test());
