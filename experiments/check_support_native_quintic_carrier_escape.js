'use strict';

function check(b, msg) { if (!b) throw new Error(msg); }
function env(p, k) {
  const m = a => ((a % p) + p) % p;
  function pow(a, n) { let r = 1; for (; n; n >>= 1, a = m(a*a)) if (n&1) r = m(r*a); return r; }
  const inv = a => { check(m(a)!==0,'zero inverse'); return pow(m(a), p-2); };
  const coeff = C => [m(-48*k*k), m(-128*k*k*k-432*C*C)];
  const smooth = C => { const [A,B]=coeff(C); return !!m(C) && !!m(4*A*A*A+27*B*B); };
  const j = C => { const[A,B]=coeff(C); return m(1728*4*A*A*A*inv(4*A*A*A+27*B*B)); };
  const score = (x,w) => x*x*x+w*w*w+k*(x+w);
  function toW(x,w,C) {
    const i = inv(x+w);
    return [m(12*C*i-4*k),m(36*C*(x-w)*i)];
  }
  function fromW(P,C) {
    if (P===null || !m(P[0]+4*k)) return null; const [u,v]=P;
    const s=m(12*C*inv(u+4*k)), d=m(s*v*inv(36*C));
    return [m((s+d)*inv(2)),m((s-d)*inv(2))];
  }
  const Bdy = C => [null,...Array.from({length:p},(_,v)=>v).filter(v=>m(v*v+432*C*C)===0).map(v=>[m(-4*k),v])];
  const neg=P=>P===null?null:[P[0],m(-P[1])];
  function add(P,Q,A) {
    if (P===null) return Q; if (Q===null) return P;
    const [x,y]=P,[X,Y]=Q;
    if(x===X && !m(y+Y)) return null;
    const l=x===X?m((3*x*x+A)*inv(2*y)):m((Y-y)*inv(X-x));
    const a=m(l*l-x-X); return [a,m(l*(x-a)-y)];
  }
  function menu(x,w,C,D) {
    const [A,B]=coeff(C), [AA,BB]=coeff(D), point=toW(x,w,C), out=new Map;
    for(let r=1; r<p; r++) if(m(pow(r,4)*A)===AA && m(pow(r,6)*B)===BB) {
      const alpha=P=>P===null?null:[m(pow(r,2)*P[0]),m(pow(r,3)*P[1])];
      for(const a of Bdy(C)) for(const b of Bdy(D)) {
        const shift=add(b,neg(alpha(a)),AA);
        const V=fromW(add(alpha(point),shift,AA),D);
        if(V) {
          const translate=Q=>add(alpha(Q),shift,AA);
          const shared=Bdy(C).filter(Q=>Bdy(D).some(R=>JSON.stringify(translate(Q))===JSON.stringify(R))).length;
          check(shared>=1,'prescribed shared boundary');
          const rec={V,degree:6-shared,shift,r};
          const key=V.join(',');
          if(!out.has(key))out.set(key,[]);
          out.get(key).push(rec);
        }
      }
    }
    return out;
  }
  return {m, inv, pow, coeff, smooth, j, score, toW, fromW, Bdy, menu};
}

let degreeCases = 0, maps = 0, roundtrips = 0, jTests = 0;
for(const [p,k] of [[31,0],[31,6],[37,0],[37,6],[43,6]]) {
  const e=env(p,k), counts=new Map;
  for(let C=1; C<p; C++) if(e.smooth(C)) {
    const j=e.j(C);
    counts.set(j,(counts.get(j)||0)+1);
    for(let x=0; x<p; x++) for(let w=0; w<p; w++) if(e.m(e.score(x,w))===C) {
      const P=e.toW(x,w,C), [a,b]=P, [A,B]=e.coeff(C);
      check(!e.m(b*b-a*a*a-A*a-B),'Weierstrass equation');
      check(e.fromW(P,C).join(',')===[x,w].join(','),'raw recovery');
      roundtrips++;
    }
    if(k) {check(Array.from({length:p-1},(_,i)=>i+1).filter(D=>e.smooth(D)&&e.j(D)===j).length<=4,'cross-level j list');jTests++;}
    const seed=Array.from({length:p*p},(_,i)=>[Math.floor(i/p),i%p]).find(([x,w])=>x && w && e.m(e.score(x,w))===C);
    if(!seed)continue;
    const [x,w]=seed;
    for(let D=1; D<p; D++) if(e.smooth(D) && e.j(D)===j)
      for(const menu of e.menu(x,w,C,D).values()) for(const r of menu) {
        const [y,z]=r.V;
        check(e.m(e.score(y,z))===D,'actual image score');
        check(r.degree>=3&&r.degree<=5,'degree from union of polar sets');
        if(k===0) {
          check(r.degree===3,'pure H subgroup: no degree 4/5');
          check(!e.m(e.pow(y,3)*e.pow(w,3)-e.pow(z,3)*e.pow(x,3))
             || !e.m(e.pow(y,3)*e.pow(x,3)-e.pow(z,3)*e.pow(w,3)), 'pure monomial directions');
        }
        if(r.degree!==3) degreeCases++;
        maps++;
      }
  }
  if(k) check(Math.max(...counts.values())<=4,'j has uniformly bounded multiplicity');
}

const fixtures=[
  {p:61,k:0,C:4,D:17,h:-2437695,t:-244, rows:[[1,5,44,133],[3,7,81,124]]},
  {p:61,k:6,C:51,D:4,h:-9903913,t:10492, rows:[[1,23,150,187],[2,12,47,214]]},
  {p:73,k:6,C:65,D:65,h:-4750110,t:2864082, rows:[[1,142,91,190],[2,3,93,158]]}
];
for(const a of fixtures) {
  const {p,k,C,D,h,t,rows}=a, e=env(p,k);
  for(const [x,w,y,z] of rows) {
    check(e.score(x,w)-e.score(y,z)===h,'exact shared integer h');
    check(e.m(e.score(x,w))===C && e.m(e.score(y,z))===D,'same literal shore carries');
    const candidates=e.menu(e.m(x),e.m(w),C,D).get([e.m(y),e.m(z)].join(','))||[];
    check(candidates.some(q=>k?q.shift!==null&&q.degree>3:q.degree===3),'canonical actual translation or monomial');
  }
  const s=i=>e.score(rows[i][0],rows[i][1]), S=i=>e.score(rows[i][2],rows[i][3]);
  const raw=rows.flat().map(x=>Math.min(e.m(x),p-e.m(x)));
  const score=rows.flat().map(x=>{const r=e.m(x*x*x+k*x);return Math.min(r,p-r)});
  check(new Set(raw).size===8,'eight true raw residue classes up to sign');
  check(new Set(score).size===8,'eight true individual score residues up to sign');
  check(s(0)-s(1)===t && S(0)-S(1)===t && t!==0 && !e.m(t),'original switched native t');
  if(C!==D)check(!!e.m(h),'distinct score planes, not false p|h');
}
check(degreeCases>100 && maps>1000 && jTests>50,'nonvacuous exhaustive finite tests');
console.log(JSON.stringify({roundtrips,jTests,maps,degreeCases,realExactTranslatedPairs:fixtures.length}));
