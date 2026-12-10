"use strict";
const assert=require("node:assert/strict");
const mod=(x,q)=>(x%q+q)%q;
const cube=x=>x*x*x,oddNonpure=x=>cube(x)+x;
const cap=(a,b,tol=3e-8)=>assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)),JSON.stringify({a,b}));
const E=(x,D)=>{const z=2*Math.PI*mod(x,D)/D;return [Math.cos(z),Math.sin(z)];};
const sum=(arr)=>arr.reduce((a,b)=>a+b,0);

function codegree(){
  const bank=[29,41,47,53,59],n=192,M=16000;
  const A0=new Set([0,-41,41,19,-31,53]);
  for(const p of bank){
    for(const x of [p,2*p,-p,-2*p,p*p,-p*p])A0.add(x);
    for(const y of [-31,0,19,53])for(const k of [-2,-1,1,2])A0.add(y+k*p*p);
  }
  let st=65191711;
  while(A0.size<n){
    st^=st<<13;st^=st>>>17;st^=st<<5;
    A0.add((st>>>0)%(2*M+1)-M);
  }
  const A=[...A0],Aset=new Set(A);
  for(const x of A)assert(Math.abs(x)<=M);
  assert(bank.every(p=>p%3===2&&p<n&&p**4>2*M));
  let I=0, oneColour=0, twoColour=0, unitRaw=0, totalEnergy=0,
      nonunitException=0,signedException=0,dmax=0;
  const labelFibres=new Map(),codeg=new Map();
  for(const y of A){
    const edges=[],colors=new Map(),seen=new Set();
    for(const x of A)if(x!==y)for(const p of bank)if(mod(y-x,p*p)===0){
      assert(!seen.has(x));seen.add(x);
      edges.push({x,p,k:(y-x)/(p*p)});
      colors.set(p,(colors.get(p)??0)+1);
    }
    I+=edges.length;
    for(const s of colors.values()){oneColour+=s*(s-1);dmax=Math.max(dmax,s);}
    for(const u of edges)for(const v of edges)if(u.p!==v.p){
      const {x,p,k}=u,{x:x1,p:q,k:l}=v,Delta=x1-x;
      assert.notEqual(Delta,0);
      assert(k&&l&&Math.abs(k)<=2*M/p**2&&Math.abs(l)<=2*M/q**2);
      assert.equal(k*p*p-l*q*q,Delta);
      const fixed=x+","+x1+","+k+","+l;
      if(!labelFibres.has(fixed))labelFibres.set(fixed,new Set());
      labelFibres.get(fixed).add(p+","+q);
      const pair=x+","+x1;
      codeg.set(pair,(codeg.get(pair)??0)+1);
      twoColour++;
    }
  }
  for(const [a,ps] of labelFibres){
    const [x,y,k,l]=a.split(",").map(Number),other=new Set();
    for(const p of bank)for(const q of bank)if(p!==q&&k*p*p-l*q*q===y-x&&Aset.has(x+k*p*p))
      other.add(p+","+q);
    assert.deepEqual(ps,other);
  }
  assert(twoColour>0&&I>0&&oneColour>0);
  assert(oneColour<=(dmax-1)*I);
  assert.equal(sum([...codeg.values()]),twoColour);
  assert(I*I<=A.length*(I+oneColour+twoColour));
  for(const p of bank){
    const q=p*p,mp=A.filter(x=>mod(x,p)===0).length;
    let good=0,nonunits=0,R=0;
    for(const a of A)for(const b of A){
      for(const sign of [1,-1]){
        // sign = +1 is a difference, sign = -1 the real signed sum.
        const val=mod(cube(a)-sign*cube(b),q)===0,
          raw=mod(a-sign*b,q)===0,
          ab=mod(a,p)===0 && mod(b,p)===0;
        assert.equal(val,raw||ab);
        if(sign<0&&val&&!raw)signedException++;
      }
      if(mod(cube(a)-cube(b),q)!==0)continue;
      R++;
      if(a===b)continue;
      if(mod(a,p)&&mod(b,p)){good++;assert.equal(mod(a-b,q),0);}
      else{nonunits++;if(mod(a-b,q))nonunitException++;}
    }
    assert.equal(nonunits,mp*(mp-1));assert.equal(R,A.length+good+nonunits);
    totalEnergy+=R;unitRaw+=good;
  }
  assert(nonunitException>0&&signedException>0);
  return {n:A.length,bank,I,oneColour,twoColour,dmax,physicalCodegreePairs:codeg.size,
    fixedRealQuadraticFibres:labelFibres.size,maxFixedRealQuadraticFibre:Math.max(...[...labelFibres.values()].map(x=>x.size)),
    unitRaw,totalEnergy,nonunitException,signedException};
}

