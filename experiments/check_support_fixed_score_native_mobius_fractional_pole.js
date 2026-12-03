'use strict';
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
function run(){
  const p=73, r=x=>(x%p+p)%p, inv=a=>{assert(r(a),'zero inverse');for(let b=1;b<p;b++)if(r(a*b)===1)return b};
  const H=(pair,n,d)=>{
    const out=[];
    for(let k=0;k<3;k++)out[k]=r((n[k]-(k?d[1]*out[k-1]:0))*inv(d[0]));
    return out;
  };
  const half=inv(2), rho=Array.from({length:p},(_,i)=>i).filter(i=>r(i**3)===p-1);
  let checked=0, found=0, negative=0, finitePointChoices=0, exceptionalPairs=0;
  for(const k of [0,2]){
    const f=x=>r(x**3+k*x), sc=(x,y)=>r(f(x)+f(y)), sq=(x,y)=>r(3*(x*x+y*y));
    let rec=[], fans;
    for(let C=1;C<p;C++){
      if(!r(27*C*C+16*k**3))continue;
      const fibres=new Map, pairs=[];
      for(let x=0;x<p;x++)for(let w=0;w<p;w++)if(sc(x,w)===C){
        const A=sq(x,w),pair=[x,w];pairs.push(pair);
        if(!fibres.has(A))fibres.set(A,[]);fibres.get(A).push(pair);
      }
      const good=[...fibres.values()].filter(f=>f.length===6&&f.every(([x,w])=>x!==w));
      if(!good.length)continue;
      fans=good;finitePointChoices+=good.length;
      for(let a of pairs)for(let b of pairs)if(new Set([...a,...b]).size===4)
        rec.push([a[0],b[0],b[1],a[1]]);
      break;
    }
    assert(fans&&rec.length>20,'needs real score-plane input at '+k);
    const expand=(q,y,z,l)=>{
      const [x0,y0,z0,w0]=q, j=x0-y0,s=z0-w0,m=r(half*(x0+y0)),n=r(half*(z0+w0));
      const Fj=H(q,[half,r(half*y-m),0],[-1,r(j+y)]);
      const Gs=H(q,[r(half*l),r(half*z-n),0],[l,r(s-z)]);
      return r(Fj[2]-Gs[2]);
    };
    const swap=([x,y,z,w])=>[y,x,w,z];
    for(let a=0;a<42;a++)for(let b=0;b<78;b++){
      const q=rec[(a*113)%rec.length],q0=rec[(b*227+25)%rec.length];
      if(sq(q[0],q[3])===sq(q0[0],q0[3])||sq(q[1],q[2])===sq(q0[1],q0[2]))continue;
      for(const sign of [0,1]){
        const Q=sign?swap(q):q,S=sign?swap(q0):q0;
        let ok=false; 
        for(const fan of fans)for(const [y,z] of fan)for(const l of rho){
          const [x0,y0,z0,w0]=Q,[x1,y1,z1,w1]=S,
            F2=r((2*(y0-y1)-(x0-x1))*y+y0*(x0-y0)-y1*(x1-y1)),
            G2=r(((w0-w1)-2*(z0-z1))*z+z0*(z0-w0)-z1*(z1-w1)),
            direct=r(expand(S,y,z,l)-expand(Q,y,z,l)),
            formula=r(-F2+G2*inv(l*l));
          assert(direct===formula,'native half-valuation coefficient');
          ok ||= !!direct;checked++; if(sign)negative++;
        }
        assert(ok,'every offaxis source pair has a fractional pole branch');found++;
      }
    }
  }
  // A residual involution fixing two evaluated outputs is unique.
  // g(∞)=e, g(a)=v. a and v are finite in the surviving double-fail case.
  const act=([a,b,c,d],x)=>x===p?(c?r(a*inv(c)):p):r(c*x+d)?r((a*x+b)*inv(c*x+d)):p;
  let count=new Map;
  for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<2;c++){
    // c=1 normalized in nonaffine chart; c=0 normalize a=1.
    if((!c&&a!==1)||!r(-a*a-b*c))continue;
    const g=[a,b,c,-a],e=act(g,p);
    for(let x=0;x<p;x++){
      const v=act(g,x);
      if(e===x||v===p)continue;
      const key=[e,x,v].join(',');
      assert(!count.has(key),'two residual involutions share both evaluations');
      count.set(key,1);exceptionalPairs++;
    }
  }
  return {characteristic:p,pure_and_nonpure_shift:[0,2],finite_split_fans:finitePointChoices,actual_source_checks:found,laurent_checks:checked,negative_swaps:negative,involution_two_evaluation_checks:exceptionalPairs};
}
console.log(run());
