'use strict';

// Exact coefficient checks for raw-label restricted-Hua bounds. This is not
// a finite proxy for the asymptotic divisor estimate or the open T8 problem.
const assert = require('node:assert/strict');
const equal = (a,b) => assert(a === b, `${a} versus ${b}`);
const bump = (m, k, v = 1) => m.set(k, (m.get(k) || 0) + v);
const norm2 = m => [...m.values()].reduce((s, x) => s + x * x, 0);
const total = m => [...m.values()].reduce((s, x) => s + x, 0);
function conv(a, b) {
  const r = new Map();
  for (const [u, x] of a) for (const [v, y] of b) bump(r, u + v, x * y);
  return r;
}
const cube = (A, B, K) => Object.assign(x => ((A * x + B) * x + K) * x, {A, B, K});
function gcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}
function fourScore(f, j, X) {
  return j * (f.A * (j * j + 3 * X * X) + 4 * f.B * X + 4 * f.K);
}
function affine(f, a, b) {
  return {
    label: (x, y) => b * x - a * y,
    classify(x, y, xx, yy, u) {
      const j = x - xx, k = y - yy, X = x + xx, Y = y + yy;
      equal(j * b, k * a);
      if (!u) return 'zeroScore';
      const t = j / a;
      assert(t && Number.isInteger(t) && Number.isInteger(4 * u / t));
      const apr = 3 * f.A * X + 2 * f.B, bpr = 3 * f.A * Y + 2 * f.B;
      const D = 3 * f.A * (4 * u / t - f.A * (a**3 - b**3) * t * t
        - 4 * f.K * (a - b)) + 4 * f.B**2 * (a - b);
      equal(D, a * apr * apr - b * bpr * bpr);
      if (!D && a * b < 0) equal(apr * apr + bpr * bpr, 0);
      return D ? 'regular' : 'nullNorm';
    },
  };
}
function square(f, num, den) {
  // Transform the four actual roots to z=den*x-num and f to den^3 f.
  const g = cube(f.A, 3*f.A*num + f.B*den, 3*f.A*num*num + 2*f.B*den*num + f.K*den*den);
  const z = x => den * x - num;
  return {
    label: (x, y) => z(x)**2 - z(y)**2,
    classify(x, y, xx, yy, u) {
      x=z(x);y=z(y);xx=z(xx);yy=z(yy);u*=den**3;
      const j=x-xx, k=y-yy, X=x+xx, Y=y+yy;
      equal(j * X, k * Y);
      equal(4*u, fourScore(g,j,X)-fourScore(g,k,Y));
      if (!u) return 'zeroScore';
      if (!j || !k) {
        assert((j===0 && Y===0) || (k===0 && X===0));
        return 'zeroGap';
      }
      const G=gcd(j,k), a=j/G, b=k/G, v=X/b, m=a+b, d=a-b;
      assert(d && Number.isInteger(v) && v*a===Y && Number.isInteger(4*u/(G*d)));
      const D = 16*u/(G*d) - 4*g.A*d*d*G*G - 16*g.K;
      equal(D, 3*g.A*(m*m-d*d)*(G*G-v*v));
      if (!D) assert((x===y && xx===-yy) || (xx===yy && x===-y));
      return D ? 'regular' : 'nullNorm';
    },
  };
}
function mixed(f, a, b, c) {
  return {
    label: (x, y) => a*x*x+b*x-c*y,
    classify(x, y, xx, yy, u) {
      const j=x-xx, k=y-yy, X=x+xx, Y=y+yy;
      equal(c*k, j*(a*X+b));
      equal(4*u, fourScore(f,j,X)-fourScore(f,k,Y));
      if (!u) return 'zeroScore';
      assert(j && Number.isInteger(4*c*u/j));
      if (!k) {
        equal(a*X+b, 0);
        return 'zeroGap';
      }
      const D=j*j*(f.A*(a*a*j*j+3*b*b)-4*f.B*a*b+4*f.K*a*a)-4*a*a*j*u;
      equal(D % k === 0, true);
      if (!D) {
        const rhs=3*f.A*c*c*k+c*j*(4*f.B*a-6*f.A*b);
        equal(a*a*j*(f.A*(k*k+3*Y*Y)+4*f.B*Y+4*f.K),rhs);
      }
      return D ? 'regular' : 'companionConic';
    },
  };
}
function projectLinear(f, P, c, companionAlpha) {
  return {
    label:(x,y)=>P(x)-c*y,
    classify(x,y,xx,yy,u) {
      const j=x-xx,k=y-yy;
      equal(P(x)-P(xx),c*k);
      if (!u) return 'zeroScore';
      assert(j&&Number.isInteger(c*u/j));
      if (!k) return 'zeroGap';
      const K=(P(x)-P(xx))/j;
      const H=c*(f(x)-f(xx)-u);
      assert(Number.isInteger(K)&&K&&Number.isInteger(H/K));
      equal(H/K,j*(f(y)-f(yy))/k);
      if (companionAlpha!==undefined && u===-companionAlpha*j) {
        // Here both degree-two polynomials are proportional, so there is
        // no nonconstant factor left to price by the resultant.
        equal((f(y)-f(yy))/k,c);
        return 'companionConic';
      }
      return 'regular';
    },
  };
}
function run(name, roots, f, one) {
  const chord=new Map(), byH=new Map(), n=roots.length;
  for (const x of roots) for (const y of roots) {
    const d=f(x)-f(y), h=one.label(x,y);
    bump(chord,d);
    if (!byH.has(h)) byH.set(h,[]);
    byH.get(h).push({x,y,d});
  }
  const B=conv(chord,chord), T4=norm2(chord), T8=norm2(B);
  equal(B.get(0),T4);
  equal(total(B),n**4);
  const rho=new Map(), regular=new Map(), types=new Map();
  let physical=0, byConvolution=0, index=0, markedLabels=0;
  const mark=new Map();
  for (const rows of byH.values()) {
    const D=new Map();
    for (const {d} of rows) bump(D,d);
    if (index++ % 5===0) {
      ++markedLabels;
      for (const [d,num] of D) bump(mark,d,num);
    }
    byConvolution+=norm2(conv(chord,D));
    for (const {x,y,d} of rows) for (const {x:xx,y:yy,d:dd} of rows) {
      const u=d-dd, type=one.classify(x,y,xx,yy,u);
      bump(types,type);bump(rho,u);
      if (type==='regular' || type==='companionConic') bump(regular,u);
      physical+=B.get(u)||0;
    }
  }
  const viaReceiver=[...rho].reduce((s,[u,count])=>s+(B.get(u)||0)*count,0);
  equal(physical,viaReceiver);
  equal(byConvolution,physical);
  assert((rho.get(0)||0)<=T4);
  assert((types.get('zeroGap')||0)+(types.get('nullNorm')||0)<=6*n*n);
  assert(T8<=byH.size*physical);
  const K=conv(chord,mark);
  const markedOriginal=[...K].reduce((s,[u,count])=>s+count*(B.get(u)||0),0);
  assert(markedOriginal**2<=T8*norm2(K));
  assert(norm2(K)<=markedLabels*physical);
  const peak=Math.max(0,...regular.values());
  assert(physical<=((rho.get(0)||0)+(types.get('zeroGap')||0)+(types.get('nullNorm')||0))*T4+peak*n**4);
  console.log(JSON.stringify({name,n,labels:byH.size,physical,T4,T8,peak,markedLabels,markedOriginal,types:Object.fromEntries(types)}));
  return types;
}
const R=[-17,-12,-10,-9,-7,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8,11,14,19];
const f=cube(1,0,-16), g=cube(2,3,-7);
assert(run('rational affine (4)',R,f,affine(f,4,1)).get('nullNorm')>0);
run('Pell affine nondepressed (2)',R,g,affine(g,2,1));
run('negative affine nondepressed (-3/2)',R,g,affine(g,-3,2));
run('negative affine (-1)',R,f,affine(f,-1,1));
run('large rational slope with singleton groups',R,f,{
  label:(x,y)=>(23123123123123123432219n*BigInt(x)-1234231423424123433219n*BigInt(y)).toString(),
  classify:(x,y,xx,yy,u)=>{assert(x===xx&&y===yy&&u===0);return 'zeroScore';},
});
const dense=run('common centered squares',R,f,square(f,0,1));
assert(dense.get('nullNorm')>0 && dense.get('zeroGap')>0);
run('common squares nonintegral center 1/2, nondepressed cubic',R,g,square(g,1,2));
run('common irrational centered squares (exact symbolic)',R,f,{
  label:(x,y)=>[x*x-y*y,x-y].join(','),
  classify:(x,y,xx,yy,u)=>{equal(u,0);return 'zeroScore';},
});
const m=run('mixed degree 2/1, actual D=0 conic and zero gap',R,f,mixed(f,1,0,1));
assert(m.get('companionConic')>0 && m.get('zeroGap')>0);
run('mixed degree 2/1 signed and shifted',R,g,mixed(g,2,3,-5));
const P3=x=>x**3-58*x;
assert(run('mixed degree 3/1 with full gcd and definite receiver',R,f,projectLinear(f,P3,3,-42)).get('companionConic')>0);
assert(run('mixed degree 4/1 with nonconstant quotient',R,g,projectLinear(g,x=>x**4+3*x*x-7*x,1)).get('regular')>0);
function scoreOpposite(f,P,c) {
  return {
    label:(x,y)=>P(x)-c*f(y),
    classify(x,y,xx,yy,u) {
      equal((P(x)-c*f(x))-(P(xx)-c*f(xx)),-c*u);
      if (!u) return 'zeroScore';
      if (f(y)===f(yy)) {
        equal(P(x),P(xx));
        return 'zeroGap';
      }
      return 'regular';
    },
  };
}
assert(run('raw polynomial opposite the true cubic score',R,f,scoreOpposite(f,x=>x*x,1)).get('zeroGap')>0);
run('opposite identical cubic, only zero score',R,g,scoreOpposite(g,g,1));
const S=square(f,1,1);
run('two reflected centers, opposite sign, exact physical recut',R,f,{
  label:(x,y)=>(x-1)**2+(y+1)**2,
  classify:(x,y,xx,yy,u)=>S.classify(x,-yy,xx,-y,u),
});
function gcdSigned(j,k){return gcd(j,k);}
function rotated(f,a,b,d,e,P) {
  const delta=a*e-b*d;
  assert(a&&b&&delta);
  return {
    label:(x,y)=>P(a*x+b*y)+d*x+e*y,
    classify(x,y,xx,yy,u) {
      if (!u) return 'zeroScore';
      const j=x-xx,k=y-yy,g=gcdSigned(j,k), r=j/g,s=k/g;
      const p=a*r+b*s,q=d*r+e*s, base=a*xx+b*yy;
      assert(g&&p&&delta%p===0&&q%p===0);
      equal(P(base+g*p)-P(base),-g*q);
      return 'regular';
    },
  };
}
const pairAdd=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const pairMul=(a,b)=>[a[0]*b[0]+2*a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
function irrationalRotated() {
  return {
    label(x,y){return pairAdd(pairMul([x,y],[x,y]),[x+y,0]).join(',');},
    classify(x,y,xx,yy,u) {
      if (!u) return 'zeroScore';
      const j=x-xx,k=y-yy,g=gcd(j,k),r=j/g,s=k/g, p=[r,s], q=r+s, norm=r*r-2*s*s;
      assert(g&&norm);
      // In Z[sqrt(2)], multiply by the conjugate and divide by N(p).
      const quotient=pairMul([1,-1],[r,-s]);
      assert(quotient.every(c=>c%norm===0));
      assert([q*r,-q*s].every(c=>c%norm===0));
      return 'regular';
    },
  };
}
function plainLabel(label) {
  return {label,classify(x,y,xx,yy,u) {
    equal(label(x,y),label(xx,yy));
    return u?'regular':'zeroScore';
  }};
}
run('two unrelated nonlinear polynomial shores',R,g,plainLabel((x,y)=>x**4+3*x*x-y**3+5*y));
run('binary nondegenerate norm with zero split level',R,f,plainLabel((x,y)=>x*y));
run('translated positive quadratic norm',R,f,plainLabel((x,y)=>2*x*x+3*x*y+5*y*y+3*x-7*y+4));
assert(run('rotated cubic and independent linear, nonunit primitive divisor',R,f,rotated(f,1,3,-2091,-1,x=>x**3)).get('regular')>0);
assert(run('rotated quadratic in exact Z[sqrt(2)]',R,f,irrationalRotated()).get('regular')>0);
run('folded affine rank one',R,f,plainLabel((x,y)=>(2*x-3*y)**2+(2*x-3*y)));
run('linear in y, one exact gcd-full level',R,f,plainLabel((x,y)=>(x*x+1)*(x+y)+4));
run('homogeneous quadratic x^2+xy+y^2',R,f,plainLabel((x,y)=>x*x+x*y+y*y));
run('homogeneous irreducible cubic x^3-2y^3',R,f,plainLabel((x,y)=>x**3-2*y**3));

function adaptiveTrue(left, f, label) {
  const labels=[...new Set(left.flatMap(x=>left.map(y=>label(x,y))))];
  const right=new Map(), all=new Map(), byLabel=new Map(), chord=new Map(), score=new Map();
  const groups=(m,k)=>{if (!m.has(k)) m.set(k,new Map());return m.get(k);};
  const mod=(x,m)=>((x%m)+m)%m;
  for (const x of left) {
    bump(score,-f(x));
    for (const y of left) {
      bump(chord,f(x)-f(y));
      bump(groups(byLabel,label(x,y)),f(x)-f(y));
      for (const A of left) for (const Z of left) {
        const C=f(x)-f(y)-f(A)+f(Z),h=label(x,y);
        if (!right.has(C)) right.set(C,[]);
        right.get(C).push({C,h,x,y,A,Z});
        const q=groups(all,C);
        bump(groups(q,'h'),h);
        bump(groups(groups(q,'z'),Z),h);
      }
    }
  }
  const T=[...right.values()].reduce((s,r)=>s+r.length*r.length,0);
  let budget=0,budgetZ=0,viaRows=0,viaRowsZ=0,viaDirect=0,viaDirectZ=0;
  for (const [C,items] of right) {
    const hs=all.get(C).get('h'), zs=all.get(C).get('z');
    budget+=norm2(hs);
    for (const m of zs.values()) budgetZ+=norm2(m);
    for (const E of items) {
      const next = z => labels[mod(E.x-E.y+2*E.A-3*E.Z+C+z,labels.length)];
      const accept = (h,z) => h === E.h || h === next(z);
      const unique = z => [...new Set([E.h,next(z)])];
      viaRows+=unique(0).reduce((s,h)=>s+(hs.get(h)||0),0);
      for (const [z,bank] of zs)
        viaRowsZ+=unique(z).reduce((s,h)=>s+(bank.get(h)||0),0);
      for (const G of items) {
        viaDirect+=Number(accept(G.h,0));
        viaDirectZ+=Number(accept(G.h,G.Z));
      }
    }
  }
  equal(viaRows,viaDirect);
  equal(viaRowsZ,viaDirectZ);
  equal(budget,[...byLabel.values()].reduce((s,b)=>s+norm2(conv(b,chord)),0));
  equal(budgetZ,left.length*[...byLabel.values()].reduce((s,b)=>s+norm2(conv(b,score)),0));
  assert(viaDirect**2<=2*T*budget);
  assert(viaDirectZ**2<=2*left.length*T*budgetZ);
  console.log(JSON.stringify({trueAdaptiveSameC:true,n:left.length,T,budget,budgetZ,viaDirect,viaDirectZ}));
}
adaptiveTrue([-5,-4,-3,-1,0,1,2,4,5],f,(x,y)=>(x+2*y)**2+x-y);
const distinct = new Set();
for (let b=5; b<1000; b+=2) {
  const x=(3*b+11)/2, xx=(b-5)/2, y=(3*b+13)/2, yy=(b+13)/2;
  assert(new Set([x,xx,y,yy]).size===4);
  const label=(x,y)=>(2*x-3)**2-(2*y+3)**2;
  equal(label(x,y),label(xx,yy));
  equal(x**3-y**3-xx**3+yy**3,182);
  distinct.add([x,xx,y,yy].join(','));
}
equal(distinct.size,498);
console.log(JSON.stringify({independentQuadratics: 'nonzero physical shell has linear size', rows: distinct.size, u:182}));
console.log('restricted-Hua coefficient identities and all named exceptional branches PASS');
