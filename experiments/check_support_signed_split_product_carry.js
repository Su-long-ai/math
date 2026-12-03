/* True signed A01 raw difference counts with exact and reduced products.
   Node.js: node experiments/check_support_signed_split_product_carry.js */
'use strict';
function expect(x, msg) { if (!x) throw new Error(msg); }
function sum(m, k, v){m.set(k,(m.get(k)||0n)+v);}
const abs = x => x<0n ? -x : x;
function gcd(a,b){for(;b;[a,b]=[b,a%b]);return a;}
function model(p, n, P, Q, step) {
  const mod = x=>((x%p)+p)%p;
  const A = Array.from({length:n}, (_,j)=> mod(j*step)+1);
  expect(new Set(A).size===n,'injectivity');
  const pairs = new Map(), ng = new Map();
  for (const x of A) for (const y of A) {
    const t = P(x)+P(y), c = mod(t), g = mod(P(x)-P(y));
    const line = pairs.get(c)||[]; line.push([x,y,t,Q(x)+Q(y)]);
    pairs.set(c,line); ng.set(g,1+(ng.get(g)||0));
  }
  let denom=1n; for (const v of ng.values()) {
    const w=BigInt(v); denom=denom*w/gcd(denom,w);
  }
  const states=[];
  for (const [c,list] of pairs) for (const [x,w,t,a] of list)
    for (const [y,z,u,b] of list) if (t!==u && new Set([x,w,y,z]).size===4) {
      const g=mod(P(x)-P(y));
      expect(mod(P(z)-P(w))===g && mod(t-u)===0,'true first-prime state');
      const sg = BigInt(mod(x+2*w+3*y+4*z)%2 ? -1 : 1);
      states.push({c,a,b,weight:sg*denom/BigInt(ng.get(g))});
    }
  const raw = new Map(), exact = new Map(), predicted = new Map(), fans = new Map();
  let totalA=0n, totalB=0n;
  for (const e of states) for (const f of states) {
    const k=(e.a-f.a)*(e.b-f.b), c=mod(k), tau=mod(e.c-f.c);
    if (!c) continue;
    const w=e.weight*f.weight;
    const rawkey=tau+','+c, exactkey=tau+','+k;
    sum(raw,rawkey,w); sum(exact,exactkey,w);
    if (!fans.has(rawkey)) fans.set(rawkey,new Set());
    fans.get(rawkey).add(k);
    totalA+=abs(w);
  }
  for (const [tk,w] of exact) {
    const [tau,k]=tk.split(',').map(Number);
    sum(predicted,tau+','+mod(k),w); totalB+=abs(w);
  }
  expect(totalA>=totalB && raw.size===predicted.size &&
         [...raw].every(([k,w])=>predicted.get(k)===w),'signed lift alias equality');
  let longest = 0; for(const k of fans.values()) longest=Math.max(longest,k.size);
  expect(states.length>5 && longest>3,'nontrivial actual carry');
  const eExact=[...exact.values()].reduce((a,w)=>a+w*w,0n);
  const eRaw=[...raw.values()].reduce((a,w)=>a+w*w,0n);
  expect(eExact>0n && eRaw>0n && eRaw!==eExact,'nontrivial signed energies');
  return {p,n,states:states.length, exactRecords:exact.size, modRecords:raw.size, longest,
          numeratorExact:eExact.toString(),numeratorRaw:eRaw.toString(),weightUnit:denom.toString()};
}
const a=[model(53,13,x=>x*x*x,x=>3*x*x,8),
         model(59,17,x=>2*x*x*x-x*x+3*x,x=>6*x*x-2*x,7)];
for (const x of a) console.log(JSON.stringify(x));