// Run with: node experiments/support-frozen-opposite-gap-pitch.mjs
const ck=(ok,msg)=>{if(!ok)throw Error(msg);};
const md=(y,p)=>(y%p+p)%p;
function fac(n){const r=[];for(let p=2;p*p<=n;p++)if(n%p===0){let e=0;while(n%p===0){n/=p;e++;}r.push([p,e]);}if(n>1)r.push([n,1]);return r;}
function val(c,p){if(!c)return Infinity;let a=0;while(c%p===0){c/=p;a++;}return a;}
const f=(x,k)=>x**3+k*x;
let tested=0;
for(let k=2;k<180;k++)for(let C=-75;C<=75;C++)if(C!==0){
 const fs=fac(k);let Q=1,g=1,alive=true;
 for(const [p,e] of fs){const c=val(C,p);g*=p**Math.min(c,e);if(c>=e)Q*=p**Math.ceil(e/3);
 else if(c%3===0)Q*=p**(e-2*c/3);else alive=false;}
 const roots=[];
 for(let y=0;y<k;y++)if(md(y**3-C,k)===0)roots.push(y);
 ck(alive||!roots.length,'pure valuation obstruction exact');
 if(alive){
   ck(Q**3*g**2>=k**3-1,'pure pitch bound');
   ck(new Set(roots.map(y=>y%Q)).size<=3**fs.length,'at most three local unit-cubic classes');
 }
 tested++;
}
for(let k=2;k<120;k++)for(const a of [-11,-3,0,4])for(let C=-40;C<=40;C++){
 const disc=-4*a**3-27*C**2;if(!disc)continue;const fs=fac(k);
 let pitch=1,g=1;
 for(const [p,e] of fs){const b=val(disc,p);if(e>2*b)pitch*=p**(e-b);g*=p**Math.min(e,2*b);}
 ck(pitch*g>=k,'weak general Hensel pitch');
 const roots=[];
 for(let y=0;y<k;y++)if(md(f(y,a)-C,k)===0)roots.push(y);
 ck(new Set(roots.map(y=>y%pitch)).size<=3**fs.length,'weak general Hensel classes');
 tested++;
}
for(let x=3;x<17;x++)for(let y=2;y<11;y++)for(let z=1;z<14;z++)for(let w=2;w<11;w++)if(z!==w){
 const a=-3,t=f(x,a)-f(y,a)-f(z,a)+f(w,a),k=z-w,J=x-z,K=y-w;
 const phi=(J,K)=>f(x,a)-f(x-J+K-k,a)-f(x-J,a)+f(x-J-k,a)-t;
 ck(phi(J,K)===0&&phi(J,0)===f(x,a)-f(x-J,a)-t,'alternate resultant is exactly resonant');
 ck(md(f(y,a)-f(x,a)+t,Math.abs(k))===0,'absolute score congruence derived from actual chord');
 tested++;
}
console.log(JSON.stringify({tested}));