function cyclic(){
  const A=Array.from({length:15},(_,i)=>i-7),bank=[5,11],D=3025,n=A.length;
  assert(bank.every(p=>p<n&&D%(p*p)===0));
  const data=A.map(cube),big=Math.max(...data.map(Math.abs));
  assert(8*big<D); // All signed four-score lag frequencies are genuinely distinct mod D.
  const chords=new Map();
  for(const x of data)for(const y of data)if(x!==y)chords.set(x-y,(chords.get(x-y)??0)+1);
  const counts=new Map();
  for(const [x,s] of chords)for(const [y,t] of chords)counts.set(x-y,(counts.get(x-y)??0)+s*t);
  assert([...counts].every(([t])=>Math.abs(t)<D/2));
  const Ft=Array.from({length:D},(_,u)=>{
    let X=0,Y=0;
    for(const x of data){const [a,b]=E(u*x,D);X+=a;Y+=b;}
    return X*X+Y*Y;
  });
  const matrices=[];
  for(const scale of [.95,.63]){
    const V=n*scale,Omega=Ft.map(v=>+ (v>= V*V)),S=sum(Omega),mu=S/D;
    assert(S>0&&S<D);
    const nu=Omega.map(x=>x/mu),memo=new Map();
    const cp=t=>{
      t=mod(t,D);
      if(memo.has(t))return memo.get(t);
      let X=0,Y=0;
      for(let u=0;u<D;u++)if(Omega[u]){const [a,b]=E(u*t,D);X+=a;Y+=b;}
      cap(Y,0,1e-7);
      const c=X/S;memo.set(t,c);return c;
    };
    cap(cp(0),1);
    for(const p of bank){
      const q=p*p,J=D/q,terms=[];
      for(const x of data)for(const y of data)if(mod(x-y,q)===0)terms.push(x-y);
      const R=terms.length;
      let occ=0,nupMax=0,norm2=0;
      for(let u=0;u<D;u++){
        let at=0,En=0,Np=0;
        for(let b=0;b<q;b++){
          const t=(u+b*J)%D;at+=Omega[t];En+=Ft[t]/q;Np+=nu[t]/q;
        }
        let raw=0,im=0;
        for(const h of terms){const [a,b]=E(u*h,D);raw+=a;im+=b;}
        cap(En,raw);cap(im,0);
        assert(En<=R+1e-7);
        assert(at<=q*R/(V*V)+1e-6);
        cap(Np,at/(q*mu));
        occ=Math.max(occ,at);nupMax=Math.max(nupMax,Np);norm2+=Np*Np/D;
      }
      let deep=0,plain=0;
      for(let t=0;t<D;t+=p){
        const x=cp(t);plain+=x*x;if(t%q===0)deep+=x*x;
      }
      cap(deep,norm2);
      assert(deep<=nupMax+1e-8&&nupMax<=R/(mu*V*V)+1e-8);
      let a=0,signed=0,signedBefore=0,deepCount=0;
      const r=1,s=.25;
      for(const [t,m] of counts)if(t&&t%p===0){
        const c=cp(t);
        if(m>=r&&Math.abs(c)>=s){signedBefore+=m*m*c;}
        if(t%q)continue;
        deepCount++;
        if(m<r||Math.abs(c)<s)continue;
        a+=m*m;signed+=m*m*c;
      }
      const maxLag=Math.max(...counts.values());
      assert(a<=(maxLag**2/s**2)*deep+1e-5);
      assert(Math.abs(signed)<=a+1e-8);
      assert(deepCount>0);
      matrices.push({scale,p,n,V,bandSize:S,modulus:q,trueBinaryScoreEnergy:R,
        maxHighOrbit:occ,projectedDensityMax:nupMax,deepFourierSquare:deep,
        firstActiveFourierSquare:plain-deep,trueNonzeroDeepLagCount:deepCount,
        measuredSignedBefore:signedBefore,trueDeepAbsoluteOctetMask:a,trueDeepSignedOctetMask:signed});
    }
  }
  assert(matrices.some(x=>x.firstActiveFourierSquare>.01));
  return {orbitGroup:D,matrices};
}
const p=5,q=25,x=2,y=13;
assert(mod(x,p)&&mod(y,p)&&mod(x-y,q)&&mod(x+y,q));
assert.equal(mod(oddNonpure(x)-oddNonpure(y),q),0);
assert.notEqual(mod(cube(x)-cube(y),q),0);
console.log(JSON.stringify({sublinearInertSquareBandProjection:"PASS",asymptoticClaim:false,
  rawCodegree:codegree(),realBand:cyclic(),
  nonpureNonPermutation:{p,q,actualPair:[x,y],cubic:"+x"}}));
