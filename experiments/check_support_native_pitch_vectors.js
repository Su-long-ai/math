/* Node.js: node experiments/check_support_native_pitch_vectors.js */
'use strict';
function test(ok, msg){if(!ok) throw new Error(msg);}
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){[x,y]=[y,x%y];}return x;}
function cubic(a,b,c,d,M,p) {
  const P=x=>a*x*x*x+b*x*x+c*x+d;
  const kap=12n*a*c-4n*b*b, mm=x=>((x%p)+p)%p;
  const buckets=new Map();
  for(let x=1n;x<=M;x++) for(let w=1n;w<=M;w++) if(x!==w){
    const s=P(x)+P(w), C=mm(s);
    const row=buckets.get(C)||[]; row.push([x,w,s]);buckets.set(C,row);
  }
  let exact=0, sing=0, fullAlt=0;
  const smallDiv=new Map(), sample=new Map();
  for(const [C,row] of buckets) for(const [x,w,T] of row) for(const [y,z,V] of row) {
    if(T===V||new Set([x,w,y,z]).size<4) continue;
    const h=y-x,k=z-w,theta=V-T;
    const X=6n*a*x+3n*a*h+2n*b, Y=6n*a*w+3n*a*k+2n*b;
    const N=12n*a*theta-kap*(h+k)-3n*a*a*(h*h*h+k*k*k);
    test(mm(theta)===0n && h*X*X+k*Y*Y===N,'exact norm reduction');
    const g=gcd(h,k); test(theta%g===0n,'true primitive displacement index');
    const key=[theta,h/g,k/g].join(',');
    const old=smallDiv.get(key)||new Set();old.add(g);smallDiv.set(key,old);
    if(!N) {
      sing++;
      const s=h+k; test(s!==0n&&12n*a*theta%s===0n,'singular sum divides t');
      const back=(kap+3n*a*a*s*s-12n*a*theta/s)/(9n*a*a);
      test(back===h*k,'singular product recovery');
    } else { exact++; }
    const oldCell=sample.get(theta)||new Map(), list=oldCell.get(C)||[];
    if(list.length<300) list.push({roots:[x,w,y,z],h,k,N});
    oldCell.set(C,list);sample.set(theta,oldCell);
  }
  // Find four records, two in each distinct plane, pairwise root-private,
  // with different primitive pitch directions at their same exact level.
  outer: for(const cells of sample.values()) {
    const cc=[...cells.values()].filter(u=>u.length>=2);
    for(let i=0;i<cc.length;i++) for(let j=i+1;j<cc.length;j++) {
      const a0=cc[i], a1=cc[j], got=[], used=new Set(), dir=new Set(), raw=new Set(),sc=new Set();
      const canon=x=>{const u=mm(x); return u > p-u ? p-u : u;};
      const clean=(roots, f, seen)=>{ const z=roots.map(f);return new Set(z).size===4 && z.every(x=>!seen.has(x));};
      for(const v of [a0,a1,a0,a1]) {
        const e=v.find(r=>r.N!==0n && r.roots.every(x=>!used.has(x)) &&
          !dir.has([r.h/gcd(r.h,r.k),r.k/gcd(r.h,r.k)].join(',')) &&
          (p<37n || (clean(r.roots,canon,raw)&&clean(r.roots,x=>canon(P(x)),sc))));;
        if(!e) break;
        got.push(e);for(const x of e.roots){used.add(x);raw.add(canon(x));sc.add(canon(P(x)));}
        dir.add([e.h/gcd(e.h,e.k),e.k/gcd(e.h,e.k)].join(','));
      }
      if(got.length===4){fullAlt=4;break outer;}
    }
  }
  test(exact>500,'nontrivial exact norm corpus');
  test(fullAlt===4,'two actual root-private fans at the same time');
  return {p:p.toString(),M:M.toString(),exact,sing,fullAlt};
}
const pure=cubic(1n,0n,0n,0n,38n,7n);
const other=cubic(2n,-1n,4n,2n,36n,11n);
const cleanPure=cubic(1n,0n,0n,0n,62n,53n);
// Nonzero singular theta=-1008 and h,k=(4,-16):
// Y = X/2 and all four true roots can be distinct.
let line=0;for(let x=24n;x<112n;x+=2n) {
  const w=x/2n+9n, y=x+4n, z=w-16n;
  if(new Set([x,w,y,z]).size<4) continue;
  const t=y*y*y+z*z*z-x*x*x-w*w*w;
  test(t===-1008n,'genuine variable singular line');line++;
}
test(line>30,'not just a singular point');
console.log(JSON.stringify({pure,other,cleanPure,singularLineRecords:line}));