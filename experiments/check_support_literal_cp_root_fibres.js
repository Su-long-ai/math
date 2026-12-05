"use strict";
const assert=(b,m)=>{if(!b)throw Error(m)};
const B=BigInt, abs=x=>x<0n?-x:x, gcd=(x,y)=>{x=abs(x);y=abs(y);while(y){[x,y]=[y,x%y]}return x};
const r=(x,y=1n)=>{if(y<0n){x=-x;y=-y;}const g=gcd(x,y);if(!y)throw Error("no denominator");return [x/g,y/g]};
const add=(x,y)=>r(x[0]*y[1]+x[1]*y[0],x[1]*y[1]), sub=(x,y)=>add(x,[-y[0],y[1]]), mul=(x,y)=>r(x[0]*y[0],x[1]*y[1]), div=(x,y)=>mul(x,[y[1],y[0]]), eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const f=(x,k)=>x*x*x+k*x, Q=(x,y,k)=>x*x+x*y+y*y+k, fr=(x,k)=>add(mul(mul(x,x),x),mul(r(k),x));
const sq=s=>mul(s,s);
function forms(b,c,d,k){
 const G=Q(c,d,k), H=Q(d,b,k), j=c-d,h=d-b;
 return [[f(c,k),-k,0n,-1n],[-b*G-j*(b*b+k),G-j*b,-j],[c*H-h*(c*c+k),-H-h*c,-h]];
}
const v=(P,x)=>P.reduceRight((s,u)=>add(mul(s,x),r(u)),r(0n));
const sqrt=x=>{if(x<0n)return -1n;if(!x)return 0n;let a=1n<<B(Math.ceil(x.toString(2).length/2));while(true){let b=(a+x/a)>>1n;if(b>=a)return a;a=b;}};
const ratRoots=P=>{const [c,b,a]=P;let d=b*b-4n*a*c,t=sqrt(d);return t<0n||t*t!==d?[]:(t===0n?[r(-b,2n*a)]:[r(-b-t,2n*a),r(-b+t,2n*a)]);};
function sfSupport(x){
 x=abs(x);const a=[];
 for(let p=2n;p*p<=x;p++)if(x%p===0n){let count=0;while(x%p===0n){x/=p;count++;}if(count&1)a.push(p);}
 if(x>1n)a.push(x);return a;
}
let triples=0,nr=0,dr=0,ids=0,rationalDivisors=0,coefficient=0;
for(const k of [0n,1n,-3n,-7n]){
 for(let b=4n;b<=17n;b++)for(let c=4n;c<=17n;c++)for(let d=4n;d<=17n;d++){
  if(b===c||b===d||c===d)continue;
  const [U,N,D]=forms(b,c,d,k),[V,N2,D2]=forms(c,b,d,k),S=-f(b,k)-f(c,k)+f(d,k);
  assert(N.every((x,i)=>x===-D2[i])&&D.every((x,i)=>x===-N2[i]),"literal transposed N=-D");
  assert(eq(v(N,r(c)),r((d-b)*(2n*c*c+c*(b+d)-b*d+k)))&&
    eq(v(D,r(c)),r(-(d-b)*(3n*c*c+k))),"literal U head zero simultaneous cofactors");
  ids++;
  for(const type of [0,1]){
    const P=type===0?N:D,H=type===0?b:c,gap=type===0?c-d:d-b;
    const s=r(P[1],P[2]), p=r(P[0],P[2]), 
     check=type===0?sub(add(r(2n*H*H+k),mul(r(-1n),mul(s,r(H)))),p):sub(add(r(2n*H*H+k),mul(r(-1n),mul(s,r(H)))),p);
    assert(eq(check,r(0n)),"irrational minpoly head quadratic");
    coefficient++;
    for(const x of ratRoots(P)){
      assert(!v(P,x)[0]&& !eq(x,r(H)),"true rational root");
      const C0=add(fr(x,k),r(S));
      assert(C0[0]!==0n,"exact C0 only erased repeats/reflections/bounded roots");
      const p0=type===0?sub(fr(x,k),r(f(H,k))):sub(r(f(H,k)),fr(x,k));
      const q0=type===0?r(-S-f(H,k)):r(S+f(H,k));
      assert(p0[0]!==0n&&q0[0]!==0n,"nonzero exact paired cubic scores");
      assert(eq(div(q0,p0),sq(div(r(gap),sub(r(H),x)))),"signed physical root norm ratio");
      const scale=x[1]**3n,pv=mul(r(scale),p0),cv=mul(r(scale),C0);
      assert(pv[1]===1n&&cv[1]===1n&&sfSupport(pv[0]).every(l=>cv[0]%l===0n),"all odd factors supported on fixed C");
      rationalDivisors++;
      if(type===0)nr++;else dr++;
    }
  }
  triples++;
 }
}
assert(nr>0&&dr>0,"actual N and D rational-root fixture");
const q0=101n, md=x=>((x%q0)+q0)%q0, pow=(x,h)=>{let s=1n;for(let i=0n;i<h;i++)s=md(s*x);return s};
const pp=u=>{u=u.map(md);while(u.length&&u.at(-1)===0n)u.pop();return u;};
function gp(a,b){a=pp(a);b=pp(b);while(b.length){let q=pow(b.at(-1),q0-2n);while(a.length>=b.length){let d=md(q*a.at(-1)),i=a.length-b.length;for(let j=0;j<b.length;j++)a[i+j]=md(a[i+j]-d*b[j]);a=pp(a);} [a,b]=[b,a]}return a.length-1;}
let [U,N,D]=forms(1n,2n,3n,0n), V=forms(2n,1n,3n,0n)[0], L=[U,V,N,D], res=0;
for(let i=0;i<L.length;i++){
 assert(gp(L[i],L[i].slice(1).map((u,j)=>u*B(j+1)))===0,"same fixture squarefree");
 for(let j=0;j<i;j++){assert(gp(L[i],L[j])===0,"four primitive supports pairwise disjoint");res++;}
}
const buried=forms(4n,7n,4n,0n)[1];
assert(!v(buried,r(7n))[0]&&-f(4n,0n)-f(7n,0n)+f(4n,0n)+f(7n,0n)===0n,"erased repeat really can have C0");
console.log(JSON.stringify({triples,nr,dr,ids,rationalDivisors,coefficient,res}));

