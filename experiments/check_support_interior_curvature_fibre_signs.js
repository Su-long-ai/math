#!/usr/bin/env node
function run(log){
  const ok=(x,msg)=>{if(!x)throw Error(msg);},mod=(x,m)=>((x%m)+m)%m;
  const mul=(a,b,m)=>mod(mod(a,m)*mod(b,m),m);
  function inv(x,m){let a=m,b=mod(x,m),u=0,v=1;while(b){const k=Math.floor(a/b);[a,b]=[b,a-k*b];[u,v]=[v,u-k*v];}ok(a===1,"inversion of nonunit");return mod(u,m);}
  const div=(x,y,m)=>mul(x,inv(y,m),m);
  const f=(x,k,m)=>mod(mul(mul(x,x,m),x,m)+mul(k,x,m),m);
  const g=(x,y,k,m)=>mod(f(x,k,m)-f(y,k,m),m);
  const cur=(x,y,k,m)=>div(g(x,y,k,m),mul(x-y,x-y,m),m);
  function moz(a,b,c,z,m){
    const delta=div(a-b,z,m),mu=mul(mul(delta,delta,m),z-1,m),alpha=mod(a-delta,m),beta=mod(b+delta,m);
    if(c===alpha)return null;
    return mod(beta+div(mu,c-alpha,m),m);
  }
  function cr(a,b,c,d,m){return div(mul(a-b,c-d,m),mul(a-c,b-d,m),m);}
  const sr=(c,j,k,m)=>div(mod(mul(4*c,j,m)-mul(j,j,m)-4*k,m),3,m);
  let fibres=0,shores=0,localLifts=0,splitLifts=0,allEightSignFibres=0,reciprocal=0;
  let minComplete=Infinity,maxErr=0;
  for(const p of [61,67,101,127,173,251,311,479]){
    const p2=p*p, i3=inv(3,p), i2=(p+1)/2, sqrt=Array.from({length:p},()=>[]);
    for(let i=0;i<p;i++)sqrt[mod(i*i,p)].push(i);
    const sign=x=>sqrt[mod(x,p)].length===2 ? 0:1;
    function liftSqrt(y,root){
      ok(mod(root*root-y,p)===0&&root!==0,"simple root");
      return mod(root+p*div((y-root*root)/p,2*root,p),p2);
    }
    // Exact split lift of the main degree-sixteen angular test (t=2).
    let degree16=null;
    if([2,3,5,7].every(a=>sqrt[a].length===2)){
      const roots16=[];let bad=false;
      for(const A of sqrt[2])for(const B of sqrt[3])for(const C of sqrt[5])for(const E of sqrt[7]){
        const a=liftSqrt(2,A),b=liftSqrt(3,B),c=liftSqrt(5,C),e=liftSqrt(7,E),t=2+a+b;
        if(mod(t-c,p)===0){bad=true;continue;}
        roots16.push(mul(e,div(t+c,t-c,p2),p2));
      }
      if(!bad&&roots16.length===16&&new Set(roots16.map(z=>mod(z,p))).size===16){
        const r=roots16.find(z=>mod(z,p)>1);
        if(r!==undefined)degree16={z:mod(r,p),zlift:mod(r+p,p2),roots:roots16};
      }
    }
    for(const kap of [0,1,-3]){
      const U=kap===-3?[1,4,2,6]:[1,3,2,5], [x0,y0,u0,v0]=U;
      const a=cur(x0,y0,kap,p),b=cur(u0,v0,kap,p),s=mod(g(x0,y0,kap,p)-g(u0,v0,kap,p),p);
      if(!a||!b||a===b||!s)continue;
      const targets=[{z:2,zlift:2+p},{z:3,zlift:3+p},{z:p-1,zlift:2*p-1}];
      if(degree16)targets.push(degree16);
      for(const {z,zlift,roots} of targets){
        let n=0, example=null;
        const parity=Array(256).fill(0);
        for(let c=1;c<p;c++){
           if(c===a||c===b)continue;
           const d=moz(a,b,c,z,p);
           if(d===null||d===0||d===c||d===a||d===b)continue;
           ok(cr(a,b,c,d,p)===z,"actual Moebius orientation");
           const di=inv(d,p);
           for(let J=1;J<p;J++){
              const ss=sqrt[mul(4*c*J-J*J-4*kap,i3,p)];if(ss.length!==2)continue;
              const ks=sqrt[mul(c*J*J-s,di,p)];if(ks.length!==2)continue;
              for(const K of ks){
                const vv=sqrt[mul(4*d*K-K*K-4*kap,i3,p)];if(vv.length!==2)continue;
                for(const S of ss)for(const V of vv){
                    const x=mul(S+J,i2,p),y=mul(S-J,i2,p),u=mul(V+K,i2,p),v=mul(V-K,i2,p);
                    if(!x||!y||!u||!v||x===u||x===v||y===u||y===v||U.some(t=>t===x||t===y||t===u||t===v))continue;
                    if(n%4096===0){
                      const sound=mod(g(x,y,kap,p)-g(u,v,kap,p),p);
                      ok(sound===s&&cur(x,y,kap,p)===c&&cur(u,v,kap,p)===d,"true score and curvatures in original raw slots");
                    }
                    const vals=[J,K,c*J,d*K,x,y,u,v];
                    parity[vals.reduce((a,v,i)=>a+(sign(v)<<i),0)]++;
                    n++;
                    if(example===null)example=[c,J,K,S,V];
                }
              }
           }
        }
        ok(example!==null,"a genuine open opposite fiber point");
        minComplete=Math.min(minComplete,n); maxErr=Math.max(maxErr,Math.abs(n-p*p)/(p*Math.sqrt(p)));
        if(parity.every(n=>n>0))allEightSignFibres++;
        if(mod(a+b,p)===0&&z===2){
          for(let j=0;j<parity.length;j++)if(parity[j])ok(((j^(j>>1)^(j>>2)^(j>>3))&1)===0,"sole reciprocal sign parity");
          reciprocal++;
        }
        fibres++;shores+=n;
        const ap=cur(x0,y0,kap,p2),bp=cur(u0,v0,kap,p2),sp=mod(g(x0,y0,kap,p2)-g(u0,v0,kap,p2),p2);
        const [c,J,k0,S0,V0]=example,dp=moz(ap,bp,c,zlift,p2);
        const K=liftSqrt(div(mul(c,J*J,p2)-sp,dp,p2),k0);
        const S=liftSqrt(sr(c,J,kap,p2),S0),V=liftSqrt(sr(dp,K,kap,p2),V0);
        const x=div(S+J,2,p2),y=div(S-J,2,p2),u=div(V+K,2,p2),v=div(V-K,2,p2);
        ok(mod(g(x,y,kap,p2)-g(u,v,kap,p2),p2)===sp&&cr(ap,bp,cur(x,y,kap,p2),cur(u,v,kap,p2),p2)===zlift,"same literal score and desired angle to next digit");
        localLifts++;
        if(roots){
          const val=roots.reduce((a,t)=>mul(a,zlift-t,p2),1);
          ok(val%p===0&&val!==0,"the split degree-sixteen filter has exactly one local valuation");
          splitLifts++;
        }
      }
    }
  }
  ok(fibres>50&&shores>1000000&&splitLifts>0&&allEightSignFibres>0&&reciprocal>0,"genuine coverage");
  log("PASS "+fibres+" interior fibres; "+shores+" true raw field shores; "+localLifts+" true next-digit lifts; "+splitLifts+" split degree-16 odd lifts; "+allEightSignFibres+" fibres carrying all 256 actual sign packets; "+reciprocal+" reciprocal-sign checks (smallest open fibre "+minComplete+", max scaled count error "+maxErr.toFixed(3)+")");
}
run(console.log);
