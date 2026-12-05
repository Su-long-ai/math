"use strict";
const ok=(v,s)=>{if(!v)throw Error(s);};
const {p,t,a,b,c}={"p":29,"t":11339,"a":[4,7,43,45],"b":[250,229,282,266],"c":[2,165,238,262]},lambda=0,m=x=>(x%p+p)%p;
const inv=a=>{let z=1;a=m(a);ok(a,'native unit');for(let k=p-2;k;k>>=1,a=a*a%p)if(k&1)z=z*a%p;return z;};
const f=x=>m(m(x)**3),Q=(x,y)=>m(m(x)**2+m(x)*m(y)+m(y)**2);
const trim0=a=>{while(a.length&&!a[a.length-1])a.pop();return a;};
const add0=(a,b)=>trim0(Array.from({length:Math.max(a.length,b.length)},(_,i)=>m((a[i]||0)+(b[i]||0))));
const sc0=(a,b)=>trim0(a.map(x=>m(x*b)));
const mul0=(a,b)=>a.reduce((s,x,i)=>add0(s,[...Array(i).fill(0),...sc0(b,x)]),[]);
function gcd0(a,b){while(b.length){let d=a;while(d.length>=b.length&&d.length){
 const x=m(-d[d.length-1]*inv(b[b.length-1]));d=add0(d,[...Array(d.length-b.length).fill(0),...sc0(b,x)]);
 }[a,b]=[b,d];}return a;}
function power0(a,k){let b=[1];for(let i=0;i<k;i++)b=mul0(a,b);return b;}
const eval0=(p,x)=>p.reduceRight((a,b)=>m(a*x+b),0);
function forecastFree(F,Z){
 const r=m(F[0]-F[1]),s=m(F[2]-F[3]),g=m(r*inv(s));
 if(!Z||m(r+s)===0)return false;
 const C=m(3*Z*Z),B=m(1+3*lambda*lambda);
 const Ps=mul0([C,m(-6*Z*lambda),B],[Z,m(1-lambda)]),Pr=mul0([C,m(6*Z*lambda),B],[Z,m(lambda-1)]);
 if(!eval0(Ps,r)||!eval0(Pr,s))return false;
 let T=[];for(let i=0;i<Pr.length;i++)T=add0(T,sc0(mul0(power0([0,m(-s)],i),power0([r,p-1],3-i)),Pr[i]));
 if(gcd0(Ps,T).length>1)return false;
 const disc=m(36*m(Z*lambda)**2*m(g-1)**2-4*m(B*m(g-1)**2+3*g)*C);
 return disc!==0;
}

const R=[a,b,c],native=R.flat().flatMap(x=>[x,-x]);
for(const u of [m,f])ok(new Set(native.map(u)).size===24,'verified original actual raw/score dictionary');
const score=([x,y,u,v])=>x**3-y**3-u**3+v**3;
ok(R.every(r=>score(r)===t&&m(t)===0),'same original true nonzero level');
function z(F){const [x,y,u,v]=F,d=m(x-y-u+v);if(!d)return null;return m((x*x-y*y-u*u+v*v)*inv(d)+lambda*d);}
const zs=R.map(z);ok(new Set(zs).size===3&&R.every((r,i)=>zs[i]!==null&&forecastFree(r,zs[i])),'true source and target on distinct unforced z cells, clean forecasts');
const phi=(x,y,u,v)=>{const n=m((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y))),d=m((u-x)*Q(v,y)-(v-y)*Q(u,x));if(!n||!d)return null;return m(n*inv(d));};
const word=(e,t)=>{const r=[...e,...t],W=[phi(r[0],r[1],r[4],r[5]),phi(r[2],r[3],r[6],r[7]),phi(r[0],r[1],r[2],r[3]),phi(r[4],r[5],r[6],r[7])];
 if(W.some(w=>w===null))return null;return m(m(W[0]*W[1])*inv(m(W[2]*W[3])));};
const rev=e=>[e[1],e[0],e[3],e[2]],tr=e=>[e[0],e[2],e[1],e[3]];
const typed=(A,F)=>{const K=[word(A,F),word(rev(A),rev(F)),word(tr(A),tr(F)),word(rev(tr(A)),rev(tr(F)))];if(K.some(v=>v===null))return null;return m(m(K[0]*K[2])*inv(m(K[1]*K[3])));};
function obs([x,y,u,v],[X,Y,U,V]){
 const d=[x,y,u,v,X,Y,U,V].flatMap(a=>[m(a),m(-a)]);if(d.includes(0)||new Set(d).size!==16)return null;
 const j=m(x-y),k=m(u-v),r=m(X-Y),s=m(U-V),G=m(f(x)-f(y)),L=m(f(X)-f(Y));if(j===r||k===s||G===L)return null;
 const H=m((G-L)*m(j*k-r*s)*inv((j-r)*(k-s))),d0=m((f(X)-f(x))*inv(f(V)-f(v)));
 return {H,J:m(d0*d0)};
}
const ob=F=>{const u=obs(a,F),v=obs(b,F);return u&&v?{H:m(u.H-v.H),J:m(u.J*inv(v.J))}:null;};
const o=ob(c);ok(obs(a,c).J===typed(a,c)&&obs(b,c).J===typed(b,c),'actual four old compounds');
const cube=Array(p);for(let i=0;i<p;i++)cube[f(i)]=i;
const all=[];
for(let X=1;X<p;X++)for(let V=1;V<p;V++)for(let Y=1;Y<p;Y++){
 const U=cube[m(f(X)+f(V)-f(Y))],F=[X,Y,U,V],zz=z(F);
 if(zz===null||!m(U-V)||!forecastFree(F,zz))continue;
 const h=ob(F);if(h?.J===o.J&&h.H===o.H)all.push({F,z:zz});
}
ok(all.some(({F})=>F.every((x,i)=>x===m(c[i]))),'complete unprojected native receiver retains real record');
console.log(JSON.stringify({p,t,lambda,trueDistinctZs:zs,realRelative:o,nativeTargets:all}));

