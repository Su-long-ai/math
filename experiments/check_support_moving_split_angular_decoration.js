#!/usr/bin/env node
function run(log){
 const ok=(x,s)=>{if(!x)throw Error(s);},m=(x,p)=>((x%p)+p)%p;
 function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;}
 function q(a,b=1n){ok(b!==0n,"rational denominator");const g=gcd(a,b)*(b<0n?-1n:1n);return [a/g,b/g];}
 const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b));
 const mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>q(a[0]*b[1],a[1]*b[0]), scl=(a,n)=>q(a[0]*n,a[1]);
 const pow=(a,e)=>q(a[0]**BigInt(e),a[1]**BigInt(e)),eq=(a,b)=>a+""===b+"";
 const one=q(1n);
 let formulaN=0, centreN=0,angularN=0;
 for(const t of [2n,3n,4n,5n,7n,11n,17n]){
   const u=q(2n*t,1n+t*t),rootX=q(1n+t*t,1n-t*t),x=pow(rootX,2);
   const lam=add(add(scl(pow(x,3),-2n),scl(pow(x,2),3n)),scl(pow(mul(u,x),3),2n));
   const y=mul(mul(pow(u,2),pow(rootX,5)),sub(one,u));
   ok(eq(mul(mul(x,sub(x,one)),sub(x,lam)),pow(y,2)), "actual Legendre 3-division point");
   const psi=sub(add(add(scl(pow(x,4),3n),scl(mul(add(one,lam),pow(x,3)),-4n)),scl(mul(lam,pow(x,2)),6n)),pow(lam,2));
   ok(eq(psi,q(0n))&&y[0]!==0n&&!eq(lam,q(0n))&&!eq(lam,one),"nontrivial exact rational point of order 3");
   const z=pow(q(1n-t*t,1n+t*t),2),b=pow(u,2);
   ok(eq(add(z,b),one),"both original angular values squares");
   formulaN++;
 }
 function ipow(a,e,p){let r=1;while(e){if(e&1)r=m(r*a,p);a=m(a*a,p);e>>=1;}return r;}
 const divp=(a,b,p)=>{ok(m(b,p)!==0,"unit");return m(a*ipow(m(b,p),p-2,p),p);};
 const L=(a,p)=>divp((1-a*a)**2,(1+a*a)**2,p);
 const Ld=(a,p)=>divp(-8*a*(1-a*a),(1+a*a)**3,p);
 for(const p of [73,97,109,127,139,157,181]){
   for(const e of [2,3]){
    if((p-1)%e!==0)continue;
    let omega=p-1;
    if(e===3){let v=2;while(ipow(v,(p-1)/3,p)===1)v++;omega=ipow(v,(p-1)/3,p);}
    const cs=Array.from({length:e},(_,i)=>m(5+2*ipow(omega,i,p),p));
    let success=0;
    for(let t=1;t<=45;t++){
      const x=cs.map(c=>m(c+t,p));
      if(x.some(a=>m(1+a*a,p)===0||Ld(a,p)===0))continue;
      const Lv=x.map(a=>L(a,p));
      if(new Set(Lv).size!==e)continue;
      for(const a of x)ok(m((1-omega)*Ld(a,p),p)!==0,"unit linear coefficient in the ramified difference");
      success++;
    }
    ok(success>=25,"fixed small translation leaves many valid separated centres");
    centreN+=success;
   }
 }
 const S=[[3n,13n],[6n,16n]],T=[[4n,10n],[9n,15n]],f=x=>x**3n+2n*x,g=([x,y])=>f(x)-f(y);
 const cc=([x,y])=>q(f(x)-f(y),(x-y)**2n),[a,b,c,d]=[...S,...T].map(cc);
 const zexact=div(mul(sub(a,b),sub(c,d)),mul(sub(a,c),sub(b,d)));
 ok(eq(zexact,q(405n,77n))&&g(S[0])-g(S[1])===g(T[0])-g(T[1]),"actual original raw shape");
 for(const p of [101,109,137,149,173,193,197,229,233,241,257,269,277,281,293,313,317,337,349,353]){
   const z=divp(405,77,p); if(z===0||z===1)continue;
   const r=Array.from({length:p},()=>[]);for(let t=0;t<p;t++)r[m(t*t,p)].push(t);
   const a=Array.from({length:p},(_,x)=>x).find(x=>m(1+x*x,p)!==0&&L(x,p)===z);
   if(a===undefined)continue;
   const up=divp(1-a*a,1+a*a,p),vp=divp(2*a,1+a*a,p);
   ok(m(up*up,p)===z&&m(vp*vp,p)===m(1-z,p),"actual octet cross ratio is a decorated local value");
   const doub=(x,y)=>{
     if(y===0)return null;
     const d=divp(3*x*x-2*(1+z)*x+z,2*y,p), X=m(d*d+(1+z)-2*x,p);
     return [X,m(d*(x-X)-y,p)];
   };
   let order4=1;
   for(let x=0;x<p;x++)for(const y of r[m(x*(x-1)*(x-z),p)]){
     const D=doub(x,y);
     if(D===null||doub(D[0],D[1])===null)order4++;
   }
   ok(order4===16,"full four-torsion on the literal original Legendre shape");
   angularN++;
 }
 ok(formulaN>=7&&centreN>100&&angularN>=1,"coverage");
 log("PASS "+formulaN+" exact rational torsion maps, "+centreN+" accepted ramified-centre shifts, "+angularN+" actual 405/77 full-four-torsion reductions");
}
run(console.log);
