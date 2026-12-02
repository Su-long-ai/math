'use strict';
// node experiments/check_support_projected_gap_squareclass_norms.js
function check(){
  function sf(n){let d=Math.sign(n),w=1,n0=Math.abs(n);for(let p=2;p*p<=n0;p++){let i=0;while(n0%p===0){n0/=p;i++}d*=p**(i%2);w*=p**Math.floor(i/2)}d*=n0;return [d,w]}
  const out=[];
  for(const [kap,N] of [[0,31],[-21,30],[10,24]]){
    const P=x=>x*x*x+kap*x;
    const classes=new Map();let num=0,z=0,zNon=0,op=0,rootedMax=0;
    for(let x=1;x<=N;x++)for(let y=1;y<=N;y++){if(x===y)continue;const g=x-y,S=x+y;for(let u=1;u<=N;u++)for(let v=1;v<=N;v++){
      if(new Set([x,y,u,v]).size!==4)continue;
      const gp=u-v,h=g-gp,T=u+v,t=P(x)-P(y)-P(u)+P(v);if(!h)continue;
      const [D,w]=sf(g*gp);const K=4*t-(g**3-gp**3+4*kap*h);
      if((g+gp)**2-D*(2*w)**2!==h*h||(3*g*S)**2-D*(3*w*T)**2!==3*g*K)throw Error('norm');
      if(!K){z++;if(D!==1)zNon++;continue}
      if(D<0)op++;num++;const key=[h,t,D].join(',');classes.set(key,(classes.get(key)||0)+1);
    }}
    for(const v of classes.values())rootedMax=Math.max(rootedMax,v);
    if(!op||!num||zNon)throw Error('branches');
    out.push({kap,N,nonzeroTerminal:num,terminalZero:z,negativeSquareclass:op,largestFiniteCell:rootedMax});
  }
  for(const kap of [0,-21]){const P=x=>x*x*x+kap*x;const t0=kap===0?-126:0;
    for(let r=10;r<100;r++){const [x,y,u,v]=[2*r+1,2*r-1,r+4,r-4];if(new Set([x,y,u,v]).size!==4||P(x)-P(y)-P(u)+P(v)!==t0)throw Error('exception')}
    out.push({kap,fixedGaps:[2,8],h:-6,t:t0,distinctRecords:90});
  }
  return out;
}
if(typeof require!=='undefined'&&typeof module!=='undefined'&&require.main===module)console.log(check());
