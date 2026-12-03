
"use strict";
// Run: node experiments/check_support_anchored_nonzero_crt_cycle.js
const p=101n,q=107n,P=p*q;
const mod=(a,m)=>(a%m+m)%m;
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const assert=(v,s)=>{if(!v)throw Error(s);};
const inv=(a,m)=>{for(let u=1n;u<m;u++)if(mod(a*u,m)===1n)return u;throw Error("nonunit");};
const crt=(a,b)=>a+p*mod((b-a)*inv(p,q),q);
function frac(a,b=1n) {assert(b,"zero denominator"); const g=gcd(a,b)*(b<0n?-1n:1n);return [a/g,b/g];}
const add=([a,b],[c,d])=>frac(a*d+b*c,b*d), neg=([a,b])=>[-a,b];
const sub=(a,b)=>add(a,neg(b)), mul=([a,b],[c,d])=>frac(a*c,b*d);
const div=([a,b],[c,d])=>frac(a*d,b*c), sq=a=>mul(a,a);
const eq=([a,b],[c,d])=>a===c&&b===d;
const residue=([a,b],m)=>mod(a*inv(mod(b,m),m),m);
const n2=frac(2n);
const f=(x)=>mul(x,mul(x,x)), S=([x,y])=>add(f(x),f(y));
const mid=(x,y)=>div(add(x,y),n2), half=(x,y)=>div(sub(x,y),n2);
// Independent finite-field charts: each line keeps the six anchor/core residues
// [a,b,x1,x2,y1,y2]; the four slopes are in 11,12,21,22 edge order.
const baseP=[39n,21n,54n,46n,56n,48n], baseQ=[38n,92n,95n,17n,71n,84n];
const sp=[46n,42n,73n,98n],sq2=[5n,17n,19n,56n];
const [a,b,x1,x2,y1,y2]=baseP.map((r,i)=>frac(crt(r,baseQ[i])));
const anchor=[a,b], interiors=[[x1,y1],[x1,y2],[x2,y1],[x2,y2]];
const v=mid(a,b),e=half(a,b),s0=S(anchor);
function make(i,extra=0n) {
 const [x,y]=interiors[i], u=mid(x,y),g=half(x,y);
 const L=div(sub(sq(g),sq(e)),add(u,v)), m1=neg(add(u,L)),m2=sub(v,L);
 for(const M of [p,q])assert(residue(m1,M)&&residue(m2,M)&&residue(sub(mul(m1,sq(e)),mul(m2,sq(g))),M),"conic units");
 const tangent=div(mul(m2,g),mul(m1,e));
 const den=P*10n+1n, want=crt(sp[i],sq2[i]);
 const floor=tangent[0]*den/tangent[1];
 const s=frac(floor+mod(want-floor,P)+extra*P,den);
 assert(residue(s,p)===sp[i]&&residue(s,q)===sq2[i],"secant residues");
 const zz=div(mul(n2,sub(mul(m2,g),mul(mul(m1,e),s))),sub(mul(m1,sq(s)),m2));
 const U=add(g,zz),V=add(e,mul(s,zz)),r=div(sub(sq(U),sq(g)),m1);
 assert(eq(sub(sq(V),sq(e)),mul(m2,r)),"exact conic");
 const row=[add(add(u,r),U),sub(add(u,r),U)],col=[add(sub(v,r),V),sub(sub(v,r),V)];
 assert([...row,...col].every(z=>z[0]>0n),"positive lifts");
 const I=S(interiors[i]), A=S(row),B=S(col);
 assert(eq(add(A,B),add(I,s0)),"exact original four-pair rectangle");
 for(const z of [p,q]) {
   assert(residue(A,z)===(z===p?residue(I,z):residue(s0,z)),"row-arm CRT cell");
   assert(residue(B,z)===(z===p?residue(s0,z):residue(I,z)),"column-arm CRT cell");
 }
 return [row,col];
}
const arms=interiors.map((_,i)=>make(i));
const alternating=(xs)=>add(sub(xs[0],xs[1]),sub(xs[3],xs[2]));
while(eq(alternating(arms.map(x=>S(x[0]))),frac(0n))) {
 let hit=false;
 for(let j=1n;j<=30n;j++) {
   arms[0]=make(0,j);
   if(!eq(alternating(arms.map(x=>S(x[0]))),frac(0n))){hit=true;break;}
 }
 assert(hit,"nonzero variation");
}

/* Move off the ordinary diagonals at both primes without changing either
 * of the target arm scores modulo either prime. Two explicit secants. */
