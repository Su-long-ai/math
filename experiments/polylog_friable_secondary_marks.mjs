// Finite checks for coherent secondary native marks and two bare addresses.
import assert from 'node:assert/strict';
const primes=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61];
function sf(n){if(n<1)return false;for(const p of primes)if(n%p===0){n/=p;if(n%p===0)return false;}return n===1;}
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a);}
const mod=(a,m)=>((a%m)+m)%m;
function add(m,k,v){if(!m.has(k))m.set(k,[]);m.get(k).push(v);}
let seed=723839;
const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;};
let bare=0,coherent=0,nontrivial=0,short=0,line=0,quartets=0,classChecks=0;
const T=2550;
const stock=Array.from({length:T},(_,i)=>i+1).filter(sf);
for(const [C,D] of [[5,7],[3,11],[2,13],[7,11]])for(let j=1;j<=5;j++){
 const h=C*D*j;
 const X=stock.filter(x=>x%C===0&&x%D&&sf(x-h)),Y=stock.filter(y=>y%D===0&&y%C&&sf(y-h));
 const bg=stock.filter(w=>w%C&&w%D),bgSet=new Set(bg);
 for(let rep=0;rep<27;rep++){
  const X0=X[rnd()%X.length],Y0=Y[rnd()%Y.length],b=X0-Y0;
  const all=bg.filter(W=>bgSet.has(W-b));
  if(all.length<3)continue;
  const selectors=new Map(),selShort=new Map(),keep=new Set();
  for(const W of all){
   const V=W-b;
   const E=primes.find(p=>W%p===0&&h%p!==0&&b%p!==0)??1;
   const F=primes.find(p=>V%p===0&&h%p!==0&&b%p!==0)??1;
   assert.equal(gcd(E,F),1);
   assert.equal(gcd(h,E*F),1);assert.equal(gcd(b,E*F),1);
   add(selectors,[E,F].join(':'),W);
   add(selShort,[E,F,Math.floor(W/160)].join(':'),W);
   keep.add(W);
  }
  for(const [A,B] of [[selectors,false],[selShort,true]]){
   const tuples=[...A.values()].reduce((s,w)=>s+w.length*(w.length-1),0);
   assert(tuples+1e-9>=keep.size**2/A.size-keep.size);
   classChecks++;
   for(const [p,ws] of A){
    const [E,F]=p.split(':').map(Number);
    for(const W of ws) for(const W2 of ws) if(W!==W2){
     const V=W-b,V2=W2-b,t=W-W2,S=h-t;
     assert(W%E===0&&W2%E===0&&V%F===0&&V2%F===0);
     assert.equal(t% (E*F),0);
     assert.equal(mod(h-S,E*F),0);
     const LX=h*W-t*X0,LY=h*V-t*Y0;
     assert.equal(LX,X0*W2-(X0-h)*W);
     assert.equal(LY,Y0*V2-(Y0-h)*V);
     assert.equal(LX%(C*E),0);assert.equal(LY%(D*F),0);
     assert.equal(LX-LY,S*b);
     assert.notEqual(W,X0);
     assert.equal((LX-S*X0)/(W-X0),h);
     assert.equal((LX-S*W)/(W-X0),t);
     const nx=(X0/C)*(W2/E)-((X0-h)/C)*(W/E);
     assert.equal(LX/(C*E),nx);
     if(S!==0&&LX!==0&&LY!==0){
      assert.equal(mod(LX-LY,E*F),mod(h*b,E*F));
      line++;
     }
     if(B){assert(Math.abs(t)<160);short++;}
     coherent++;
     if(E>1&&F>1)nontrivial++;
    }
   }
  }
  for(const w of all)for(const z of all.slice(0,3))if(z!==w){
   const t=w-z,S=h-t,L=h*w-t*X0,M=h*(w-b)-t*(Y0);
   assert.equal(L-M,S*b);
   if(S&&L&&M){assert.equal((L-M)/b,S);assert.equal(h*(w-X0),L-S*X0);bare++;}
   quartets++;
  }
 }
}
assert(coherent>0&&nontrivial>0&&short>0&&bare>0);
console.log(JSON.stringify({bare,coherent,nontrivial,short,line,quartets,classChecks}));
