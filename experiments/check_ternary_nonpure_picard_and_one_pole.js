/* Exact arithmetic checks; node experiments/check_ternary_nonpure_picard_and_one_pole.js */
"use strict";
function check(ok, msg) { if (!ok) throw Error(msg); }
function add(...polys) {
  const r = Array(Math.max(...polys.map(p => p.length))).fill(0n);
  for (const p of polys) for (let k=0;k<p.length;k++) r[k]+=p[k];
  return r;
}
function mul(a,b) {
  const r=Array(a.length+b.length-1).fill(0n);
  for(let i=0;i<a.length;i++) for(let j=0;j<b.length;j++) r[i+j]+=a[i]*b[j];
  return r;
}
const scale=(p,k)=>p.map(x=>x*k), sq=p=>mul(p,p), cube=p=>mul(sq(p),p);
const d=[1n,-1n,1n], n=[0n,3n,6n,3n];
const left=scale(mul([4n,0n,0n,1n],sq([1n,3n,-3n,1n])),27n);
const right=add(mul(n,sq(add(n,scale(d,-18n)))),scale(cube(d),108n));
check(left.every((x,i)=>x===right[i])&&left.length===right.length,"w resolvent polynomial");

const evalF=(x,k)=>x*x*x+k*x;
for (const [k,z0] of [[0n,0n],[-3n,-1n],[-12n,-2n],[-27n,-3n]]) {
  let samples=0;
  for(let a=-24n;a<=24n;a+=2n) if(a!==0n)
    for(let m=-9n;m<=9n;m++) if(m!==0n) {
      const z=-2n*z0-3n*a*m*m, b=2n*m*(z-z0);
      const x=6n, y1=(a+b)/2n, y2=(a-b)/2n;
      const gam=evalF(z0,k), K=a*a*a/4n+k*a+gam, C=evalF(x,k)-K;
      check(3n*a*b*b===4n*(gam-evalF(z,k)),"one-pole divisor");
      check(evalF(y1,k)+evalF(y2,k)+evalF(z,k)===K,"actual signed sum");
      if(C!==0n && y1*y2*z!==0n && new Set([x,y1,y2,z].map(u=>(u<0n?-u:u).toString())).size===4)
        samples++;
    }
  check(samples>100,"eight-slot type has genuinely distinct physical roots");
}
for(const [k,z0,x,a,m,C] of [[0n,0n,6n,-2n,2n,218n],[-3n,-1n,6n,-2n,2n,192n]]) {
  const z=-2n*z0-3n*a*m*m, b=2n*m*(z-z0);
  const roots=[(a+b)/2n,(a-b)/2n,z];
  check(evalF(x,k)-roots.reduce((v,t)=>v+evalF(t,k),0n)===C,"specified true four-root score");
}

const primes=[13,17,19,23,31,37,43,61,73,97,109,127,151];
let checked=0, full=0, goodEll=0;
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
for(const p of primes) {
  const mod=x=>((x%p)+p)%p;
  const inv=Array(p).fill(0);
  for(let a=1;a<p;a++) for(let b=1;b<p;b++) if(mod(a*b)===1) {inv[a]=b;break;}
  const div=(a,b)=>{check(mod(b)!==0,"divide by zero");return mod(mod(a)*inv[mod(b)]);};
  const pow3=x=>mod(mod(x*x)*x);
  for(const k0 of [-3,-1,1,2,7]) {
    const k=mod(k0); if(!k) continue;
    const groups=new Map();
    for(let A=1;A<p;A++) for(let B=1;B<p;B++) {
      if(mod(pow3(A)+pow3(B)+1)!==0) continue;
      const s=mod(A+B+1),u=mod(A+B),v=mod(A*B),den=mod(u*u-u+1);
      check(s&&u&&den,"nonflex direction denominator");
      const w=div(pow3(s),v);
      for(let l=0;l<p;l++) {
        if(mod(l*l)!==div(k*u,den)) continue;
        const b1=mod(-B*B*l), b2=mod(A*A*l);
        const K=mod(pow3(b1)+pow3(b2)+k*(b1+b2));
        if(K===0||mod(27*K*K+4*pow3(k))===0||mod(3*K*K+4*pow3(k))===0) continue;
        check(K===div(k*l%p*(A-B)%p*(pow3(u-1)+2),3*den),"line constant");
        for(let j=0;j<4;j++){
          const a1=mod(A*j+b1),a2=mod(B*j+b2);
          check(mod(pow3(a1)+pow3(a2)+pow3(j)+k*(a1+a2+j))===K,"physical line");
        }
        check(mod(w*mod((w-18)*(w-18))+108+div(729*K*K,pow3(k)))===0,"line w root");
        const coords=[div(A,s),div(B,s),div(1,s)], iw=inv[w];
        check(new Set(coords).size===3,"direction separable");
        for(const a of coords)check(mod(pow3(a)-a*a+mod(inv[3]+iw)*a-iw)===0,"coordinate cubic");
        check(mod(sqDisc(coords,mod))===div(27*K*K,mod(pow3(k)*pow3(w))),"exact direction discriminant");
        const id=K+":"+w;
        if(!groups.has(id))groups.set(id,new Set());
        check(!groups.get(id).has(coords.join(",")),"one line per direction");
        groups.get(id).add(coords.join(","));
        const X=mod(-k*w),Y=mod(27*K);
        check(mod(Y*Y-X*mod((X+18*k)*(X+18*k))+108*pow3(k))===0,"exceptional elliptic");
        checked++;goodEll++;
      }
    }
    const levels=new Map();
    for(const [id,group] of groups) {
      check(group.size===6,"split group is one regular S3 orbit");
      const u=Array.from(group)[0].split(",");
      for(const tau of perms) check(group.has(tau.map(i=>u[i]).join(",")),"permutation closure");
      const K=id.split(":")[0];
      levels.set(K,(levels.get(K)||0)+group.size);
    }
    for(const n of levels.values()) {check(n<=18&&n%6===0,"residual line count");if(n===18)full++;}
  }
}
function sqDisc(a,mod) {
  const m=mod(mod((a[0]-a[1])*(a[0]-a[2]))*(a[1]-a[2]));
  return mod(m*m);
}
check(checked>=100&&full>=1,"actual residual lines, including a full split case");
const centered=[[1,-1,0],[-1,1,0],[0,0,0]];
for(let i=0;i<3;i++) for(let j=0;j<3;j++) {
  let got=0;
  for(let r=0;r<3;r++) for(let s=0;s<3;s++)
    got+=centered[r][s]*(i===r&&j===s?-1:i===r||j===s?1:0);
  check(got===-3*centered[i][j],"rook form on centered coefficients");
}
console.log("PASS: exact one-pole divisor fixtures, " + checked +
            " residual lines, " + full + " full split levels, " + goodEll + " elliptic checks.");
