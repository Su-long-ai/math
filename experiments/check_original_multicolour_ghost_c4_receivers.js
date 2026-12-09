/* Regressions for true multicolour native ghost C4 codegree receipts. Run with Node. */
const assert=(m,x)=>{if(!m)throw Error(x);};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function md(a,p){return ((a%p)+p)%p;}
class Q{
 constructor(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b!==0n,'zero denominator');let d=gcd(a,b);if(b<0n)d=-d;this.a=a/d;this.b=b/d;}
 a0(y){y=q(y);return new Q(this.a*y.b+y.a*this.b,this.b*y.b);}
 s0(y){y=q(y);return this.a0(new Q(-y.a,y.b));}
 m0(y){y=q(y);return new Q(this.a*y.a,this.b*y.b);}
 d0(y){y=q(y);return new Q(this.a*y.b,this.b*y.a);}
 eq(y){y=q(y);return this.a===y.a&&this.b===y.b;}
 out(){return this.a+'/'+this.b;}
}
const q=x=>x instanceof Q?x:new Q(x);
const f=x=>x*x*x, GG=R=>f(R[0])-f(R[1]), CC=R=>GG(R)-f(R[2])+f(R[3]);
const signed=(R,p)=>{for(const k of [x=>x,f]){let r=R.flat().flatMap(x=>[md(k(x),p),md(-k(x),p)]);assert(new Set(r).size===r.length&&!r.includes(0n),'signed private alphabet');}};
function phase(E,F,p){
 const [a,y,A,Y]=E,[b,v,B,V]=F,j=a-y,r=A-Y,k=b-v,s=B-V;
 const t=GG(E)-GG(F),C=CC(E);assert(C===CC(F)&&t&&t%p===0n,'true native marked lag');
 assert([C,GG(E),GG(E)-C,j-r,k-s,j*k-r*s,a-b-A+B,y-v-Y+V,f(a)-f(A)-f(b)+f(B),(a-b)*(y-v)-(A-B)*(Y-V)].every(z=>md(z,p)!==0n),'regular literal H,I');
 const sg=[...E,...F].map((u,i)=>f(u)*(i%2?-1n:1n)*(i<4?1n:-1n));
 assert(sg.every(z=>z%p!==0n),'live ghost denominators');
 return {t,sg,V:sg.map(a=>new Q(a-t,a))};
}
function fixture(raw,p,q0,type,C0){
 const R=raw.map(r=>r.map(BigInt));p=BigInt(p);q0=BigInt(q0);signed(R,p);signed(R,q0);
 const [E,Ep,F,Fp]=R,C=CC(E),h=GG(F),x=GG(Fp)-h,y=GG(Ep)-GG(E);
 assert(C===BigInt(C0),'claimed exact level');
 const e=[phase(E,F,p),phase(E,Fp,type==='adjacent'?p:q0),phase(Ep,F,q0),phase(Ep,Fp,type==='opposite'?p:q0)];
 const [t,_,__,s]=e.map(z=>z.t);
 assert(t+s===e[1].t+e[2].t,'true lag zero sum');
 return {R,C,h,x,y,t,s,e};
}
const a=fixture([[61,52,47,26],[43,13,44,20],[129,42,131,56],[58,15,99,92]],347,53,'three',126);
function tripleCase(a){
 const {C,h,x,t,e}=a,[a0,b0,c0,d0]=e;
 const K=d0.V.map((u,i)=>u.d0(b0.V[i]).d0(c0.V[i]));
 let m=[];
 const r=GG(a.R[1])-h;
 for(let i=0;i<4;i++){
    const A=a0.sg[i];
    const gamma=q(A-t).s0(q(A).d0(K[i]));
    m.push(q(A).d0(K[i]).m0(x).d0(q(x).a0(gamma)));
    assert(m[i].a0(r).eq(d0.sg[i]),'actual 3+1 source reverse price');
 }
 assert(m[0].a0(m[1]).s0(m[2]).s0(m[3]).eq(C),'actual 3+1 rational equation');
 assert(K.some(z=>!z.eq(1n)),'three-edge word nonprincipal');
 assert(t%53n===0n,'singleton anchor also truly divisible by triple prime');
 return {t:String(t),s:String(a.s),x:String(x),K:K.slice(0,4).map(z=>z.out())};
}
const b=fixture([[24,10,9,2],[8,3,43,45],[303,12,319,167],[330,201,610,584]],1112143,20483,'adjacent',12103);
function adjacentTie(b){
 const {C,x,y,e}=b,[T,Tp,S,Sp]=e,t=T.t,s=S.t,ell=q(t).d0(s);
 assert(x===0n&&y!==0n,'one exact target score tie');
 const V=[],W=[],Bp=[],B=[];
 for(let i=4;i<8;i++){
   const r=T.V[i].d0(Tp.V[i]), u=S.V[i].d0(Sp.V[i]);
   const v=r.s0(1n).d0(u.s0(1n)),w=q(1n).d0(r).s0(1n).d0(q(1n).d0(u).s0(1n));
   assert(!v.eq(1n)&&!w.eq(1n),'all simple finite poles');
   const aa=v.s0(1n).d0(v.s0(ell)),bb=w.s0(1n).d0(w.s0(ell));
   assert(aa.m0(t).eq(Tp.sg[i])&&bb.m0(t).eq(T.sg[i]),'actual tied wedge readout');
   V.push(v.out());W.push(w.out());B.push(bb);Bp.push(aa);
 }
 assert(JSON.stringify(V.slice(0,2).sort())!==JSON.stringify(W.slice(0,2).sort()),'upper pole identity is impossible');
 assert(B[0].a0(B[1]).s0(B[2]).s0(B[3]).m0(t).eq(-C),'recover actual scale from C');
 return {t:String(t),s:String(s),lambda:ell.out()};
}
const d=fixture([[143,323,131,303],[226,127,473,450],[418,500,283,411],[258,368,160,316]],53,47,'opposite',-5204024);
function opposite(d){
 const {C,x,y,t,s,e}=d,[e0,e1,e2,e3]=e;
 assert(x!==0n&&y!==0n,'true opposite non-ties');
 for(let i=0;i<4;i++){
  const K=e0.V[i].m0(e3.V[i]),L=e1.V[i].m0(e2.V[i]),D=K.s0(L);
  const A=e0.sg[i],Ap=e3.sg[i],z=D.m0(A*Ap);
  assert(z.eq(x*(A-Ap+y))&&z.b===1n&&z.a%x===0n&&z.a!==0n,'exact nonzero actual divisor');
  const a=q(A-t).m0(q(x).s0(q(s).m0(D)).m0(A).a0(x*(y-s))).s0(K.m0(x*A*(A+y)));
  assert(a.eq(0n)&&-t*x*(x-t)!==0n,'actual opposite uniform quadratic');
 }
 return {t:String(t),s:String(s),x:String(x),y:String(y)};
}
console.log(JSON.stringify({threeOne:tripleCase(a),adjacentTie:adjacentTie(b),oppositeTwoTwo:opposite(d)}));