const Dbase=[12n,1n,-9n,-10n].map(z=>frac(z));
const perms=[[1,2,3,0],[0,1,3,2],[0,3,1,2],[1,0,2,3]];
const wp=[92n,86n,35n,19n], wq=[42n,69n,99n,101n];
function sum(xs){return xs.reduce(add,frac(0n));}
function dot(xs,ys){return sum(xs.map((x,i)=>mul(x,ys[i])));}
function involute(zz,K){
 const den=dot(zz,K.map(sq));
 for(const m of [p,q])assert(residue(den,m),"involution denominator unit");
 const t=neg(div(dot(zz.map(sq),K),den));
 return zz.map((z,i)=>add(z,mul(t,K[i])));
}
for(let i=0;i<4;i++){
 const Wden=P*10n**3n+1n, wcrt=crt(wp[i],wq[i]);
 const Wtarget=-1730062036858501n*Wden/10n**15n;
 const w=frac(Wtarget+mod(wcrt-Wtarget,P),Wden);
 const rawdir=[frac(1n),sub(frac(-144n),mul(frac(81n),w)),w,frac(0n)];
 const D=perms[i].map(j=>Dbase[j]), direction=perms[i].map(j=>rawdir[j]);
 assert(eq(dot(D.map(sq),direction),frac(0n)),"direction tangent at infinity");
 const ell=div(mul(frac(-3n),dot(D,direction.map(sq))),sum(direction.map(f)));
 const E=D.map((x,i)=>add(x,mul(ell,direction[i])));
 assert(eq(sum(D.map(f)),frac(0n))&&eq(sum(E.map(f)),frac(0n)),"both infinity points lie on Fermat cubic");
 const old=arms[i].flat(), move=involute(involute(old,D),E);
 assert(move.every(z=>z[0]>0n),"positive after secant composition");
 assert(eq(sum(old.map(f)),sum(move.map(f))),"secant composition preserves literal cubic level");
 const row=move.slice(0,2),col=move.slice(2);
 for(const m of [p,q]) {
  assert(residue(sum(old),m)!==residue(sum(move),m),"ordinary off-diagonal in both fields");
  assert(residue(S(row),m)===residue(S(arms[i][0]),m)&&residue(S(col),m)===residue(S(arms[i][1]),m),"preserves exact pair-score cells at both primes");
 }
 arms[i]=[row,col];
}

const rationalRoots=[...anchor,x1,x2,y1,y2,...arms.flat(2)];
const scale=rationalRoots.reduce((u,[a,b])=>u*b/gcd(u,b),1n);
assert(gcd(scale,P)===1n,"scale prime-to-both");
const Z=([a,b])=>a*(scale/b), roots=rationalRoots.map(Z);
assert(roots.length===22&&new Set(roots).size===22&&roots.every(x=>x>0n),"22 positive roots");
for(const m of [p,q]) {
 const pm=roots.flatMap(x=>[mod(x,m),mod(-x,m)]);
 const spm=pm.map(x=>mod(x**3n,m));
 assert(new Set(pm).size===44&&new Set(spm).size===44,"global raw and score +/- injection");
}
const SI=([a,b])=>a**3n+b**3n, cell=(x,y)=>[mod(x,p),mod(y,q)].join(",");
const aS=SI(anchor.map(Z));
const interiorS=interiors.map(x=>SI(x.map(Z)));
for(const m of [p,q])assert(new Set([aS,...interiorS].map(x=>mod(x,m))).size===5,"doubly rainbow");
const prs=[anchor,...interiors,...arms.flat()];
assert(new Set(prs.map(x=>{const v=SI(x.map(Z));return cell(v,v);})).size===13,"all selected CRT cells distinct");
let vv=0n,ww=0n;
for(let i=0;i<4;i++){
 const t=interiorS[i],A=SI(arms[i][0].map(Z)),B=SI(arms[i][1].map(Z));
 assert(aS+t===A+B,"literal integer carry identity");
 for(const m of [p,q])assert(residue(sub(sum([...anchor,...interiors[i]]),sum(arms[i].flat())),m),"an actual strict rectangle survives ordinary-diagonal trims");
 assert((t-A)%p===0n && (t-B)%q===0n && (t-A)%q!==0n && (t-B)%p!==0n,"two nonzero native marks");
 const eps=i===0||i===3?1n:-1n; vv+=eps*A;ww+=eps*B;
}
assert(vv===-ww&&vv!==0n&&vv%P===0n,"nonzero exact cycle voltage");
console.log(JSON.stringify({p:String(p),q:String(q),rawRoots:roots.length,occupiedCells:13,ordinaryOffDiagonalAtBothPrimes:4,scaleDigits:String(scale).length,negativeVoltage:vv<0n,voltageDigits:String(vv<0n?-vv:vv).length,quotientLow12:String(mod(vv/P,10n**12n))}));
