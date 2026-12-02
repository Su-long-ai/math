// One genuine marked 2x2 with full rank four in Q*/Q*², not just a character table.
'use strict';
const f=x=>x*x*x+x,mod=(x,p)=>(x%p+p)%p;
const c=[13,18],front=[[17,55,58,877],[21,3,29,293]],rear=[[50,59,49,1523],[67,70,43,6679]],S=33670,L=37310;
const roots=[...c,...front.flatMap(t=>t.slice(0,3)),...rear.flatMap(t=>t.slice(0,3))],good=(x,m)=>{if(!x)throw Error(m)};
good(new Set(roots).size===14,'shore privacy');
let tags=[],cs=f(c[0])-f(c[1]);good(cs===S-L,'literal fixed c');
function sf(n){let a=[];if(n<0)a.push(-1);let u=Math.abs(n);for(let p=2;p*p<=u;p++)if(u%p===0){let e=0;while(u%p===0){u/=p;e^=1}if(e)a.push(p)}if(u>1)a.push(u);return a}
function prime(n){for(let j=2;j*j<=n;j++)if(n%j===0)return false;return n>1}
for(const [x1,x2,y,q] of front)for(const [z,v,w,p] of rear){
 const a=f(x1)-f(x2),E=f(y),Z=f(z),b=Z-E,d=f(v)-f(w),t=a-b,u=a-cs;
 good(a+E===S&&Z-d===L&&a-b===cs-d&&a-cs===b-d,'true eight-slot scalar record');
 good(t!==0&&u!==0&&t%p===0&&u%q===0&&u%p!==0&&t%q!==0&&prime(p)&&prime(q),'two perpendicular genuine prime marks');
 const den=BigInt(a)*BigInt(d),num=BigInt(b)*BigInt(cs);
 good(num-den===BigInt(E-L)*BigInt(Z-S),'exact rank-one identity for R-1');
 for(const ell of [p,q]){good([a,b,cs,d].every(s=>mod(s,ell)!==0),'good rows');good((num-den)%BigInt(ell)===0n,'R splits at its two actual marks');let own=[...c,x1,x2,y,z,v,w];for(let h of [f,x=>3*x*x+1]){let vals=roots.map(x=>mod(h(x),ell));for(let x of own){let s=mod(h(x),ell);good(s!==0&&vals.filter(v=>v===s).length===1,'globally clean on the original common support')}}}
 tags.push([b,cs,a,d].flatMap(sf))
}
let piv=[];for(let mask=1;mask<16;mask++){let bits=new Set();for(let i=0;i<4;i++)if((mask>>i)&1)for(let p of tags[i])bits.has(p)?bits.delete(p):bits.add(p);good(bits.size>0,'none of the 15 cross-ratio products is square');piv.push(bits.size)}
// Virtual discriminant union: equal poles for different fronts require two affine factors.
for(let E of [f(29),f(58)])for(let lam=0;lam<10;lam++){let h=4*E-lam*lam*(S-E);good(h!==4*S&&4*E-h===lam*lam*(S-E),'eta=E-lambda²(S-E)/4 simple, never S')}
console.log(JSON.stringify({sameCell:[S,L],q:front.map(t=>t[3]),p:rear.map(t=>t[3]),originalRectangles:4,rootCount:roots.length,independentBits:4,nonemptyProducts:piv.length}));