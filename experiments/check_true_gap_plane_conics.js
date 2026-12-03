'use strict';
// Exact affine change of variables and two disjoint cubic-sum fixtures. No numerical sample proves a counting estimate.
function run(){
  const fixtures=[[[1,0,0],[1,10,28,37],[5,7,32,34]],[[2,1,-3],[2,11,7,32],[5,10,18,30]]];
  const input=[[1,0,0],[2,1,-3],[-1,3,4]];
  let checked=0,split=0,nonsplit=0,zero=0,classes=Object.create(null);
  function row(z,co){
    let [a,b,c]=co, P=w=>a*w**3+b*w*w+c*w, [i,j,k,l]=z;
    let u=i-k,v=j-l,t=P(i)+P(j)-P(k)-P(l);
    let X=3*a*(i+k)+2*b,Y=3*a*(j+l)+2*b;
    let D=12*a*t-3*a*a*(u**3+v**3)-(12*a*c-4*b*b)*(u+v);
    if(D!==u*X*X+v*Y*Y||(u*X)**2+u*v*Y*Y!==u*D)throw Error('signed gap/centre identity');
    return {u,v,t,X,Y,D};
  }
  for(const co of input)for(let i=-6;i<=7;i++)for(let j=-6;j<=7;j++)for(let k=-6;k<=7;k++)for(let l=-6;l<=7;l++){
    if(new Set([i,j,k,l]).size!==4)continue;
    let {u,v,t,D}=row([i,j,k,l],co);checked++;
    if(D===0){zero++;continue}
    if(-u*v>=0&&Number.isInteger(Math.sqrt(-u*v)))split++;else nonsplit++;
    if(t%gcd(Math.abs(u),Math.abs(v)))throw Error('slope content does not divide t');
    for(let [m,f] of [[0,u*v],[1,u*u+v*v],[2,(13*u-7)**2+(13*v+4)**2]]){
      let key=[co,t,m,f].join('/');classes[key]=(classes[key]||0)+1;
    }
  }
  function gcd(a,b){return b?gcd(b,a%b):a}
  let trueFixtures=fixtures.map(([co,x,y])=>{let r=row(x,co),s=row(y,co);
    if(r.t!==s.t||!r.D||!s.D||new Set([...x,...y]).size!==8)throw Error('invalid fixture');
    return {co,t:r.t,gaps:[[r.u,r.v],[s.u,s.v]],center_norms:[r.D,s.D],distance:(r.u-s.u)**2+(r.v-s.v)**2};
  });
  return {checked,split,nonsplit,zero,maxObservedTaggedFibre:Object.values(classes).reduce((a,b)=>Math.max(a,b),0),trueFixtures};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run()));